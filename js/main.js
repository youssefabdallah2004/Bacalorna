// خطوة — Khotwa | main.js
document.addEventListener('DOMContentLoaded', function () {
  var html = document.documentElement;
  var toggles = document.querySelectorAll('.lang-toggle');
  var menuBtn = document.querySelector('.menu-btn');
  var navLinks = document.querySelector('.nav-links');

  function setLang(lang) {
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');
    toggles.forEach(function (btn) {
      btn.textContent = lang === 'en' ? 'AR / عربي' : 'EN / English';
    });
  }

  // Default language: Arabic
  setLang(html.getAttribute('lang') === 'en' ? 'en' : 'ar');

  toggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var current = html.getAttribute('lang') === 'en' ? 'en' : 'ar';
      setLang(current === 'en' ? 'ar' : 'en');
    });
  });

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      navLinks.style.display = navLinks.classList.contains('open') ? 'flex' : '';
    });
  }

  // Course filter chips (courses.html)
  var chips = document.querySelectorAll('.filter-chip');
  var cards = document.querySelectorAll('.course-card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      var filter = chip.getAttribute('data-filter');
      cards.forEach(function (card) {
        if (filter === 'all' || card.getAttribute('data-track') === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Contact form (static, no backend)
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = form.querySelector('.form-note');
      if (note) {
        note.textContent = html.getAttribute('lang') === 'en'
          ? 'Thanks! Your message has been noted (demo form — connect it to your backend or email service).'
          : 'تم استلام رسالتك! (النموذج ده تجريبي — لازم توصله بسيرفر أو خدمة إيميل عشان يبعت فعليًا).';
        note.style.display = 'block';
      }
      form.reset();
    });
  }
});
