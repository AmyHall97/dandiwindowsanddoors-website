// Page 2 (price-guide.html) — guide-price card behaviour.
// The calendar section (#calendar) is ALWAYS visible. Card buttons only
// scroll down to it; they never show/hide anything.

(function () {
  var buttons = document.querySelectorAll('[data-tier]');
  var note = document.getElementById('selected-tier-note');
  var noteName = document.getElementById('selected-tier-name');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tier = btn.getAttribute('data-tier');

      document.querySelectorAll('.tier').forEach(function (card) {
        card.classList.remove('is-selected');
      });
      var card = btn.closest('.tier');
      if (card) card.classList.add('is-selected');

      if (note && noteName) {
        noteName.textContent = tier;
        note.classList.add('is-visible');
      }

      try { sessionStorage.setItem('selectedTier', tier); } catch (e) {}

      // TODO: pass selected tier into the GHL calendar embed's hidden field
      // (e.g. append ?selected_tier=<tier> to the calendar iframe src, or map it
      // to a custom field in GoHighLevel) once the real calendar embed is pasted.
      // The href="#calendar" on the button handles the scroll itself.
    });
  });
})();
