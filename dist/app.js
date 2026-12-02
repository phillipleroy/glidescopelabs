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
  heading.textContent = 'Available on Gumroad';
  var description = document.createElement('span');
  description.textContent = 'See the price, full product details, and purchase options on Gumroad.';
  var link = document.createElement('a');
  link.className = 'button checkout-link';
  link.href = url;
  link.textContent = 'Buy on Gumroad';
  link.setAttribute('aria-label', 'Buy CSDM and CMDB Assessment on Gumroad');
  panel.replaceChildren(heading, description, link);
  status.textContent = 'Available';
})();
