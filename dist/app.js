(function () {
  'use strict';
  // The static page is the default: coming soon, with no purchase link.
  // Missing scripts/config or an invalid destination leave that state intact.
  if (!window.GlideScopeCheckout) return;
  var url = window.GlideScopeCheckout.getCheckoutUrl(window.GLIDESCOPE_PRODUCT);
  if (!url) return;
  var panel = document.querySelector('#product-purchase');
  var status = document.querySelector('#product-availability');
  if (!panel || !status) return;
  var heading = document.createElement('p');
  heading.className = 'product-price';
  heading.textContent = '€99';
  var description = document.createElement('span');
  description.className = 'checkout-reassurance';
  description.textContent = 'Secure checkout via Gumroad · Download after purchase';
  var link = document.createElement('a');
  link.className = 'button checkout-link';
  link.href = url;
  link.textContent = 'Get the assessment';
  link.setAttribute('aria-label', 'Get the CSDM Assessment Package');
  panel.replaceChildren(heading, link, description);
  status.textContent = 'Available';
})();
