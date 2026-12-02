(function () {
  'use strict';
  var key = 'glidescope-theme';
  var preference;
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  try { preference = localStorage.getItem(key); } catch (error) {}
  if (preference !== 'light' && preference !== 'dark') preference = null;
  var button;
  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    var dark = theme === 'dark';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#101d19' : '#fbfcfa');
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
      button.querySelector('.theme-label').textContent = dark ? 'Light' : 'Dark';
    }
  }
  apply(preference || (system.matches ? 'dark' : 'light'));
  document.addEventListener('DOMContentLoaded', function () {
    button = document.querySelector('.theme-toggle');
    if (!button) return;
    button.hidden = false;
    apply(document.documentElement.dataset.theme);
    button.addEventListener('click', function () {
      preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, preference); } catch (error) {}
      apply(preference);
    });
  });
  system.addEventListener('change', function (event) {
    if (!preference) apply(event.matches ? 'dark' : 'light');
  });
})();
