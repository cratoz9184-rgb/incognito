(function () {
"use strict";
var RM = false; try { RM = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
var TITLES = ["Recrue", "Curieux", "Suspect", "Détective", "Infiltré", "Stratège", "Maître du bluff", "Légende"], UNL = [2, 3, 4, 5, 6, 8, 10, 12];
function lv(x) { return 1 + Math.floor(Math.sqrt(x / 25)); }
function xp() { try { return +localStorage.getItem("sosie.xp") || 0; } catch (e) { return 0; } }
function vib(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }
var st = document.createElement("style");
st.textContent = "#lvup{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,#43379a,#14121F 66%);opacity:0;transition:opacity .35s;overflow:hidden;color:#F4F1EA;text-align:center;padding:24px}#lvup.on{opacity:1}" +
".lvr{position:absolute;width:170vmax;height:170vmax;left:50%;top:40%;margin:-85vmax 0 0 -85vmax;background:repeating-conic-gradient(rgba(200,242,90,.22) 0 8deg,transparent 8deg 20deg);-webkit-mask:radial-gradient(circle,#000 0,transparent 52%);mask:radial-gradient(circle,#000 0,transparent 52%);animation:lvs 16s linear infinite}@keyframes lvs{to{transform:rotate(360deg)}}" +
".lvb{position:relative;width:200px;height:200px;object-fit:contain;border-radius:46px;box-shadow:0 0 0 4px rgba(200,242,90,.5),0 0 60px rgba(200,242,90,.55);animation:lvp 1s cubic-bezier(.2,.9,.3,1) both,lvf 3s ease-in-out 1s infinite}@keyframes lvp{0%{transform:scale(0) rotate(-50deg);opacity:0}55%{transform:scale(1.3) rotate(8deg);opacity:1}78%{transform:scale(.93) rotate(-3deg)}100%{transform:scale(1) rotate(0)}}@keyframes lvf{50%{transform:translateY(-10px) rotate(2deg)}}" +
".lvt{position:relative;margin-top:30px;font-size:18px;font-weight:800;letter-spacing:6px;color:#C8F25A;animation:lvu .5s .5s both}.lvn{position:relative;font-size:104px;font-weight:800;line-height:1;animation:lvn .7s .6s cubic-bezier(.2,1.4,.4,1) both;text-shadow:0 6px 0 #6757D6}@keyframes lvn{from{transform:scale(3);opacity:0}to{transform:scale(1);opacity:1}}@keyframes lvu{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}" +
".lvi{position:relative;font-size:26px;font-weight:800;margin-top:4px;animation:lvu .5s .9s both}.lvl{position:relative;margin-top:10px;font-size:15px;font-weight:600;line-height:1.7;animation:lvu .5s 1.1s both}.lvl b{color:#C8F25A}.lvk{position:relative;margin-top:22px;height:52px;padding:0 34px;border-radius:18px;background:#C8F25A;color:#14121F;font-weight:800;font-size:18px;animation:lvu .5s 1.3s both;box-shadow:0 5px 0 #8DB02F}" +
".lvp{position:absolute;left:50%;top:40%;width:0;height:0}.lvp i{position:absolute;display:block;border-radius:50%}" +
"svg[aria-label^='Deux cartes']{cursor:pointer;-webkit-tap-highlight-color:transparent;overflow:visible}";
document.head.appendChild(st);
function burst(host, n, cols) {
  for (var i = 0; i < n; i++) {
    var p = document.createElement("i"), s = 6 + Math.random() * 9, a = Math.random() * 6.283, d = 90 + Math.random() * 230;
    p.style.cssText = "width:" + s + "px;height:" + s * (Math.random() < .5 ? 1 : 2.2) + "px;background:" + cols[i % cols.length] + ";border-radius:" + (Math.random() < .4 ? "50%" : "2px");
    host.appendChild(p);
    var dx = Math.cos(a) * d, dy = Math.sin(a) * d - 60;
    p.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: "translate(" + dx + "px," + dy + "px) rotate(" + (Math.random() * 540 - 270) + "deg)", opacity: 1, offset: .55 }, { transform: "translate(" + dx * 1.1 + "px," + (dy + 220) + "px) rotate(" + (Math.random() * 900 - 450) + "deg)", opacity: 0 }], { duration: 1400 + Math.random() * 1300, easing: "cubic-bezier(.15,.8,.3,1)", delay: Math.random() * 250, fill: "both" });
  }
}
function showLevel(l) {
  var old = document.getElementById("lvup"); if (old) old.remove();
  var bi = Math.min(l, 8) - 1, t = TITLES[bi], n = UNL.filter(function (u) { return u === l; }).length, lines = [];
  if (l <= 8) lines.push("Nouveau badge : <b>" + t + "</b>");
  if (n) lines.push("<b>+" + n + "</b> nouvel avatar débloqué");
  if (l === 5) lines.push("Ta <b>photo de profil</b> est débloquée");
  if (l === 8) lines.push("Les <b>GIF animés</b> sont débloqués");
  var o = document.createElement("div"); o.id = "lvup"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Niveau " + l + " atteint");
  o.innerHTML = '<div class="lvr"></div><div class="lvp"></div><img class="lvb" alt="" src="/av/b' + bi + '.webp"><div class="lvt h">NIVEAU</div><div class="lvn h">' + l + '</div><div class="lvi h">' + (l <= 8 ? t : "Légende") + '</div><div class="lvl">' + lines.join("<br>") + '</div><button class="lvk h" type="button">Continuer</button>';
  document.body.appendChild(o);
  requestAnimationFrame(function () { o.classList.add("on"); });
  var host = o.querySelector(".lvp"), cols = ["#C8F25A", "#FF6F59", "#8E7CFF", "#FFD36B", "#F4F1EA"];
  if (!RM) { setTimeout(function () { burst(host, 56, cols); }, 450); setTimeout(function () { burst(host, 34, cols); }, 1100); }
  vib([60, 40, 60, 40, 160]);
  var done = false;
  function close() { if (done) return; done = true; o.classList.remove("on"); setTimeout(function () { o.remove(); }, 400); }
  o.querySelector(".lvk").addEventListener("click", close);
  setTimeout(function () { o.addEventListener("click", close); }, 900);
  setTimeout(close, 9000);
}
window.__lvlShow = showLevel;
var _s = Storage.prototype.setItem;
Storage.prototype.setItem = function (k, v) {
  var o = 0; if (k === "sosie.xp") { try { o = +this.getItem(k) || 0; } catch (e) {} }
  var r = _s.apply(this, arguments);
  if (k === "sosie.xp") { var a = lv(o), b = lv(+v || 0); if (b > a) setTimeout(function () { showLevel(b); }, 1400); }
  return r;
};
function how() {
  var cs = document.querySelectorAll("#main .card"), bc = null;
  for (var i = 0; i < cs.length; i++) if (/^Tes badges/.test(cs[i].textContent)) { bc = cs[i]; break; }
  if (!bc || document.getElementById("xphow")) return;
  var x = xp(), l = lv(x), left = l * l * 25 - x, c = document.createElement("div");
  c.className = "card"; c.id = "xphow";
  c.innerHTML = '<div style="font-size:16px;font-weight:700;margin-bottom:10px">Comment gagner de l\'XP</div>' +
    '<ul style="margin:0;padding-left:18px;font-size:14px;line-height:1.7"><li><b>+15 XP</b> pour chaque partie en ligne terminée</li><li><b>+25 XP</b> de plus si ton camp gagne</li><li>Les parties sur un seul téléphone ne rapportent pas d\'XP</li></ul>' +
    '<div class="muted" style="font-size:13px;line-height:1.5;margin-top:10px">Niveau 2 à 25 XP, niveau 3 à 100, niveau 4 à 225, niveau 5 à 400, niveau 6 à 625, niveau 7 à 900, niveau 8 à 1 225. Chaque niveau te donne un badge. Tu débloques aussi de nouveaux avatars, ta photo au niveau 5 et les GIF au niveau 8.</div>' +
    '<div style="font-size:14px;font-weight:700;margin-top:10px">Prochain niveau (' + (l + 1) + ') dans ' + left + ' XP</div>' +
    '<button id="lvprev" class="btn lime hov" type="button" style="margin-top:12px;height:46px;border-radius:16px;width:100%;font-weight:800">Voir l\'animation de niveau</button>';
  bc.parentNode.insertBefore(c, bc.nextSibling);
}
var pend = false;
new MutationObserver(function () { if (pend) return; pend = true; requestAnimationFrame(function () { pend = false; how(); }); }).observe(document.body, { childList: true, subtree: true });
var NS = "http://www.w3.org/2000/svg";
function E(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
function pburst(s, cx, cy, n, cols) {
  for (var i = 0; i < n; i++) {
    var g = E("g", { transform: "translate(" + cx + " " + cy + ")" }), c = cols[i % cols.length], p = i % 3 === 0 ? E("path", { d: "M-5 0h10M0 -5v10", stroke: c, "stroke-width": 3, "stroke-linecap": "round", fill: "none" }) : E("circle", { r: 2.5 + Math.random() * 3, fill: c });
    g.appendChild(p); s.appendChild(g);
    var a = Math.random() * 6.283, d = 45 + Math.random() * 90, dx = Math.cos(a) * d, dy = Math.sin(a) * d;
    (function (g, p, dx, dy) {
      p.animate([{ transform: "translate(0px,0px) scale(1)", opacity: 1 }, { transform: "translate(" + dx + "px," + dy + "px) scale(1)", opacity: 1, offset: .6 }, { transform: "translate(" + dx * 1.15 + "px," + (dy + 26) + "px) scale(.2)", opacity: 0 }], { duration: 800 + Math.random() * 500, easing: "cubic-bezier(.1,.8,.3,1)", fill: "both" }).onfinish = function () { g.remove(); };
    })(g, p, dx, dy);
  }
}
function ring(s, cx, cy, col) {
  var g = E("g", { transform: "translate(" + cx + " " + cy + ")" }), c = E("circle", { r: 14, fill: "none", stroke: col, "stroke-width": 5 });
  c.style.transformBox = "fill-box"; c.style.transformOrigin = "center"; g.appendChild(c); s.appendChild(g);
  c.animate([{ transform: "scale(.4)", opacity: .95 }, { transform: "scale(7)", opacity: 0 }], { duration: 750, easing: "cubic-bezier(.1,.7,.3,1)", fill: "both" }).onfinish = function () { g.remove(); };
}
function wrap(g) { var w = E("g", {}); w.style.transformBox = "fill-box"; w.style.transformOrigin = "center"; g.parentNode.insertBefore(w, g); w.appendChild(g); return w; }
function kf(a) { return a.map(function (r) { return { offset: r[0], transform: r[1] }; }); }
function hero(s) {
  if (s.__busy) return; s.__busy = 1; setTimeout(function () { s.__busy = 0; }, 2700);
  var cols = ["#C8F25A", "#FF6F59", "#F4F1EA", "#8E7CFF", "#FFD36B"];
  if (RM) { s.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 400 }); return; }
  var og = s.querySelector("g.fl2>g"), lg = s.querySelector("g.fl1>g"); if (!og || !lg) return;
  var O = og.parentNode.__w || (og.parentNode.__w = wrap(og)), L = lg.parentNode.__w || (lg.parentNode.__w = wrap(lg));
  var D = 2400, opt = { duration: D, easing: "linear", fill: "none" }, id = "translate(0px,0px) scale(1,1) ";
  L.animate(kf([[0, id + "rotate(0deg)"], [.08, "translate(0px,8px) scale(1.14,.82) rotate(0deg)"], [.22, "translate(35px,-95px) scale(.9,1.14) rotate(-90deg)"], [.34, "translate(70px,-125px) scale(1.15,1.15) rotate(-180deg)"], [.46, "translate(140px,-50px) scale(1.2,.8) rotate(-360deg)"], [.52, "translate(140px,-58px) scale(.95,1.06) rotate(-360deg)"], [.56, "translate(140px,-50px) scale(1,1) rotate(-360deg)"], [.68, "translate(140px,-44px) scale(1.12,.84) rotate(-360deg)"], [.78, "translate(70px,-125px) scale(1.12,1.12) rotate(-540deg)"], [.9, "translate(0px,6px) scale(1.2,.8) rotate(-720deg)"], [.95, "translate(0px,-8px) scale(.96,1.05) rotate(-720deg)"], [1, id + "rotate(-720deg)"]]), opt);
  O.animate(kf([[0, id + "rotate(0deg)"], [.08, "translate(0px,8px) scale(1.1,.86) rotate(0deg)"], [.22, "translate(-30px,40px) scale(.85,.85) rotate(60deg)"], [.34, "translate(-70px,85px) scale(.8,.8) rotate(180deg)"], [.46, "translate(-140px,50px) scale(1.15,.85) rotate(360deg)"], [.52, "translate(-140px,56px) scale(.97,1.04) rotate(360deg)"], [.56, "translate(-140px,50px) scale(1,1) rotate(360deg)"], [.6, "translate(-146px,50px) scale(1,1) rotate(352deg)"], [.64, "translate(-134px,50px) scale(1,1) rotate(368deg)"], [.68, "translate(-140px,50px) scale(1,1) rotate(360deg)"], [.78, "translate(-70px,85px) scale(.8,.8) rotate(540deg)"], [.9, "translate(0px,6px) scale(1.15,.85) rotate(720deg)"], [.95, "translate(0px,-6px) scale(.97,1.04) rotate(720deg)"], [1, id + "rotate(720deg)"]]), opt);
  var mk = function (g, a, b) { var m = g.querySelector("path"); if (!m) return; m.style.transformBox = "fill-box"; m.style.transformOrigin = "center"; m.animate([{ offset: 0, transform: "scale(1,1)" }, { offset: .46, transform: "scale(1,1)" }, { offset: .52, transform: "scale(" + a + "," + b + ")" }, { offset: .78, transform: "scale(" + a + "," + b + ")" }, { offset: .88, transform: "scale(1,1)" }], opt); };
  mk(lg, 1.3, 1.6); mk(og, 1.25, 1.5);
  [].forEach.call(s.querySelectorAll("circle.bl"), function (e) { e.style.transformBox = "fill-box"; e.style.transformOrigin = "center"; e.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(.08)" }, { transform: "scaleY(1)" }], { duration: 260, delay: D * .93, easing: "ease-in-out" }); });
  var q = E("text", { x: 207, y: 62, "text-anchor": "middle", "font-size": 64, "font-weight": 800, fill: "#C8F25A", class: "h" }); q.textContent = "?"; q.style.transformBox = "fill-box"; q.style.transformOrigin = "center"; q.style.opacity = 0; s.appendChild(q);
  q.animate([{ transform: "scale(0) rotate(-30deg)", opacity: 0 }, { transform: "scale(1.5) rotate(8deg)", opacity: 1, offset: .35 }, { transform: "scale(1) rotate(0deg)", opacity: 1, offset: .55 }, { transform: "translateY(-16px) scale(1)", opacity: 1, offset: .85 }, { transform: "translateY(-30px) scale(.6)", opacity: 0 }], { duration: 1300, delay: D * .5, easing: "ease-out" }).onfinish = function () { q.remove(); };
  var land = function () { s.animate([{ transform: "translateY(0)" }, { transform: "translateY(7px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }], { duration: 320 }); ring(s, 275, 115, "#C8F25A"); ring(s, 135, 165, "#FF6F59"); pburst(s, 275, 115, 14, cols); pburst(s, 135, 165, 14, cols); vib(30); };
  setTimeout(land, D * .46); setTimeout(function () { s.animate([{ transform: "scale(1)" }, { transform: "scale(1.04)" }, { transform: "scale(1)" }], { duration: 300 }); ring(s, 207, 150, "#8E7CFF"); pburst(s, 207, 150, 26, cols); vib([20, 30, 40]); }, D * .93);
  setTimeout(function () { ring(s, 275, 115, "#C8F25A"); ring(s, 135, 165, "#FF6F59"); }, D * .46 + 260); 
}
document.addEventListener("click", function (e) {
  var t = e.target; if (!t || !t.closest) return;
  if (t.closest("#lvprev")) { showLevel(lv(xp())); return; }
  var s = t.closest("svg[aria-label^='Deux cartes']"); if (s) hero(s);
});
})();
