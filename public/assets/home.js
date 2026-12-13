/* Animations de la page d'accueil : apparitions au défilement, compteurs, parallaxe douce. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rv = [].slice.call(document.querySelectorAll(".rv"));
  rv.forEach(function (el, i) { el.style.setProperty("--d", ((i % 4) * 80) + "ms"); });

  function countUp(el) {
    var n = parseInt(el.getAttribute("data-count"), 10), plus = el.getAttribute("data-plus") === "1";
    if (reduce || isNaN(n) || n === 0) return;
    var t0 = null, dur = 1100;
    function f(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(n * e) + (plus && k === 1 ? "+" : "");
      if (k < 1) requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }

  if (!("IntersectionObserver" in window) || reduce) { rv.forEach(function (e) { e.classList.add("in"); }); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); io.unobserve(e.target);
        [].forEach.call(e.target.querySelectorAll("[data-count]"), countUp);
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });
    rv.forEach(function (e) { io.observe(e); });
  }

  var stage = document.querySelector(".h-stage");
  if (stage && !reduce && window.matchMedia("(pointer:fine)").matches) {
    var raf = 0;
    window.addEventListener("pointermove", function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        stage.style.setProperty("--px", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
        stage.style.setProperty("--py", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
      });
    }, { passive: true });
  }
  var top = document.querySelector(".top");
  if (top) {
    var onScroll = function () { top.classList.toggle("scrolled", window.scrollY > 12); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
})();
