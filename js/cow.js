// A small cow in the corner whose eyes follow the mouse / finger.
(function () {
  var svg = '' +
    '<svg viewBox="0 0 200 190" aria-hidden="true">' +
      // horns
      '<path d="M58 42 C46 30 44 16 52 8 C56 22 64 30 74 36 Z" fill="#e9dcc3"/>' +
      '<path d="M142 42 C154 30 156 16 148 8 C144 22 136 30 126 36 Z" fill="#e9dcc3"/>' +
      // ears
      '<g class="cow-ear cow-ear-l"><ellipse cx="34" cy="70" rx="30" ry="14" transform="rotate(-20 34 70)" fill="#1d2420"/>' +
        '<ellipse cx="36" cy="70" rx="18" ry="7" transform="rotate(-20 36 70)" fill="#f2a7a7"/></g>' +
      '<g class="cow-ear cow-ear-r"><ellipse cx="166" cy="70" rx="30" ry="14" transform="rotate(20 166 70)" fill="#fff" stroke="#1d2420" stroke-width="3"/>' +
        '<ellipse cx="164" cy="70" rx="18" ry="7" transform="rotate(20 164 70)" fill="#f2a7a7"/></g>' +
      // head
      '<path d="M100 26 C140 26 160 52 160 92 C160 128 146 150 100 150 C54 150 40 128 40 92 C40 52 60 26 100 26 Z" fill="#fff" stroke="#1d2420" stroke-width="3"/>' +
      // patches
      '<path d="M100 27 C78 27 58 38 50 58 C62 70 82 66 90 54 C96 44 104 36 100 27 Z" fill="#1d2420"/>' +
      '<path d="M158 82 C150 70 132 70 126 82 C120 96 128 112 146 114 C154 110 160 100 158 82 Z" fill="#1d2420"/>' +
      // eyes
      '<g class="cow-eye" data-cx="74" data-cy="88"><circle cx="74" cy="88" r="23" fill="#fff" stroke="#1d2420" stroke-width="3"/>' +
        '<g class="cow-look"><circle cx="74" cy="88" r="14" fill="#1d2420"/><circle cx="79" cy="83" r="5.5" fill="#fff"/><circle cx="70" cy="93" r="2.3" fill="#fff"/></g></g>' +
      '<g class="cow-eye" data-cx="126" data-cy="88"><circle cx="126" cy="88" r="23" fill="#fff" stroke="#1d2420" stroke-width="3"/>' +
        '<g class="cow-look"><circle cx="126" cy="88" r="14" fill="#1d2420"/><circle cx="131" cy="83" r="5.5" fill="#fff"/><circle cx="122" cy="93" r="2.3" fill="#fff"/></g></g>' +
      // cheeks
      '<ellipse cx="44" cy="124" rx="10" ry="6" fill="#f5a3a3" opacity=".8"/>' +
      '<ellipse cx="156" cy="124" rx="10" ry="6" fill="#f5a3a3" opacity=".8"/>' +
      // muzzle
      '<ellipse cx="100" cy="148" rx="56" ry="34" fill="#f5b8b8" stroke="#1d2420" stroke-width="3"/>' +
      '<ellipse cx="81" cy="145" rx="7.5" ry="10" fill="#c97b7b"/>' +
      '<ellipse cx="119" cy="145" rx="7.5" ry="10" fill="#c97b7b"/>' +
      '<path d="M88 167 Q100 175 112 167" fill="none" stroke="#c97b7b" stroke-width="3" stroke-linecap="round"/>' +
    '</svg>' +
    '<span class="cow-bubble" aria-hidden="true">Muh!</span>';

  function init() {
    var cow = document.createElement('div');
    cow.className = 'cow';
    cow.innerHTML = svg;
    document.body.appendChild(cow);

    var svgEl = cow.querySelector('svg');
    var eyes = Array.prototype.map.call(cow.querySelectorAll('.cow-eye'), function (g) {
      return {
        cx: +g.getAttribute('data-cx'),
        cy: +g.getAttribute('data-cy'),
        look: g.querySelector('.cow-look')
      };
    });

    var target = null, frame = 0;
    var MAX = 7; // how far a pupil may move inside the eye (SVG units)

    function look() {
      frame = 0;
      if (!target) return;
      var box = svgEl.getBoundingClientRect();
      var scale = box.width / 200;
      eyes.forEach(function (e) {
        var ex = box.left + e.cx * scale, ey = box.top + e.cy * scale;
        var dx = target.x - ex, dy = target.y - ey;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        var r = Math.min(MAX, dist / 25);
        var ox = dx / dist * r, oy = dy / dist * r;
        e.look.setAttribute('transform', 'translate(' + ox.toFixed(2) + ' ' + oy.toFixed(2) + ')');
      });
    }
    function follow(x, y) {
      target = { x: x, y: y };
      if (!frame) frame = requestAnimationFrame(look);
    }

    window.addEventListener('mousemove', function (ev) { follow(ev.clientX, ev.clientY); }, { passive: true });
    // touch: follow the finger while it touches or drags (also while scrolling)
    ['touchstart', 'touchmove'].forEach(function (type) {
      window.addEventListener(type, function (ev) {
        var t = ev.touches[0];
        if (t) follow(t.clientX, t.clientY);
      }, { passive: true });
    });

    // blink every few seconds
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      (function blinkLater() {
        setTimeout(function () {
          cow.classList.add('blink');
          setTimeout(function () { cow.classList.remove('blink'); blinkLater(); }, 160);
        }, 2500 + Math.random() * 3500);
      })();
    }

    // click / tap: Muh!
    cow.addEventListener('click', function () {
      cow.classList.remove('moo');
      void cow.offsetWidth; // restart the animation
      cow.classList.add('moo');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
