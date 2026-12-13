(function () {
var m = document.querySelector('meta[name="viewport"]'); if (m) m.setAttribute("content", "width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover");
var s = document.createElement("style");
s.textContent = "html,body{touch-action:pan-x pan-y;-webkit-text-size-adjust:100%;text-size-adjust:100%}@media (pointer:coarse){input,textarea,select{font-size:16px!important}}";
document.head.appendChild(s);
var o = { passive: false };
["gesturestart", "gesturechange", "gestureend"].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }, o); });
document.addEventListener("touchmove", function (e) { if (e.touches && e.touches.length > 1) e.preventDefault(); }, o);
})();
