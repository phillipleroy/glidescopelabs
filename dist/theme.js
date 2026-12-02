(function () {
  'use strict';
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var button;
  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    var dark = theme === 'dark';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#101d19' : '#fbfcfa');
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    }
  }
  apply(system.matches ? 'dark' : 'light');
  document.addEventListener('DOMContentLoaded', function () {
    button = document.querySelector('.theme-toggle');
    if (!button) return;
    button.hidden = false;
    apply(document.documentElement.dataset.theme);
    button.addEventListener('click', function () {
      apply(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  });
  system.addEventListener('change', function (event) {
    apply(event.matches ? 'dark' : 'light');
  });
})();
