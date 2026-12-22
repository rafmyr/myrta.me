// Stare adresy ?lang=en / ?lang=pl prowadzą na osobną stronę w danym języku.
(function () {
  var s = document.currentScript, l = new URLSearchParams(location.search).get('lang');
  if (l && l === s.dataset.lang) location.replace(s.dataset.url + location.hash);
})();
