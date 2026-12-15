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

  function show() {
    var g = $("#acc-guest"), u = $("#acc-user");
    if (g) g.hidden = !!user;
    if (u) u.hidden = !user;
    if (!user || !u) return;
    $("#acc-name").textContent = user.pseudo + (user.plus ? " +" : "");
    $("#acc-meta").textContent = "Niveau " + user.level + " · " + user.xp + " points" + (user.plus ? " · Incognito+ actif" : "");
    var f = $("#f-profile"); f.bio.value = user.bio || "";
    var box = $("#acc-links"); box.textContent = "";
    Object.keys(NETS).forEach(function (k) {
      var l = document.createElement("label"); l.textContent = NETS[k];
      var i = document.createElement("input"); i.name = "link_" + k; i.type = "url"; i.maxLength = 200; i.placeholder = "https://";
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
        csrf = j.csrf || csrf; user = j.user; show(); msg("Connecté.", true);
      });
    };
  }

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
      user.bio = j.bio; user.links = j.links; msg("Profil enregistré.", true);
    });
  });
  var lo = $("#acc-logout");
  if (lo) lo.addEventListener("click", function () { api("POST", "logout", {}).then(function () { user = null; load(); msg("Déconnecté.", true); }); });
  var del = $("#acc-delete");
  if (del) del.addEventListener("click", function () {
    var p = prompt("Pour supprimer définitivement ton compte, saisis ton mot de passe :");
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
      var box = $("#acc-google"), btn = $("#acc-gbtn");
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
        box.hidden = false;
      }
      var sc = document.createElement("script"); sc.src = "https://accounts.google.com/gsi/client"; sc.async = true; sc.onload = draw;
      document.head.appendChild(sc);
    }).catch(function () {});
  }
  load();
  if ($("#acc-google")) googleButton();
})();
