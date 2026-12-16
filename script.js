(function () {
  'use strict';

  /* ===== Модальное окно галереи ===== */

  var modal = document.getElementById('modal');
  var modalImg = document.getElementById('modal-img');
  var modalText = document.getElementById('modal-text');

  function openModal(options) {
    var imgSrc = options.imgSrc;
    var title = options.title;
    var extraText = options.extraText;

    modalImg.src = imgSrc;
    modalImg.alt = title;
    modalText.innerHTML =
      '<h3 id="modal-title" class="modal__title">' + title + '</h3>' +
      '<p>' + extraText + '</p>';
    modal.showModal();
    document.body.style.overflow = 'hidden';
  }

  modal.addEventListener('close', function () {
    document.body.style.overflow = '';
    modalImg.removeAttribute('src');
  });

  modal.addEventListener('click', function (event) {
    var rect = modal.getBoundingClientRect();
    var inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;

    if (!inside) {
      modal.close();
    }
  });

  var galleryCards = document.querySelectorAll('.gallery-card');
  Array.prototype.forEach.call(galleryCards, function (card) {
    card.addEventListener('click', function () {
      var img = card.querySelector('img');
      openModal({
        imgSrc: img.currentSrc || img.src,
        title: card.dataset.title || '',
        extraText: card.dataset.desc || ''
      });
    });
  });

  /* ===== Бургер-меню ===== */

  var burger = document.getElementById('burger');
  var nav = document.getElementById('primary-nav');

  burger.addEventListener('click', function () {
    var isOpen = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('is-open');
    document.body.classList.toggle('nav-open');
  });

  /* ===== Переключатель темы ===== */

  var toggleBtn = document.getElementById('theme-toggle');
  var htmlElement = document.documentElement;

  function applyTheme(theme) {
    var isDark = theme === 'dark';
    htmlElement.classList.toggle('dark-mode', isDark);
    toggleBtn.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    localStorage.setItem('theme', theme);
  }

  var savedTheme = localStorage.getItem('theme');
  var preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(savedTheme || preferredTheme);

  toggleBtn.addEventListener('click', function () {
    applyTheme(htmlElement.classList.contains('dark-mode') ? 'light' : 'dark');
  });

  /* ===== Активный пункт меню и прогресс скролла ===== */

  var navLinks = document.querySelectorAll('.header-nav a[href^="#"]');
  var sections = Array.prototype.map
    .call(navLinks, function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  var progress = document.getElementById('scroll-progress');

  function getScrollTop() {
    return window.scrollY || document.documentElement.scrollTop || 0;
  }

  function getMaxScroll() {
    var docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    return Math.max(0, docHeight - window.innerHeight);
  }

  function isAtBottom() {
    return getScrollTop() >= getMaxScroll() - 2;
  }

  function setActive(id) {
    Array.prototype.forEach.call(navLinks, function (link) {
      var isActive = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateActive() {
    if (isAtBottom() && navLinks.length) {
      var lastHref = navLinks[navLinks.length - 1].getAttribute('href');
      setActive(lastHref.slice(1));
      return;
    }

    var probe = 120;
    var current = null;
    Array.prototype.forEach.call(sections, function (section) {
      if (section.getBoundingClientRect().top <= probe) {
        current = section.id;
      }
    });
    setActive(current);
  }

  function updateProgress() {
    var max = getMaxScroll();
    var percentage = max > 0 ? Math.min(100, (getScrollTop() / max) * 100) : 0;
    progress.style.width = percentage + '%';
  }

  function updateOnScroll() {
    updateActive();
    updateProgress();
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  window.addEventListener('resize', updateOnScroll);

  updateOnScroll();
})();
