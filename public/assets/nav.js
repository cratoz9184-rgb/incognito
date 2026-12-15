(function () {
  "use strict";
  var b = document.getElementById("burger"), m = document.getElementById("menu"), top = document.querySelector(".top");
  if (!b || !m) return;
  function set(open) { top.classList.toggle("open", open); b.setAttribute("aria-expanded", open ? "true" : "false"); }
  b.addEventListener("click", function () { set(!top.classList.contains("open")); });
  m.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  document.addEventListener("click", function (e) { if (!top.contains(e.target)) set(false); });
})();
