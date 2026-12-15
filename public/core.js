/* Incognito : interface, réseau (PeerJS / WebRTC) et vocal. L'hôte exécute le jeu, les autres reçoivent leur "vue". */
(function () {
"use strict";
try{if(localStorage.getItem("sosie.theme")==="light")document.documentElement.classList.add("light")}catch(e){}
var $st2 = document.createElement("style"); $st2.textContent = "@keyframes deal{from{opacity:0;transform:translateY(22px) scale(.96)}to{opacity:1;transform:none}}\n.dl{animation:deal .5s cubic-bezier(.2,.9,.3,1.2) backwards}\n@keyframes crown{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-5px) rotate(3deg)}}\n.cr{transform-box:fill-box;transform-origin:50% 100%;animation:crown 3s ease-in-out infinite}\n@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}\n.gr{transform-origin:left;animation:grow .9s .2s ease-out both}\n@keyframes dot{0%,100%{opacity:1}50%{opacity:.3}}\n.dot{animation:dot 1.6s infinite}\n@keyframes shine{from{transform:translateX(-130%)}to{transform:translateX(260%)}}\n.sh{position:relative;overflow:hidden}\n.sh::after{content:\"\";position:absolute;top:0;bottom:0;width:35%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.3),transparent);animation:shine 3.4s ease-in-out infinite;pointer-events:none}\n@keyframes pu{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}\n.pu{animation:pu 2.2s ease-in-out infinite}\n@keyframes glow{0%,100%{box-shadow:0 6px 0 #8FB82A,0 0 0 0 rgba(200,242,90,.55)}50%{box-shadow:0 6px 0 #8FB82A,0 0 0 12px rgba(200,242,90,0)}}\n.cta{animation:glow 2.4s ease-in-out infinite}\n@keyframes wob{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}\n.wob{animation:wob 3s ease-in-out infinite}\n.hov{transition:transform .18s,filter .18s}\n.hov:hover{transform:translateY(-2px);filter:brightness(1.08)}\n.tgl{transition:background .2s}.tgl>span{transition:transform .22s cubic-bezier(.3,1.4,.5,1)}\n.rise{display:flex;flex-direction:column;gap:12px}\n.rise>*{animation:deal .5s cubic-bezier(.2,.9,.3,1.2) backwards}\n.rise>*:nth-child(1){animation-delay:.02s}.rise>*:nth-child(2){animation-delay:.08s}.rise>*:nth-child(3){animation-delay:.14s}.rise>*:nth-child(4){animation-delay:.2s}.rise>*:nth-child(5){animation-delay:.26s}.rise>*:nth-child(6){animation-delay:.32s}.rise>*:nth-child(7){animation-delay:.38s}.rise>*:nth-child(8){animation-delay:.44s}.rise>*:nth-child(9){animation-delay:.5s}\nbody{transition:background .3s,color .3s}\n/* ===== thème clair ===== */\nhtml.light,html.light body{background:#EFEAF8;color:#14121F}\nhtml.light #bg{background:radial-gradient(420px 320px at 88% 6%,rgba(255,111,89,.22),transparent 70%),radial-gradient(380px 320px at -5% 48%,rgba(142,124,255,.24),transparent 70%),linear-gradient(180deg,#E6DEFB 0%,#F2EEF9 55%,#F4F1EA 100%)}\nhtml.light #bg svg{opacity:.18}\nhtml.light .tw{background:#8E7CFF}\nhtml.light .blob{opacity:.28}\nhtml.light .card,html.light [style*=\"rgba(31,27,46\"]{background:rgba(255,255,255,.88)!important;box-shadow:0 1px 0 rgba(20,18,31,.06)}\nhtml.light .muted,html.light [style*=\"color:#A9A3C0\"]{color:#6B6585!important}\nhtml.light [style*=\"color:#F4F1EA\"]{color:#14121F!important}\nhtml.light .dark,html.light [style*=\"background:#2A2540\"]:not([style*=\"color:#FFFFFF\"]),html.light [style*=\"background:rgba(42,37,64\"]{background:#E1DBF1!important;color:#14121F!important}\nhtml.light .pill{background:rgba(20,18,31,.08)}\nhtml.light input{background:#fff;border-color:#CFC8E6;color:#14121F}\nhtml.light .bar,html.light nav.nav{background:rgba(244,241,234,.94)}\nhtml.light .sheet{background:#F4F1EA;color:#14121F}\nhtml.light .nav .nb{color:#6B6585}\nhtml.light .nav .nb.on{color:#14121F}\nhtml.light .prog{background:#DCD5EE}\nhtml.light [style*=\"color:#C8F25A\"]:not([style*=\"background:#14121F\"]):not(.nb){color:#4F6B00!important}\nhtml.light .lobbycode{color:#4F6B00!important}\nhtml.light .rb{background:rgba(255,255,255,.9)!important;color:#14121F!important}\nhtml.light [style*=\"border:2px solid #C8F25A\"]{border-color:#6F9300!important}\nhtml.light [style*=\"background:#3A3456\"]{background:#CFC8E6!important}\n.tools{display:none}\n@media(min-width:900px){.tools{display:flex;align-items:center;gap:8px;flex:1;max-width:340px;justify-content:flex-end}.tools .tb{width:44px;height:44px;border-radius:22px;background:rgba(42,37,64,.9);color:#F4F1EA;display:flex;align-items:center;justify-content:center}html.light .tools .tb{background:#E1DBF1;color:#14121F}.rbt{display:none}}"; document.head.appendChild($st2);
document.body.insertAdjacentHTML("afterbegin", "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><defs><symbol id=\"n-snap\" viewBox=\"0 0 24 24\"><path d=\"M12 3.5c-3 0-4.5 2.2-4.5 4.6v2.3c-.6 0-1.6-.2-2.2.2-.5.4-.2.9.4 1.1.7.3 1.6.4 1.6 1-.4 1.6-2 2.8-3.3 3.2-.5.2-.4.8.1 1 .8.3 1.8.3 2.2.7.2.4.1 1 .6 1.2.6.2 1.6-.3 2.7.1 1 .4 1.5 1.8 3.4 1.8s2.4-1.4 3.4-1.8c1.1-.4 2.1.1 2.7-.1.5-.2.4-.8.6-1.2.4-.4 1.4-.4 2.2-.7.5-.2.6-.8.1-1-1.3-.4-2.9-1.6-3.3-3.2 0-.6.9-.7 1.6-1 .6-.2.9-.7.4-1.1-.6-.4-1.6-.2-2.2-.2V8.1C16.5 5.7 15 3.5 12 3.5z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"n-tiktok\" viewBox=\"0 0 24 24\"><path d=\"M14.5 4v10.2a3.7 3.7 0 1 1-3.7-3.7\" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M14.5 4c.3 2.4 1.9 4 4.5 4.2\" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"n-insta\" viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4.6\" stroke=\"currentColor\" stroke-width=\"2.2\" fill=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"3.6\" stroke=\"currentColor\" stroke-width=\"2.2\" fill=\"none\"/><circle cx=\"17\" cy=\"7\" r=\"1.3\" fill=\"currentColor\"/></symbol>\n<symbol id=\"n-yt\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"4\" fill=\"currentColor\"/><path d=\"M10.2 9.2v5.6l4.8-2.8z\" fill=\"#FF3B30\"/></symbol>\n<symbol id=\"n-twitch\" viewBox=\"0 0 24 24\"><path d=\"M5 3.5h15v10.2l-4.2 4.2h-3.6L9.5 20.5v-2.6H5z\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill=\"none\"/><path d=\"M11.2 7.5v4.2M15.6 7.5v4.2\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"n-tg\" viewBox=\"0 0 24 24\"><path d=\"M21 4 3 11l5.5 2L10 19l3-3.5 4.5 3.3z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"n-discord\" viewBox=\"0 0 24 24\"><path d=\"M6.3 6.2C8 5.3 10 5 12 5s4 .3 5.7 1.2c1.5 2.6 2.4 5.4 2.6 8.6-1.1 1-2.6 1.7-4 2.1l-1-1.7c.5-.2 1-.4 1.4-.7-1.2.6-2.7.9-4.7.9s-3.5-.3-4.7-.9c.4.3.9.5 1.4.7l-1 1.7c-1.4-.4-2.9-1.1-4-2.1.2-3.2 1.1-6 2.6-8.6z\" fill=\"currentColor\"/><circle cx=\"9.2\" cy=\"12.2\" r=\"1.5\" fill=\"#5865F2\"/><circle cx=\"14.8\" cy=\"12.2\" r=\"1.5\" fill=\"#5865F2\"/></symbol>\n<symbol id=\"n-x\" viewBox=\"0 0 24 24\"><path d=\"M5 4.5l14 15M19 4.5l-14 15\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"n-wa\" viewBox=\"0 0 24 24\"><path d=\"M12 3.5a8.5 8.5 0 0 0-7.3 12.9L3.5 20.5l4.2-1.1A8.5 8.5 0 1 0 12 3.5z\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill=\"none\"/><path d=\"M9.2 8.2c-.3 3.6 2.9 6.6 6.4 6.6l.9-1.9-1.9-1-.9.9c-1-.4-2-1.4-2.4-2.4l.9-.9-1-1.9z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"n-kick\" viewBox=\"0 0 24 24\"><path d=\"M7 4.5v15M7 12.5l7-8M9.5 11l6.5 8.5\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/></symbol>\n<symbol id=\"n-fb\" viewBox=\"0 0 24 24\"><path d=\"M13.6 20.5v-7.3h2.6l.4-3h-3V8.4c0-.9.3-1.4 1.5-1.4h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8v3h2.6v7.3z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"n-spotify\" viewBox=\"0 0 24 24\"><path d=\"M5.5 9.5c4.2-1.2 8.5-.9 12.5 1.2M6.4 13c3.5-1 6.9-.7 10 1M7.2 16.2c2.8-.8 5.3-.5 7.7.8\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"/></symbol>\n<symbol id=\"n-web\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8.5\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><path d=\"M3.5 12h17M12 3.5c-3 3.4-3 13.6 0 17M12 3.5c3 3.4 3 13.6 0 17\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/></symbol>\n<symbol id=\"i-back\" viewBox=\"0 0 24 24\"><path d=\"M15 5l-7 7 7 7\"/></symbol>\n<symbol id=\"i-chev\" viewBox=\"0 0 24 24\"><path d=\"M9 5l7 7-7 7\"/></symbol>\n<symbol id=\"i-gear\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1\"/></symbol>\n<symbol id=\"i-help\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.5c0-3 5-3 5 0 0 2-2.5 2-2.5 4M12 17v.1\"/></symbol>\n<symbol id=\"i-flag\" viewBox=\"0 0 24 24\"><path d=\"M6 21V4M6 5h11l-2 4 2 4H6\"/></symbol>\n<symbol id=\"i-copy\" viewBox=\"0 0 24 24\"><rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"3\"/><path d=\"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2\"/></symbol>\n<symbol id=\"i-users\" viewBox=\"0 0 24 24\"><circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .7 3.2 2.5 3.5 5.5\"/></symbol>\n<symbol id=\"i-bolt\" viewBox=\"0 0 24 24\"><path d=\"M13 3L5 14h6l-1 7 8-11h-6z\"/></symbol>\n<symbol id=\"i-check\" viewBox=\"0 0 24 24\"><path d=\"M5 12.5l4.5 4.5L19 7\"/></symbol>\n<symbol id=\"i-pencil\" viewBox=\"0 0 24 24\"><path d=\"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3\"/></symbol>\n<symbol id=\"i-eye\" viewBox=\"0 0 24 24\"><path d=\"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></symbol>\n<symbol id=\"i-click\" viewBox=\"0 0 24 24\"><path d=\"M8 3v13l3.2-3 2.3 5 2.4-1-2.3-5H18z\"/></symbol>\n<symbol id=\"i-sparkle\" viewBox=\"0 0 24 24\"><path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/><path d=\"M19 17v4M17 19h4\"/></symbol>\n<symbol id=\"i-block\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M6 6l12 12\"/></symbol>\n<symbol id=\"i-sound\" viewBox=\"0 0 24 24\"><path d=\"M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7\"/></symbol>\n<symbol id=\"i-bell\" viewBox=\"0 0 24 24\"><path d=\"M6 17v-6a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4\"/></symbol>\n<symbol id=\"i-lock\" viewBox=\"0 0 24 24\"><rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"3\"/><path d=\"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5\"/></symbol>\n<symbol id=\"i-plus\" viewBox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"/></symbol>\n<symbol id=\"i-shield\" viewBox=\"0 0 24 24\"><path d=\"M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z\"/><path d=\"M9 12l2.2 2.2L15.5 10\"/></symbol>\n<symbol id=\"i-wand\" viewBox=\"0 0 24 24\"><path d=\"M5 19L15 9M13 7l4 4M17 3v3M15.5 4.5h3M20 8v2M19 9h2\"/></symbol>\n<symbol id=\"i-door\" viewBox=\"0 0 24 24\"><path d=\"M6 21V4h9l3 2v15M3 21h18M12 12.5v.1\"/></symbol></defs></svg>");
var $st = document.createElement("style"); $st.textContent = ".fl1{animation:fl 4.6s ease-in-out infinite}.fl2{animation:fl 5.4s ease-in-out -2s infinite}.bl{transform-box:fill-box;transform-origin:center;animation:bl 5s ease-in-out infinite}@keyframes bl{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}.t0,.t1,.t2{animation:tw 2.6s ease-in-out infinite}.t1{animation-delay:-.9s}.t2{animation-delay:-1.7s}.beam{position:absolute;bottom:0;width:230px;height:78%;background:linear-gradient(180deg,rgba(244,241,234,.22),rgba(244,241,234,0));clip-path:polygon(44% 100%,56% 100%,100% 0,0 0);transform-origin:50% 100%;animation:sway 7s ease-in-out infinite alternate}.beam.l{left:-30px;transform:rotate(-14deg)}.beam.r{right:-30px;transform:rotate(14deg);animation-delay:-3s}@keyframes sway{from{opacity:.55}to{opacity:1}}.nav{justify-content:space-around;gap:0;padding-top:8px}.nav .nb{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:64px;height:52px;background:none;font-size:12px;font-weight:700;color:#A9A3C0}.nav .nb.on{color:#C8F25A}.navbrand{display:none}.rb{position:absolute;top:14px;width:44px;height:44px;border-radius:22px;background:rgba(31,27,46,.82);color:#F4F1EA;display:flex;align-items:center;justify-content:center;z-index:2}@media(min-width:900px){nav.nav{position:fixed;top:0;left:0;right:0;z-index:6;background:rgba(20,18,31,.94);justify-content:center;gap:8px;padding:10px 24px}.nav .navbrand{display:flex;align-items:center;gap:10px;flex:1;max-width:340px;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:22px;font-weight:800}.nav .nb{flex-direction:row;gap:8px;height:44px;min-width:0;padding:0 16px;border-radius:22px;font-size:15px}.nav .nb.on{background:rgba(200,242,90,.14)}body.hm #main{padding-top:84px}.rb{top:78px}#app{max-width:520px}}"; document.head.appendChild($st);
var $bg = document.getElementById("bg"); if ($bg) $bg.insertAdjacentHTML("afterbegin", '<i class="beam l"></i><i class="beam r"></i>');
var G = window.SosieGame;
var $ = function (s) { return document.querySelector(s); };
var ICE = { iceServers: [
{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" },
{ urls: ["turn:openrelay.metered.ca:80", "turn:openrelay.metered.ca:443", "turn:openrelay.metered.ca:443?transport=tcp"], username: "openrelayproject", credential: "openrelayproject" }
] };
var COLORS = ["#C8F25A", "#FF6F59", "#8E7CFF", "#FFD36B", "#29A9EB", "#F4F1EA", "#25D366", "#FF8FC7"];
var MW_LINES = [
"Surprise : tu n'as aucun mot. Force à toi, tu vas en avoir besoin.",
"Tu n'as aucun mot, mais tu as du charisme. Bluffe avec confiance.",
"Souris, hoche la tête et dis « exactement » à tout le monde.",
"Tout le monde sait un truc. Pas toi. Courage.",
"Si on te demande ton mot, réponds « euh »… avec assurance.",
"Tu joues sans filet. On croit en toi. Un peu.",
"L'art de dire « oui, carrément » sans rien savoir. C'est ton moment.",
"Pas de mot, pas de souci. Copie le voisin, mais discrètement."
];
var PORT = ["p-civil", "p-sosie", "p-joker", "p-ghost", "p-oracle", "p-agent", "p-civil", "p-sosie"];
var ROLE_FR = { civil: "Civil", undercover: "Undercover", mrwhite: "Mr. White" };
var A = {
screen: "home", name: load("name") || "", avatar: +(load("avatar") || 0), id: load("id") || uid(), code: "", isHost: false,
game: null, view: null, peer: null, conns: {}, hostConn: null, status: "", err: "", revealed: false, showWord: false, typed: "",
micOk: null, micOn: true, needSound: false, mwLine: "", busy: false, solo: false, kickPick: false, _mh: ""
};
A.fil = "Tous"; A.cr = { name: "", vocal: true, pub: true, age: "15+", max: 8 }; A.roomName = ""; A.max = 12;
A.tab = /room=[A-Za-z]{4}/.test(location.search) ? "online" : "play";
save("id", A.id);
function load(k) { try { return localStorage.getItem("sosie." + k); } catch (e) { return null; } }
function save(k, v) { try { localStorage.setItem("sosie." + k, v); } catch (e) {} }
function uid() { return "u" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function genCode() { var a = "ABCDEFGHJKLMNPQRSTUVWXYZ", s = ""; for (var i = 0; i < 4; i++) s += a[Math.floor(Math.random() * a.length)]; return s; }
function toast(m) { var t = $("#toast"); t.innerHTML = '<div class="toast" role="status">' + esc(m) + "</div>"; clearTimeout(toast._t); toast._t = setTimeout(function () { t.innerHTML = ""; }, 3500); }
/* ================= VOCAL ================= */
var V = { stream: null, ac: null, calls: {}, audios: {}, levels: {}, analysers: {}, timer: null };
function ac() { if (!V.ac) { var C = window.AudioContext || window.webkitAudioContext; if (C) V.ac = new C(); } if (V.ac && V.ac.state === "suspended") V.ac.resume(); return V.ac; }
function silentStream() { var c = ac(); return c.createMediaStreamDestination().stream; }
function initMic() {
ac();
if (V.stream) return Promise.resolve();
if (A.cr && A.cr.vocal === false && A.isHostIntent) { A.micOk = false; V.stream = silentStream(); return Promise.resolve(); }
if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { A.micOk = false; V.stream = silentStream(); return Promise.resolve(); }
return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false }).then(function (s) {
V.stream = s; A.micOk = true; watch("me", s);
}).catch(function () { A.micOk = false; V.stream = silentStream(); });
}
function setMic(on) { A.micOn = on; if (V.stream && A.micOk) V.stream.getAudioTracks().forEach(function (t) { t.enabled = on; }); }
function watch(key, stream) {
var c = ac(); if (!c || !stream.getAudioTracks().length) return;
try { var src = c.createMediaStreamSource(stream), an = c.createAnalyser(); an.fftSize = 256; src.connect(an); V.analysers[key] = { an: an, buf: new Uint8Array(an.frequencyBinCount) }; } catch (e) {}
if (!V.timer) V.timer = setInterval(tickLevels, 160);
}
function tickLevels() {
Object.keys(V.analysers).forEach(function (k) {
var o = V.analysers[k]; o.an.getByteFrequencyData(o.buf); var sum = 0; for (var i = 0; i < o.buf.length; i++) sum += o.buf[i];
var lvl = sum / o.buf.length, was = !!V.levels[k]; V.levels[k] = k === "me" ? (lvl > 14 && A.micOn) : lvl > 14;
if (was !== V.levels[k]) paintSpeaking();
});
}
function paintSpeaking() {
var v = A.view; if (!v) return;
document.querySelectorAll("[data-pid]").forEach(function (el) {
var id = el.getAttribute("data-pid"), p = v.players.filter(function (q) { return q.id === id; })[0], on = false;
if (p) on = id === A.id ? !!V.levels.me : !!V.levels[p.pid];
el.classList.toggle("speaking", on);
});
}
function attachRemote(pid, stream) {
var a = V.audios[pid]; if (!a) { a = document.createElement("audio"); a.autoplay = true; a.setAttribute("playsinline", ""); document.body.appendChild(a); V.audios[pid] = a; }
a.srcObject = stream; var pr = a.play(); if (pr && pr.catch) pr.catch(function () { A.needSound = true; render(); });
watch(pid, stream);
}
function hookCall(call) {
var pid = call.peer; V.calls[pid] = call;
call.on("stream", function (s) { attachRemote(pid, s); });
call.on("close", function () { dropVoice(pid); });
call.on("error", function () { dropVoice(pid); });
setTimeout(function () { if (V.calls[pid] === call && !V.audios[pid]) { try { call.close(); } catch (e) {} dropVoice(pid); } }, 12000);
}
function dropVoice(pid) {
delete V.calls[pid]; delete V.analysers[pid]; delete V.levels[pid];
if (V.audios[pid]) { V.audios[pid].srcObject = null; V.audios[pid].remove(); delete V.audios[pid]; }
paintSpeaking();
}
function syncCalls(v) {
if (!A.peer || !V.stream) return; var mine = A.peer.id;
v.players.forEach(function (p) {
if (p.id === A.id || !p.pid || !p.connected) return;
if (V.calls[p.pid] || !(mine < p.pid)) return;
try { hookCall(A.peer.call(p.pid, V.stream)); } catch (e) {}
});
Object.keys(V.calls).forEach(function (pid) { if (!v.players.some(function (p) { return p.pid === pid && p.connected; })) { try { V.calls[pid].close(); } catch (e) {} dropVoice(pid); } });
}
function stopAll() {
Object.keys(V.calls).forEach(function (k) { try { V.calls[k].close(); } catch (e) {} dropVoice(k); });
if (A.peer) { try { A.peer.destroy(); } catch (e) {} }
A.peer = null; A.conns = {}; A.hostConn = null; A.game = null; A.view = null; A.isHost = false; A.solo = false; A.kickPick = false; clearTimeout(botStep.t);
}
/* ================= RESEAU ================= */
function peerFor(id) { return new window.Peer(id, { config: ICE, debug: 0 }); }
function createRoom() {
if (!ready()) return; A.busy = true; A.err = ""; A.roomName = (A.cr.name || "").trim(); A.max = A.cr.max || 8; A.isHostIntent = true; render();
initMic().then(function () { A.isHostIntent = false; tryHost(0); });
}
function tryHost(n) {
var code = genCode(), peer = peerFor("sosie-" + code);
peer.on("open", function (pid) {
A.peer = peer; A.code = code; A.isHost = true; A.busy = false;
A.game = G.create(code); G.addPlayer(A.game, { id: A.id, name: A.name, avatar: A.avatar, pid: pid });
peer.on("connection", onGuest); peer.on("call", function (call) { call.answer(V.stream); hookCall(call); });
peer.on("disconnected", function () { try { peer.reconnect(); } catch (e) {} });
A.screen = "room"; broadcast();
});
peer.on("error", function (e) {
if (e.type === "unavailable-id" && n < 6) { try { peer.destroy(); } catch (x) {} return tryHost(n + 1); }
if (!A.peer) { A.busy = false; A.err = "Impossible de créer le salon (" + e.type + "). Réessaie."; render(); }
});
}
function onGuest(conn) {
conn.on("data", function (m) {
if (!m || typeof m !== "object") return; var g = A.game; if (!g) return;
if (m.t === "join") {
var id = String(m.id || "").slice(0, 40), ex = G.byId(g, id);
if (ex && ex.kicked) { conn.send({ t: "err", m: "Tu as été exclu de ce salon." }); setTimeout(function () { conn.close(); }, 300); return; }
if (ex) { conn._pid = id; A.conns[id] = conn; G.onReconnect(g, id, String(m.pid || conn.peer)); }
else if (g.phase !== "lobby") { conn.send({ t: "err", m: "La partie a déjà commencé." }); setTimeout(function () { conn.close(); }, 300); return; }
else {
if (g.players.length >= (A.max || 12)) { conn.send({ t: "err", m: "Salon complet (" + (A.max || 12) + " joueurs)." }); setTimeout(function () { conn.close(); }, 300); return; }
var p = G.addPlayer(g, { id: id, name: m.name, avatar: m.avatar, pid: String(m.pid || conn.peer) });
if (!p) { conn.send({ t: "err", m: "Salon complet (12 joueurs)." }); setTimeout(function () { conn.close(); }, 300); return; }
conn._pid = id; A.conns[id] = conn;
}
broadcast();
} else if (m.t === "act" && conn._pid) {
var r = G.act(g, conn._pid, m.a || {}); if (r && r.error) conn.send({ t: "toast", m: r.error }); broadcast();
}
});
conn.on("close", function () { if (conn._pid && A.game) { delete A.conns[conn._pid]; G.onDisconnect(A.game, conn._pid); broadcast(); } });
}
function ext(v) { v.rname = A.roomName || ""; v.rmax = A.max || 12; return v; }
function broadcast() {
var g = A.game; if (!g) return;
g.players.forEach(function (p) { if (p.id === A.id) return; var c = A.conns[p.id]; if (c && c.open) { try { c.send({ t: "view", v: ext(G.viewFor(g, p.id)) }); } catch (e) {} } });
setView(ext(G.viewFor(g, A.id))); if (A.solo) botStep();
}
function joinRoom(code) {
if (!ready()) return; code = String(code || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4);
if (code.length !== 4) { A.err = "Le code a 4 lettres."; return render(); }
A.busy = true; A.err = ""; render();
initMic().then(function () {
var peer = peerFor(undefined), done = false;
var fail = function (m) { if (done) return; done = true; A.busy = false; A.err = m; try { peer.destroy(); } catch (e) {} A.peer = null; render(); };
var to = setTimeout(function () { fail("Salon introuvable ou injoignable."); }, 15000);
peer.on("error", function (e) { clearTimeout(to); fail(e.type === "peer-unavailable" ? "Salon introuvable. Vérifie le code." : "Connexion impossible (" + e.type + ")."); });
peer.on("call", function (call) { call.answer(V.stream); hookCall(call); });
peer.on("open", function (pid) {
A.peer = peer; var conn = peer.connect("sosie-" + code, { reliable: true });
conn.on("open", function () {
clearTimeout(to); done = true; A.hostConn = conn; A.code = code; A.busy = false;
conn.send({ t: "join", id: A.id, name: A.name, avatar: A.avatar, pid: pid });
});
conn.on("data", function (m) {
if (!m) return;
if (m.t === "view") { if (A.screen !== "room") A.screen = "room"; setView(m.v); }
else if (m.t === "err") { A.err = m.m; stopAll(); A.screen = "home"; render(); }
else if (m.t === "toast") toast(m.m);
});
conn.on("close", function () { if (A.screen === "room") { stopAll(); A.screen = "home"; A.err = "Le salon a été fermé."; render(); } });
});
});
}
function act(a) { if (A.isHost) { var r = G.act(A.game, A.id, a); if (r && r.error) toast(r.error); broadcast(); } else if (A.hostConn && A.hostConn.open) A.hostConn.send({ t: "act", a: a }); }
function setView(v) {
var prev = A.view;
if (v.kicked) { stopAll(); A.screen = "home"; A.err = "Tu as été exclu du salon par vote."; return render(); }
A.view = v; transitions(prev, v);
if (!prev || prev.phase !== v.phase || prev.round !== v.round) { A.revealed = false; A.showWord = false; A.typed = ""; if (v.phase === "reveal") A.mwLine = MW_LINES[Math.floor(Math.random() * MW_LINES.length)]; }
syncCalls(v); render(); paintSpeaking();
}
function ready() { if (!A.name.trim()) { A.err = "Choisis un pseudo."; render(); return false; } if (!window.Peer) { A.err = "Connexion indisponible. Recharge la page."; render(); return false; } save("name", A.name.trim()); return true; }
/* ================= VUES ================= */
function avatar(p, cls, extra) {
return '<div class="av ' + (cls || "") + (p.alive === false ? " dead" : "") + '" data-pid="' + esc(p.id) + '" style="background:' + COLORS[p.avatar % COLORS.length] + '"' + (extra || "") + '><svg viewBox="0 0 100 100" aria-hidden="true"><g clip-path="url(#cc)"><use href="#' + PORT[p.avatar % PORT.length] + '"/></g></svg></div>';
}
function icon(n, s) { return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
function svgi(p) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; }
function pl(v, id) { return v.players.filter(function (p) { return p.id === id; })[0] || { name: "?", avatar: 0, id: id }; }
function me(v) { return pl(v, A.id); }
var FACES = '<svg width="340" height="262" viewBox="0 0 390 300" style="display:block;margin:0 auto;flex:none" role="img" aria-label="Deux cartes presque identiques, un infiltré caché"><path class="t0" d="M52 36v14M45 43h14" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round"/><path class="t1" d="M338 24v10M333 29h10" stroke="#C8F25A" stroke-width="3" stroke-linecap="round"/><path class="t2" d="M350 250v12M344 256h12" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="190" r="4" fill="#FF6F59"/><circle cx="372" cy="160" r="3" fill="#C8F25A"/><circle cx="210" cy="14" r="3" fill="#F4F1EA"/><g class="fl2"><path d="M20 100c0-15 24-15 24 0c0 11-12 11-12 24" stroke="#FF6F59" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="32" cy="138" r="3.6" fill="#FF6F59"/></g><g class="fl1"><path d="M348 200c0-13 21-13 21 0c0 10-10 10-10 21" stroke="#C8F25A" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="359" cy="233" r="3.4" fill="#C8F25A"/></g><g class="fl2"><g transform="rotate(11 275 115)"><rect x="190" y="30" width="170" height="170" rx="46" fill="#FF6F59"/><circle class="bl" cx="255" cy="108" r="12" fill="#14121F"/><circle class="bl" cx="310" cy="102" r="12" fill="#14121F"/><path d="M246 150q30 16 66-6" stroke="#14121F" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M296 80l26-8" stroke="#14121F" stroke-width="8" stroke-linecap="round"/></g></g><g class="fl1"><g transform="rotate(-8 135 165)"><rect x="40" y="70" width="190" height="190" rx="50" fill="#C8F25A"/><circle class="bl" cx="105" cy="150" r="13" fill="#14121F"/><circle class="bl" cx="165" cy="150" r="13" fill="#14121F"/><path d="M92 196q43 30 86 0" stroke="#14121F" stroke-width="12" stroke-linecap="round" fill="none"/></g></g></svg>';
function vHome() {
var q = (location.search.match(/room=([A-Za-z]{4})/) || [])[1] || "";
if (A.err) A.tab = "online";
if (A.tab === "online") return vOnline();
if (A.tab === "create") return vCreate();
if (A.tab === "rank") return vRank();
if (A.tab === "champ") return vChamp();
if (A.tab === "profile") return vProfile();
return '<button id="help" class="rb" aria-label="Règles du jeu" style="left:16px">' + svgi('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/>') + '</button><button data-theme="1" class="rb rbt" aria-label="Thème clair ou sombre" style="right:16px">' + themeIco() + '</button><div style="min-height:100%;display:flex;flex-direction:column;align-items:center;padding-top:34px">' + FACES +
'<div class="h" style="font-size:50px;font-weight:800;letter-spacing:-1.5px;line-height:1;margin-top:-4px">INCOGNITO</div>' +
'<div style="margin-top:12px;background:#C8F25A;color:#14121F;border-radius:12px;padding:5px 12px;font-size:14px;font-weight:700;letter-spacing:.5px">LE JEU UNDERCOVER EN LIGNE</div>' +
'<div style="font-size:16px;color:#A9A3C0;margin-top:8px;text-align:center">Même mot pour tous. Sauf un.</div>' +
'<div style="flex:1;min-height:18px"></div>' +
'<button id="goform" class="h btn lime cta hov" style="height:74px;border-radius:24px;flex-direction:column;gap:0"><span style="font-size:26px;font-weight:800;line-height:1.1">Jouer</span><span style="font-family:Figtree,system-ui,sans-serif;font-size:14px;font-weight:600">Crée un salon et invite tes amis</span></button>' +
'<button id="gojoin" class="sh hov" style="margin-top:14px;width:100%;height:68px;border-radius:22px;background:#8E7CFF;color:#14121F;padding:0 16px;display:flex;align-items:center;gap:12px;text-align:left;box-shadow:0 5px 0 #6757D6"><span style="width:44px;height:44px;border-radius:22px;background:#14121F;color:#C8F25A;display:flex;align-items:center;justify-content:center;flex:none">' + icon("mic", 22) + '</span><span style="flex:1;min-width:0"><span class="h" style="display:block;font-size:20px;font-weight:800;line-height:1.1">Jouer en vocal</span><span style="display:block;font-size:13px;font-weight:600">Rejoins un salon avec un code</span></span></button>' +
'<button id="gorank" class="hov" style="width:100%;margin-top:14px;border-radius:20px;background:rgba(31,27,46,.82);color:#F4F1EA;padding:10px 16px;display:flex;align-items:center;gap:14px;text-align:left"><svg width="48" height="48" viewBox="0 0 100 100" aria-hidden="true"><g clip-path="url(#cc)"><circle cx="50" cy="50" r="50" fill="#14121F"/><use href="#p-agent"/></g></svg><span style="flex:1"><span style="display:block;font-size:13px;color:#A9A3C0">Joueur du mois</span><span style="display:block;font-size:18px;font-weight:700">Place à prendre</span></span><span style="font-size:14px;color:#C8F25A;font-weight:700">Voir</span></button></div>';
}
/* ===== pages (comme la maquette) ===== */
var NETS = [["snap", "Snapchat", "#FFFC00", "#14121F"], ["tiktok", "TikTok", "#F4F1EA", "#14121F"], ["insta", "Instagram", "linear-gradient(135deg,#FF8A5B,#C13584 60%,#5851DB)", "#FFFFFF"], ["yt", "YouTube", "#FF3B30", "#FFFFFF"], ["twitch", "Twitch", "#9146FF", "#FFFFFF"], ["tg", "Telegram", "#29A9EB", "#FFFFFF"], ["discord", "Discord", "#5865F2", "#FFFFFF"], ["x", "X", "#2A2540", "#FFFFFF"], ["wa", "WhatsApp", "#25D366", "#14121F"], ["kick", "Kick", "#53FC18", "#14121F"], ["fb", "Facebook", "#1877F2", "#FFFFFF"], ["spotify", "Spotify", "#1DB954", "#14121F"], ["web", "Site web", "#C8F25A", "#14121F"]];
function net(id) { return NETS.filter(function (n) { return n[0] === id; })[0]; }
function chip(id, size, rad) {
var n = net(id), ic = Math.round(size * 0.58);
return '<span style="width:' + size + "px;height:" + size + "px;border-radius:" + (rad === undefined ? size / 2 : rad) + "px;flex:none;display:flex;align-items:center;justify-content:center;background:" + n[2] + ";color:" + n[3] + '"><svg width="' + ic + '" height="' + ic + '" viewBox="0 0 24 24" aria-hidden="true"><use href="#n-' + id + '"/></svg></span>';
}
function face(sym, color, size) { return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 100 100" aria-hidden="true" style="flex:none"><g clip-path="url(#cc)"><circle cx="50" cy="50" r="50" fill="' + color + '"/><use href="#p-' + sym + '"/></g></svg>'; }
function themeIco() {
return document.documentElement.classList.contains("light")
? svgi('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>')
: svgi('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>');
}
function setTheme(l) { document.documentElement.classList.toggle("light", l); save("theme", l ? "light" : "dark"); var m = document.querySelector("meta[name=theme-color]"); if (m) m.setAttribute("content", l ? "#EFEAF8" : "#14121F"); }
function backBtn(to) { return '<button data-go="' + to + '" aria-label="Retour" class="hov" style="width:48px;height:48px;border-radius:24px;background:#2A2540;color:#F4F1EA;display:flex;align-items:center;justify-content:center;flex:none">' + icon("back", 22) + "</button>"; }
function tgl(on) { return '<span class="tgl" style="width:48px;height:28px;border-radius:14px;display:flex;align-items:center;padding:3px;flex:none;background:' + (on ? "#C8F25A" : "#3A3456") + '"><span style="width:22px;height:22px;border-radius:11px;background:' + (on ? "#14121F" : "#F4F1EA") + ";transform:translateX(" + (on ? 20 : 0) + 'px)"></span></span>'; }
function opt(label, on, attr) { return "<button " + attr + ' style="flex:1;height:48px;border-radius:14px;font-size:15px;font-weight:700;background:' + (on ? "#C8F25A" : "#2A2540") + ";color:" + (on ? "#14121F" : "#F4F1EA") + '">' + label + "</button>"; }
var ROOMS = [["Soirée chill", "Lina.exe", "joker", "#8E7CFF", "5/8", ["Chill", "15+"]], ["Cerveaux en feu", "Kaizen", "oracle", "#A9A3C0", "7/10", ["Compétitif", "15+"]], ["Les insomniaques", "Zélie", "ghost", "#C8F25A", "3/8", ["Chill", "18+"]], ["Débutants bienvenus", "Sam_07", "civil", "#FF6F59", "4/6", ["Chill", "15+"]]];
var FIL = ["Tous", "Chill", "Compétitif", "18+"];
var HANDLES = { snap: "@noaplay", tiktok: "@noaplay", insta: "@noa.play", yt: "NoaPlay", twitch: "twitch.tv/noaplay", tg: "t.me/noaplay", discord: "noaplay", x: "@noaplay", wa: "Rejoindre le groupe" };
var BOARD = [["2", "Lina.exe", "288", "#FF6F59"], ["3", "Kaizen", "251", "#A9A3C0"], ["4", "MrBlanc_", "233", "#F4F1EA"], ["5", "Zélie", "219", "#C8F25A"]];
function myLinks() { try { return JSON.parse(load("links") || "{}"); } catch (e) { return {}; } }
function avPicker() {
return '<div class="row" style="margin-top:12px;flex-wrap:wrap;gap:8px;justify-content:center">' + COLORS.map(function (c, i) { var U = window.__incUser, need = i >= 8 ? [2, 3, 4, 5, 6, 8, 10, 12][i - 8] : 0, lk = need > 0 && !(U && (U.plus || (+U.level || 1) >= need)); return '<button aria-label="Avatar ' + (i + 1) + (lk ? " (verrouillé, niveau " + need + ")" : "") + '" data-av="' + i + '" ' + (lk ? 'disabled data-lk="1" title="Niveau ' + need + '" ' : "") + 'class="av ' + (A.avatar === i ? "sel" : "") + '" style="background:' + c + (lk ? ";opacity:.45;position:relative" : "") + '"><svg viewBox="0 0 100 100" aria-hidden="true"><g clip-path="url(#cc)"><use href="#' + PORT[i % PORT.length] + '"/></g></svg>' + (lk ? '<span aria-hidden="true" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px">🔒</span>' : "") + '</button>'; }).join("") + "</div>";
}
function vOnline() {
var q = (location.search.match(/room=([A-Za-z]{4})/) || [])[1] || "", needName = !A.name.trim();
var who = needName
? '<div class="card"><label for="name" class="muted" style="display:block;font-size:14px;font-weight:700">Ton pseudo</label><input id="name" maxlength="14" autocomplete="off" placeholder="TonPseudo" value="' + esc(A.name) + '" style="margin-top:6px">' + avPicker() + "</div>"
: '<button data-go="profile" class="hov" style="display:flex;align-items:center;gap:10px;width:100%;text-align:left;border-radius:18px;padding:8px 12px;background:rgba(31,27,46,.82)">' + avatar({ id: "me", avatar: A.avatar }, "sm") + '<span style="flex:1;font-size:16px;font-weight:700">' + esc(A.name) + '</span><span class="muted" style="font-size:13px">Modifier</span></button>';
var chips = FIL.map(function (f) { var on = A.fil === f; return '<button data-fil="' + f + '" aria-pressed="' + on + '" style="height:40px;padding:0 14px;border-radius:12px;font-size:14px;font-weight:700;background:' + (on ? "#C8F25A" : "#2A2540") + ";color:" + (on ? "#14121F" : "#F4F1EA") + '">' + f + "</button>"; }).join("");
var rooms = ROOMS.filter(function (r) { return A.fil === "Tous" || r[5].indexOf(A.fil) >= 0; }).map(function (r, i) {
return '<div class="hov" style="border-radius:20px;background:rgba(31,27,46,.82);padding:12px;display:flex;align-items:center;gap:12px"><span style="display:block;width:46px;height:46px;border-radius:23px;outline:3px solid #C8F25A;outline-offset:2px;animation:spk 1.3s ease-out ' + (-(i % 4) * 0.3) + 's infinite;flex:none">' + face(r[2], r[3], 46) + '</span><span style="flex:1;min-width:0"><span style="display:block;font-size:17px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(r[0]) + '</span><span style="display:flex;align-items:center;gap:6px;margin-top:3px;font-size:12px;color:#A9A3C0"><span class="eq" style="height:12px"><i style="height:12px"></i><i style="height:12px"></i><i style="height:12px"></i></span>' + esc(r[1]) + " · " + r[4] + " · " + r[5].join(" · ") + '</span></span><button data-room="1" class="h" style="height:44px;padding:0 16px;border-radius:14px;background:#C8F25A;color:#14121F;font-size:16px;font-weight:800;flex:none">Entrer</button></div>';
}).join("");
return '<div class="rise">' +
'<div style="display:flex;align-items:center;justify-content:space-between"><div class="h" style="font-size:32px;font-weight:800">En ligne</div><div style="display:flex;align-items:center;gap:6px;background:rgba(31,27,46,.82);border-radius:12px;padding:6px 10px;font-size:13px;font-weight:700"><span class="dot" style="width:8px;height:8px;border-radius:4px;background:#C8F25A"></span>Vocal</div></div>' +
'<div style="margin-top:-8px;font-size:15px;color:#A9A3C0;line-height:1.4">Parle en vocal avec d\'autres joueurs et trouve ta prochaine équipe.</div>' +
(A.err ? '<div role="alert" style="background:rgba(255,111,89,.18);color:#FF9C8C;border-radius:14px;padding:10px 12px;font-size:14px;font-weight:700">' + esc(A.err) + "</div>" : "") +
who +
'<button id="quick" class="sh hov" ' + (A.busy ? "disabled" : "") + ' style="width:100%;border-radius:24px;background:#8E7CFF;color:#14121F;padding:14px 16px;display:flex;align-items:center;gap:14px;text-align:left;box-shadow:0 6px 0 #6757D6"><span style="width:52px;height:52px;border-radius:26px;background:#14121F;color:#C8F25A;display:flex;align-items:center;justify-content:center;flex:none">' + icon("bolt", 26) + '</span><span style="flex:1"><span class="h" style="display:block;font-size:24px;font-weight:800;line-height:1.1">' + (A.busy ? "Connexion…" : "Partie rapide") + '</span><span style="display:block;font-size:14px;font-weight:600">On te place dans un salon vocal ouvert</span></span></button>' +
'<button id="gocreate" class="hov" style="width:100%;height:56px;border-radius:18px;background:#C8F25A;color:#14121F;font-size:17px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px">' + icon("plus", 20) + "Créer un salon</button>" +
'<div style="display:flex;gap:8px"><input id="code" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="Code du salon" aria-label="Code du salon" style="min-width:0;flex:1;height:56px;border-radius:18px;text-transform:uppercase;font-weight:700" value="' + esc(q.toUpperCase()) + '"><button id="join" class="h hov" ' + (A.busy ? "disabled" : "") + ' style="height:56px;padding:0 20px;border-radius:18px;background:#2A2540;color:#C8F25A;font-size:17px;font-weight:800;flex:none">Entrer</button></div>' +
'<div style="margin-top:6px;font-size:20px;font-weight:700">Salons ouverts</div>' +
'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:-6px">' + chips + "</div>" +
'<div style="display:flex;flex-direction:column;gap:8px">' + rooms + "</div>" +
'<div class="muted" style="font-size:12px;text-align:center;margin-top:-2px">Exemples de salons. Les vrais salons publics arrivent bientôt.</div>' +
'<div style="border-radius:18px;background:rgba(31,27,46,.82);padding:12px 14px;display:flex;gap:10px;font-size:13px;color:#A9A3C0;line-height:1.4"><span style="color:#C8F25A;flex:none">' + icon("shield", 22) + "</span><span>Salons 15+ et 18+ séparés. Garde tes infos perso pour toi : pas d'adresse, pas de numéro. Tu peux couper ou signaler un joueur à tout moment.</span></div>" +
"" +
"</div>";
}
function vCreate() {
var c = A.cr;
return '<div class="rise">' +
'<div style="display:flex;align-items:center;gap:12px">' + backBtn("online") + '<div class="h" style="flex:1;font-size:28px;font-weight:800;line-height:1.05">Créer un salon</div></div>' +
(A.err ? '<div role="alert" style="background:rgba(255,111,89,.18);color:#FF9C8C;border-radius:14px;padding:10px 12px;font-size:14px;font-weight:700">' + esc(A.err) + "</div>" : "") +
'<div><label for="rname" style="display:block;font-size:14px;font-weight:700;color:#A9A3C0">Nom du salon</label><input id="rname" maxlength="24" placeholder="Ex. : Soirée chill" value="' + esc(c.name) + '" style="margin-top:6px"></div>' +
'<div style="border-radius:20px;background:rgba(31,27,46,.82);padding:4px 14px"><button id="crvocal" aria-pressed="' + c.vocal + '" style="width:100%;min-height:60px;background:transparent;color:#F4F1EA;display:flex;align-items:center;gap:12px;text-align:left"><span style="color:#C8F25A;flex:none">' + icon("mic", 24) + '</span><span style="flex:1"><span style="display:block;font-size:16px;font-weight:700">Vocal activé</span><span style="display:block;font-size:13px;color:#A9A3C0">Parle pendant la partie</span></span>' + tgl(c.vocal) + "</button></div>" +
'<div><div style="font-size:14px;font-weight:700;color:#A9A3C0">Visibilité</div><div style="margin-top:6px;display:flex;gap:8px">' + opt("Public", c.pub, 'data-vis="1"') + opt("Privé", !c.pub, 'data-vis="0"') + "</div></div>" +
'<div><div style="font-size:14px;font-weight:700;color:#A9A3C0">Âge minimum</div><div style="margin-top:6px;display:flex;gap:8px">' + opt("15+", c.age === "15+", 'data-age="15+"') + opt("18+", c.age === "18+", 'data-age="18+"') + "</div></div>" +
'<div style="border-radius:20px;background:rgba(31,27,46,.82);padding:12px 16px;display:flex;align-items:center;justify-content:space-between"><div><div style="font-size:14px;color:#A9A3C0">Joueurs maximum</div><div class="h" style="font-size:28px;font-weight:800">' + c.max + '</div></div><div style="display:flex;gap:8px"><button id="rminus" aria-label="Moins" class="h hov" style="width:48px;height:48px;border-radius:16px;background:#2A2540;color:#F4F1EA;font-size:26px;font-weight:800">−</button><button id="rplus" aria-label="Plus" class="h hov" style="width:48px;height:48px;border-radius:16px;background:#2A2540;color:#F4F1EA;font-size:26px;font-weight:800">+</button></div></div>' +
'<div class="muted" style="font-size:13px;line-height:1.4">Le créateur du salon peut exclure un joueur. Tout le monde peut couper le micro d\'un autre joueur pour soi.</div>' +
'<button id="crgo" class="h btn lime cta" ' + (A.busy ? "disabled" : "") + ' style="height:64px;font-size:22px">' + (A.busy ? "Connexion…" : "Créer et inviter") + "</button>" +
"</div>";
}
function vRank() {
var icons = ["snap", "tiktok", "insta"].map(function (id) { return '<button aria-label="' + net(id)[1] + '" class="hov" style="border:0;border-radius:14px;width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;background:' + net(id)[2] + ";color:" + net(id)[3] + '"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><use href="#n-' + id + '"/></svg></button>'; }).join("");
var rows = BOARD.map(function (b) { return '<div class="hov" style="height:52px;border-radius:16px;background:rgba(31,27,46,.82);padding:0 14px;display:flex;align-items:center;gap:12px"><span class="h" style="width:26px;font-size:18px;font-weight:800;color:#A9A3C0">' + b[0] + "</span>" + face("civil", b[3], 36) + '<span style="flex:1;font-size:17px;font-weight:700">' + esc(b[1]) + '</span><span style="font-size:15px;color:#C8F25A;font-weight:700">' + b[2] + " pts</span></div>"; }).join("");
return '<div class="rise">' +
'<div style="display:flex;align-items:baseline;justify-content:space-between"><div class="h" style="font-size:32px;font-weight:800">Classement</div><div style="font-size:14px;color:#A9A3C0">Saison décembre</div></div>' +
'<div class="sh" style="border-radius:28px;background:#C8F25A;color:#14121F;padding:18px"><div style="font-size:13px;font-weight:700;letter-spacing:1px">JOUEUR DU MOIS</div><div style="margin-top:10px;display:flex;align-items:center;gap:14px">' + face("agent", "#14121F", 72) + '<span><span class="h" style="display:block;font-size:28px;font-weight:800;line-height:1">NoaPlay</span><span style="display:block;font-size:14px;margin-top:4px">312 pts · 58 % de victoires</span></span></div><div style="margin-top:14px;display:flex;gap:8px">' + icons + '<button data-go="champ" class="h hov" style="flex:1;height:44px;border-radius:14px;background:#14121F;color:#C8F25A;font-size:17px;font-weight:800">Voir sa page</button></div></div>' +
'<div style="display:flex;flex-direction:column;gap:6px">' + rows + "</div>" +
'<div style="font-size:13px;color:#A9A3C0;text-align:center;line-height:1.4">Exemple de classement. Il sera basé sur les parties publiques à 5 joueurs minimum.</div>' +
"</div>";
}
function vChamp() {
var ids = ["snap", "tiktok", "insta", "yt", "twitch", "tg", "discord", "x", "wa"];
var links = ids.map(function (id) { return '<button class="hov" style="min-height:64px;border-radius:18px;background:rgba(31,27,46,.82);color:#F4F1EA;padding:8px 10px;display:flex;align-items:center;gap:10px;text-align:left">' + chip(id, 42) + '<span style="min-width:0"><span style="display:block;font-size:15px;font-weight:700">' + net(id)[1] + '</span><span style="display:block;font-size:12px;color:#A9A3C0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + HANDLES[id] + "</span></span></button>"; }).join("");
var stat = function (n, l) { return '<div style="background:rgba(31,27,46,.82);border-radius:18px;padding:12px;text-align:center"><div class="h" style="font-size:28px;font-weight:800">' + n + '</div><div style="font-size:12px;color:#A9A3C0">' + l + "</div></div>"; };
var old = function (sym, col, n, m) { return '<div class="hov" style="background:rgba(31,27,46,.82);border-radius:18px;padding:12px;text-align:center;display:flex;flex-direction:column;align-items:center">' + face(sym, col, 48) + '<div style="font-size:15px;font-weight:700;margin-top:4px">' + n + '</div><div style="font-size:12px;color:#A9A3C0">' + m + "</div></div>"; };
return '<div class="rise">' +
'<div style="display:flex;align-items:center;gap:12px">' + backBtn("rank") + '<div style="flex:1;font-size:15px;font-weight:700;color:#A9A3C0">Joueur du mois · Décembre</div></div>' +
'<div style="display:flex;flex-direction:column;align-items:center;text-align:center"><svg width="150" height="176" viewBox="0 0 150 176" role="img" aria-label="Photo de profil du joueur du mois, couronne au-dessus"><g class="cr"><path d="M48 30l-6-24 20 14 13-18 13 18 20-14-6 24z" fill="#FFD36B"/></g><circle class="pu" style="transform-origin:75px 100px" cx="75" cy="100" r="68" fill="none" stroke="#C8F25A" stroke-width="5"/><svg x="13" y="38" width="124" height="124" viewBox="0 0 100 100"><g clip-path="url(#cc)"><circle cx="50" cy="50" r="50" fill="#14121F"/><use href="#p-agent"/></g></svg></svg>' +
'<div class="h" style="font-size:38px;font-weight:800;line-height:1.05;margin-top:4px">NoaPlay</div><div style="margin-top:8px;font-size:17px;line-height:1.4;max-width:300px">« Je repère le sosie dès le premier indice. »</div><div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><span style="background:#C8F25A;color:#14121F;border-radius:12px;padding:6px 12px;font-size:14px;font-weight:700">312 pts</span><span style="background:rgba(42,37,64,.9);border-radius:12px;padding:6px 12px;font-size:14px;font-weight:700">Saison décembre 2026</span></div></div>' +
'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">' + stat(41, "Parties") + stat(24, "Victoires") + stat(6, "Série en cours") + "</div>" +
'<div class="h" style="margin-top:6px;font-size:24px;font-weight:800">Retrouve-moi</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:-6px">' + links + "</div>" +
'<div class="h" style="margin-top:6px;font-size:24px;font-weight:800">Anciens champions</div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:-6px">' + old("joker", "#FF6F59", "Lina.exe", "Novembre") + old("oracle", "#8E7CFF", "Kaizen", "Octobre") + old("ghost", "#C8F25A", "Zélie", "Septembre") + "</div>" +
'<div style="font-size:12px;color:#A9A3C0;text-align:center;line-height:1.4">Exemple de page. Photo, phrase et liens seront vérifiés par l\'équipe avant publication.</div>' +
"</div>";
}
function vProfile() {
var L = myLinks(), ids = Object.keys(L).filter(function (k) { return net(k) && L[k]; });
var rows = ids.map(function (id) { return '<div class="hov" style="height:56px;border-radius:16px;background:rgba(31,27,46,.82);padding:0 14px;display:flex;align-items:center;gap:12px">' + chip(id, 38) + '<span style="flex:1;font-size:16px;font-weight:700">' + net(id)[1] + '</span><span style="font-size:14px;color:#A9A3C0;max-width:42%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(L[id]) + "</span></div>"; }).join("");
var stat = function (l, n, s) { return '<div style="background:rgba(31,27,46,.82);border-radius:18px;padding:12px"><div style="font-size:12px;color:#A9A3C0">' + l + '</div><div class="h" style="font-size:' + (s || 28) + 'px;font-weight:800;line-height:1.3">' + n + "</div></div>"; };
return '<div class="rise">' +
'<div style="display:flex;align-items:center;justify-content:space-between"><div class="h" style="font-size:32px;font-weight:800">Profil</div><button data-theme="1" aria-label="Thème clair ou sombre" class="hov" style="width:48px;height:48px;border-radius:24px;background:#2A2540;color:#F4F1EA;display:flex;align-items:center;justify-content:center">' + themeIco() + "</button></div>" +
'<div style="display:flex;align-items:center;gap:14px">' + avatar({ id: "me", avatar: A.avatar }, "") + '<span style="flex:1;min-width:0"><span class="h" style="display:block;font-size:28px;font-weight:800;line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(A.name || "Joueur") + '</span><span style="display:block;font-size:14px;color:#A9A3C0;margin-top:4px">Niveau 1 · Recrue</span></span></div>' +
'<div class="card"><label for="name" class="muted" style="display:block;font-size:14px;font-weight:700">Ton pseudo</label><input id="name" maxlength="14" autocomplete="off" placeholder="TonPseudo" value="' + esc(A.name) + '" style="margin-top:6px">' + avPicker() + "</div>" +
'<button data-go="champ" class="sh hov" style="width:100%;border-radius:22px;background:#C8F25A;color:#14121F;padding:14px 16px;display:flex;align-items:center;gap:12px;text-align:left;box-shadow:0 5px 0 #8FB82A"><svg class="pu" width="40" height="40" viewBox="0 0 150 80" aria-hidden="true"><path d="M20 70l-8-56 36 28 27-38 27 38 36-28-8 56z" fill="#14121F"/></svg><span style="flex:1"><span class="h" style="display:block;font-size:20px;font-weight:800;line-height:1.1">Deviens joueur du mois</span><span style="display:block;font-size:14px;font-weight:600">Gagne des parties, vois une page champion</span></span><span style="flex:none">' + icon("chev", 22) + "</span></button>" +
'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">' + stat("Parties", 0) + stat("Victoires", 0) + stat("Rôle préféré", "—", 18) + "</div>" +
'<div style="font-size:18px;font-weight:700">Tes liens</div><div style="display:flex;flex-direction:column;gap:8px;margin-top:-6px">' + rows +
'<button id="editlinks" class="hov" style="height:52px;border-radius:16px;background:transparent;border:2px dashed #3A3456;color:#C8F25A;font-size:16px;font-weight:700">' + (ids.length ? "Modifier mes liens" : "Ajouter mes liens (Snapchat, TikTok…)") + "</button></div>" +
'<button id="plus" class="hov" style="width:100%;height:56px;border-radius:18px;background:#2A2540;color:#F4F1EA;padding:0 16px;display:flex;align-items:center;gap:12px;font-size:17px;font-weight:700;text-align:left"><span style="color:#8E7CFF">' + icon("sparkle", 24) + '</span><span style="flex:1">Incognito+ et boutique</span>' + icon("chev", 22) + "</button>" +
"</div>";
}
function vNav() {
var T = [["play", "Jouer", '<path d="M7 4l13 8-13 8z"/>'], ["online", "En ligne", '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'], ["rank", "Classement", '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>'], ["profile", "Profil", '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>']];
var cur = A.tab === "create" ? "online" : A.tab === "champ" ? "rank" : (A.tab || "play");
return '<nav class="bar nav" aria-label="Navigation"><span class="navbrand"><img src="/logo.webp" width="36" height="36" alt="" style="border-radius:10px">INCOGNITO</span>' + T.map(function (t) { var on = cur === t[0]; return '<button class="nb' + (on ? " on" : "") + '" data-tab="' + t[0] + '" aria-label="' + t[1] + '"' + (on ? ' aria-current="page"' : "") + '><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + t[2] + "</svg>" + t[1] + "</button>"; }).join("") + '<span class="tools"><button class="tb" data-theme="1" aria-label="Thème clair ou sombre">' + themeIco() + "</button></span></nav>";
}
function playerCell(v, p) {
var tags = (p.id === v.hostId ? '<span class="pill" style="font-size:11px;padding:2px 7px">hôte</span>' : "") + (!p.connected ? '<span class="pill" style="font-size:11px;padding:2px 7px;color:#FFD36B">absent</span>' : "");
return '<div class="pl">' + avatar(p, "", "") + '<div class="n">' + esc(p.name) + (p.id === A.id ? " (toi)" : "") + "</div>" + tags + "</div>";
}
function vLobby(v) {
var host = v.me === v.hostId, n = v.players.length;
var link = location.origin + "/?room=" + v.code;
return '<div class="muted" style="text-align:center;font-size:14px;font-weight:700">' + (v.rname ? esc(v.rname) + " · " : "") + 'Code du salon</div><div class="h lobbycode" style="text-align:center;font-size:64px;font-weight:800;letter-spacing:10px;line-height:1.1;color:#C8F25A">' + esc(v.code) + "</div>" +
'<button id="share" class="btn dark" style="height:52px;font-size:17px;margin-top:6px">' + icon("share", 20) + "Inviter des amis</button>" +
'<div class="muted" style="font-size:12px;text-align:center;margin-top:6px;word-break:break-all">' + esc(link) + "</div>" +
"" +
'<div class="card" style="margin-top:14px"><div class="row" style="margin-bottom:12px;font-size:14px;font-weight:700"><span class="eq"><i></i><i></i><i></i></span><span style="flex:1">Vocal en direct</span><span class="muted">' + n + " / " + (v.rmax || 12) + "</span></div><div class=\"grid3\">" + v.players.map(function (p) { return playerCell(v, p); }).join("") + "</div></div>" +
(host ? '<button id="mw" class="card" style="width:100%;margin-top:12px;display:flex;align-items:center;gap:12px;text-align:left" aria-pressed="' + (v.settings.mrwhite ? "true" : "false") + '"><span style="flex:1"><span style="display:block;font-size:16px;font-weight:700">Mr. White</span><span class="muted" style="display:block;font-size:13px">' + (v.canMrWhite ? "Un joueur sans mot qui bluffe (dès 4 joueurs)" : "Actif dès 4 joueurs") + '</span></span><span style="width:48px;height:28px;border-radius:14px;padding:3px;background:' + (v.settings.mrwhite ? "#C8F25A" : "#3A3456") + ';display:flex"><span style="width:22px;height:22px;border-radius:11px;background:' + (v.settings.mrwhite ? "#14121F" : "#F4F1EA") + ";margin-left:" + (v.settings.mrwhite ? 20 : 0) + 'px"></span></span></button>' : "") +
(host ? '<button id="start" class="btn lime" style="margin-top:16px" ' + (n < 3 ? "disabled" : "") + ">" + (n < 3 ? "Il faut 3 joueurs minimum" : "Lancer la partie") + "</button>" : '<div class="card muted" style="margin-top:16px;text-align:center">En attente du lancement par ' + esc(pl(v, v.hostId).name) + "…</div>");
}
function vReveal(v) {
var m = me(v), role = v.myRole, mw = role === "mrwhite";
if (!A.revealed) return '<div class="h" style="text-align:center;font-size:30px;font-weight:800;margin-top:30px">Manche ' + v.round + '</div><div class="muted" style="text-align:center;margin-top:6px">Chacun regarde son écran en secret.</div><button id="rev" class="btn lime" style="margin-top:40px;height:200px;border-radius:32px;font-size:28px;flex-direction:column"><span style="font-size:64px">?</span>Touche pour voir ton mot</button>';
var waiting = v.players.filter(function (p) { return p.alive && p.connected && !p.ready; }).length;
var card = mw
? '<div class="flip" style="border-radius:32px;background:#F4F1EA;color:#14121F;padding:26px 22px 28px;text-align:center;box-shadow:0 10px 0 rgba(0,0,0,.35)"><svg width="130" height="130" viewBox="0 0 100 100" aria-hidden="true"><g clip-path="url(#cc)"><circle cx="50" cy="50" r="50" fill="#14121F"/><use href="#p-mrwhite"/></g></svg><div style="font-size:15px;font-weight:700;letter-spacing:1px;margin-top:8px">MR. WHITE</div><div class="h shake" style="font-size:40px;font-weight:800;line-height:1.02;margin-top:10px">T\'ES<br>MR. WHITE&nbsp;!</div><div style="margin-top:12px;font-size:19px;font-weight:700;line-height:1.3">' + esc(A.mwLine) + '</div><div style="margin-top:12px;font-size:14px;line-height:1.35">Pas de mot. Écoute les indices et bluffe. Si on t\'élimine, devine le mot des civils pour gagner.</div></div>'
: '<div class="flip" style="border-radius:32px;background:#C8F25A;color:#14121F;padding:30px 22px 32px;text-align:center;box-shadow:0 10px 0 rgba(0,0,0,.35)">' + roleArt("p-civil", 110) + '<div style="font-size:15px;font-weight:700;letter-spacing:1px;margin-top:6px">TON MOT</div><div class="h" style="font-size:46px;font-weight:800;line-height:1.05;margin-top:12px;word-break:break-word">' + esc(v.myWord) + '</div><div style="font-size:15px;margin-top:16px;line-height:1.4">Donne un indice qui prouve que tu as ce mot, sans le dire.<br>Attention : un joueur a un mot très proche.</div></div>';
return '<div class="muted" style="text-align:center;font-size:18px">' + esc(m.name) + ', ton rôle</div><div style="margin-top:16px">' + card + "</div>" +
(m.ready ? '<div class="card muted" style="margin-top:18px;text-align:center">En attente de ' + waiting + " joueur" + (waiting > 1 ? "s" : "") + "…</div>" : '<button id="ok" class="btn dark" style="margin-top:20px;background:#F4F1EA;color:#14121F">' + (mw ? "Compris, je bluffe" : "J'ai vu, je suis prêt") + "</button>");
}
function clueList(v, round) {
return v.clues.filter(function (c) { return c.round === round; }).map(function (c) { var p = pl(v, c.id); return '<div class="row card" style="padding:8px 12px">' + avatar(p, "sm") + '<span style="flex:1;font-weight:700">' + esc(p.name) + '</span><span class="h" style="font-size:20px;font-weight:800;color:#C8F25A">' + esc(c.word) + "</span></div>"; }).join("");
}
function wordChip(v) {
if (v.myRole === "mrwhite") return '<span class="pill">Tu n\'as pas de mot</span>';
return '<button id="word" class="pill" style="color:#F4F1EA">' + (A.showWord ? "Mon mot : <b style=\"color:#C8F25A\">" + esc(v.myWord) + "</b>" : "Voir mon mot") + "</button>";
}
function vClues(v) {
var cur = pl(v, v.currentId), mine = v.currentId === A.id, host = v.me === v.hostId;
var order = v.order.map(function (id, i) { var p = pl(v, id), done = i < v.turn, now = i === v.turn, c = v.clues.filter(function (x) { return x.id === id && x.round === v.round; })[0];
return '<div class="row" style="padding:8px 10px;border-radius:16px;background:' + (now ? "rgba(200,242,90,.2)" : "rgba(31,27,46,.86)") + ";" + (now ? "outline:2px solid #C8F25A" : "") + '"><span class="h" style="width:22px;color:#A9A3C0;font-weight:800">' + (i + 1) + "</span>" + avatar(p, "sm") + '<span style="flex:1;font-weight:700;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(p.name) + '</span><span class="h" style="font-size:19px;font-weight:800;color:#C8F25A">' + (c ? esc(c.word) : now ? '<span class="pill" style="font-size:12px">parle…</span>' : "") + "</span></div>"; }).join("");
return '<div class="row"><div class="h" style="flex:1;font-size:26px;font-weight:800">Manche ' + v.round + '</div>' + wordChip(v) + "</div>" +
'<div class="muted" style="margin-top:2px;font-size:14px">Un seul mot-indice chacun, à tour de rôle.</div>' +
(mine ? '<div class="card pulse" style="margin-top:14px;border:2px solid #C8F25A"><div class="h" style="font-size:22px;font-weight:800">À toi de parler !</div><div class="muted" style="font-size:14px;margin:2px 0 10px">Dis ton indice à voix haute et écris-le pour les autres.</div><input id="clue" maxlength="20" autocomplete="off" autocapitalize="none" placeholder="Ton indice (un mot)" value="' + esc(A.typed) + '"><button id="send" class="btn lime" style="margin-top:10px">Envoyer l\'indice</button></div>'
: '<div class="card" style="margin-top:14px;text-align:center"><span class="h" style="font-size:20px;font-weight:800">' + esc(cur.name) + '</span><div class="muted" style="font-size:14px">réfléchit à son indice…</div></div>') +
'<div style="margin-top:14px;display:flex;flex-direction:column;gap:6px">' + order + "</div>" +
(host && !mine ? '<button id="skip" class="btn dark" style="height:46px;font-size:15px;margin-top:12px">Passer ' + esc(cur.name) + " (absent)</button>" : "") + kickBtn(v);
}
function vVote(v) {
var m = me(v), cands = v.players.filter(function (p) { return p.alive && p.id !== A.id; });
var need = v.players.filter(function (p) { return p.alive && p.connected; }).length;
var grid = m.alive ? '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px">' + cands.map(function (p) { var on = v.myVote === p.id; return '<button data-vote="' + esc(p.id) + '" class="row" style="height:64px;border-radius:18px;padding:0 12px;background:' + (on ? "#FF6F59" : "rgba(31,27,46,.86)") + ";color:" + (on ? "#14121F" : "#F4F1EA") + ';font-size:17px;font-weight:700">' + avatar(p, "sm") + '<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(p.name) + "</span></button>"; }).join("") + "</div>" : '<div class="card muted" style="margin-top:12px">Tu es éliminé : tu regardes la suite.</div>';
var rounds = ""; for (var r = v.round; r >= 1; r--) { var l = clueList(v, r); if (l) rounds += '<div class="muted" style="font-size:13px;font-weight:700;margin:12px 0 6px">Manche ' + r + '</div><div style="display:flex;flex-direction:column;gap:6px">' + l + "</div>"; }
return '<div class="row"><div class="h" style="flex:1;font-size:28px;font-weight:800">Qui est l\'Undercover ?</div>' + wordChip(v) + '</div><div class="muted" style="font-size:14px;margin-top:2px">Discutez en vocal, puis votez.</div>' + progress(v.voted.length, need, "ont voté") + (v.myVote ? '<div class="card pop" style="margin-top:10px;background:rgba(200,242,90,.16);color:#C8F25A;font-weight:700">✓ Vote enregistré. Tu peux encore changer.</div>' : "") + grid + kickBtn(v) + rounds;
}
function vGuess(v) {
var mwp = pl(v, v.result.eliminated), mine = v.result.eliminated === A.id;
return '<div class="h" style="font-size:30px;font-weight:800;text-align:center;margin-top:20px">' + esc(mwp.name) + " était Mr. White !</div>" +
(mine ? '<div class="card" style="margin-top:18px;border:2px solid #C8F25A"><div class="h" style="font-size:22px;font-weight:800">Dernière chance</div><div class="muted" style="font-size:14px;margin:2px 0 10px">Devine le mot des civils pour gagner seul.</div><input id="gword" maxlength="30" autocomplete="off" placeholder="Le mot des civils" value="' + esc(A.typed) + '"><button id="gsend" class="btn lime" style="margin-top:10px">Valider</button></div>' : '<div class="card muted" style="margin-top:18px;text-align:center">' + esc(mwp.name) + " tente de deviner le mot des civils…</div>");
}
function vResult(v) {
var r = v.result, host = v.me === v.hostId, body;
if (r.tie) body = '<div class="h" style="font-size:34px;font-weight:800;text-align:center">Égalité !</div><div class="muted" style="text-align:center;margin-top:6px">Personne n\'est éliminé. Nouvelle manche d\'indices.</div>';
else { var p = pl(v, r.eliminated); body = '<div style="display:flex;justify-content:center">' + roleArt(r.role === "mrwhite" ? "p-mrwhite" : r.role === "undercover" ? "p-sosie" : "p-civil", 130) + '</div><div class="h" style="font-size:32px;font-weight:800;text-align:center;margin-top:10px">' + esc(p.name) + (r.kicked ? " est exclu du salon" : " est éliminé") + '</div><div style="text-align:center;margin-top:6px"><span class="pill" style="font-size:16px;background:' + (r.role === "civil" ? "#C8F25A" : "#FF6F59") + ';color:#14121F">C\'était : ' + ROLE_FR[r.role] + "</span></div>"; }
if (v.guess) body += '<div class="card" style="margin-top:14px;text-align:center">Mr. White a proposé « <b>' + esc(v.guess.word) + "</b> » : " + (v.guess.correct ? '<b style="color:#C8F25A">bonne réponse !</b>' : "raté.") + "</div>";
return '<div style="margin-top:24px">' + body + "</div>" + (host ? '<button id="next" class="btn lime" style="margin-top:24px">' + (v.winner ? "Voir le résultat final" : "Manche suivante") + "</button>" : '<div class="card muted" style="margin-top:24px;text-align:center">' + esc(pl(v, v.hostId).name) + " passe à la suite…</div>");
}
function vEnd(v) {
var w = v.winner, host = v.me === v.hostId;
var title = w === "civils" ? "Les civils gagnent !" : w === "mrwhite" ? "Mr. White gagne seul !" : "Les infiltrés gagnent !";
var rows = v.players.map(function (p) { return '<div class="row card" style="padding:8px 12px">' + avatar(Object.assign({}, p, { alive: true }), "sm") + '<span style="flex:1;font-weight:700">' + esc(p.name) + '</span><span class="pill" style="background:' + (p.role === "civil" ? "#C8F25A" : "#FF6F59") + ';color:#14121F">' + ROLE_FR[p.role] + "</span></div>"; }).join("");
return roleArt(w === "civils" ? "p-civil" : w === "mrwhite" ? "p-mrwhite" : "p-sosie", 120) + '<div class="h float" style="font-size:38px;font-weight:800;text-align:center;line-height:1.05;margin-top:12px">' + title + '</div><div class="row" style="margin-top:16px"><div class="card" style="flex:1"><div class="muted" style="font-size:12px">Mot des civils</div><div class="h" style="font-size:22px;font-weight:800">' + esc(v.pair.civil) + '</div></div><div class="card" style="flex:1;background:#FF6F59;color:#14121F"><div style="font-size:12px;font-weight:700">Mot de l\'Undercover</div><div class="h" style="font-size:22px;font-weight:800">' + esc(v.pair.uc) + '</div></div></div><div style="margin-top:12px;display:flex;flex-direction:column;gap:6px">' + rows + "</div>" +
(host ? '<button id="again" class="btn lime" style="margin-top:16px">Rejouer</button>' : '<div class="card muted" style="margin-top:16px;text-align:center">L\'hôte peut relancer une partie.</div>') + '<button id="leave" class="btn dark" style="margin-top:10px;height:52px;font-size:17px">Quitter le salon</button>';
}
function vBar(v) {
var strip = v.players.filter(function (p) { return p.connected; }).slice(0, 8).map(function (p) { return avatar(p, "sm"); }).join("");
return '<button id="mic" class="mic ' + (A.micOn && A.micOk !== false ? "on" : "off") + '" aria-pressed="' + A.micOn + '" aria-label="Micro">' + icon(A.micOn && A.micOk !== false ? "mic" : "micoff", 28) + '</button><div class="row" style="flex:1;gap:6px;overflow:hidden;min-width:0;padding:4px">' + strip + "</div>" +
(A.needSound ? '<button id="snd" class="pill" style="background:#FFD36B;color:#14121F">Activer le son</button>' : "") + '<button id="leave" class="pill" aria-label="Quitter le salon">Quitter</button>';
}
function render() {
var main = $("#main"), bar = $("#bar"), v = A.view, html = "", focusId = null, pos = 0;
var ae = document.activeElement; if (ae && ae.tagName === "INPUT" && ae.id) { focusId = ae.id; pos = ae.selectionStart; if (ae.id === "clue" || ae.id === "gword") A.typed = ae.value; }
var keep = main.dataset.k, key = A.screen + ":" + (v ? v.phase + ":" + v.round : "");
if (A.screen === "home" || !v) { html = vHome(); }
else {
if (v.phase === "lobby") html = vLobby(v); else if (v.phase === "reveal") html = vReveal(v); else if (v.phase === "clues") html = vClues(v);
else if (v.phase === "vote") html = vVote(v); else if (v.phase === "guess") html = vGuess(v); else if (v.phase === "result") html = vResult(v); else if (v.phase === "end") html = vEnd(v);
}
document.body.classList.toggle("hm", A.screen === "home");
main.innerHTML = html; main.style.animation = keep === key ? "none" : ""; main.dataset.k = key;
bar.innerHTML = A.screen === "room" && v ? '<div class="bar">' + vBar(v) + "</div>" : A.screen === "home" ? vNav() : "";
if (focusId) { var el = document.getElementById(focusId); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} } }
var mh = A.screen === "room" && v ? vModal(v) : "", same = mh === A._mh; A._mh = mh; $("#modal").innerHTML = mh;
if (same) $("#modal").querySelectorAll(".sheet,.modal").forEach(function (e) { e.style.animation = "none"; });
bind(); paintSpeaking();
}
function closeSheet() { var o = document.getElementById("sh"); if (o) o.innerHTML = ""; }
function sheet(html) {
var o = document.getElementById("sh"); if (!o) { o = document.createElement("div"); o.id = "sh"; document.body.appendChild(o); }
o.innerHTML = '<div class="modal" role="dialog" id="shm"><div class="sheet">' + html + '<button id="shx" class="btn dark" style="margin-top:12px;height:50px;font-size:17px">Fermer</button></div></div>';
document.getElementById("shx").addEventListener("click", closeSheet);
document.getElementById("shm").addEventListener("click", function (e) { if (e.target === this) closeSheet(); });
}
function bind() {
var g = function (id) { return document.getElementById(id); }, on = function (id, f) { var e = g(id); if (e) e.addEventListener("click", f); };
var nm = g("name"); if (nm) nm.addEventListener("input", function () { A.name = nm.value; save("name", A.name.trim()); });
document.querySelectorAll("[data-av]").forEach(function (b) { b.addEventListener("click", function () { A.avatar = +b.getAttribute("data-av"); save("avatar", A.avatar); render(); }); });
on("help", function () { sheet("<div class=\"h\" style=\"font-size:26px;font-weight:800\">Règles du jeu</div><div style=\"margin-top:10px;font-size:15px;line-height:1.5\">Tous les joueurs ont le même mot, sauf l'Undercover qui a un mot très proche, et Mr. White qui n'en a pas.<br><br>À tour de rôle, chacun donne un seul indice sans dire son mot. Puis on vote pour éliminer un suspect.<br><br>Les civils gagnent s'ils éliminent tous les infiltrés. Les infiltrés gagnent s'ils survivent jusqu'à égalité. Mr. White éliminé peut tenter de deviner le mot des civils.</div>"); });
document.querySelectorAll("[data-theme]").forEach(function (b) { b.addEventListener("click", function () { setTheme(!document.documentElement.classList.contains("light")); render(); }); });
document.querySelectorAll("[data-go]").forEach(function (b) { b.addEventListener("click", function () { A.tab = b.getAttribute("data-go"); A.err = ""; render(); var m = document.getElementById("main"); if (m) m.scrollTop = 0; }); });
document.querySelectorAll("[data-fil]").forEach(function (b) { b.addEventListener("click", function () { A.fil = b.getAttribute("data-fil"); render(); }); });
document.querySelectorAll("[data-room]").forEach(function (b) { b.addEventListener("click", function () { toast("Exemple de salon. Les salons publics arrivent bientôt : crée le tien !"); }); });
document.querySelectorAll("[data-vis]").forEach(function (b) { b.addEventListener("click", function () { A.cr.pub = b.getAttribute("data-vis") === "1"; render(); }); });
document.querySelectorAll("[data-age]").forEach(function (b) { b.addEventListener("click", function () { A.cr.age = b.getAttribute("data-age"); render(); }); });
var rn = g("rname"); if (rn) rn.addEventListener("input", function () { A.cr.name = rn.value; });
on("crvocal", function () { A.cr.vocal = !A.cr.vocal; render(); });
on("rminus", function () { A.cr.max = Math.max(4, A.cr.max - 1); render(); }); on("rplus", function () { A.cr.max = Math.min(12, A.cr.max + 1); render(); });
on("crgo", createRoom);
on("quick", function () { A.cr.vocal = true; A.cr.name = ""; A.cr.max = 8; createRoom(); });
on("gocreate", function () { A.tab = "create"; A.err = ""; render(); var m = document.getElementById("main"); if (m) m.scrollTop = 0; });
on("plus", function () { sheet('<div class="h" style="font-size:26px;font-weight:800">Incognito+</div><div class="muted" style="margin-top:8px;font-size:15px;line-height:1.5">Tous les rôles restent gratuits. Bientôt : pseudo coloré, cadres d\'avatar, badges et thèmes pour te démarquer.</div>'); });
on("editlinks", function () {
var L = myLinks(), ids = ["snap", "tiktok", "insta", "yt", "twitch", "tg", "discord", "x", "wa"];
sheet('<div class="h" style="font-size:26px;font-weight:800">Tes liens</div><div class="muted" style="font-size:14px;margin-top:4px">Pseudo ou lien pour chaque réseau. Laisse vide pour ne pas l\'afficher.</div><div style="max-height:46vh;overflow-y:auto;margin-top:10px;display:flex;flex-direction:column;gap:8px">' + ids.map(function (id) { return '<div class="row">' + chip(id, 42) + '<input data-lk="' + id + '" maxlength="60" autocomplete="off" placeholder="' + net(id)[1] + '" value="' + esc(L[id] || "") + '" style="height:46px"></div>'; }).join("") + '</div><button id="lksave" class="btn lime" style="margin-top:12px;height:52px;font-size:18px">Enregistrer</button>');
var sv = document.getElementById("lksave"); if (sv) sv.addEventListener("click", function () { var o = {}; document.querySelectorAll("[data-lk]").forEach(function (i) { if (i.value.trim()) o[i.getAttribute("data-lk")] = i.value.trim(); }); save("links", JSON.stringify(o)); closeSheet(); render(); toast("Liens enregistrés"); });
});
on("goform", function () { A.tab = "online"; render(); }); on("gojoin", function () { A.tab = "online"; render(); var c = g("code"); if (c) c.focus(); }); on("gorank", function () { A.tab = "rank"; render(); });
document.querySelectorAll("[data-tab]").forEach(function (b) { b.addEventListener("click", function () { A.tab = b.getAttribute("data-tab"); A.err = ""; render(); }); });
on("create", createRoom); on("join", function () { joinRoom(g("code").value); });
var cd = g("code"); if (cd) cd.addEventListener("keydown", function (e) { if (e.key === "Enter") joinRoom(cd.value); });
on("share", function () { var url = location.origin + "/?room=" + A.view.code, txt = "Rejoins-moi sur Incognito (Undercover en vocal) ! Code : " + A.view.code; if (navigator.share) navigator.share({ title: "Incognito", text: txt, url: url }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast("Lien copié"); }); });
on("mw", function () { act({ type: "settings", mrwhite: !A.view.settings.mrwhite }); });
on("start", function () { act({ type: "start" }); }); on("again", function () { act({ type: "start" }); });
on("rev", function () { A.revealed = true; render(); }); on("ok", function () { act({ type: "ready" }); });
on("word", function () { A.showWord = !A.showWord; render(); });
var send = function () { var i = g("clue"); if (i && i.value.trim()) { A.typed = ""; act({ type: "clue", word: i.value }); } };
on("send", send); var ci = g("clue"); if (ci) ci.addEventListener("keydown", function (e) { if (e.key === "Enter") send(); });
on("skip", function () { act({ type: "skip" }); });
document.querySelectorAll("[data-vote]").forEach(function (b) { b.addEventListener("click", function () { act({ type: "vote", target: b.getAttribute("data-vote") }); }); });
var gs = function () { var i = g("gword"); if (i && i.value.trim()) { A.typed = ""; act({ type: "guess", word: i.value }); } };
on("gsend", gs); var gi = g("gword"); if (gi) gi.addEventListener("keydown", function (e) { if (e.key === "Enter") gs(); });
on("next", function () { act({ type: "next" }); });
on("mic", function () { if (A.micOk === false) { toast("Micro indisponible : autorise-le dans ton navigateur puis recharge."); return; } setMic(!A.micOn); render(); });
on("snd", function () { Object.keys(V.audios).forEach(function (k) { V.audios[k].play(); }); ac(); A.needSound = false; render(); });
on("leave", function () { stopAll(); A.screen = "home"; A.err = ""; render(); });
on("solo", startSolo);
on("kickopen", function () { A.kickPick = true; render(); });
on("kickcancel", function () { A.kickPick = false; render(); });
document.querySelectorAll("[data-kick]").forEach(function (b) { b.addEventListener("click", function () { A.kickPick = false; act({ type: "kickstart", target: b.getAttribute("data-kick") }); render(); }); });
on("kickyes", function () { act({ type: "kickvote", yes: true }); });
on("kickno", function () { act({ type: "kickvote", yes: false }); });
}
/* ===== extras : visuels, exclusion par vote, mode test ===== */
var BOT_WORDS = ["rond", "chaud", "souvent", "bon", "grand", "rapide", "doux", "plaisir", "rouge", "ancien", "fête", "simple", "léger", "classique"];
var BALLOT = '<svg width="190" height="190" viewBox="0 0 120 120" aria-hidden="true"><rect x="22" y="48" width="76" height="60" rx="10" fill="#8E7CFF"/><rect x="34" y="42" width="52" height="10" rx="5" fill="#14121F"/><g class="paper"><rect x="46" y="6" width="28" height="36" rx="4" fill="#F4F1EA" transform="rotate(-8 60 24)"/><path d="M52 16h16M52 23h16M52 30h10" stroke="#14121F" stroke-width="2.5" stroke-linecap="round"/></g><rect x="22" y="60" width="76" height="48" rx="10" fill="#8E7CFF"/><path d="M48 86l8 8 18-18" stroke="#C8F25A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
function roleArt(sym, size) {
return '<div class="pop" style="width:' + size + 'px;height:' + size + 'px;margin:0 auto"><svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" aria-hidden="true"><g clip-path="url(#cc)"><circle cx="50" cy="50" r="50" fill="#14121F" opacity=".14"/><use href="#' + sym + '"/></g></svg></div>';
}
function progress(n, m, label) {
return '<div class="prog" style="margin-top:10px"><b style="width:' + (m ? Math.round(n / m * 100) : 0) + '%"></b></div><div class="muted" style="font-size:12px;margin-top:4px">' + n + " / " + m + (label ? " " + label : "") + "</div>";
}
function kickBtn(v) {
var m = me(v); if (!m.alive || v.kick || v.kicksLeft <= 0) return "";
return '<button id="kickopen" class="btn dark" style="height:46px;font-size:15px;margin-top:12px">🚫 Voter pour exclure un joueur (' + v.kicksLeft + " restante" + (v.kicksLeft > 1 ? "s" : "") + ")</button>";
}
function vModal(v) {
var m = me(v);
if (v.kick) {
var k = v.kick, t = pl(v, k.target), by = pl(v, k.by), isT = k.target === A.id, act2 = "";
if (isT) act2 = '<div class="card muted" style="text-align:center;margin-top:12px">Un vote pour t\'exclure est en cours…</div>';
else if (!m.alive) act2 = '<div class="card muted" style="text-align:center;margin-top:12px">Les joueurs encore en jeu votent…</div>';
else if (k.mine === undefined) act2 = '<div class="row" style="margin-top:14px"><button id="kickyes" class="btn coral" style="height:54px">Exclure</button><button id="kickno" class="btn dark" style="height:54px">Garder</button></div>';
else act2 = '<div class="card muted" style="text-align:center;margin-top:12px">Ton vote : <b>' + (k.mine ? "Exclure" : "Garder") + "</b>. En attente des autres…</div>";
return '<div class="modal" role="alertdialog"><div class="sheet"><div style="display:flex;justify-content:center">' + avatar(t, "") + '</div><div class="h" style="font-size:26px;font-weight:800;text-align:center;margin-top:8px">Exclure ' + esc(t.name) + ' ?</div><div class="muted" style="text-align:center;font-size:14px;margin:4px 0 0">Proposé par ' + esc(by.name) + ". Il faut la majorité.</div>" + progress(k.yes, k.need, "pour exclure") + act2 + "</div></div>";
}
if (A.kickPick) {
var list = v.players.filter(function (p) { return p.alive && p.id !== A.id && p.id !== v.hostId; }).map(function (p) { return '<button data-kick="' + esc(p.id) + '" class="row card" style="width:100%;margin-top:8px;font-size:17px;font-weight:700">' + avatar(p, "sm") + esc(p.name) + "</button>"; }).join("");
return '<div class="modal"><div class="sheet"><div class="h" style="font-size:24px;font-weight:800">Exclure qui ?</div><div class="muted" style="font-size:14px;margin-top:2px">À utiliser si quelqu\'un fait le bazar. Tous les joueurs votent. ' + v.kicksLeft + " exclusion(s) restante(s) pour cette partie.</div>" + (list || '<div class="muted" style="margin-top:10px">Personne à exclure.</div>') + '<button id="kickcancel" class="btn dark" style="height:50px;font-size:17px;margin-top:12px">Annuler</button></div></div>';
}
return "";
}
function vib(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
function transitions(prev, v) {
if (!prev) return;
if (v.phase === "vote" && prev.phase !== "vote") { showOv('<div class="ovb">' + BALLOT + '<div class="h t">C\'EST L\'HEURE DU VOTE !</div><div class="muted" style="font-size:18px">Qui est l\'Undercover ?</div></div>', 2600); vib(200); }
if (v.phase === "vote" && prev.phase === "vote" && v.voted.length > prev.voted.length) {
var nid = v.voted.filter(function (x) { return prev.voted.indexOf(x) < 0; })[0];
if (nid) votePop(pl(v, nid), v.voted.length, v.players.filter(function (p) { return p.alive && p.connected; }).length);
}
if (v.phase === "end" && prev.phase !== "end") { confetti(); vib([100, 60, 100]); }
if (v.phase === "result" && prev.phase !== "result") vib(150);
if (!prev.kick && v.kick) vib(200);
if (prev.kick && !v.kick) { var kp = v.players.filter(function (p) { return p.id === prev.kick.target; })[0]; toast(kp && kp.kicked ? kp.name + " a été exclu du salon." : "Exclusion refusée."); }
}
function showOv(html, ms) { var o = $("#ov"); o.innerHTML = '<div class="ov" role="alert">' + html + "</div>"; clearTimeout(showOv.t); showOv.t = setTimeout(function () { o.innerHTML = ""; }, ms || 2400); }
function votePop(p, n, m) {
var el = document.createElement("div"); el.className = "vpop"; el.innerHTML = avatar(p, "sm") + "<b>" + esc(p.name) + '</b> a voté <span class="pill" style="background:#14121F;color:#C8F25A">' + n + "/" + m + "</span>";
$("#pops").appendChild(el); setTimeout(function () { el.remove(); }, 2300);
}
function confetti() {
var fx = $("#fx"), h = "";
for (var i = 0; i < 70; i++) h += '<i style="left:' + Math.random() * 100 + "%;background:" + COLORS[i % COLORS.length] + ";animation-delay:" + (Math.random() * 0.9).toFixed(2) + "s;animation-duration:" + (2.4 + Math.random() * 2).toFixed(2) + 's"></i>';
fx.innerHTML = h; setTimeout(function () { fx.innerHTML = ""; }, 5500);
}
function startSolo() {
if (!A.name.trim()) { A.err = "Choisis un pseudo."; return render(); }
save("name", A.name.trim()); stopAll(); A.solo = true; A.isHost = true; A.code = "TEST"; A.err = "";
A.game = G.create("TEST"); G.addPlayer(A.game, { id: A.id, name: A.name, avatar: A.avatar, pid: null });
[["Léa", 1], ["Max", 2], ["Zoé", 3]].forEach(function (b, i) { G.addPlayer(A.game, { id: "bot" + i, name: b[0], avatar: b[1], pid: null, bot: true }); });
A.screen = "room"; A.view = null; broadcast();
}
function botStep() {
clearTimeout(botStep.t);
botStep.t = setTimeout(function () {
var g = A.game; if (!g || !A.solo) return;
var bots = g.players.filter(function (p) { return p.bot && p.alive && !p.kicked; }), b, done = false;
if (g.kick) { b = bots.filter(function (p) { return p.id !== g.kick.target && g.kick.votes[p.id] === undefined; })[0]; if (b) { G.act(g, b.id, { type: "kickvote", yes: true }); done = true; } }
else if (g.phase === "reveal") { b = bots.filter(function (p) { return !p.ready; })[0]; if (b) { G.act(g, b.id, { type: "ready" }); done = true; } }
else if (g.phase === "clues") { b = G.byId(g, g.order[g.turn]); if (b && b.bot) { G.act(g, b.id, { type: "clue", word: BOT_WORDS[Math.floor(Math.random() * BOT_WORDS.length)] }); done = true; } }
else if (g.phase === "vote") { b = bots.filter(function (p) { return !g.votes[p.id]; })[0]; if (b) { var c = G.alive(g).filter(function (q) { return q.id !== b.id; }); G.act(g, b.id, { type: "vote", target: c[Math.floor(Math.random() * c.length)].id }); done = true; } }
else if (g.phase === "guess") { b = G.byId(g, g.result.eliminated); if (b && b.bot) { G.act(g, b.id, { type: "guess", word: G.PAIRS[Math.floor(Math.random() * G.PAIRS.length)][0] }); done = true; } }
if (done) broadcast();
}, A.game && A.game.phase === "clues" ? 1800 : 1000);
}
$("#ov").addEventListener("click", function () { this.innerHTML = ""; });
document.addEventListener("visibilitychange", function () { if (!document.hidden) ac(); });
render();
})();
