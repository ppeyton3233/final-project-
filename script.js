// High Point Community Garden Club — shared script
(function () {
  // 1. Hamburger menu
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.innerHTML = open ? '&times;' : '&#9776;';
    });
  }

  // 2. Interactive events calendar (Events page)
  var grid = document.getElementById('calGrid');
  if (grid) {
    var months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    var today = new Date();
    var year = today.getFullYear(), month = today.getMonth();
    var title = document.getElementById('calTitle');
    var detail = document.getElementById('dayDetail');

    // Events follow the club's regular schedule
    function eventsFor(y, m, d) {
      var dow = new Date(y, m, d).getDay(), list = [];
      if (dow === 6 && d <= 7) list.push('Community workday, 9:00 AM. Volunteers welcome.');
      if (dow === 2 && d >= 15 && d <= 21) list.push('Monthly club meeting, 6:30 PM.');
      if (dow === 6 && d >= 22 && d <= 28) list.push('Seed and plant swap, 10:00 AM.');
      return list;
    }

    function render() {
      title.textContent = months[month] + ' ' + year;
      grid.innerHTML = '';
      ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(function (n) {
        var s = document.createElement('div'); s.className = 'dow'; s.textContent = n; grid.appendChild(s);
      });
      var first = new Date(year, month, 1).getDay();
      var days = new Date(year, month + 1, 0).getDate();
      for (var i = 0; i < first; i++) { var b = document.createElement('div'); b.className = 'blank'; grid.appendChild(b); }
      for (var d = 1; d <= days; d++) {
        (function (d) {
          var ev = eventsFor(year, month, d);
          var btn = document.createElement('button');
          btn.type = 'button'; btn.className = 'day' + (ev.length ? ' has-event' : '');
          btn.textContent = d;
          btn.setAttribute('aria-label', months[month] + ' ' + d + (ev.length ? ', has an event' : ', no events'));
          btn.addEventListener('click', function () {
            var prev = grid.querySelector('.selected'); if (prev) prev.classList.remove('selected');
            btn.classList.add('selected');
            detail.innerHTML = '<h3>' + months[month] + ' ' + d + ', ' + year + '</h3>' +
              (ev.length ? '<ul><li>' + ev.join('</li><li>') + '</li></ul>' : '<p>No events scheduled.</p>');
          });
          grid.appendChild(btn);
        })(d);
      }
      detail.innerHTML = '<p>Select a date to see events.</p>';
    }
    document.getElementById('prevMonth').addEventListener('click', function () { month--; if (month < 0) { month = 11; year--; } render(); });
    document.getElementById('nextMonth').addEventListener('click', function () { month++; if (month > 11) { month = 0; year++; } render(); });
    render();
  }

  // 3. Searchable gardening tips (Tips page)
  var search = document.getElementById('tipSearch');
  if (search) {
    var tips = document.querySelectorAll('.tip');
    var none = document.getElementById('noResults');
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase(), shown = 0;
      tips.forEach(function (t) {
        var text = (t.textContent + ' ' + t.dataset.keywords).toLowerCase();
        var match = !q || text.indexOf(q) !== -1;
        t.hidden = !match; if (match) shown++;
      });
      none.hidden = shown !== 0;
    });
  }

  // 4. Contact form validation (Contact page)
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      function check(id, bad, msg) {
        var el = document.getElementById(id), err = document.getElementById(id + 'Error');
        var invalid = bad(el.value.trim());
        err.textContent = invalid ? msg : '';
        el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
        if (invalid && ok) { el.focus(); }
        if (invalid) ok = false;
      }
      check('name', function (v) { return v === ''; }, 'Please enter your name.');
      check('email', function (v) { return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, 'Please enter a valid email address, like name@example.com.');
      check('reason', function (v) { return v === ''; }, 'Please choose a reason for contacting us.');
      check('message', function (v) { return v === ''; }, 'Please enter a message.');
      document.getElementById('formSuccess').hidden = !ok;
      if (ok) form.reset();
    });
  }
})();
