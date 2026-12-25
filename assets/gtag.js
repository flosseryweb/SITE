/* Google tag for The Flossery: Google Ads (account 584-082-0909, tag AW-785479041) and Google Analytics 4 (G-ED4310TXPY).
   - Loads on every page, but ONLY after a visitor chooses "Accept all" in the cookie banner.
   - Counts the "Contact" conversion on the /thank-you/ page (Jotform redirects there after a submission).
   - To change the ID, the conversion label or the page list, edit the lines below. */
(function () {
  var ID = 'AW-785479041';
  var GA4 = 'G-ED4310TXPY';
  var CONTACT_CONVERSION = 'AW-785479041/Ox1hCIK07OsaEIHrxfYC';
  var THANK_YOU = '/thank-you/';
  var PAGES = null;   /* null = every page. Or list paths, e.g. ['/services/chiropractic-care/'] */
  var KEY = 'flossery-cookie-choice', loaded = false;
  function path() { var p = location.pathname.replace(/\/index\.html$/, '/'); if (p.slice(-1) !== '/') p += '/'; return p; }
  function onPage() { return !PAGES || PAGES.indexOf(path()) !== -1 || path() === THANK_YOU; }
  function load() {
    if (loaded || !onPage()) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
    window.gtag('js', new Date()); window.gtag('config', ID); window.gtag('config', GA4);
    if (path() === THANK_YOU) window.gtag('event', 'conversion', { send_to: CONTACT_CONVERSION });
  }
  window.flosseryConsent = function (v) { if (v === 'all') load(); };
  var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'all') load();
})();
