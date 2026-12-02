(function (root) {
  'use strict';
  function getCheckoutUrl(product) {
    if (!product || product.saleReady !== true || typeof product.gumroadUrl !== 'string') return null;
    try {
      var url = new URL(product.gumroadUrl);
      var allowedHost = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)?gumroad\.com$/i.test(url.hostname);
      var allowedPath = /^\/l\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname);
      if (url.protocol !== 'https:' || !allowedHost || !allowedPath || url.username || url.password || url.port || url.search || url.hash) return null;
      return url.href;
    } catch (_) {
      return null;
    }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { getCheckoutUrl: getCheckoutUrl };
  else root.GlideScopeCheckout = Object.freeze({ getCheckoutUrl: getCheckoutUrl });
})(typeof window !== 'undefined' ? window : globalThis);
