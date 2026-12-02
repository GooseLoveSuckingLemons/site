/* ==========================================================================
   LUMSBERG — Main JavaScript
   Reveals, navigation, modals, book interactions
   ========================================================================== */

'use strict';

(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---- Scroll reveals ---- */
  function initReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('[data-reveal]').forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.add('is-visible');
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    $$('[data-reveal]').forEach(el => observer.observe(el));
  }

  /* ---- Header shadow on scroll ---- */
  function initHeader() {
    const header = $('.site-header');
    const toggle = () => header.classList.toggle('scrolled', window.scrollY > 10);
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  }

  /* ---- Mobile nav ---- */
  function initNav() {
    const toggle = $('#nav-toggle');
    const menu = $('#nav-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Smooth anchor scroll ---- */
  function initSmoothScroll() {
    document.addEventListener('click', e => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href');
      if (id === '#') return;
      const target = $(id);
      if (!target) return;
      if (target.classList.contains('book-detail')) target.removeAttribute('hidden');
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      history.pushState(null, '', id);
    });
  }

  /* ---- Book detail open/close ---- */
  function initBooks() {
    const details = $$('.book-detail');
    const cards = $$('.book-card');
    const opens = $$('[data-open-book]');
    const closes = $$('[data-close-books]');

    function openBook(id) {
      details.forEach(s => s.hidden = true);
      cards.forEach(c => c.classList.remove('is-active'));
      const section = $(`#${id}`);
      if (!section) return;
      section.hidden = false;
      const short = id.replace('book-', '');
      const card = $(`.book-card[data-book="${short}"]`);
      if (card) card.classList.add('is-active');
      history.replaceState(null, '', `#${id}`);
      setTimeout(() => section.scrollIntoView({ behavior: 'smooth' }), 80);
    }

    function closeAll() {
      details.forEach(s => s.hidden = true);
      cards.forEach(c => c.classList.remove('is-active'));
      history.replaceState(null, '', '#books');
      $('#books').scrollIntoView({ behavior: 'smooth' });
    }

    opens.forEach(t => t.addEventListener('click', e => {
      e.preventDefault();
      openBook(t.dataset.openBook);
    }));
    closes.forEach(t => t.addEventListener('click', e => {
      e.preventDefault();
      closeAll();
    }));
  }

  /* ---- Modals ---- */
  function initModals() {
    const modal = $('#modal');
    const form = $('#cta-form');

    if (form && modal) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        modal.hidden = false;
        form.reset();
      });
      modal.querySelectorAll('.modal-close, .modal-overlay').forEach(el => {
        el.addEventListener('click', () => { modal.hidden = true; });
      });
    }
  }

  /* ---- Init ---- */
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
