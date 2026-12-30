/*
  The Flossery: Google tag with Consent Mode v2
  Replaces /assets/gtag.js

  What changed:
  - The Google tag now loads on every page, but starts with all storage DENIED.
    Until a visitor clicks "Accept all", Google sets no ad or analytics cookies
    and only receives cookieless pings, which it uses to estimate conversions.
  - "Accept all" switches storage to GRANTED (same as before).
  - A saved choice (localStorage 'flossery-cookie-choice') is applied on every page.
  - The banner keeps calling window.flosseryConsent('all') exactly as it does now.
*/
(function () {
  var ADS_ID = 'AW-785479041';
  var GA4_ID = 'G-ED4310TXPY';
  var CONTACT_CONVERSION = 'AW-785479041/Ox1hCIK07OsaEIHrxfYC';
  var STORAGE_KEY = 'flossery-cookie-choice';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  function savedChoice() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  // 1. Default: everything denied until the visitor accepts.
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', false);

  // 2. If they already chose "Accept all" on an earlier visit, apply it now.
  if (savedChoice() === 'all') {
    gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted'
    });
  }

  // 3. Load the Google tag on every page.
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ADS_ID;
  document.head.appendChild(s);

  gtag('js', new Date());
  gtag('config', ADS_ID);
  gtag('config', GA4_ID);

  // 4. Count a booking on the thank-you page (Jotform redirects here).
  if (/^\/thank-you\/?$/.test(location.pathname)) {
    gtag('event', 'conversion', { send_to: CONTACT_CONVERSION });
  }

  // 5. Called by the cookie banner. 'all' = Accept all; anything else = essential only.
  window.flosseryConsent = function (v) {
    var granted = v === 'all' ? 'granted' : 'denied';
    gtag('consent', 'update', {
      ad_storage: granted,
      ad_user_data: granted,
      ad_personalization: granted,
      analytics_storage: granted
    });
  };
})();
