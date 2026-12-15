/* Connexion obligatoire pour jouer en ligne (salon, partie rapide, rejoindre).
   "Un seul téléphone" reste sans compte. Si l'API n'existe pas (démo statique), on ne bloque pas. */
(function () {
  "use strict";
  var csrf = "", user = null, apiOk = null, bypass = false, pending = null, gid = "", gisLoaded = false;
  var GATED = { create: 1, quick: 1, crgo: 1, join: 1 };

  function api(method, path, data) {
    var o = { method: method, credentials: "same-origin", headers: { "Accept": "application/json" } };
    if (method === "POST") { o.headers["Content-Type"] = "application/json"; o.headers["X-CSRF-Token"] = csrf; o.body = JSON.stringify(data || {}); }
    return fetch("/api/" + path, o).then(function (r) {
      return r.json().then(function (j) { return j; }, function () { return null; });
    });
  }
  function refresh() {
    return api("GET", "me").then(function (j) {
      if (!j || j.ok !== true) { apiOk = false; return; }
      apiOk = true; csrf = j.csrf || ""; user = j.user || null; window.__incUser = user; window.__incPI = j.pseudo_info || null;
    }).catch(function () { apiOk = false; });
  }
  setInterval(function () { if (user && !document.hidden) { api("GET", "me").catch(function () {}); } }, 120000);
  refresh().then(function () {
    if (apiOk !== true) return;
    renderChip();
    api("GET", "config").then(function (c) { if (c && c.google_client_id) gid = String(c.google_client_id); }).catch(function () {});
  });

  function el(tag, css, txt) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (txt) e.textContent = txt; return e; }
  var INP = "width:100%;height:52px;border-radius:16px;border:2px solid #3A3456;background:rgba(42,37,64,.9);color:#F4F1EA;padding:0 14px;font-size:16px;font-family:inherit;margin-top:10px";
  var BTN = "width:100%;height:56px;border-radius:18px;font-size:18px;font-weight:800;background:#C8F25A;color:#14121F;box-shadow:0 5px 0 #8FB82A;border:0;margin-top:14px;cursor:pointer;font-family:inherit";


  /* ---- pastille de compte (pseudo, changer de pseudo, déconnexion) ---- */
  var chipEl = null, menuEl = null;
  function wide() { return window.matchMedia && window.matchMedia("(min-width: 900px)").matches; }
  function placeChip(c) {
    if (wide()) { c.style.top = "13px"; c.style.right = "160px"; }
    else { c.style.top = "calc(env(safe-area-inset-top) + 12px)"; c.style.right = "66px"; }
  }
  window.addEventListener("resize", function () { if (chipEl) { placeChip(chipEl); if (menuEl) closeMenu(); } });
  function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }
  function renderChip() {
    window.__incUser = user; document.dispatchEvent(new Event("inc-user"));
    closeMenu();
    document.body.classList.toggle("has-chip", !!(user && apiOk === true));
    if (!document.getElementById("chip-css")) { var st = document.createElement("style"); st.id = "chip-css"; st.textContent = "@media (max-width:899px){body.has-chip #main{padding-top:calc(env(safe-area-inset-top) + 46px)}}"; document.head.appendChild(st); }
    if (chipEl) { chipEl.remove(); chipEl = null; }
    if (!user || apiOk !== true) return;
    chipEl = el("button", "position:fixed;z-index:9000;max-width:46vw;height:38px;padding:0 14px;border-radius:19px;border:0;background:rgba(42,37,64,.94);color:#F4F1EA;font:700 14px 'Figtree',system-ui,sans-serif;display:flex;align-items:center;gap:8px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)");
    placeChip(chipEl);
    chipEl.type = "button"; chipEl.id = "acc-chip"; chipEl.setAttribute("aria-haspopup", "menu"); chipEl.setAttribute("aria-label", "Mon compte : " + user.pseudo);
    var dot = el("span", "width:9px;height:9px;border-radius:50%;background:#C8F25A;flex:none");
    var nm = el("span", "overflow:hidden;text-overflow:ellipsis;white-space:nowrap", user.pseudo);
    chipEl.appendChild(dot); chipEl.appendChild(nm);
    chipEl.addEventListener("click", function (e) { e.stopPropagation(); menuEl ? closeMenu() : openMenu(); });
    document.body.appendChild(chipEl);
  }
  function openMenu() {
    menuEl = el("div", "position:fixed;z-index:9001;top:" + (wide() ? "58px" : "calc(env(safe-area-inset-top) + 52px)") + ";right:" + (wide() ? "160px" : "66px") + ";min-width:200px;background:#1F1B2E;border-radius:16px;padding:8px;box-shadow:0 10px 30px rgba(0,0,0,.5);font-family:'Figtree',system-ui,sans-serif");
    menuEl.setAttribute("role", "menu");
    function item(label, fn, color) {
      var b = el("button", "display:block;width:100%;text-align:left;height:44px;padding:0 12px;border:0;border-radius:10px;background:transparent;color:" + (color || "#F4F1EA") + ";font:700 15px 'Figtree',system-ui,sans-serif;cursor:pointer", label);
      b.type = "button"; b.setAttribute("role", "menuitem"); b.addEventListener("click", function () { closeMenu(); fn(); }); return b;
    }
    menuEl.appendChild(el("div", "padding:8px 12px 6px;color:#A9A3C0;font-size:13px", "Connecté en tant que " + user.pseudo));
    menuEl.appendChild(item("Changer de pseudo", function () { pseudoPopup(user.pseudo, false); }));
    menuEl.appendChild(item("Se déconnecter", logout, "#FF8A78"));
    document.body.appendChild(menuEl);
  }
  document.addEventListener("click", function (e) { if (menuEl && !menuEl.contains(e.target)) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  function wipeLocal() {
    // données liées au compte : on ne les laisse pas sur un appareil partagé
    ["xp", "games", "wins"].forEach(function (k) { try { localStorage.removeItem("sosie." + k); } catch (e) {} });
    try { if (window.google && google.accounts && google.accounts.id) google.accounts.id.disableAutoSelect(); } catch (e) {}
  }
  function logout() {
    closeMenu();
    var done = function () { user = null; window.__incUser = null; wipeLocal(); location.replace("/jouer"); };
    api("POST", "logout", {}).then(done, done);
  }
  window.__incLogout = logout;
  // bouton « Se déconnecter » des Réglages
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#logout");
    if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (apiOk === true && user) logout(); else location.replace("/jouer");
  }, true);

  function pseudoPopup(current, first) {
    var old = document.getElementById("pseudo-ov"); if (old) old.remove();
    var pi = (!first && window.__incPI) || null;
    var days = pi && pi.next_change && pi.next_change * 1000 > Date.now() ? Math.ceil((pi.next_change * 1000 - Date.now()) / 86400000) : 0;
    var noFree = !!pi && pi.changes_left === 0;
    var locked = !first && (noFree || days > 0);
    var ov = el("div", "position:fixed;inset:0;z-index:100000;background:rgba(10,8,20,.8);display:flex;align-items:flex-end;justify-content:center");
    ov.id = "pseudo-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Pseudo");
    var box = el("div", "position:relative;width:100%;max-width:480px;background:linear-gradient(180deg,#2A2540 0%,#1F1B2E 55%);border-radius:30px 30px 0 0;padding:26px 22px calc(22px + env(safe-area-inset-bottom));color:#F4F1EA;font-family:'Figtree',system-ui,sans-serif;text-align:center;box-shadow:0 -10px 40px rgba(0,0,0,.45)");
    var x = el("button", "position:absolute;top:14px;right:14px;width:36px;height:36px;border-radius:18px;background:rgba(255,255,255,.08);color:#A9A3C0;border:0;font-size:18px;cursor:pointer;font-family:inherit", "✕");
    x.type = "button"; x.setAttribute("aria-label", "Fermer"); x.addEventListener("click", function () { ov.remove(); });
    box.appendChild(x);
    var ring = el("div", "width:92px;height:92px;margin:0 auto;border-radius:50%;padding:4px;background:conic-gradient(#C8F25A,#8E7CFF,#FF6F59,#C8F25A);box-shadow:0 8px 30px rgba(142,124,255,.35)");
    var im = el("img", "width:100%;height:100%;border-radius:50%;object-fit:cover;background:#14121F;display:block");
    im.src = "/av/a" + (((user && +user.avatar) || 0) % 16) + ".webp"; im.alt = ""; ring.appendChild(im); box.appendChild(ring);
    var prev = el("div", "font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:30px;font-weight:800;margin-top:14px;line-height:1.1;min-height:34px;overflow:hidden;text-overflow:ellipsis", current || "Ton pseudo");
    box.appendChild(prev);
    // pastilles : changements gratuits restants
    var dots = el("div", "display:flex;justify-content:center;align-items:center;gap:8px;margin-top:12px;font-size:13px;font-weight:800");
    if (!first && pi && pi.changes_left === null) {
      dots.appendChild(el("span", "background:linear-gradient(90deg,#8E7CFF,#C8F25A);color:#14121F;border-radius:12px;padding:5px 12px", "✦ Incognito+ · ∞"));
    } else {
      var left = first ? 3 : (pi ? pi.changes_left : 3);
      for (var i = 0; i < 3; i++) dots.appendChild(el("span", "width:12px;height:12px;border-radius:6px;background:" + (i < left ? "#C8F25A" : "#3A3456")));
      dots.appendChild(el("span", "color:#A9A3C0;margin-left:4px", left + "/3"));
    }
    box.appendChild(dots);
    var form = el("form"); form.noValidate = true;
    var inp = el("input", "width:100%;height:56px;border-radius:18px;border:2px solid #3A3456;background:rgba(20,18,31,.8);color:#F4F1EA;padding:0 16px;font-size:20px;font-weight:700;text-align:center;font-family:inherit;margin-top:18px;box-sizing:border-box");
    inp.value = current || ""; inp.maxLength = 16; inp.autocomplete = "off"; inp.placeholder = "Ton pseudo"; inp.setAttribute("aria-label", "Pseudo");
    inp.addEventListener("input", function () { prev.textContent = inp.value.trim() || "Ton pseudo"; });
    var err = el("div", "color:#FFB3A6;font-size:14px;font-weight:700;margin-top:10px;min-height:20px;line-height:1.35"); err.setAttribute("role", "alert");
    var ok = el("button", BTN + ";margin-top:6px", locked ? (noFree ? "🔒 Réservé à Incognito+" : "🔒 Dans " + days + " jour" + (days > 1 ? "s" : "")) : (first ? "C’est parti" : "Valider"));
    ok.type = "submit";
    if (locked) { inp.disabled = true; ok.disabled = true; ok.style.background = "#3A3456"; ok.style.color = "#A9A3C0"; ok.style.boxShadow = "none"; ok.style.cursor = "default"; }
    form.addEventListener("submit", function (e) {
      e.preventDefault(); err.textContent = ""; ok.disabled = true;
      var v = inp.value.trim();
      if (v === current) { ov.remove(); return; }
      api("POST", "pseudo", { pseudo: v, first: !!first }).then(function (j) {
        ok.disabled = false;
        if (!j || j.ok !== true) { err.textContent = (j && j.error) || "Erreur, réessaie."; return; }
        user.pseudo = j.pseudo; window.__incUser = user; if (!first) window.__incPI = { changes_left: j.changes_left, next_change: j.next_change }; renderChip(); ov.remove();
      }).catch(function () { ok.disabled = false; err.textContent = "Connexion impossible."; });
    });
    form.appendChild(inp); form.appendChild(err); form.appendChild(ok);
    box.appendChild(form); ov.appendChild(box); document.body.appendChild(ov);
    if (!locked) { inp.focus(); inp.select(); }
  }

  function close() { var m = document.getElementById("gate-ov"); if (m) m.remove(); pending = null; }

  function open(target) {
    pending = target; close(); pending = target;
    var mode = "login";
    var ov = el("div", "position:fixed;inset:0;z-index:99999;background:rgba(10,8,20,.78);display:flex;align-items:flex-end;justify-content:center;padding:0");
    ov.id = "gate-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Connexion");
    var box = el("div", "width:100%;max-width:480px;background:#1F1B2E;border-radius:26px 26px 0 0;padding:22px 20px calc(22px + env(safe-area-inset-bottom));color:#F4F1EA;font-family:'Figtree',system-ui,sans-serif");
    var h = el("div", "font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:26px;font-weight:800", "Connecte-toi pour jouer en ligne");
    var p = el("div", "color:#A9A3C0;font-size:14px;margin-top:6px;line-height:1.5", "Gratuit. Ça sert à protéger les salons, garder ton niveau et jouer au classement. Le mode « un seul téléphone » reste sans compte.");
    var tabs = el("div", "display:flex;gap:8px;margin-top:16px");
    var tl = el("button", "", "Connexion"), tr = el("button", "", "Créer un compte");
    [tl, tr].forEach(function (b) { b.type = "button"; b.style.cssText = "flex:1;height:44px;border-radius:14px;font-weight:700;font-size:15px;border:0;cursor:pointer;font-family:inherit"; });
    var form = el("form"); form.noValidate = true;
    var pseudo = el("input", INP); pseudo.name = "pseudo"; pseudo.placeholder = "Pseudo"; pseudo.maxLength = 16; pseudo.autocomplete = "username"; pseudo.setAttribute("aria-label", "Pseudo");
    var pass = el("input", INP); pass.name = "password"; pass.type = "password"; pass.placeholder = "Mot de passe (8 caractères min.)"; pass.maxLength = 72; pass.setAttribute("aria-label", "Mot de passe");
    var mail = el("input", INP); mail.name = "email"; mail.type = "email"; mail.placeholder = "E-mail (facultatif)"; mail.maxLength = 190; mail.autocomplete = "email"; mail.setAttribute("aria-label", "E-mail facultatif");
    var err = el("div", "color:#FFB3A6;font-size:14px;font-weight:600;margin-top:10px;min-height:18px"); err.setAttribute("role", "alert");
    var go = el("button", BTN, "Se connecter"); go.type = "submit";
    var cancel = el("button", "width:100%;height:44px;margin-top:8px;background:transparent;color:#A9A3C0;font-weight:700;font-size:15px;border:0;cursor:pointer;font-family:inherit", "Plus tard");
    cancel.type = "button";

    function setMode(m) {
      mode = m; err.textContent = "";
      var on = "background:#C8F25A;color:#14121F", off = "background:#2A2540;color:#F4F1EA";
      tl.style.background = m === "login" ? "#C8F25A" : "#2A2540"; tl.style.color = m === "login" ? "#14121F" : "#F4F1EA";
      tr.style.background = m === "register" ? "#C8F25A" : "#2A2540"; tr.style.color = m === "register" ? "#14121F" : "#F4F1EA";
      mail.style.display = m === "register" ? "" : "none";
      pass.autocomplete = m === "login" ? "current-password" : "new-password";
      go.textContent = m === "login" ? "Se connecter" : "Créer mon compte";
    }
    tl.addEventListener("click", function () { setMode("login"); });
    tr.addEventListener("click", function () { setMode("register"); });
    cancel.addEventListener("click", close);
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    form.addEventListener("submit", function (e) {
      e.preventDefault(); err.textContent = ""; go.disabled = true;
      var d = { pseudo: pseudo.value.trim(), password: pass.value };
      if (mode === "register" && mail.value.trim()) d.email = mail.value.trim();
      api("POST", mode, d).then(function (j) {
        go.disabled = false;
        if (!j || j.ok !== true) { err.textContent = (j && j.error) || "Erreur, réessaie."; return; }
        csrf = j.csrf || csrf; user = j.user; renderChip();
        var t = pending; close();
        if (t && document.contains(t)) { bypass = true; try { t.click(); } finally { bypass = false; } }
      }).catch(function () { go.disabled = false; err.textContent = "Connexion impossible."; });
    });
    var gwrap = el("div", "margin-top:16px;display:flex;justify-content:center;min-height:44px");
    var sep = el("div", "text-align:center;color:#A9A3C0;font-size:13px;margin-top:12px", "ou");
    function afterLogin(j) {
      if (!j || j.ok !== true) { err.textContent = (j && j.error) || "Connexion Google impossible."; return; }
      csrf = j.csrf || csrf; user = j.user; renderChip();
      var t = pending; close();
      if (j.new_account) pseudoPopup(user.pseudo, true);
      if (t && document.contains(t) && !j.new_account) { bypass = true; try { t.click(); } finally { bypass = false; } }
    }
    function renderGoogle() {
      if (!gid || !window.google || !google.accounts || !google.accounts.id) return;
      google.accounts.id.initialize({ client_id: gid, ux_mode: "popup", callback: function (r) {
        api("POST", "google", { credential: r.credential }).then(afterLogin).catch(function () { err.textContent = "Connexion Google impossible."; });
      } });
      google.accounts.id.renderButton(gwrap, { theme: "filled_black", size: "large", shape: "pill", text: "continue_with", locale: "fr", width: 300 });
    }
    if (gid) {
      if (gisLoaded) renderGoogle();
      else {
        var sc = document.createElement("script"); sc.src = "https://accounts.google.com/gsi/client"; sc.async = true;
        sc.onload = function () { gisLoaded = true; renderGoogle(); }; document.head.appendChild(sc);
      }
    }
    tabs.appendChild(tl); tabs.appendChild(tr);
    form.appendChild(pseudo); form.appendChild(pass); form.appendChild(mail); form.appendChild(err); form.appendChild(go);
    box.appendChild(h); box.appendChild(p); if (gid) { box.appendChild(gwrap); box.appendChild(sep); } box.appendChild(tabs); box.appendChild(form); box.appendChild(cancel);
    ov.appendChild(box); document.body.appendChild(ov);
    setMode("login"); pseudo.focus();
  }

  function block(e, target) { e.preventDefault(); e.stopImmediatePropagation(); open(target); }

  document.addEventListener("click", function (e) {
    if (bypass || apiOk !== true || user) return;
    var b = e.target && e.target.closest ? e.target.closest("button") : null;
    if (b && GATED[b.id]) block(e, b);
  }, true);

  document.addEventListener("keydown", function (e) {
    if (bypass || apiOk !== true || user || e.key !== "Enter") return;
    if (e.target && e.target.id === "code") { e.preventDefault(); e.stopImmediatePropagation(); open(document.getElementById("join")); }
  }, true);
})();
