// nap5k monetization script - client only
// This script only runs in the browser where document is defined
(function() {
  if (typeof document === 'undefined') return;
  var s = document.createElement('script');
  s.dataset.zone = '12466853';
  s.src = 'https://nap5k.com/tag.min.js';
  var element = document.documentElement;
  var body = document.body;
  if (body && element) {
    var target = element.parentNode === body ? body : element;
    target.appendChild(s);
  }
})();