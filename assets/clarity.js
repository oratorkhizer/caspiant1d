/* Microsoft Clarity (project z7zgvd25jo, Strict masking set in Clarity).
   Loaded once per page, only after the page has finished loading, so it never
   blocks rendering. Every page on this site is a public education page; there
   are no forms, logins or report tools here. */
(function () {
  if (window.clarity) return;
  /* 21 December 2026: only after a yes to the cookie question (consent.js). */
  function load() { if (window.siteConsent) window.siteConsent(begin); }
  function begin() {
    if (window.clarity) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", "z7zgvd25jo");
  }
  // Starts on the first tap, scroll or key press, or a few seconds after the
  // page has loaded, so the recorder never competes with the first paint.
  var EVS = ["pointerdown", "keydown", "scroll", "touchstart"];
  function kick() {
    EVS.forEach(function (ev) { window.removeEventListener(ev, kick, { passive: true }); });
    load();
  }
  EVS.forEach(function (ev) { window.addEventListener(ev, kick, { passive: true }); });
  function later() { setTimeout(kick, 3500); }
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later, { once: true });
})();
