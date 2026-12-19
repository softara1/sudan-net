/* Sudan Net dark mode runtime fixes. Inline !important beats the theme's cross-origin rules.
   Everything is reverted when the site is not in dark mode, so toggling stays clean. */
(function () {
  var STRIP = "main#topic .post-item>div>div[id]";
  var ICONS = ".sn-id-contact a";
  var SURF = ".block.forum-hidden,.block-header.forum-hideable,#add_username,input#find_user,input.btn.btn-flat,input.btn.btn-default,div.btn.btn-flat.btn-icon";
  function dark() { return document.documentElement.matches(".sn-dark"); }
  function frames() { return document.querySelectorAll(".sceditor-container iframe"); }
  function apply() {
    try {
    frames().forEach(function (f) {
      var d = f.contentDocument;
      if (!d || !d.body || !d.head) return;
      if (!d.getElementById("x")) {
        var s = d.createElement("style");
        s.id = "x";
        s.textContent = "html,body{background-color:#111827!important;color:#e5e7eb!important}body *{color:#e5e7eb!important}body a{color:#93c5fd!important}";
        d.head.appendChild(s);
      }
      d.body.style.setProperty("color", "#e5e7eb", "important");
    });
    document.querySelectorAll(STRIP).forEach(function (p) {
      p.style.setProperty("background", "#233553", "important");
    });
    document.querySelectorAll(ICONS).forEach(function (a) {
      a.style.setProperty("background", "#273244", "important");
    });
    document.querySelectorAll(SURF).forEach(function (e) {
      e.style.setProperty("background", "#273244", "important");
      e.style.setProperty("color", "#e5e7eb", "important");
      e.style.setProperty("border-color", "#374151", "important");
    });
    if (!document.getElementById("sn-ph")) {
      var st = document.createElement("style");
      st.id = "sn-ph";
      st.textContent = "html.sn-dark input::placeholder,html.sn-dark textarea::placeholder{color:#9ca3af!important;opacity:1!important}";
      document.head.appendChild(st);
    }
    } catch (e) {}
  }
  function revert() {
    frames().forEach(function (f) {
      var d = f.contentDocument;
      if (!d) return;
      var x = d.getElementById("x");
      if (x) x.parentNode.removeChild(x);
      if (d.body) d.body.style.removeProperty("color");
    });
    document.querySelectorAll(STRIP).forEach(function (p) { p.style.removeProperty("background"); });
    document.querySelectorAll(ICONS).forEach(function (a) { a.style.removeProperty("background"); });
    document.querySelectorAll(SURF).forEach(function (e) {
      e.style.removeProperty("background");
      e.style.removeProperty("color");
      e.style.removeProperty("border-color");
    });
    var st = document.getElementById("sn-ph");
    if (st) st.parentNode.removeChild(st);
  }
  function run() { if (dark()) apply(); else revert(); }
  setInterval(run, 900);
  if (document.readyState !== "loading") run();
  else document.addEventListener("DOMContentLoaded", run);
})();

/* Ramadan 1448 strip: one thin line, countdown to 2027-02-08 00:00 Sudan time (+02:00). */
(function () {
  var TARGET = Date.UTC(2027, 1, 7, 22, 0, 0);
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var el = document.getElementById("snRamadan");
    if (!el) return;
    var diff = TARGET - Date.now();
    if (diff <= 0) { el.style.display = "none"; return; }
    var s = Math.floor(diff / 1000);
    var d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    var dd = el.querySelector(".snr-d"), tt = el.querySelector(".snr-t");
    if (dd) dd.textContent = d;
    if (tt) tt.textContent = pad(h) + ":" + pad(m) + ":" + pad(sec);
  }
  function build() {
    if (document.getElementById("snRamadan")) return;
    var host = document.getElementById("wrap") || document.body;
    if (!host) return;
    var el = document.createElement("div");
    el.id = "snRamadan";
    el.setAttribute("role", "status");
    el.innerHTML = '<span class="snr-crescent">\uD83C\uDF19</span><span class="snr-text">\u0627\u0644\u0644\u0647\u0645 \u0628\u0644\u0651\u063A\u0646\u0627 \u0631\u0645\u0636\u0627\u0646</span><span class="snr-cd"><b class="snr-d">\u2013</b> \u064A\u0648\u0645 <span class="snr-t">--:--:--</span></span>';
    host.insertBefore(el, host.firstChild);
    tick();
    setInterval(tick, 1000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
