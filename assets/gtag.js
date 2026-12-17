/* Google tag (Google Ads) for The Flossery.
   - Loads ONLY on the pages listed below, and ONLY after a visitor chooses "Accept all" in the cookie banner.
   - Change the ID or the page list here; nothing else needs editing. */
(function () {
  var ID = 'AW-785479041';
  var PAGES = [
    '/services/snoring-and-sleep-apnea/',
    '/services/jaw-pain-and-headaches/',
    '/services/chiropractic-care/',
    '/services/functional-orthodontics/',
    '/services/tongue-tie-release/',
    '/services/myofunctional-therapy/'
  ];
  var KEY = 'flossery-cookie-choice', loaded = false;
  function onPage() {
    var p = location.pathname.replace(/\/index\.html$/, '/'); if (p.slice(-1) !== '/') p += '/';
    return PAGES.indexOf(p) !== -1;
  }
  function load() {
    if (loaded || !onPage()) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
    window.gtag('js', new Date()); window.gtag('config', ID);
  }
  window.flosseryConsent = function (v) { if (v === 'all') load(); };
  var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'all') load();
})();
