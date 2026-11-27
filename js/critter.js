// A small animal in the corner whose eyes follow the mouse / finger.
// Usage: <script src="js/critter.js" data-animal="cow|cat|pig" defer></script>
(function () {
  var script = document.currentScript;
  var INK = '#1d2420';

  function eye(cx, cy) {
    return '<g class="critter-eye" data-cx="' + cx + '" data-cy="' + cy + '">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="23" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<g class="critter-look"><circle cx="' + cx + '" cy="' + cy + '" r="14" fill="' + INK + '"/>' +
      '<circle cx="' + (cx + 5) + '" cy="' + (cy - 5) + '" r="5.5" fill="#fff"/>' +
      '<circle cx="' + (cx - 4) + '" cy="' + (cy + 5) + '" r="2.3" fill="#fff"/></g></g>';
  }
  function blush(cx, cy, color, opacity) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="10" ry="6" fill="' + color + '" opacity="' + opacity + '"/>';
  }

  var ANIMALS = {
    cow: {
      sound: 'Muh!',
      svg:
        // horns
        '<path d="M58 42 C46 30 44 16 52 8 C56 22 64 30 74 36 Z" fill="#e9dcc3"/>' +
        '<path d="M142 42 C154 30 156 16 148 8 C144 22 136 30 126 36 Z" fill="#e9dcc3"/>' +
        // ears
        '<g class="critter-ear critter-ear-l"><ellipse cx="34" cy="70" rx="30" ry="14" transform="rotate(-20 34 70)" fill="' + INK + '"/>' +
          '<ellipse cx="36" cy="70" rx="18" ry="7" transform="rotate(-20 36 70)" fill="#f2a7a7"/></g>' +
        '<g class="critter-ear critter-ear-r"><ellipse cx="166" cy="70" rx="30" ry="14" transform="rotate(20 166 70)" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
          '<ellipse cx="164" cy="70" rx="18" ry="7" transform="rotate(20 164 70)" fill="#f2a7a7"/></g>' +
        // head + patches
        '<path d="M100 26 C140 26 160 52 160 92 C160 128 146 150 100 150 C54 150 40 128 40 92 C40 52 60 26 100 26 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M100 27 C78 27 58 38 50 58 C62 70 82 66 90 54 C96 44 104 36 100 27 Z" fill="' + INK + '"/>' +
        '<path d="M158 82 C150 70 132 70 126 82 C120 96 128 112 146 114 C154 110 160 100 158 82 Z" fill="' + INK + '"/>' +
        eye(74, 88) + eye(126, 88) +
        blush(44, 124, '#f5a3a3', '.8') + blush(156, 124, '#f5a3a3', '.8') +
        // muzzle
        '<ellipse cx="100" cy="148" rx="56" ry="34" fill="#f5b8b8" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="81" cy="145" rx="7.5" ry="10" fill="#c97b7b"/>' +
        '<ellipse cx="119" cy="145" rx="7.5" ry="10" fill="#c97b7b"/>' +
        '<path d="M88 167 Q100 175 112 167" fill="none" stroke="#c97b7b" stroke-width="3" stroke-linecap="round"/>'
    },

    cat: {
      sound: 'Miau!',
      svg:
        // pointy ears
        '<g class="critter-ear critter-ear-l"><path d="M42 82 L50 16 L98 50 Z" fill="#f4a259" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M53 68 L57 33 L83 52 Z" fill="#f5b8b8"/></g>' +
        '<g class="critter-ear critter-ear-r"><path d="M158 82 L150 16 L102 50 Z" fill="#f4a259" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M147 68 L143 33 L117 52 Z" fill="#f5b8b8"/></g>' +
        // head
        '<ellipse cx="100" cy="104" rx="66" ry="54" fill="#f4a259" stroke="' + INK + '" stroke-width="3"/>' +
        // tabby stripes
        '<path d="M100 53 V68 M87 55 L89 67 M113 55 L111 67 M36 98 L50 100 M37 112 L50 110 M164 98 L150 100 M163 112 L150 110" stroke="#d97d2b" stroke-width="4.5" stroke-linecap="round" fill="none"/>' +
        eye(74, 94) + eye(126, 94) +
        blush(52, 128, '#f08a9a', '.55') + blush(148, 128, '#f08a9a', '.55') +
        // white muzzle (two lobes)
        '<ellipse cx="88" cy="135" rx="18" ry="14" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<ellipse cx="112" cy="135" rx="18" ry="14" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<ellipse cx="88" cy="135" rx="16.5" ry="12.5" fill="#fff"/><ellipse cx="112" cy="135" rx="16.5" ry="12.5" fill="#fff"/>' +
        // nose + mouth
        '<path d="M93 121 L107 121 L100 130 Z" fill="#f08a9a" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M100 130 V135 M100 135 Q94 142 88 138 M100 135 Q106 142 112 138" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>' +
        // whiskers
        '<path d="M70 130 L34 123 M70 137 L33 139 M130 130 L166 123 M130 137 L167 139" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>'
    },

    pig: {
      sound: 'Oink!',
      svg:
        // floppy triangle ears
        '<g class="critter-ear critter-ear-l"><path d="M50 66 Q22 44 26 16 Q60 20 90 42 Z" fill="#f7b7c3" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M54 56 Q36 42 36 27 Q58 29 78 43 Z" fill="#e88fa2"/></g>' +
        '<g class="critter-ear critter-ear-r"><path d="M150 66 Q178 44 174 16 Q140 20 110 42 Z" fill="#f7b7c3" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M146 56 Q164 42 164 27 Q142 29 122 43 Z" fill="#e88fa2"/></g>' +
        // head
        '<ellipse cx="100" cy="102" rx="64" ry="58" fill="#f7b7c3" stroke="' + INK + '" stroke-width="3"/>' +
        eye(74, 84) + eye(126, 84) +
        blush(48, 122, '#e88fa2', '.75') + blush(152, 122, '#e88fa2', '.75') +
        // snout
        '<ellipse cx="100" cy="126" rx="33" ry="20" fill="#ee9fb0" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="89" cy="126" rx="5.5" ry="8.5" fill="#c45d74"/>' +
        '<ellipse cx="111" cy="126" rx="5.5" ry="8.5" fill="#c45d74"/>' +
        '<path d="M89 151 Q100 158 111 151" fill="none" stroke="#c45d74" stroke-width="3" stroke-linecap="round"/>'
    }
  };

  function init() {
    var kind = (script && script.getAttribute('data-animal')) || 'cow';
    var animal = ANIMALS[kind] || ANIMALS.cow;

    var el = document.createElement('div');
    el.className = 'critter critter-' + kind;
    el.innerHTML = '<svg viewBox="0 0 200 190" aria-hidden="true">' + animal.svg + '</svg>' +
      '<span class="critter-bubble" aria-hidden="true">' + animal.sound + '</span>';
    document.body.appendChild(el);

    var svgEl = el.querySelector('svg');
    var eyes = Array.prototype.map.call(el.querySelectorAll('.critter-eye'), function (g) {
      return { cx: +g.getAttribute('data-cx'), cy: +g.getAttribute('data-cy'), look: g.querySelector('.critter-look') };
    });

    var target = null, frame = 0;
    var MAX = 7; // how far a pupil may move inside the eye (SVG units)

    function look() {
      frame = 0;
      if (!target) return;
      var box = svgEl.getBoundingClientRect();
      var scale = box.width / 200;
      eyes.forEach(function (e) {
        var dx = target.x - (box.left + e.cx * scale), dy = target.y - (box.top + e.cy * scale);
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        var r = Math.min(MAX, dist / 25);
        e.look.setAttribute('transform', 'translate(' + (dx / dist * r).toFixed(2) + ' ' + (dy / dist * r).toFixed(2) + ')');
      });
    }
    function follow(x, y) {
      target = { x: x, y: y };
      if (!frame) frame = requestAnimationFrame(look);
    }

    window.addEventListener('mousemove', function (ev) { follow(ev.clientX, ev.clientY); }, { passive: true });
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
          el.classList.add('blink');
          setTimeout(function () { el.classList.remove('blink'); blinkLater(); }, 160);
        }, 2500 + Math.random() * 3500);
      })();
    }

    // click / tap: make a sound
    el.addEventListener('click', function () {
      el.classList.remove('talk');
      void el.offsetWidth; // restart the animation
      el.classList.add('talk');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
