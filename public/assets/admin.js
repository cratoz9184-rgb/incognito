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

  var LABELS = [["users", "Joueurs"], ["new_7d", "Nouveaux (7 j)"], ["active_24h", "Actifs (24 h)"], ["active_7d", "Actifs (7 j)"], ["plus", "Incognito+"], ["banned", "Suspendus"], ["games_7d", "Parties (7 j)"], ["games_total", "Parties (total)"], ["rooms_open", "Salons ouverts"]];

  function loadStats() {
    api("GET", "admin/stats").then(function (j) {
      var box = $("#adm-stats"); box.textContent = "";
      if (!j.ok) { msg(j.error || "Accès refusé.", false); return; }
      LABELS.forEach(function (l) {
        var c = el("div", "card adm-stat"); c.appendChild(el("b", "", String(j.stats[l[0]]))); c.appendChild(el("span", "muted", l[1])); box.appendChild(c);
      });
    });
  }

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
