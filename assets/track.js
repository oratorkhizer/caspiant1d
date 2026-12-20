/* Caspian T1D site: GA4 conversion tracking.
   Every WhatsApp, call, booking and download click on any page is sent to GA4
   as its own event so revenue actions can be counted, not just page views. */
(function () {
  var ID = 'G-XQ0QCK1PLQ';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('js', new Date());
  gtag('config', ID, { anonymize_ip: true });

  // gtag.js (about 180 KB) loads on the first tap, scroll or key press, or a
  // few seconds after the page has loaded, whichever comes first. Events sent
  // before then wait in dataLayer and are delivered once it arrives.
  var EVS = ['pointerdown', 'keydown', 'scroll', 'touchstart'], done = false;
  function loadGA() {
    if (done) return; done = true;
    EVS.forEach(function (ev) { window.removeEventListener(ev, loadGA, { passive: true }); });
    if (!window.siteConsent) return; // 21 December 2026: Google Analytics waits for a yes
    window.siteConsent(function () {
      var s = document.createElement('script'); s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
      document.head.appendChild(s);
    });
  }
  EVS.forEach(function (ev) { window.addEventListener(ev, loadGA, { passive: true }); });
  function later() { setTimeout(loadGA, 3500); }
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);

  function classify(a) {
    var h = (a.getAttribute('href') || '').toLowerCase();
    if (h.indexOf('wa.me') > -1 || h.indexOf('whatsapp.com') > -1) return 'whatsapp_click';
    if (h.indexOf('tel:') === 0) return 'call_click';
    if (h.indexOf('eka.care') > -1) return 'book_click';
    if (h.indexOf('.pdf') > -1) return 'resource_download';
    if (h.indexOf('amzn') > -1 || h.indexOf('amazon.') > -1) return 'book_amazon_click';
    if (h.indexOf('share.google') > -1 || h.indexOf('maps') > -1) return 'directions_click';
    return null;
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var name = classify(a);
    if (!name) return;
    var section = a.closest('section, header, footer, .mbar');
    gtag('event', name, {
      link_url: a.getAttribute('href'),
      link_text: (a.textContent || '').trim().slice(0, 80),
      page_path: location.pathname,
      placement: section ? (section.id || section.className || section.tagName).toString().slice(0, 40) : 'body'
    });
  }, true);
})();
