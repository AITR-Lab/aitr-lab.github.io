// Filters the publication list by theme. Without JavaScript the full list shows.
(function () {
  var bar = document.querySelector('.filter');
  var buttons = Array.from(bar.querySelectorAll('button'));
  function show(theme) {
    if (!buttons.some(function (b) { return b.dataset.t === theme; })) theme = '';
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.t === theme)); });
    document.querySelectorAll('.pubs li').forEach(function (li) {
      li.hidden = theme !== '' && li.dataset.t.split(' ').indexOf(theme) < 0;
    });
    bar.parentNode.querySelectorAll('.year').forEach(function (y) {
      y.hidden = !y.querySelector('.pubs li:not([hidden])');
    });
  }
  bar.hidden = false;
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    show(b.dataset.t);
    history.replaceState(null, '', b.dataset.t ? '?theme=' + b.dataset.t : location.pathname);
  });
  show(new URLSearchParams(location.search).get('theme') || '');
})();
