/* ==========================================================================
   НИКО — Interactive functionality
   Scroll animations, navigation, modals, forms
   ========================================================================== */

'use strict';

(function () {
  /* ---- Utility ---- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---- Intersection Observer for scroll reveals ---- */
  function initReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.add('is-visible');
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    $$('[data-reveal]').forEach((el) => observer.observe(el));
  }

  /* ---- Header scroll state ---- */
  function initHeader() {
    const header = $('.header');
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile nav toggle ---- */
  function initNav() {
    const toggle = $('#nav-toggle');
    const menu = $('#nav-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Smooth scroll for anchor links ---- */
  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const id = link.getAttribute('href');
      if (id === '#') return;

      const target = $(id);
      if (!target) return;

      if (target.classList.contains('book-detail')) {
        target.removeAttribute('hidden');
      }

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      history.pushState(null, '', id);
    });
  }

  /* ---- Book interactions ---- */
  function initBooks() {
    const bookDetailSections = $$('.book-detail');
    const bookCards = $$('.book-card');
    const openBookTriggers = $$('[data-open-book]');
    const closeBookTriggers = $$('[data-close-books]');

    function openBook(targetId) {
      const targetSection = $(`#${targetId}`);
      if (!targetSection) return;

      bookDetailSections.forEach(s => s.hidden = true);
      bookCards.forEach(c => c.classList.remove('is-active'));

      targetSection.hidden = false;
      const shortKey = targetId.replace('book-', '');
      const activeCard = $(`.book-card[data-book="${shortKey}"]`);
      if (activeCard) activeCard.classList.add('is-active');

      history.replaceState(null, '', `#${targetId}`);
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }

    function closeAllBooks() {
      bookDetailSections.forEach(s => s.hidden = true);
      bookCards.forEach(c => c.classList.remove('is-active'));
      history.replaceState(null, '', '#books');
      $('#books').scrollIntoView({ behavior: 'smooth' });
    }

    openBookTriggers.forEach(t => t.addEventListener('click', (e) => {
      e.preventDefault();
      openBook(t.getAttribute('data-open-book'));
    }));

    closeBookTriggers.forEach(t => t.addEventListener('click', (e) => {
      e.preventDefault();
      closeAllBooks();
    }));
  }

  /* ---- Modal/Lightbox ---- */
  function initModals() {
    const modal = $('#modal');
    const ctaForm = $('#cta-form');

    // Subscribe Modal
    if (ctaForm && modal) {
      ctaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        modal.hidden = false;
        ctaForm.reset();
      });
      modal.querySelectorAll('.modal-close, .modal-overlay').forEach(el => {
        el.addEventListener('click', () => modal.hidden = true);
      });
    }

    // Lightbox for images
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.hidden = true;
    lightbox.innerHTML = `<div class="lightbox-overlay"></div><button class="lightbox-close">&times;</button><figure class="lightbox-figure"><img src="" alt=""><figcaption></figcaption></figure>`;
    document.body.appendChild(lightbox);

    const img = lightbox.querySelector('img');
    const caption = lightbox.querySelector('figcaption');

    document.querySelectorAll('.books img, .book-detail img').forEach(i => {
      i.addEventListener('click', () => {
        img.src = i.src;
        caption.textContent = i.alt;
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });

    lightbox.querySelectorAll('.lightbox-close, .lightbox-overlay').forEach(el => {
      el.addEventListener('click', () => {
        lightbox.hidden = true;
        document.body.style.overflow = '';
      });
    });
  }

  function init() {
    initReveals();
    initHeader();
    initNav();
    initSmoothScroll();
    initBooks();
    initModals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();