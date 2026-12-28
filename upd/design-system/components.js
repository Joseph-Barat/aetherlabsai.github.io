/* Makes the AetherLabs menu, tabs, switch and expanding list work. Load at the end of the page. */
(function () {
  document.querySelectorAll('.al-menu, .al-tabs, .al-seg').forEach(function (group) {
    var pill = group.querySelector(':scope > b'), buttons = [].slice.call(group.querySelectorAll('button'));
    function current() { return group.querySelector('[aria-pressed=true]') || buttons[0]; }
    function to(b) { if (pill) { pill.style.left = b.offsetLeft + 'px'; pill.style.width = b.offsetWidth + 'px'; } }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); to(b); });
      if (group.matches('.al-menu')) b.addEventListener('mouseenter', function () { to(b); });
    });
    group.addEventListener('mouseleave', function () { to(current()); });
    function place() { to(current()); }
    place(); addEventListener('resize', place);
    if (document.fonts) document.fonts.ready.then(place);
  });
  document.querySelectorAll('.al-expand').forEach(function (list) {
    var items = [].slice.call(list.children);
    items.forEach(function (b) {
      b.addEventListener('click', function () {
        var open = b.getAttribute('aria-expanded') !== 'true';
        items.forEach(function (x) { x.setAttribute('aria-expanded', x === b && open); });
      });
    });
  });
})();
