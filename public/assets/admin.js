(function () {
  "use strict";
  var csrf = "", page = 0, term = "", pages = 1;
  var $ = function (s) { return document.querySelector(s); };

  function api(method, path, data) {
    var o = { method: method, credentials: "same-origin", headers: { "Accept": "application/json" } };
    if (method === "POST") { o.headers["Content-Type"] = "application/json"; o.headers["X-CSRF-Token"] = csrf; o.body = JSON.stringify(data || {}); }
    return fetch("/api/" + path, o).then(function (r) { return r.json().catch(function () { return { ok: false, error: "Erreur serveur." }; }); });
  }
  function msg(t, ok) { var m = $("#adm-msg"); m.textContent = t || ""; m.className = "msg " + (ok ? "ok" : "err"); m.hidden = !t; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function day(s) { return s ? String(s).slice(0, 10).split("-").reverse().join("/") : "—"; }

  var GROUPS = [
    ["En direct", [["online_now", "Joueurs en ligne (5 min)"], ["online_15m", "Vus (15 min)"], ["rooms_open", "Salons ouverts"], ["players_in_rooms", "Joueurs en salon"]]],
    ["Joueurs", [["users", "Comptes au total"], ["new_today", "Nouveaux aujourd'hui"], ["new_7d", "Nouveaux (7 j)"], ["new_30d", "Nouveaux (30 j)"], ["active_24h", "Actifs (24 h)"], ["active_7d", "Actifs (7 j)"], ["active_30d", "Actifs (30 j)"], ["google_users", "Comptes Google"], ["with_email", "Avec e-mail"]]],
    ["Parties", [["games_today", "Aujourd'hui"], ["games_7d", "7 jours"], ["games_month", "Ce mois-ci"], ["games_total", "Total"], ["players_playing_7d", "Joueurs ayant joué (7 j)"]]],
    ["Business et modération", [["plus", "Incognito+ actifs"], ["plus_rate", "Taux Incognito+ (%)"], ["banned", "Suspendus"], ["xp_total", "XP distribué"], ["avg_xp", "XP moyen par joueur"]]]
  ];
  var ROLES = { civil: "Civil", undercover: "Undercover", mrwhite: "Mr. White" };
  var lastStats = 0;

  function fmt(n) { return typeof n === "number" ? n.toLocaleString("fr-FR") : String(n); }

  function bars(title, data) {
    var c = el("div", "card adm-chart"); c.appendChild(el("h3", "m0", title));
    var max = 1; data.forEach(function (x) { if (x.c > max) max = x.c; });
    var row = el("div", "adm-bars");
    data.forEach(function (x) {
      var col = el("div", "adm-col"); var bar = el("i"); bar.style.height = Math.max(3, Math.round(x.c * 100 / max)) + "%";
      bar.title = day(x.d) + " : " + x.c; col.appendChild(el("span", "adm-n", String(x.c))); col.appendChild(bar);
      col.appendChild(el("span", "adm-d", x.d.slice(8, 10))); row.appendChild(col);
    });
    c.appendChild(row); return c;
  }

  function list(title, items) {
    var c = el("div", "card"); c.appendChild(el("h3", "m0", title));
    var ul = el("ul", "adm-list");
    if (!items.length) ul.appendChild(el("li", "muted", "Rien pour l'instant."));
    items.forEach(function (t) { ul.appendChild(el("li", "", t)); });
    c.appendChild(ul); return c;
  }

  function loadStats() {
    api("GET", "admin/stats").then(function (j) {
      var box = $("#adm-stats"); box.textContent = "";
      if (!j.ok) { msg(j.error || "Accès refusé.", false); return; }
      lastStats = Date.now();
      GROUPS.forEach(function (g) {
        box.appendChild(el("h2", "adm-h", g[0]));
        var grid = el("div", "adm-grid");
        g[1].forEach(function (l) {
          var c = el("div", "card adm-stat" + (l[0] === "online_now" ? " live" : ""));
          c.appendChild(el("b", "", fmt(j.stats[l[0]]))); c.appendChild(el("span", "muted", l[1])); grid.appendChild(c);
        });
        box.appendChild(grid);
      });
      box.appendChild(el("h2", "adm-h", "Évolution (14 derniers jours)"));
      var ch = el("div", "adm-grid2");
      ch.appendChild(bars("Inscriptions par jour", j.signups)); ch.appendChild(bars("Parties par jour", j.games_series));
      box.appendChild(ch);
      box.appendChild(el("h2", "adm-h", "Détails"));
      var d = el("div", "adm-grid2");
      var rl = Object.keys(ROLES).map(function (k) {
        var r = j.roles[k] || { games: 0, wins: 0 };
        return ROLES[k] + " : " + r.games + " parties, " + (r.games ? Math.round(r.wins * 100 / r.games) : 0) + " % de victoires";
      });
      d.appendChild(list("Rôles joués", rl));
      d.appendChild(list("Top du mois", j.top_month.map(function (t, i) { return (i + 1) + ". " + t.pseudo + " : " + t.points + " pts (" + t.games + " parties)"; })));
      d.appendChild(list("Derniers inscrits", j.recent.map(function (u) { return u.pseudo + (u.google ? " (Google)" : "") + " · " + day(u.created_at); })));
      box.appendChild(d);
      var note = el("p", "muted adm-note", "Mise à jour automatique toutes les 30 secondes. « En ligne » = comptes connectés vus il y a moins de 5 minutes : les visiteurs sans compte ne sont pas comptés. Les jours sont en heure UTC.");
      box.appendChild(note);
    });
  }
  setInterval(function () { if (!document.hidden) loadStats(); }, 30000);

  function button(label, fn, cls) {
    var b = el("button", "btn " + (cls || "alt"), label); b.type = "button"; b.addEventListener("click", fn); return b;
  }

  function act(path, data, ok) {
    api("POST", path, data).then(function (j) {
      if (!j.ok) { msg(j.error || "Erreur.", false); return; }
      msg(ok, true); loadStats(); loadUsers();
    });
  }

  function row(u) {
    var tr = el("tr");
    var who = el("td"); who.appendChild(el("b", "", u.pseudo)); who.appendChild(el("br"));
    who.appendChild(el("span", "muted", (u.email || "pas d'e-mail") + (u.google ? " · Google" : "") + " · inscrit le " + day(u.created_at)));
    tr.appendChild(who);
    tr.appendChild(el("td", "", "Niv. " + u.level + " · " + u.xp + " pts"));
    tr.appendChild(el("td", "", day(u.last_seen)));
    var st = [];
    if (u.banned) st.push("Suspendu");
    if (u.plus) st.push("Incognito+ jusqu'au " + day(u.plus_until));
    tr.appendChild(el("td", "", st.join(" · ") || "Actif"));
    var a = el("td", "adm-actions");
    a.appendChild(button(u.banned ? "Réactiver" : "Suspendre", function () {
      if (!u.banned && !confirm("Suspendre " + u.pseudo + " ?")) return;
      act("admin/ban", { id: u.id, banned: !u.banned }, u.banned ? "Joueur réactivé." : "Joueur suspendu.");
    }));
    a.appendChild(button("+30 j Plus", function () { act("admin/plus", { id: u.id, days: 30 }, "30 jours d'Incognito+ offerts."); }));
    if (u.plus) a.appendChild(button("Retirer Plus", function () { act("admin/plus", { id: u.id, days: 0 }, "Incognito+ retiré."); }));
    tr.appendChild(a);
    return tr;
  }

  function loadUsers() {
    api("GET", "admin/users?page=" + page + "&q=" + encodeURIComponent(term)).then(function (j) {
      if (!j.ok) { msg(j.error || "Accès refusé.", false); return; }
      var tb = $("#adm-table tbody"); tb.textContent = "";
      if (!j.users.length) { var tr = el("tr"), td = el("td", "muted", "Aucun joueur."); td.colSpan = 5; tr.appendChild(td); tb.appendChild(tr); }
      j.users.forEach(function (u) { tb.appendChild(row(u)); });
      pages = Math.max(1, Math.ceil(j.total / j.per));
      $("#adm-page").textContent = "Page " + (page + 1) + " / " + pages + " · " + j.total + " joueur" + (j.total > 1 ? "s" : "");
      $("#adm-prev").disabled = page <= 0; $("#adm-next").disabled = page >= pages - 1;
    });
  }

  $("#adm-search").addEventListener("submit", function (e) { e.preventDefault(); term = this.q.value.trim(); page = 0; loadUsers(); });
  $("#adm-prev").addEventListener("click", function () { if (page > 0) { page--; loadUsers(); } });
  $("#adm-next").addEventListener("click", function () { if (page < pages - 1) { page++; loadUsers(); } });

  api("GET", "me").then(function (j) { csrf = j.csrf || ""; if (!j.admin) { location.href = "/compte"; return; } loadStats(); loadUsers(); });
})();
