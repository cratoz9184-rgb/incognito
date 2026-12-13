(function(){
var G=window.SosieGame;
if(G){
var oa=G.act;
function fixw(s){if(s.winner==="infiltres"&&(s.phase==="result"||s.phase==="end")&&!(s.guess&&s.guess.correct)){var al2=G.alive(s),inf2=al2.filter(function(p){return p.role!=="civil"}).length,civ2=al2.length-inf2;if(civ2>=inf2&&al2.length>2&&s.phase==="result"){s.winner=null}}}

G.act=function(s,id,a,r){
if(a&&a.type==="lgovote"){
if(s.phase!=="clues"&&s.phase!=="choice")return{ok:false};
s.phase="vote";s.votes={};return{ok:true}}
if(a&&a.type==="lvote"){
if(s.phase!=="vote")return{ok:false};
var al=G.alive(s),tg=a.target;
if(!al.some(function(p){return p.id===tg}))return{ok:false};
var other=al.filter(function(q){return q.id!==tg})[0];
al.forEach(function(p){oa.call(G,s,p.id,{type:"vote",target:p.id===tg?other.id:tg},r)});
fixw(s);return{ok:true}}
var res=oa.call(G,s,id,a,r);
fixw(s);
return res};
}
var FN=`function lmob() { return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && window.matchMedia("(pointer: coarse)").matches; } function vLForget(v) { var g = A.game, h = '<div class="h" style="font-size:26px;font-weight:800">Mot oublié ?</div>'; if (A.lf === "pick") { return h + '<div class="muted" style="font-size:14px;margin:4px 0 10px">Qui a oublié son mot ? Cette personne regarde seule, les autres ferment les yeux.</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">' + v.players.filter(function (p) { return p.alive; }).map(function (p) { return '<button data-lf="' + esc(p.id) + '" class="row" style="height:64px;border-radius:18px;padding:0 12px;background:rgba(31,27,46,.86);color:#F4F1EA;font-size:17px;font-weight:700">' + avatar(p, "sm") + '<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(p.name) + "</span></button>"; }).join("") + '</div><button id="lfhide" class="btn dark" style="margin-top:14px">Annuler</button>'; } var p = g.players.filter(function (q) { return q.id === A.lf; })[0] || { name: "?", role: "civil" }, w = p.role === "civil" ? g.pair.civil : p.role === "undercover" ? g.pair.uc : null; return h + '<div class="card" style="margin-top:12px;text-align:center"><div class="muted" style="font-size:14px">Pour <b>' + esc(p.name) + '</b> seulement</div>' + (w ? '<div class="muted" style="font-size:14px;margin-top:10px">Ton mot est</div><div class="h" style="font-size:44px;font-weight:800;color:#C8F25A;word-break:break-word">' + esc(w) + "</div>" : '<div class="h" style="font-size:28px;font-weight:800;margin-top:10px">Tu es Mr. White : tu n’as pas de mot !</div>') + '</div><button id="lfhide" class="btn lime" style="margin-top:14px">J’ai vu, cacher</button>'; } function vLocal() {
var n = A.ln || (A.ln = ["", "", ""]), rows = n.length, cap = rows - 1;
var rc = rows <= 5 ? [1, 0] : rows <= 7 ? [1, 1] : rows <= 9 ? [2, 1] : [3, 1];
var uc = A.ltouched ? A.luc : rc[0], mw = A.ltouched ? A.lmwn : rc[1];
uc = Math.max(0, Math.min(uc, cap)); mw = Math.max(0, Math.min(mw, cap - uc));
if (uc + mw < 1) uc = 1;
A.luc = uc; A.lmwn = mw;
var inputs = n.map(function (x, i) { var cam = lmob() ? '<button data-lcam="' + i + '" class="hov" aria-label="Photo" style="width:48px;height:48px;border-radius:24px;flex:none;background:#2A2540;overflow:hidden;padding:0;font-size:22px">' + (A.lph && A.lph[i] ? '<img src="' + A.lph[i] + '" alt="" style="width:100%;height:100%;object-fit:cover;display:block">' : '📷') + '</button>' : ''; return '<div class="row" style="gap:8px">' + cam + '<input data-ln="' + i + '" maxlength="14" autocomplete="off" placeholder="Joueur ' + (i + 1) + '" value="' + esc(x) + '" style="flex:1;min-width:0;height:52px;border-radius:16px">' + (n.length > 3 ? '<button data-lrm="' + i + '" class="hov" aria-label="Retirer" style="width:44px;height:44px;border-radius:22px;background:#2A2540;color:#F4F1EA;flex:none">✕</button>' : "") + "</div>"; }).join("");
var rg = function (k, label, val, col) { return '<div class="row" style="gap:10px"><span style="flex:1;font-size:17px;font-weight:700">' + label + '</span><button data-lstep="' + k + '|-1" class="hov" aria-label="Moins" style="width:44px;height:44px;border-radius:22px;background:#2A2540;color:#F4F1EA;font-size:24px;font-weight:800;flex:none">−</button><span class="h" style="min-width:34px;text-align:center;color:' + col + ';font-size:28px;font-weight:800">' + val + '</span><button data-lstep="' + k + '|1" class="hov" aria-label="Plus" style="width:44px;height:44px;border-radius:22px;background:#2A2540;color:#F4F1EA;font-size:24px;font-weight:800;flex:none">+</button></div>'; };
var civ = rows - uc - mw, warn = civ <= uc + mw;
return '<div class="rise"><div style="display:flex;align-items:center;gap:12px">' + backBtn("play") + '<div class="h" style="flex:1;font-size:28px;font-weight:800;line-height:1.05">Un seul téléphone</div></div><div class="muted" style="font-size:14px">Passez-vous le téléphone pour découvrir votre mot en secret, puis parlez à voix haute. De 3 à 12 joueurs.</div><div class="card" style="display:flex;flex-direction:column;gap:8px">' + inputs + (rows < 12 ? '<button id="ladd" class="btn dark" style="height:46px;font-size:15px">+ Ajouter un joueur</button>' : "") + '</div><div class="card" style="display:flex;flex-direction:column;gap:12px">' + rg("uc", "Undercover", uc, "#FF6F59") + rg("mw", "Mr. White", mw, "#F4F1EA") + '<div style="font-size:14px;font-weight:700">' + civ + ' civil' + (civ > 1 ? 's' : '') + '</div><div class="muted" style="font-size:13px">Conseillé pour ' + rows + ' joueurs : ' + rc[0] + ' Undercover' + (rc[1] ? ' + ' + rc[1] + ' Mr. White' : '') + '.</div>' + ((uc !== rc[0] || mw !== rc[1]) ? '<button id="lrec" class="btn dark" style="height:42px;font-size:14px">Appliquer le conseil</button>' : '') + (warn ? '<div style="font-size:13px;color:#FF6F59;font-weight:700">⚠️ Autant ou plus d’infiltrés que de civils : partie très déséquilibrée.</div>' : '') + '</div><button id="lstart" class="btn lime">Lancer la partie</button></div>';
}
function vCover(v) {
var m = me(v);
return '<div style="text-align:center;margin-top:20px"><div class="muted" style="font-size:16px">Manche ' + v.round + '</div><div class="h" style="font-size:28px;font-weight:800;margin-top:8px">Passe le téléphone à</div><div style="display:flex;justify-content:center;margin-top:14px">' + avatar(m, "", "") + '</div><div class="h" style="font-size:44px;font-weight:800;color:#C8F25A;line-height:1.05;margin-top:10px;word-break:break-word">' + esc(m.name) + '</div></div><button id="rev" class="btn lime" style="margin-top:28px;height:110px;border-radius:32px;font-size:21px;flex-direction:column"><span style="font-size:40px">?</span>Je suis ' + esc(m.name) + ' : voir mon mot</button><div class="muted" style="text-align:center;margin-top:14px;font-size:14px">Les autres ne regardent pas l’écran !</div>';
}
function vLClues(v) {
if (A.lf) return vLForget(v);
var cur = pl(v, v.currentId), last = v.turn >= v.order.length - 1;
var order = v.order.map(function (id, i) { var p = pl(v, id), done = i < v.turn, now = i === v.turn; return '<div class="row" style="padding:8px 10px;border-radius:16px;background:' + (now ? "rgba(200,242,90,.2)" : "rgba(31,27,46,.86)") + ";" + (now ? "outline:2px solid #C8F25A;" : "") + (done ? "opacity:.55" : "") + '"><span class="h" style="width:22px;color:#A9A3C0;font-weight:800">' + (i + 1) + "</span>" + avatar(p, "sm") + '<span style="flex:1;font-weight:700;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(p.name) + "</span>" + (done ? '<span style="color:#C8F25A;font-weight:800">✓</span>' : now ? '<span class="pill" style="font-size:12px">parle…</span>' : "") + "</div>"; }).join("");
return '<div class="h" style="font-size:26px;font-weight:800">Manche ' + v.round + (v.sub ? " · Tour " + (v.sub + 1) : "") + '</div><div class="muted" style="margin-top:2px;font-size:14px">Un seul mot-indice chacun, à voix haute, dans l’ordre.</div><div class="card pulse" style="margin-top:14px;border:2px solid #C8F25A;text-align:center"><div class="muted" style="font-size:14px">À toi de parler</div><div style="display:flex;justify-content:center;margin-top:8px">' + avatar(cur, "", "") + '</div><div class="h" style="font-size:34px;font-weight:800;color:#C8F25A;margin-top:6px">' + esc(cur.name) + '</div><button id="lnext" class="btn lime" style="margin-top:12px">' + (last ? "J’ai parlé : fin du tour" : "J’ai parlé : suivant ➜") + '</button></div><div style="margin-top:14px;display:flex;flex-direction:column;gap:6px">' + order + '</div><button id="lvotenow" class="btn dark" style="margin-top:14px">🗳️ Passer au vote maintenant</button><button id="lforget" class="btn dark" style="margin-top:10px">🤔 J’ai oublié mon mot</button>';
}
function vLVote(v) {
if (A.lf) return vLForget(v);
var al = v.players.filter(function (p) { return p.alive; }), sel = A.lsel && al.some(function (p) { return p.id === A.lsel; }) ? A.lsel : null;
var grid = '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px">' + al.map(function (p) { var on = sel === p.id; return '<button data-lvote="' + esc(p.id) + '" class="row" style="height:64px;border-radius:18px;padding:0 12px;background:' + (on ? "#FF6F59" : "rgba(31,27,46,.86)") + ";color:" + (on ? "#14121F" : "#F4F1EA") + ';font-size:17px;font-weight:700">' + avatar(p, "sm") + '<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(p.name) + "</span></button>"; }).join("") + "</div>";
var np = al.filter(function (p) { return p.id === sel; })[0];
return '<div class="h" style="font-size:28px;font-weight:800">Qui est l’Undercover ?</div><div class="muted" style="font-size:14px;margin-top:2px">Discutez, puis touchez le joueur que vous éliminez.</div>' + grid + '<button id="lconfirm" class="btn lime" style="margin-top:14px" ' + (np ? "" : "disabled") + ">" + (np ? "Éliminer " + esc(np.name) : "Choisis un joueur") + '</button><button id="lforget" class="btn dark" style="margin-top:10px">🤔 J’ai oublié mon mot</button>';
}
function localWho(g) {
var al = G.alive(g);
if (g.phase === "reveal") { var n = al.filter(function (p) { return !p.ready; })[0]; return n ? n.id : g.hostId; }
if (g.phase === "clues") return g.order[g.turn] || g.hostId;
if (g.phase === "guess" && g.result) return g.result.eliminated;
return g.hostId;
}
function localStart(g) {
var r = G.act(g, g.hostId, { type: "start" });
if (!r || !r.ok) return r;
var ps = g.players.slice(), lc = g.lc || { uc: 1, mw: 0 };
for (var i = ps.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = ps[i]; ps[i] = ps[j]; ps[j] = t; }
ps.forEach(function (p, k) { p.role = k < lc.uc ? "undercover" : k < lc.uc + lc.mw ? "mrwhite" : "civil"; });
return r;
}
function startLocal() {
var rk = []; (A.ln || []).forEach(function (x, i) { x = String(x || "").trim(); if (x) rk.push({ n: x, ph: (A.lph && A.lph[i]) || "" }); }); var names = rk.map(function (o) { return o.n; });
if (names.length < 3) { toast("Il faut au moins 3 joueurs."); return; }
var M = names.length - 1, uc = Math.min(A.luc === undefined ? 1 : A.luc, M), mw = Math.min(A.lmwn || 0, M - uc);
if (uc + mw < 1) { uc = 1; mw = 0; }
if (!A.id0) A.id0 = A.id;
stopAll(); A.local = true; A.solo = true; A.isHost = true; A.code = "LOCAL"; A.err = ""; A.roomName = ""; A.lsel = null;
var g = G.create("LOCAL");
names.forEach(function (nm, i) { G.addPlayer(g, { id: "l" + i, name: nm, avatar: rk[i].ph ? -1 : i % 8, pid: null }); if (rk[i].ph) A.pc["l" + i] = rk[i].ph; else if (A.pc) delete A.pc["l" + i]; }); A.lf = null;
g.hostId = "l0"; g.lc = { uc: uc, mw: mw }; A.game = g;
var r = localStart(g);
if (!r || !r.ok) { toast((r && r.error) || "Impossible de lancer."); stopAll(); return; }
A.screen = "room"; A.view = null; broadcast();
}
function vHome() {`.replace(/\n/g," ");
var GB=`on("solo", startSolo); on("golocal", function () { A.tab = "local"; render(); }); on("lstart", startLocal); on("ladd", function () { (A.ln || (A.ln = [])).push(""); render(); }); on("lnext", function () { act({ type: "clue", word: "🎤" }); }); on("lvotenow", function () { act({ type: "lgovote" }); }); on("lconfirm", function () { if (A.lsel) { var t = A.lsel; A.lsel = null; act({ type: "lvote", target: t }); } }); document.querySelectorAll("[data-ln]").forEach(function (i) { i.addEventListener("input", function () { A.ln[+i.getAttribute("data-ln")] = i.value; }); }); document.querySelectorAll("[data-lrm]").forEach(function (b) { b.addEventListener("click", function () { var ri = +b.getAttribute("data-lrm"); A.ln.splice(ri, 1); if (A.lph) A.lph.splice(ri, 1); render(); }); }); document.querySelectorAll("[data-lcam]").forEach(function (b) { b.addEventListener("click", function () { var i = +b.getAttribute("data-lcam"), f = document.createElement("input"); f.type = "file"; f.accept = "image/*"; f.setAttribute("capture", "user"); f.onchange = function () { var file = f.files && f.files[0]; if (!file) return; var fr = new FileReader(); fr.onload = function () { var im = new Image(); im.onload = function () { var c = document.createElement("canvas"); c.width = c.height = 96; var x = c.getContext("2d"), m = Math.min(im.width, im.height); x.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, 96, 96); (A.lph || (A.lph = []))[i] = c.toDataURL("image/jpeg", 0.72); render(); }; im.src = fr.result; }; fr.readAsDataURL(file); }; f.click(); }); }); on("lforget", function () { A.lf = "pick"; render(); }); on("lfhide", function () { A.lf = null; render(); }); document.querySelectorAll("[data-lf]").forEach(function (b) { b.addEventListener("click", function () { A.lf = b.getAttribute("data-lf"); render(); }); }); on("lrec", function () { A.ltouched = false; render(); }); document.querySelectorAll("[data-lstep]").forEach(function (b) { b.addEventListener("click", function () { var p = b.getAttribute("data-lstep").split("|"), d = +p[1], cap = A.ln.length - 1; A.ltouched = true; if (p[0] === "uc") A.luc = Math.max(0, Math.min(cap - A.lmwn, A.luc + d)); else A.lmwn = Math.max(0, Math.min(cap - A.luc, A.lmwn + d)); if (A.luc + A.lmwn < 1) { if (p[0] === "uc") A.lmwn = 1; else A.luc = 1; } render(); }); }); document.querySelectorAll("[data-lvote]").forEach(function (b) { b.addEventListener("click", function () { A.lsel = b.getAttribute("data-lvote"); render(); }); });`;
var BTN=`'<button id="golocal" class="hov" style="margin-top:14px;width:100%;height:60px;border-radius:20px;background:rgba(31,27,46,.82);color:#F4F1EA;padding:0 16px;display:flex;align-items:center;gap:12px;text-align:left"><span style="font-size:28px">📱</span><span style="flex:1"><span style="display:block;font-size:17px;font-weight:700">Un seul téléphone</span><span class="muted" style="display:block;font-size:13px">Jouez ensemble sur le même écran</span></span></button>' + '<button id="gojoin" class="sh hov"`;
function R(c,a,b){return c.indexOf(a)<0?c:c.replace(a,function(){return b})}
function P3(c){
c=R(c,"function vHome() {",FN);
c=R(c,'<button id="gojoin" class="sh hov"',BTN.slice(1));
c=R(c,'if (A.tab === "create") return vCreate();','if (A.tab === "local") return vLocal(); if (A.tab === "create") return vCreate();');
c=R(c,'on("solo", startSolo);',GB);
c=R(c,"setView(ext(G.viewFor(g, A.id))); if (A.solo) botStep();",'if (A.local) { if (g.phase === "lobby") localStart(g); A.id = localWho(g); } setView(ext(G.viewFor(g, A.id))); if (A.solo) botStep();');
c=R(c,"prev.phase !== v.phase || prev.round !== v.round) { A.revealed = false;","prev.phase !== v.phase || prev.round !== v.round || prev.me !== v.me) { A.revealed = false;");
c=R(c,"function vReveal(v) {","function vReveal(v) { if (A.local && !A.revealed) return vCover(v);");
c=R(c,"html = vVote(v);","html = A.local ? vLVote(v) : vVote(v);");
c=R(c,"html = vClues(v);","html = A.local ? vLClues(v) : vClues(v);");
c=R(c,"clueList(v, v.round) + '</div>' + (host ?","(A.local ? \"\" : clueList(v, v.round)) + '</div>' + (host ?");
c=R(c,"function vBar(v) {","function vBar(v) { if (A.local) return '<button id=\"leave\" class=\"pill\" aria-label=\"Quitter\">Quitter</button>';");
c=R(c,"function kickBtn(v) {","function kickBtn(v) { if (A.local) return \"\";");
c=R(c,"function wordChip(v) {","function wordChip(v) { if (A.local) return \"\";");
c=R(c,"A.solo = false; A.kickPick = false; clearTimeout(botStep.t);","A.solo = false; A.local = false; if (A.id0) A.id = A.id0; A.kickPick = false; clearTimeout(botStep.t);");
return c}
var d=Object.getOwnPropertyDescriptor(window,"__code");
if(d&&d.set){Object.defineProperty(window,"__code",{configurable:true,get:d.get,set:function(f){d.set.call(window,function(c){var o=c;try{c=P3(c)}catch(e){c=o}return f(c)})}})}
})();
