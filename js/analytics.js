/* Privacy-friendly visitor counting with GoatCounter (no cookies, no personal data).
   Switched on only when data/site-config.js has a goatcounter code. */
(function () {
  var code = ((window.SITE_CONFIG || {}).goatcounter || "").trim();
  if (!/^[a-z0-9-]+$/i.test(code)) return;
  var host = location.hostname;
  if (host !== "samiulalam.site" && host !== "www.samiulalam.site" && host !== "kbdsamiul.github.io") return; /* do not count local previews */
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count");
  document.head.appendChild(s);
  document.addEventListener("DOMContentLoaded", function () {
    var n = document.getElementById("analyticsNote");
    if (n) n.hidden = false;
  });
})();
