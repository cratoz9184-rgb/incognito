/* Logique de jeu Incognito (Undercover). Pure, sans réseau : l'hôte l'exécute, les autres reçoivent des "vues". */
(function (root) {
  var PAIRS = [
    ["Croissant","Pain au chocolat"],["Pizza","Tarte flambée"],["Café","Thé"],["Chat","Chien"],["Plage","Piscine"],
    ["Guitare","Violon"],["Football","Rugby"],["Hôpital","Clinique"],["Facteur","Livreur"],["Sushi","Maki"],
    ["TikTok","Instagram"],["Netflix","YouTube"],["Fraise","Framboise"],["Avion","Hélicoptère"],["Train","Métro"],
    ["Lunettes","Lentilles"],["Cinéma","Théâtre"],["Mer","Océan"],["Lait","Crème"],["Chocolat","Caramel"],
    ["Coca","Pepsi"],["Burger","Sandwich"],["Pâtes","Riz"],["Pull","Gilet"],["Basket","Tennis"],
    ["Roi","Empereur"],["Voiture","Moto"],["Montagne","Colline"],["Rivière","Lac"],["Banane","Mangue"],
    ["Parfum","Déodorant"],["Docteur","Infirmier"],["Cuisinier","Pâtissier"],["Lion","Tigre"],["Loup","Renard"],
    ["Pirate","Corsaire"],["Sorcier","Magicien"],["Château","Palais"],["Bus","Tramway"],["Montre","Bracelet"],
    ["Fromage","Beurre"],["Glace","Sorbet"],["Piano","Orgue"],["Radio","Podcast"],["Mail","SMS"],
    ["Snapchat","WhatsApp"],["Twitch","YouTube"],["Manette","Clavier"],["Fortnite","Minecraft"],["Rappeur","Chanteur"],
    ["Concert","Festival"],["Stade","Gymnase"],["Mariage","Anniversaire"],["Noël","Nouvel An"],["Pomme","Poire"],
    ["Miel","Confiture"],["Hiver","Automne"],["Ski","Snowboard"],["Boxe","Judo"],["Tatouage","Piercing"]
  ];
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
  function pick(a, r) { return a[Math.floor(r() * a.length)]; }
  function create(code) {
    return { code: code, phase: "lobby", players: [], hostId: null, settings: { mrwhite: true }, pair: null, round: 0, order: [], turn: 0, clues: [], votes: {}, result: null, guess: null, winner: null, usedPairs: [], kick: null, kicksUsed: 0, kickTries: 0 };
  }
  function alive(s) { return s.players.filter(function (p) { return p.alive; }); }
  function byId(s, id) { return s.players.filter(function (p) { return p.id === id; })[0]; }
  function addPlayer(s, o) {
    if (s.players.length >= 12) return null;
    var name = String(o.name || "Joueur").trim().slice(0, 14) || "Joueur", base = name, i = 2;
    while (s.players.some(function (p) { return p.name.toLowerCase() === name.toLowerCase(); })) name = base + i++;
    var p = { id: o.id, name: name, avatar: o.avatar | 0, pid: o.pid || null, alive: true, ready: false, role: null, connected: true, bot: !!o.bot, kicked: false };
    s.players.push(p); if (!s.hostId) s.hostId = p.id; return p;
  }
  function removePlayer(s, id) {
    s.players = s.players.filter(function (p) { return p.id !== id; });
    if (s.hostId === id && s.players.length) s.hostId = s.players[0].id;
  }
  function canMrWhite(s) { return s.settings.mrwhite && s.players.length >= 4; }
  function startRound(s, r) {
    var al = alive(s), cands = al.filter(function (p) { return p.role !== "mrwhite"; });
    var first = pick(cands.length ? cands : al, r), i = al.indexOf(first);
    s.order = al.slice(i).concat(al.slice(0, i)).map(function (p) { return p.id; });
    s.turn = 0; s.votes = {}; s.phase = "clues"; skipAway(s);
  }
  function skipAway(s) {
    while (s.phase === "clues" && s.turn < s.order.length && !byId(s, s.order[s.turn]).connected) s.turn++;
    if (s.phase === "clues" && s.turn >= s.order.length) s.phase = "vote";
  }
  function start(s, r) {
    r = r || Math.random;
    s.players = s.players.filter(function (p) { return !p.kicked; }); s.kick = null; s.kicksUsed = 0; s.kickTries = 0;
    if (s.players.length < 3) return { ok: false, error: "Il faut au moins 3 joueurs." };
    var pair = pick(PAIRS.filter(function (x) { return s.usedPairs.indexOf(x[0]) < 0; }).concat(PAIRS).slice(0, PAIRS.length), r);
    s.usedPairs.push(pair[0]); if (s.usedPairs.length > 40) s.usedPairs.shift();
    var flip = r() < 0.5; s.pair = { civil: flip ? pair[1] : pair[0], uc: flip ? pair[0] : pair[1] };
    var ids = s.players.slice(); for (var i = ids.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = ids[i]; ids[i] = ids[j]; ids[j] = t; }
    ids.forEach(function (p) { p.role = "civil"; p.alive = true; p.ready = false; });
    var n = ids.length, ucs = n <= 5 ? 1 : n <= 8 ? 2 : 3, k = 0; for (; k < ucs; k++) ids[k].role = "undercover"; if (canMrWhite(s)) ids[k].role = "mrwhite";
    s.round = 1; s.clues = []; s.result = null; s.guess = null; s.winner = null; s.phase = "reveal";
    return { ok: true };
  }
  function winCheck(s) {
    var al = alive(s), inf = al.filter(function (p) { return p.role !== "civil"; }).length, civ = al.length - inf;
    if (inf === 0) return "civils";
    if (civ <= inf) return "infiltres";
    return null;
  }
  function resolveVote(s) {
    var count = {}; Object.keys(s.votes).forEach(function (k) { var t = s.votes[k]; count[t] = (count[t] || 0) + 1; });
    var max = 0, top = []; Object.keys(count).forEach(function (t) { if (count[t] > max) { max = count[t]; top = [t]; } else if (count[t] === max) top.push(t); });
    if (!top.length || top.length > 1) { s.result = { tie: true, counts: count }; s.phase = "result"; return; }
    var p = byId(s, top[0]); p.alive = false;
    s.result = { tie: false, eliminated: p.id, role: p.role, counts: count };
    if (p.role === "mrwhite") { s.phase = "guess"; return; }
    s.winner = winCheck(s); s.phase = "result";
  }
  function votersNeeded(s) { return alive(s).filter(function (p) { return p.connected; }); }
  function checkVoteDone(s) {
    var need = votersNeeded(s);
    if (need.length && need.every(function (p) { return s.votes[p.id]; })) resolveVote(s);
  }
  function kickElig(s, target) { return s.players.filter(function (p) { return p.alive && p.connected && !p.kicked && p.id !== target; }); }
  function kickView(s, id) {
    if (!s.kick) return null; var el = kickElig(s, s.kick.target), yes = 0, no = 0;
    el.forEach(function (p) { var v = s.kick.votes[p.id]; if (v === true) yes++; else if (v === false) no++; });
    return { target: s.kick.target, by: s.kick.by, yes: yes, no: no, need: Math.floor(el.length / 2) + 1, mine: s.kick.votes[id] };
  }
  function doKick(s, p) {
    s.kick = null; s.kicksUsed++; p.alive = false; p.kicked = true; p.connected = false;
    delete s.votes[p.id]; Object.keys(s.votes).forEach(function (k) { if (s.votes[k] === p.id) delete s.votes[k]; });
    var w = winCheck(s);
    if (w) { s.winner = w; s.result = { tie: false, eliminated: p.id, role: p.role, kicked: true }; s.phase = "result"; return; }
    if (s.phase === "clues") skipAway(s); else if (s.phase === "vote") checkVoteDone(s);
  }
  function resolveKick(s) {
    var k = s.kick; if (!k) return; var t = byId(s, k.target);
    if (!t || !t.alive || (s.phase !== "clues" && s.phase !== "vote")) { s.kick = null; return; }
    var el = kickElig(s, k.target), yes = 0, no = 0;
    el.forEach(function (p) { var v = k.votes[p.id]; if (v === true) yes++; else if (v === false) no++; });
    if (yes * 2 > el.length) doKick(s, t); else if (no * 2 >= el.length) s.kick = null;
  }
  function act(s, id, a, r) {
    r = r || Math.random; var me = byId(s, id); if (!me) return { ok: false, error: "inconnu" }; if (me.kicked) return { ok: false };
    var isHost = id === s.hostId;
    switch (a.type) {
      case "settings": if (!isHost || s.phase !== "lobby") return { ok: false }; s.settings.mrwhite = !!a.mrwhite; return { ok: true };
      case "start": if (!isHost || (s.phase !== "lobby" && s.phase !== "end")) return { ok: false }; if (s.phase === "end") { s.phase = "lobby"; s.players.forEach(function (p) { p.alive = true; p.role = null; p.ready = false; }); } return start(s, r);
      case "ready": if (s.phase !== "reveal" || !me.alive) return { ok: false }; me.ready = true;
        if (alive(s).filter(function (p) { return p.connected; }).every(function (p) { return p.ready; })) startRound(s, r); return { ok: true };
      case "clue": {
        if (s.phase !== "clues" || s.order[s.turn] !== id) return { ok: false, error: "Ce n'est pas ton tour." };
        var w = String(a.word || "").trim().split(/\s+/)[0] || ""; w = w.replace(/[<>&"]/g, "").slice(0, 20);
        if (!w) return { ok: false, error: "Écris un mot." };
        s.clues.push({ id: id, word: w, round: s.round }); s.turn++; skipAway(s); return { ok: true };
      }
      case "skip": if (!isHost || s.phase !== "clues") return { ok: false }; s.clues.push({ id: s.order[s.turn], word: "…", round: s.round }); s.turn++; skipAway(s); return { ok: true };
      case "vote": if (s.phase !== "vote" || !me.alive) return { ok: false }; var t = byId(s, a.target); if (!t || !t.alive || t.id === id) return { ok: false, error: "Vote invalide." };
        s.votes[id] = t.id; checkVoteDone(s); return { ok: true };
      case "guess": if (s.phase !== "guess" || !s.result || s.result.eliminated !== id) return { ok: false };
        var g = String(a.word || "").trim().slice(0, 30), ok = norm(g) !== "" && norm(g) === norm(s.pair.civil);
        s.guess = { word: g, correct: ok }; if (ok) s.winner = "mrwhite"; else s.winner = winCheck(s); s.phase = "result"; return { ok: true };
      case "kickstart": {
        if (s.phase !== "clues" && s.phase !== "vote") return { ok: false, error: "Impossible pour l'instant." };
        if (!me.alive) return { ok: false, error: "Tu es éliminé." };
        if (s.kick) return { ok: false, error: "Un vote d'exclusion est déjà en cours." };
        if (s.kicksUsed >= 2) return { ok: false, error: "Les 2 exclusions de la partie sont utilisées." };
        if (s.kickTries >= 4) return { ok: false, error: "Trop de votes d'exclusion." };
        var kt = byId(s, a.target); if (!kt || !kt.alive || kt.id === id || kt.id === s.hostId) return { ok: false, error: "Joueur non excluable." };
        if (kickElig(s, kt.id).length < 2) return { ok: false, error: "Pas assez de joueurs." };
        s.kickTries++; s.kick = { target: kt.id, by: id, votes: {} }; s.kick.votes[id] = true; resolveKick(s); return { ok: true };
      }
      case "kickvote": if (!s.kick || !me.alive || s.kick.target === id) return { ok: false }; s.kick.votes[id] = !!a.yes; resolveKick(s); return { ok: true };
      case "next": if (!isHost || s.phase !== "result") return { ok: false };
        if (s.winner) { s.phase = "end"; return { ok: true }; }
        s.round++; s.result = null; s.guess = null; startRound(s, r); return { ok: true };
    }
    return { ok: false };
  }
  function onDisconnect(s, id, r) {
    r = r || Math.random;
    var p = byId(s, id); if (!p) return;
    if (s.phase === "lobby") { removePlayer(s, id); return; }
    p.connected = false;
    if (s.phase === "reveal" && alive(s).filter(function (q) { return q.connected; }).every(function (q) { return q.ready; })) startRound(s, r);
    if (s.phase === "clues") skipAway(s);
    if (s.phase === "vote") checkVoteDone(s);
    if (s.hostId === id) { var n = s.players.filter(function (q) { return q.connected; })[0]; if (n) s.hostId = n.id; }
    if (s.kick) { if (s.kick.target === id) s.kick = null; else resolveKick(s); }
  }
  function onReconnect(s, id, pid) { var p = byId(s, id); if (p) { p.connected = true; p.pid = pid; } }
  function viewFor(s, id) {
    var me = byId(s, id), end = s.phase === "end";
    var v = { code: s.code, phase: s.phase, round: s.round, hostId: s.hostId, me: id, settings: s.settings, canMrWhite: canMrWhite(s),
      order: s.order, turn: s.turn, currentId: s.phase === "clues" ? s.order[s.turn] : null,
      clues: s.clues, voted: Object.keys(s.votes), myVote: s.votes[id] || null, result: s.result, guess: s.guess, winner: s.winner,
      players: s.players.map(function (p) { return { id: p.id, name: p.name, avatar: p.avatar, pid: p.pid, alive: p.alive, ready: p.ready, connected: p.connected, kicked: p.kicked, role: (end || !p.alive || p.id === id) ? p.role : null }; }),
      myRole: me ? me.role : null, myWord: null, pair: end ? s.pair : null,
      kick: kickView(s, id), kicksLeft: Math.max(0, 2 - s.kicksUsed), kicked: !!(me && me.kicked) };
    if (me && me.role === "civil") v.myWord = s.pair && s.pair.civil;
    if (me && me.role === "undercover") v.myWord = s.pair && s.pair.uc;
    if (!(s.phase === "reveal" || s.phase === "clues" || s.phase === "vote" || s.phase === "guess" || s.phase === "result" || end)) v.myWord = null;
    return v;
  }
  var api = { PAIRS: PAIRS, norm: norm, create: create, addPlayer: addPlayer, removePlayer: removePlayer, start: start, act: act, viewFor: viewFor, onDisconnect: onDisconnect, onReconnect: onReconnect, alive: alive, byId: byId };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.SosieGame = api;
})(typeof self !== "undefined" ? self : this);
