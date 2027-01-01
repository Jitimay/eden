(function () {
  var groups = document.querySelectorAll('.header-group');
  groups.forEach(function (group) {
    var button = group.querySelector('.header-trigger');
    var panel = group.querySelector('.header-panel');
    if (!button || !panel) return;
    function setOpen(open) {
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
    }
    button.addEventListener('click', function () {
      var open = button.getAttribute('aria-expanded') !== 'true';
      groups.forEach(function (other) {
        if (other !== group) {
          var otherBtn = other.querySelector('.header-trigger');
          var otherPanel = other.querySelector('.header-panel');
          if (otherBtn && otherPanel) {
            otherBtn.setAttribute('aria-expanded', 'false');
            otherPanel.hidden = true;
          }
        }
      });
      setOpen(open);
    });
    group.addEventListener('mouseenter', function () { setOpen(true); });
    group.addEventListener('mouseleave', function () { setOpen(false); });
  });

  document.addEventListener('pointerdown', function (event) {
    var menu = document.querySelector('.mobile-nav');
    if (menu && menu.open && !menu.contains(event.target)) menu.open = false;
  });

  var dialog = document.getElementById('eden-view');
  var image = document.getElementById('eden-view-image');
  var caption = document.getElementById('eden-view-caption');
  var items = [];
  var index = 0;

  function show(i) {
    if (!items.length) return;
    index = (i + items.length) % items.length;
    image.src = items[index].src;
    image.alt = items[index].caption;
    caption.textContent = items[index].caption;
  }

  document.querySelectorAll('[data-gallery]').forEach(function (grid) {
    grid.querySelectorAll('[data-gallery-item]').forEach(function (button, i) {
      button.addEventListener('click', function () {
        items = Array.prototype.map.call(grid.querySelectorAll('[data-gallery-item]'), function (el) {
          return { src: el.getAttribute('data-src'), caption: el.getAttribute('data-caption') };
        });
        show(i);
        if (dialog && dialog.showModal) dialog.showModal();
      });
    });
  });

  if (dialog) {
    dialog.querySelector('[data-gallery-prev]').addEventListener('click', function () { show(index - 1); });
    dialog.querySelector('[data-gallery-next]').addEventListener('click', function () { show(index + 1); });
    dialog.querySelector('[data-gallery-close]').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') show(index + 1);
      if (event.key === 'ArrowLeft') show(index - 1);
    });
  }
})();
