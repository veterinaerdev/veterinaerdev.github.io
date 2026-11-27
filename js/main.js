// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});

// Team member popups (native <dialog>)
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-dialog]').forEach(function (btn) {
    var dialog = document.getElementById(btn.getAttribute('data-dialog'));
    if (!dialog || !dialog.showModal) return;
    btn.addEventListener('click', function () { dialog.showModal(); });
    // close when clicking the dark backdrop
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  });
});

// "Jetzt geöffnet / Geschlossen" badge, computed from the opening hours (German time)
(function () {
  // minutes since midnight; 1 = Monday … 5 = Friday
  var HOURS = {
    1: [[960, 1050]],
    2: [[660, 720], [960, 1050]],
    3: [[960, 1050]],
    4: [[960, 1050]],
    5: [[660, 720], [900, 990]]
  };
  var DAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

  function berlinNow() {
    var parts = {};
    new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    return { day: day, min: (+parts.hour % 24) * 60 + +parts.minute };
  }
  function hhmm(m) { return Math.floor(m / 60) + ':' + ('0' + (m % 60)).slice(-2); }

  function status() {
    var now = berlinNow(), today = HOURS[now.day] || [];
    for (var i = 0; i < today.length; i++) {
      if (now.min >= today[i][0] && now.min < today[i][1]) return { open: true, text: 'Jetzt geöffnet · bis ' + hhmm(today[i][1]) + ' Uhr' };
      if (now.min < today[i][0]) return { open: false, text: 'Geschlossen · öffnet heute um ' + hhmm(today[i][0]) + ' Uhr' };
    }
    for (var d = 1; d <= 7; d++) {
      var day = (now.day + d) % 7, slots = HOURS[day];
      if (slots) return { open: false, text: 'Geschlossen · öffnet ' + (d === 1 ? 'morgen' : DAYS[day]) + ' um ' + hhmm(slots[0][0]) + ' Uhr' };
    }
  }

  function render() {
    var s = status();
    document.querySelectorAll('[data-open-status]').forEach(function (el) {
      el.setAttribute('data-state', s.open ? 'open' : 'closed');
      var label = el.querySelector('.open-label');
      if (label) label.textContent = s.text;
      el.hidden = false;
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    if (!document.querySelector('[data-open-status]')) return;
    render();
    setInterval(render, 60000);
  });
})();
