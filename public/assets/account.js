(function () {
  "use strict";
  var csrf = "", user = null;
  var $ = function (s) { return document.querySelector(s); };
  var NETS = { instagram: "Instagram", tiktok: "TikTok", snapchat: "Snapchat", youtube: "YouTube", twitch: "Twitch", discord: "Discord", telegram: "Telegram", x: "X", github: "GitHub", website: "Site web" };

  function api(method, path, data) {
    var o = { method: method, credentials: "same-origin", headers: { "Accept": "application/json" } };
    if (method === "POST") { o.headers["Content-Type"] = "application/json"; o.headers["X-CSRF-Token"] = csrf; o.body = JSON.stringify(data || {}); }
    return fetch("/api/" + path, o).then(function (r) { return r.json().catch(function () { return { ok: false, error: "Erreur serveur." }; }); });
  }
  function msg(t, ok) { var m = $("#acc-msg") || $("#plus-msg"); if (!m) return; m.textContent = t; m.className = "msg " + (ok ? "ok" : "err"); m.hidden = !t; }
  function formData(f) { var o = {}; new FormData(f).forEach(function (v, k) { o[k] = v; }); return o; }

  var I = {
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8" fill="currentColor"/>',
    tiktok: '<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 4c.4 2.4 2 4 4.5 4.2"/>',
    snapchat: '<path d="M12 3.5c-3 0-4.5 2.2-4.5 5v1.7c-.6.3-1.6.5-2.5.5.6.8 1.6 1.2 2.5 1.4-.5 1.6-1.6 2.6-3 3 1.7.4 3 .7 3.5 1.6 1.4 0 2-1 4-1s2.6 1 4 1c.5-.9 1.8-1.2 3.5-1.6-1.4-.4-2.5-1.4-3-3 .9-.2 1.9-.6 2.5-1.4-.9 0-1.9-.2-2.5-.5V8.5c0-2.8-1.5-5-4.5-5z"/>',
    youtube: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor"/>',
    twitch: '<path d="M5 3.5h15v10l-4 4h-4l-3 3v-3H5z"/><path d="M15 8v3M11 8v3"/>',
    discord: '<path d="M7 7c2-1 8-1 10 0 1.6 2.4 2.6 5.2 2.8 8-1.4 1-2.7 1.6-4 2l-1-1.6c-1.3.4-2.6.4-3.6 0L10 17c-1.3-.4-2.6-1-4-2 .2-2.8 1.2-5.6 2.8-8z"/><circle cx="9.5" cy="12" r="1" fill="currentColor"/><circle cx="14.5" cy="12" r="1" fill="currentColor"/>',
    telegram: '<path d="M20.5 4 3.5 10.8l5 1.9 2 6 3-3.6 4.5 3.3z"/><path d="m8.5 12.7 8-5.2"/>',
    x: '<path d="M5 4.5 19 19.5M19 4.5 5 19.5"/>',
    github: '<path d="M9 19c-4 1-4-2-6-2m12 4v-3a3 3 0 0 0-1-2.3c3 0 6-1.5 6-6A4.7 4.7 0 0 0 18.700 5 4.400 4.400 0 0 0 18.600 2S17.500 1.700 15 3.400a12 12 0 0 0-6 0C6.500 1.700 5.400 2 5.400 2A4.400 4.400 0 0 0 5.300 5 4.700 4.700 0 0 0 4 8.500c0 4.500 3 6 6 6a3 3 0 0 0-1 2.300V21"/>',
    website: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
  };
  function icon(k) { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.innerHTML = I[k] || ""; return s; }

  function show() {
    var g = $("#acc-guest"), u = $("#acc-user");
    if (g) g.hidden = !!user;
    if (u) u.hidden = !user;
    if (!user || !u) return;
    $("#acc-name").textContent = user.pseudo + (user.plus ? " +" : "");
    var av = $("#acc-av"); if (av) av.src = "/av/a" + (user.avatar | 0) + ".webp";
    var ch = $("#acc-chips"); ch.textContent = "";
    [["Niv. " + user.level, ""], [user.xp + " XP", ""], [user.plus ? "Incognito+" : "", "plus"]].forEach(function (c) {
      if (!c[0]) return; var e = document.createElement("span"); e.className = "chip " + c[1]; e.textContent = c[0]; ch.appendChild(e);
    });
    var f = $("#f-profile"); f.bio.value = user.bio || "";
    var box = $("#acc-links"); box.textContent = "";
    Object.keys(NETS).forEach(function (k) {
      var l = document.createElement("label"); l.className = "fld"; l.title = NETS[k];
      l.appendChild(icon(k));
      var i = document.createElement("input"); i.name = "link_" + k; i.type = "url"; i.maxLength = 200; i.placeholder = NETS[k]; i.setAttribute("aria-label", NETS[k]);
      i.value = (user.links && user.links[k]) || ""; i.autocomplete = "off";
      l.appendChild(i); box.appendChild(l);
    });
  }

  function load() {
    return api("GET", "me").then(function (j) { csrf = j.csrf || csrf; user = j.user || null; show(); var ad = $("#acc-admin"); if (ad) ad.hidden = !(user && j.admin); });
  }

  function auth(path, form) {
    return function (e) {
      e.preventDefault(); msg("", true);
      api("POST", path, formData(form)).then(function (j) {
        if (!j.ok) { msg(j.error || "Erreur.", false); return; }
        csrf = j.csrf || csrf; user = j.user; show(); msg("", true);
      });
    };
  }

  document.querySelectorAll(".acc-tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".acc-tabs button").forEach(function (x) { x.classList.toggle("on", x === b); });
      $("#f-login").hidden = b.dataset.tab !== "login"; $("#f-register").hidden = b.dataset.tab !== "register";
    });
  });
  var fl = $("#f-login"), fr = $("#f-register");
  if (fl) fl.addEventListener("submit", auth("login", fl));
  if (fr) fr.addEventListener("submit", auth("register", fr));

  var fp = $("#f-profile");
  if (fp) fp.addEventListener("submit", function (e) {
    e.preventDefault(); msg("", true);
    var links = {};
    Object.keys(NETS).forEach(function (k) { var v = fp.elements["link_" + k].value.trim(); if (v) links[k] = v; });
    api("POST", "profile", { bio: fp.bio.value, links: links }).then(function (j) {
      if (!j.ok) { msg(j.error || "Erreur.", false); return; }
      user.bio = j.bio; user.links = j.links; msg("Enregistré ✓", true);
    });
  });
  var lo = $("#acc-logout");
  if (lo) lo.addEventListener("click", function () { api("POST", "logout", {}).then(function () { user = null; load(); msg("Déconnecté.", true); }); });
  var del = $("#acc-delete");
  if (del) del.addEventListener("click", function () {
    var p = prompt("Mot de passe pour supprimer définitivement ton compte :");
    if (!p) return;
    api("POST", "delete-account", { password: p }).then(function (j) { if (!j.ok) { msg(j.error || "Erreur.", false); return; } user = null; load(); msg("Compte supprimé.", true); });
  });
  var buy = $("#plus-buy");
  if (buy) buy.addEventListener("click", function () {
    if (!user) { location.href = "/compte"; return; }
    buy.disabled = true;
    api("POST", "checkout", {}).then(function (j) {
      buy.disabled = false;
      if (!j.ok || !j.url) { msg(j.error || "Paiement indisponible.", false); return; }
      location.href = j.url;
    });
  });
  // Connexion Google (même API que sur la page du jeu)
  function googleButton() {
    api("GET", "config").then(function (c) {
      var gid = c && c.google_client_id ? String(c.google_client_id) : "";
      var box = $("#acc-gbtn"), btn = box;
      if (!gid || !box || !btn) return;
      function draw() {
        if (!window.google || !google.accounts || !google.accounts.id) return;
        google.accounts.id.initialize({ client_id: gid, ux_mode: "popup", callback: function (r) {
          api("POST", "google", { credential: r.credential }).then(function (j) {
            if (!j || !j.ok) { msg((j && j.error) || "Connexion Google impossible.", false); return; }
            csrf = j.csrf || csrf; load();
          }).catch(function () { msg("Connexion Google impossible.", false); });
        } });
        google.accounts.id.renderButton(btn, { theme: "filled_black", size: "large", shape: "pill", text: "continue_with", locale: "fr", width: 300 });
        box.parentNode.hidden = false;
      }
      var sc = document.createElement("script"); sc.src = "https://accounts.google.com/gsi/client"; sc.async = true; sc.onload = draw;
      document.head.appendChild(sc);
    }).catch(function () {});
  }
  load();
  if ($("#acc-google")) googleButton();
})();
