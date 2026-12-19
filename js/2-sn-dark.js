/* Sudan Net dark mode runtime fixes (inline !important wins over the theme's cross-origin rules) */
(function () {
  function dark() { return document.documentElement.matches(".sn-dark"); }
  function run() {
    if (!dark()) return;
    // quick-reply editor iframe: dark background + light typing color
    document.querySelectorAll(".sceditor-container iframe").forEach(function (f) {
      var d = f.contentDocument;
      if (!d) return;
      if (!d.getElementById("x")) {
        var s = d.createElement("style");
        s.id = "x";
        s.textContent = "html,body{background-color:#111827!important;color:#e5e7eb!important}";
        d.head.appendChild(s);
      }
      if (d.body) d.body.style.setProperty("color", "#e5e7eb", "important");
    });
    // first-post title strip (unclassed div keyed by post id)
    document.querySelectorAll("main#topic .post-item>div>div[id]").forEach(function (p) {
      p.style.setProperty("background", "#233553", "important");
    });
    // author contact circles (@, mail, profile)
    document.querySelectorAll(".sn-id-contact a").forEach(function (a) {
      a.style.setProperty("background", "#273244", "important");
    });
  }
  setInterval(run, 900);
  if (document.readyState !== "loading") run();
  else document.addEventListener("DOMContentLoaded", run);
})();
