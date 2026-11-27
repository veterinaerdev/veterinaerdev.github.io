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
