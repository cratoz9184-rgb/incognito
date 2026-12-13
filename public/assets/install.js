/* « Ajouter à l'écran d'accueil » : Android/Chrome = installation directe ; iPhone/iPad = guide en 3 gestes (Safari ne permet pas de le faire par script). */
(function () {
  "use strict";
  var deferred = null;
  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isSafari = isIOS && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(ua);
  function standalone() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener("appinstalled", function () { deferred = null; hideButtons(); close(); });

  function hideButtons() {
    [].forEach.call(document.querySelectorAll("[data-install]"), function (b) { b.hidden = true; b.style.display = "none"; });
  }
  function el(tag, css, text) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text != null) n.textContent = text;
    return n;
  }
  var shareSvg = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#C8F25A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  var plusSvg = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#C8F25A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';

  var overlay = null, lastFocus = null;
  function close() {
    if (!overlay) return;
    document.removeEventListener("keydown", onKey);
    overlay.remove(); overlay = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onKey(e) { if (e.key === "Escape") close(); }

  function step(n, svg, html) {
    var row = el("div", "display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:18px;background:#2A2540");
    row.appendChild(el("span", "flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#C8F25A;color:#14121F;font:800 17px/1 'Bricolage Grotesque',system-ui,sans-serif", String(n)));
    var t = el("span", "flex:1;font-size:16px;line-height:1.35;color:#F4F1EA");
    t.innerHTML = html;
    row.appendChild(t);
    if (svg) { var i = el("span", "flex:none;display:grid;place-items:center"); i.innerHTML = svg; row.appendChild(i); }
    return row;
  }

  function open() {
    if (overlay) return;
    lastFocus = document.activeElement;
    overlay = el("div", "position:fixed;inset:0;z-index:100000;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,8,18,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);padding:16px");
    overlay.setAttribute("role", "dialog"); overlay.setAttribute("aria-modal", "true"); overlay.setAttribute("aria-label", "Ajouter Incognito à l'écran d'accueil");
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    var card = el("div", "width:100%;max-width:440px;margin-bottom:max(0px,env(safe-area-inset-bottom));padding:22px 18px 18px;border-radius:28px;background:#1F1B2E;color:#F4F1EA;box-shadow:0 20px 60px rgba(0,0,0,.6);font-family:'Figtree',system-ui,sans-serif");
    var head = el("div", "display:flex;align-items:center;gap:14px");
    var logo = el("img", "width:56px;height:56px;border-radius:16px;background:#14121F;object-fit:cover");
    logo.src = "/apple-touch-icon.png"; logo.alt = ""; logo.width = 56; logo.height = 56;
    head.appendChild(logo);
    var tt = el("div", "flex:1;min-width:0");
    tt.appendChild(el("div", "font:800 22px/1.1 'Bricolage Grotesque',system-ui,sans-serif", "Incognito en 1 tap"));
    tt.appendChild(el("div", "font-size:14px;color:#A9A3C0;margin-top:3px", "Comme une vraie app, sans rien installer."));
    head.appendChild(tt);
    card.appendChild(head);

    var list = el("div", "display:grid;gap:8px;margin-top:16px");
    if (isIOS) {
      if (!isSafari) {
        list.appendChild(el("div", "padding:10px 14px;border-radius:16px;background:rgba(255,111,89,.16);color:#FFB4A8;font-size:14px;line-height:1.35", "Astuce : ouvre ce site dans Safari pour que ça marche à coup sûr."));
      }
      list.appendChild(step(1, shareSvg, "Touche <b>Partager</b> en bas de l'écran"));
      list.appendChild(step(2, plusSvg, "Choisis <b>Sur l'écran d'accueil</b>"));
      list.appendChild(step(3, "", "Touche <b>Ajouter</b> : c'est fini !"));
    } else {
      list.appendChild(step(1, "", "Ouvre le <b>menu ⋮</b> de ton navigateur"));
      list.appendChild(step(2, "", "Choisis <b>Installer l'application</b> ou <b>Ajouter à l'écran d'accueil</b>"));
    }
    card.appendChild(list);

    var ok = el("button", "margin-top:16px;width:100%;min-height:54px;border:0;border-radius:18px;background:#C8F25A;color:#14121F;font:800 18px/1 'Figtree',system-ui,sans-serif;box-shadow:0 5px 0 #8FB82A;cursor:pointer", "Compris");
    ok.type = "button"; ok.addEventListener("click", close);
    card.appendChild(ok);
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    document.addEventListener("keydown", onKey);
    ok.focus();
  }

  function install() {
    if (standalone()) return;
    if (deferred) {
      var d = deferred; deferred = null;
      d.prompt();
      if (d.userChoice) d.userChoice.then(function () {}, function () {});
      return;
    }
    open();
  }
  window.__incInstall = install;
  window.__incCanInstall = function () { return !standalone(); };

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-install]");
    if (!b) return;
    e.preventDefault();
    install();
  });
  function init() { if (standalone()) hideButtons(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
