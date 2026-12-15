/* Données réelles dans l'interface du jeu : classement, joueur du mois, pseudo du compte.
   Agit sur le DOM après chaque rendu ; ne change rien si l'API n'existe pas (démo statique). */
(function () {
  "use strict";
  var main = null, busy = false, lb = null, lbAt = 0, potm = null;

  function get(p) { return fetch("/api/" + p, { credentials: "same-origin", headers: { Accept: "application/json" } }).then(function (r) { return r.json(); }).catch(function () { return null; }); }
  function el(tag, css, txt) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; }
  function av(n) { var i = el("img", "width:36px;height:36px;border-radius:50%;flex:none;object-fit:cover;background:#2A2540"); i.src = "/av/a" + (((+n) || 0) % 16) + ".webp"; i.alt = ""; i.width = 36; i.height = 36; return i; }

  function loadBoard() {
    if (lb && Date.now() - lbAt < 30000) return Promise.resolve();
    return Promise.all([get("leaderboard?period=month&limit=20"), get("potm")]).then(function (r) {
      if (!r[0] || r[0].ok !== true) return;
      lb = r[0].rows || []; potm = r[1] && r[1].ok ? (r[1].winner || r[1].leader) : null; lbAt = Date.now();
    });
  }


  /* ---- XP : le compte est la référence ---- */
  function lsSet(k, v) { try { localStorage.setItem("sosie." + k, String(v)); } catch (e) {} }
  function lsGet(k) { try { return localStorage.getItem("sosie." + k); } catch (e) { return null; } }
  function syncMe() {
    return get("me").then(function (j) {
      if (!j || j.ok !== true) return;
      window.__incApi = true;
      if (!j.user) return;
      var before = lsGet("xp") + "|" + lsGet("games") + "|" + lsGet("wins");
      lsSet("xp", j.user.xp);
      if (j.stats) { lsSet("games", j.stats.games); lsSet("wins", j.stats.wins); }
      if (before !== lsGet("xp") + "|" + lsGet("games") + "|" + lsGet("wins") && window.__incRender) window.__incRender();
    });
  }
  window.__incAward = function (role, won, players) {
    if (!window.__incUser || !role) return;
    get("csrf").then(function (c) {
      if (!c || !c.csrf) return;
      return fetch("/api/result", { method: "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-CSRF-Token": c.csrf },
        body: JSON.stringify({ role: role, won: !!won, players: players }) }).then(function (r) { return r.json(); });
    }).then(function (j) {
      if (j && j.ok === true) { lbAt = 0; return syncMe(); }
    }).catch(function () {});
  };


  /* ---- salons publics réels ---- */
  var rooms = [], roomsAt = 0, pub = { sig: "", at: 0, open: false }, csrfTok = "", csrfAt = 0;
  var PAL = ["#8E7CFF", "#C8F25A", "#FF6F59", "#5AD1F2", "#FFD36B", "#F29AC8"];
  function tok() {
    if (csrfTok && Date.now() - csrfAt < 240000) return Promise.resolve(csrfTok);
    return get("csrf").then(function (c) { csrfTok = (c && c.csrf) || ""; csrfAt = Date.now(); return csrfTok; });
  }
  function post(path, data) {
    return tok().then(function (t) {
      if (!t) return null;
      return fetch("/api/" + path, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-CSRF-Token": t }, body: JSON.stringify(data || {}) }).then(function (r) { return r.json(); });
    }).catch(function () { return null; });
  }
  function hosting() {
    var A = window.__incA; if (!A || !A.isHost || A.solo || !A.game || !A.code || A.game.phase !== "lobby") return null;
    if (A.cr && A.cr.pub === false) return null;
    var n = A.game.players.filter(function (p) { return p.connected !== false; }).length || 1;
    return { code: A.code, name: (A.roomName || "").trim() || ("Salon de " + (window.__incUser ? window.__incUser.pseudo : "joueur")),
      max: Math.max(3, Math.min(12, A.max || 8)), players: n, voice: !(A.cr && A.cr.vocal === false) };
  }
  function publishTick() {
    if (!window.__incUser) return;
    var h = hosting();
    if (!h) { if (pub.open) { pub.open = false; pub.sig = ""; post("rooms/close", {}); } return; }
    var sig = [h.code, h.name, h.max, h.players, h.voice].join("|");
    if (sig !== pub.sig || Date.now() - pub.at > 25000) {
      pub.sig = sig; pub.at = Date.now(); pub.open = true; post("rooms/open", h);
    }
  }
  setInterval(publishTick, 4000);

  function loadRooms() {
    return get("rooms").then(function (j) { if (j && j.ok === true) { rooms = j.rooms || []; roomsAt = Date.now(); } });
  }
  function fillRooms(box) {
    while (box.firstChild) box.removeChild(box.firstChild);
    var A = window.__incA, mine = A && A.code;
    var list = rooms.filter(function (r) { return !(A && A.isHost && r.code === mine); });
    if (!list.length) {
      var e = el("div", "text-align:center;padding:22px 10px;border-radius:20px;background:rgba(31,27,46,.82);color:#A9A3C0;font-size:15px;line-height:1.5");
      e.appendChild(el("div", "font-size:30px;margin-bottom:4px", "🕵️"));
      e.appendChild(document.createTextNode("Aucun salon ouvert pour l'instant."));
      e.appendChild(el("div", "color:#C8F25A;font-weight:700;margin-top:2px", "Crée le premier !"));
      box.appendChild(e); return;
    }
    list.forEach(function (r, i) {
      var row = el("button", "width:100%;text-align:left;border-radius:20px;background:rgba(31,27,46,.82);padding:12px;display:flex;align-items:center;gap:12px;color:#F4F1EA;font-family:inherit;border:0;cursor:pointer");
      row.className = "hov"; row.type = "button"; row.setAttribute("aria-label", "Rejoindre le salon " + r.name);
      var c = PAL[(r.code.charCodeAt(0) + i) % PAL.length];
      row.appendChild(el("span", "width:46px;height:46px;border-radius:23px;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:19px;color:#14121F;background:" + c, (r.host || "?").charAt(0).toUpperCase()));
      var mid = el("span", "flex:1;min-width:0");
      mid.appendChild(el("span", "display:block;font-size:17px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap", r.name));
      mid.appendChild(el("span", "display:block;font-size:13px;color:#A9A3C0;margin-top:2px", r.host + (r.voice ? " · 🎙️ vocal" : "")));
      row.appendChild(mid);
      row.appendChild(el("span", "flex:none;font-weight:800;font-size:15px;color:#14121F;background:#C8F25A;border-radius:12px;padding:8px 12px", r.players + "/" + r.max));
      row.addEventListener("click", function () {
        var inp = document.getElementById("code"), j = document.getElementById("join");
        if (inp && j) { inp.value = r.code; j.click(); }
      });
      box.appendChild(row);
    });
  }
  function patchRooms() {
    var note = null;
    main.querySelectorAll(".rise > .muted").forEach(function (d) { if (/Exemples de salons/.test(d.textContent)) note = d; });
    if (!note) return;
    var box = note.previousElementSibling, chips = box && box.previousElementSibling;
    if (!box || box.dataset.live) return;
    box.dataset.live = "1"; box.dataset.liveRooms = "1";
    if (chips) chips.style.display = "none";
    note.textContent = "Salons publics ouverts en ce moment.";
    fillRooms(box);
    if (Date.now() - roomsAt > 3000) loadRooms().then(function () { if (document.contains(box)) fillRooms(box); });
  }
  setInterval(function () {
    if (!main || !main.querySelector("[data-live-rooms]")) return;
    loadRooms().then(function () { var b = main.querySelector("[data-live-rooms]"); if (b) fillRooms(b); });
  }, 8000);

  function patchRank() {
    var rise = main.querySelector(".rise");
    if (!rise || rise.dataset.live === "1" || rise.children.length < 4) return;
    if (!/Exemple de classement/.test(rise.children[3].textContent)) return;
    if (!lb) { loadBoard().then(function () { if (lb) patchRank(); }); return; }
    rise.dataset.live = "1";
    var rows = rise.children[2], note = rise.children[3], card = rise.children[1];
    while (rows.firstChild) rows.removeChild(rows.firstChild);
    if (!lb.length) {
      rows.appendChild(el("div", "text-align:center;color:#A9A3C0;font-size:15px;line-height:1.5;padding:18px 8px", "Personne n'est encore classé ce mois-ci. Joue des parties en ligne pour apparaître ici !"));
    }
    lb.forEach(function (r) {
      var row = el("div", "height:52px;border-radius:16px;background:rgba(31,27,46,.82);padding:0 14px;display:flex;align-items:center;gap:12px");
      row.appendChild(el("span", "width:26px;font-size:18px;font-weight:800;color:#A9A3C0", r.rank));
      row.appendChild(av(r.avatar));
      row.appendChild(el("span", "flex:1;min-width:0;font-size:17px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap", r.pseudo));
      row.appendChild(el("span", "font-size:15px;color:#C8F25A;font-weight:700", r.points + " pts"));
      rows.appendChild(row);
    });
    note.textContent = "Classement du mois, basé sur les parties jouées en ligne.";
    // carte « joueur du mois »
    var name = card.querySelector(".h"), sub = name && name.nextElementSibling;
    if (potm && name && sub) {
      name.textContent = potm.pseudo;
      sub.textContent = potm.points + " pts" + (potm.games ? " · " + Math.round(100 * potm.wins / potm.games) + " % de victoires" : "");
    } else if (name && sub) {
      name.textContent = "À prendre !";
      sub.textContent = "Personne ce mois-ci. Ce pourrait être toi.";
    }
    var snaps = card.querySelectorAll("button[aria-label]"); snaps.forEach(function (b) { b.remove(); });
    var svg = card.querySelector("svg"); if (svg && potm) { var im = av(potm.avatar); im.style.width = im.style.height = "72px"; svg.replaceWith(im); }
  }

  function patchHome() {
    var g = main.querySelector("#gorank");
    if (!g || g.dataset.live === "1") return;
    if (!lb) { loadBoard().then(function () { if (lb) patch(); }); return; }
    g.dataset.live = "1";
    var spans = g.querySelectorAll("span span"), nm = spans[1], svg = g.querySelector("svg");
    if (!nm) return;
    if (potm) {
      nm.textContent = potm.pseudo;
      if (svg) { var im = av(potm.avatar); im.style.width = im.style.height = "48px"; svg.replaceWith(im); }
    } else {
      nm.textContent = "À prendre !";
      if (svg) svg.replaceWith(el("span", "width:48px;height:48px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;background:#2A2540;color:#C8F25A;font-size:24px;font-weight:800", "?"));
    }
  }

  function patchName() {
    var u = window.__incUser; var inp = main.querySelector("#name");
    if (!inp) return;
    if (!u) {
      if (inp.dataset.live) { inp.readOnly = false; inp.style.opacity = ""; delete inp.dataset.live; var o = inp.parentNode.querySelector(".live-hint"); if (o) o.remove(); }
      return;
    }
    if (inp.dataset.live === u.pseudo) return;
    inp.dataset.live = u.pseudo;
    var changed = inp.value !== u.pseudo;
    inp.value = u.pseudo; inp.readOnly = true; inp.style.opacity = ".75";
    inp.dispatchEvent(new Event("input", { bubbles: true }));
    if (changed && window.__incRender) setTimeout(window.__incRender, 0);
    if (!inp.nextElementSibling || !inp.parentNode.querySelector(".live-hint")) {
      var h = el("div", "margin-top:6px;font-size:12px;color:#A9A3C0;line-height:1.4", "Pseudo de ton compte. Pour le changer, clique sur ta pastille en haut à droite (1 fois tous les 7 jours).");
      h.className = "live-hint"; inp.insertAdjacentElement("afterend", h);
    }
  }

  function patch() {
    if (busy) return; busy = true;
    try { patchHome(); patchRank(); patchName(); patchRooms(); patchInstall(); patchLogout(); } finally { busy = false; }
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-go=champ]");
    if (b && window.__incApi) { e.preventDefault(); e.stopPropagation(); location.href = "/joueur-du-mois"; }
  }, true);

  function patchLogout() {
    var lo = main.querySelector("#logout");
    if (lo) lo.style.display = (window.__incApi && !window.__incUser) ? "none" : "";
  }
  function patchInstall() {
    var plus = main.querySelector("#plus");
    if (!plus || main.querySelector("#inc-install") || !window.__incInstall || !window.__incCanInstall()) return;
    var b = el("button", "width:100%;height:56px;border-radius:18px;background:#C8F25A;color:#14121F;padding:0 16px;display:flex;align-items:center;gap:12px;font-size:17px;font-weight:800;text-align:left;box-shadow:0 5px 0 #8FB82A", "");
    b.id = "inc-install"; b.type = "button"; b.className = "hov";
    b.appendChild(el("span", "flex:1", "📲 Ajouter à l'écran d'accueil"));
    b.addEventListener("click", function () { window.__incInstall(); });
    plus.parentNode.insertBefore(b, plus);
  }
  function start() {
    main = document.getElementById("main"); if (!main) { setTimeout(start, 200); return; }
    syncMe();
    new MutationObserver(patch).observe(main, { childList: true, subtree: true });
    patch();
  }
  document.addEventListener("inc-user", function () { if (main) patch(); if (window.__incUser) syncMe(); });
  start();
})();
