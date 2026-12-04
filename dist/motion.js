(function () {
  'use strict';
  var visual = document.querySelector('.hero-visual');
  var button = document.querySelector('.motion-toggle');
  if (!visual || !button) return;
  button.hidden = false;
  button.addEventListener('click', function () {
    var paused = visual.classList.toggle('motion-paused');
    var label = paused ? 'Play animation' : 'Pause animation';
    button.setAttribute('aria-label', label);
    button.title = label;
  });
})();
