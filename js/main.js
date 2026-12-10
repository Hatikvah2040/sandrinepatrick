/* Patrick & Sandrine — wedding site logic. Content lives in js/config.js */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };

  var lang = 'en';
  try { lang = localStorage.getItem('ps-lang') || ((navigator.language || '').toLowerCase().indexOf('rw') === 0 ? 'rw' : 'en'); } catch (e) {}
  var weddingDate = new Date(SITE.date);
  var locale = function () { return lang === 'rw' ? 'en-GB' : 'en-GB'; };   // Kinyarwanda locale data is rarely available; use English month names

  function fmtDate(d, opts) { return d.toLocaleDateString(locale(), Object.assign({ timeZone: 'Africa/Kigali' }, opts)); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function t(key) { return (UI[lang] && UI[lang][key]) || UI.en[key] || ''; }
  function mapUrl(q) { return /^https?:/.test(q) ? q : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }

  /* ---------- Render everything that depends on config / language ---------- */
  function render() {
    document.documentElement.lang = lang === 'rw' ? 'rw' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    $('#langBtn').textContent = t('lang_label');

    $('#nameGroom').textContent = SITE.groom.first;
    $('#nameBride').textContent = SITE.bride.first;
    $('#heroDate').textContent = fmtDate(weddingDate, { day: 'numeric', month: 'long', year: 'numeric' });
    $('#heroPlace').textContent = SITE.city;
    $('#schedDate').textContent = fmtDate(weddingDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    $('#hashtag').textContent = SITE.hashtag;
    $('#footHashtag').textContent = SITE.hashtag;
    $('#footYear').textContent = SITE.year || weddingDate.getFullYear();
    $('#rsvpDeadline').textContent = fmtDate(new Date(SITE.rsvp.deadline + 'T12:00:00+02:00'), { day: 'numeric', month: 'long', year: 'numeric' });

    if (SITE.heroImage) { var hb = $('#heroBg'); hb.style.backgroundImage = 'url("' + SITE.heroImage + '")'; hb.classList.add('has-img'); }

    // Story
    var sl = $('#storyList'); sl.innerHTML = '';
    SITE.story.forEach(function (s) {
      sl.appendChild(el('li', 'reveal', '<small>' + esc(s.label[lang]) + '</small><h3>' + esc(s.title[lang]) + '</h3><p>' + esc(s.text[lang]) + '</p>'));
    });

    // Schedule
    var sc = $('#schedList'); sc.innerHTML = '';
    SITE.events.forEach(function (e) {
      var h = parseInt(e.time, 10);
      sc.appendChild(el('div', 'ev reveal',
        '<div class="ev__time">' + esc(e.time) + '<small>' + (h < 12 ? 'AM' : 'PM') + '</small></div>' +
        '<div><h3>' + esc(e.title[lang]) + '</h3><p>' + esc(e.desc[lang]) + '</p><p class="ev__where">' + esc(e.place) + ' · ' + esc(e.address) + '</p></div>'));
    });

    // Venues
    var vl = $('#venueList'); vl.innerHTML = '';
    SITE.events.forEach(function (e) {
      vl.appendChild(el('article', 'card reveal',
        '<small>' + esc(e.time) + '</small><h3>' + esc(e.title[lang]) + '</h3><address>' + esc(e.place) + '<br>' + esc(e.address) + '</address>' +
        '<a class="btn btn--dark" target="_blank" rel="noopener" href="' + esc(mapUrl(e.map)) + '">' + esc(t('venue_btn')) + '</a>'));
    });

    // Dress code
    $('#dressNote').textContent = SITE.dress.note[lang];
    var sw = $('#swatches'); sw.innerHTML = '';
    SITE.dress.colors.forEach(function (c) { sw.appendChild(el('li', '', '<i style="background:' + esc(c.hex) + '"></i><span>' + esc(c.name) + '</span>')); });

    // Gallery
    var g = $('#galleryGrid'); g.innerHTML = '';
    if (SITE.gallery.length) {
      SITE.gallery.forEach(function (p) {
        var f = el('figure', 'reveal'); var im = el('img'); im.src = p.src; im.alt = p.alt || ''; im.loading = 'lazy';
        f.appendChild(im); f.addEventListener('click', function () { $('#lbImg').src = p.src; $('#lbImg').alt = p.alt || ''; $('#lightbox').hidden = false; });
        g.appendChild(f);
      });
    } else {
      [260, 340, 300, 380, 280, 320].forEach(function (h) {
        g.appendChild(el('figure', 'ph reveal', '<div class="pattern"></div><span>P &amp; S</span>')).style.height = h + 'px';
      });
    }

    // Travel
    var tl = $('#travelList'); tl.innerHTML = '';
    SITE.travel.forEach(function (x) { tl.appendChild(el('article', 'card reveal', '<h3>' + esc(x.title[lang]) + '</h3><p>' + esc(x.text[lang]) + '</p>')); });

    // Gifts
    $('#giftText').textContent = SITE.gifts.text[lang];
    var gl = $('#giftList'); gl.innerHTML = '';
    SITE.gifts.methods.forEach(function (m) {
      var row = el('div', 'gift', '<div><small>' + esc(m.label) + '</small><b>' + esc(m.value) + '</b><em>' + esc(m.holder) + '</em></div>');
      var b = el('button', '', esc(t('copy'))); b.type = 'button';
      b.addEventListener('click', function () {
        var done = function () { b.textContent = t('copied'); setTimeout(function () { b.textContent = t('copy'); }, 1600); };
        if (navigator.clipboard) navigator.clipboard.writeText(m.value).then(done, done); else done();
      });
      row.appendChild(b); gl.appendChild(row);
    });

    // FAQ
    var fl = $('#faqList'); fl.innerHTML = '';
    SITE.faq.forEach(function (f) { fl.appendChild(el('details', '', '<summary>' + esc(f.q[lang]) + '</summary><p>' + esc(f.a[lang]) + '</p>')); });

    // Social
    var so = $('#social'); so.innerHTML = '';
    [SITE.groom, SITE.bride].forEach(function (p) { if (p.instagram) so.appendChild(el('a', '', 'Instagram · ' + esc(p.first))).setAttribute('href', p.instagram); });
    so.querySelectorAll('a').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; });

    // Keep error message language in sync
    if (!$('#formError').hidden) $('#formError').textContent = t('f_error');
    observe();
  }

  /* ---------- Reveal on scroll ---------- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 }) : null;
  function observe() {
    document.querySelectorAll('.reveal:not(.in)').forEach(function (n) { io ? io.observe(n) : n.classList.add('in'); });
  }

  /* ---------- Countdown ---------- */
  function tick() {
    var diff = weddingDate - new Date();
    if (diff <= 0) { $('#cdGrid').hidden = true; $('#cdDone').hidden = false; return; }
    var s = Math.floor(diff / 1000);
    $('#cdD').textContent = Math.floor(s / 86400);
    $('#cdH').textContent = pad(Math.floor(s % 86400 / 3600));
    $('#cdM').textContent = pad(Math.floor(s % 3600 / 60));
    $('#cdS').textContent = pad(s % 60);
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Add to calendar (.ics) ---------- */
  $('#calBtn').addEventListener('click', function () {
    var f = function (d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); };
    var end = SITE.endTime ? new Date(SITE.endTime) : new Date(weddingDate.getTime() + 12 * 36e5);
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Patrick and Sandrine//Wedding//EN', 'BEGIN:VEVENT',
      'UID:' + f(weddingDate) + '@patrick-sandrine-wedding', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(weddingDate), 'DTEND:' + f(end),
      'SUMMARY:Wedding of Patrick & Sandrine', 'LOCATION:' + SITE.city.replace(/,/g, '\\,'),
      'DESCRIPTION:We can\'t wait to celebrate with you! ' + SITE.hashtag, 'END:VEVENT', 'END:VCALENDAR'];
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
    var a = el('a'); a.href = URL.createObjectURL(blob); a.download = 'Patrick-and-Sandrine-Wedding.ics';
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ---------- Navigation ---------- */
  var nav = $('#nav'), links = $('#navLinks'), burger = $('#burger');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', function () { var o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  links.addEventListener('click', function (e) { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
  $('#langBtn').addEventListener('click', function () {
    lang = lang === 'en' ? 'rw' : 'en';
    try { localStorage.setItem('ps-lang', lang); } catch (e) {}
    render(); tick();
  });

  /* ---------- Lightbox ---------- */
  $('#lbClose').addEventListener('click', function () { $('#lightbox').hidden = true; });
  $('#lightbox').addEventListener('click', function (e) { if (e.target.id === 'lightbox') e.currentTarget.hidden = true; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $('#lightbox').hidden = true; });

  /* ---------- RSVP ---------- */
  var form = $('#rsvpForm');
  form.addEventListener('change', function () {
    var no = form.attending.value === 'no';
    $('#guestRow').hidden = no;
  });
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var err = $('#formError'); err.hidden = true;
    if (form.company.value) return;                                       // honeypot: bots only
    var d = { name: form.name.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(),
      attending: form.attending.value, adults: form.adults.value, children: form.children.value,
      dietary: form.dietary.value.trim(), message: form.message.value.trim(), submitted: new Date().toISOString() };
    if (!d.name || !d.attending) { err.textContent = t('f_error'); err.hidden = false; return; }
    if (d.attending === 'no') { d.adults = 0; d.children = 0; }

    var R = SITE.rsvp, btn = $('#sendBtn'); btn.disabled = true;
    var summary = 'RSVP — Patrick & Sandrine\nName: ' + d.name + '\nAttending: ' + d.attending + '\nAdults: ' + d.adults + '\nChildren: ' + d.children +
      '\nPhone: ' + d.phone + '\nEmail: ' + d.email + '\nDietary: ' + d.dietary + '\nMessage: ' + d.message;

    function success() {
      form.hidden = true; $('#thanks').hidden = false;
      $('#thanksMsg').textContent = d.attending === 'yes' ? t('f_thanks_yes') : t('f_thanks_no');
      $('#thanks').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    function fail() { btn.disabled = false; err.textContent = t('f_fail'); err.hidden = false; }

    if (R.endpoint) {
      // text/plain keeps Google Apps Script happy (no CORS pre-flight); Formspree also accepts it.
      fetch(R.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8', 'Accept': 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { r.ok || r.type === 'opaque' ? success() : fail(); }, fail);
    } else if (R.whatsapp) {
      window.open('https://wa.me/' + R.whatsapp + '?text=' + encodeURIComponent(summary), '_blank'); success();
    } else if (R.email) {
      window.location.href = 'mailto:' + R.email + '?subject=' + encodeURIComponent('RSVP — ' + d.name) + '&body=' + encodeURIComponent(summary); success();
    } else {
      console.warn('RSVP is not connected yet: set SITE.rsvp in js/config.js. Reply captured:', d); success();
    }
  });

  render();
})();
