/* ==========================================================================
   НИКО — Interactive functionality
   Scroll animations, navigation, modals, forms
   ========================================================================== */

'use strict';

(function () {
  /* ---- Utility ---- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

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
    let lastScroll = 0;

    const onScroll = () => {
      const current = window.scrollY;
      header.classList.toggle('scrolled', current > 50);
      lastScroll = current;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile nav toggle ---- */
  function initNav() {
    const toggle = $('#nav-toggle');
    const menu = $('#nav-menu');
    const links = $$('.nav-link', menu);

    if (!toggle || !menu) return;

    const openMenu = () => {
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.contains('is-open');
      isOpen ? closeMenu() : openMenu();
    });

    links.forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (menu.classList.contains('is-open') &&
          !menu.contains(e.target) &&
          !toggle.contains(e.target)) {
        closeMenu();
      }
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

      // If target is a book-detail section, remove hidden attribute
      if (target.classList.contains('book-detail')) {
        target.removeAttribute('hidden');
      }

      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      history.pushState(null, '', id);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  }

  /* ---- Excerpt collapse/expand ---- */
  function initExcerpt() {
    const button = $('#read-more');
    const body = $('#excerpt-body');
    if (!button || !body) return;

    button.addEventListener('click', () => {
      const isExpanded = button.textContent.trim() === 'Свернуть';
      button.textContent = isExpanded ? 'Читать далее →' : 'Свернуть ↑';
      body.classList.toggle('expanded');
    });
  }

  /* ---- Modal logic ---- */
  function initModal() {
    const modal = $('#modal');
    const closeBtn = modal?.querySelector('.modal-close');
    const overlay = modal?.querySelector('.modal-overlay');
    const form = modal?.querySelector('form');

    if (!modal) return;

    const closeModal = () => modal.setAttribute('hidden', '');
    const openModal = () => {
      modal.removeAttribute('hidden');
      const firstFocusable = modal.querySelector('input, button');
      setTimeout(() => firstFocusable?.focus(), 100);
    };

    closeBtn?.addEventListener('click', closeModal);
    overlay?.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hasAttribute('hidden')) closeModal();
    });

    $$('[data-open-modal]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => { e.preventDefault(); openModal(); });
    });

    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const submitBtn = form.querySelector('button[type="submit"]');
      if (!emailInput || !submitBtn) return;

      const email = emailInput.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailInput.setAttribute('aria-invalid', 'true');
        emailInput.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправка...';

      try {
        await new Promise((resolve) => setTimeout(resolve, 1200));
        closeBtn?.click();
        emailInput.value = '';
      } catch {
        alert('Произошла ошибка. Попробуйте позже.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Подписаться';
      }
    });
  }

  /* ---- Newsletter inline form ---- */
  function initNewsletterForm() {
    const form = $('#newsletter-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const btn = form.querySelector('button');
      if (!input || !btn) return;

      const email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Отправка...';
      input.disabled = true;

      try {
        await new Promise((r) => setTimeout(r, 1200));
        input.value = '';
        input.placeholder = 'Спасибо! Вы подписаны.';
      } finally {
        btn.disabled = false;
        btn.textContent = 'Подписаться';
        input.disabled = false;
        setTimeout(() => { input.placeholder = 'Ваш email'; }, 3000);
      }
    });
  }

  /* ---- Contact form ---- */
  function initContactForm() {
    const form = $('#cta-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fields = ['name', 'email', 'subject', 'message'];
      let valid = true;

      fields.forEach((id) => {
        const el = $(`#${id}`, form);
        if (!el) return;
        const value = el.value.trim();
        const required = el.dataset.required !== undefined;

        if (required && !value) {
          el.classList.add('error');
          valid = false;
        } else if (id === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          el.classList.add('error');
          valid = false;
        } else {
          el.classList.remove('error');
        }
      });

      if (!valid) {
        form.querySelector('.error')?.focus();
        return;
      }

      const btn = form.querySelector('button[type="submit"]');
      if (!btn) return;

      btn.disabled = true;
      btn.textContent = 'Отправка...';

      try {
        await new Promise((r) => setTimeout(r, 1200));
        const success = $('#form-success');
        const error = $('#form-error');
        success?.removeAttribute('hidden');
        error?.setAttribute('hidden', '');
        form.reset();
      } catch {
        const error = $('#form-error');
        error?.removeAttribute('hidden');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Отправить сообщение';
      }
    });
  }

  /* ---- Back to top button ---- */
  function initBackToTop() {
    const btn = $('#back-to-top');
    if (!btn) return;

    const toggleVisibility = () => {
      btn.classList.toggle('visible', window.scrollY > 600);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- Parallax on book cover (desktop only) ---- */
  function initParallax() {
    if (isMobile()) return;

    const book = $('.book-3d');
    if (!book) return;

    const onMouseMove = (e) => {
      const rect = book.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateX = ((e.clientY - centerY) / rect.height) * 10;
      const rotateY = ((e.clientX - centerX) / rect.width) * -10;
      book.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    };

    const onMouseLeave = () => {
      book.style.transform = 'perspective(1000px) rotateY(-15deg) rotateX(5deg)';
    };

    document.addEventListener('mousemove', onMouseMove);
    book.addEventListener('mouseleave', onMouseLeave);
  }

  /* ---- Force download for FB2 files ---- */
  function initFb2Download() {
    const fb2Links = $$('a.format-download[href$=".fb2"]');
    const isLocal = window.location.protocol === 'file:';

    fb2Links.forEach((link) => {
      link.addEventListener('click', async (e) => {
        // For production (HTTP/HTTPS), let the download attribute work natively
        // Only intercept for local file:// protocol where download attr is blocked
        if (!isLocal) return;

        e.preventDefault();
        const href = link.getAttribute('href');
        const filename = href.split('/').pop();

        // For file:// protocol, fetch doesn't work. Use direct navigation
        // which will prompt the user to save (browser-dependent)
        window.location.href = href;
      });
    });
  }

  /* ---- Active nav link highlighting ---- */
  function initActiveNav() {
    const sections = $$('section[id]');
    const navLinks = $$('.nav-link[data-section]');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.dataset.section === id);
            });
          }
        });
      },
      { threshold: 0.4, rootMargin: '-88px 0px -40% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ---- Initialize everything on DOM ready ---- */
  function init() {
    initReveals();
    initHeader();
    initNav();
    initSmoothScroll();
    initExcerpt();
    initModal();
    initNewsletterForm();
    initContactForm();
    initBackToTop();
    initParallax();
    initFb2Download();
    initActiveNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

document.addEventListener('DOMContentLoaded', () => {
    const bookDetailSections = document.querySelectorAll('.book-detail');
    const bookCards = document.querySelectorAll('.book-card');
    const openBookTriggers = document.querySelectorAll('[data-open-book]');
    const closeBookTriggers = document.querySelectorAll('[data-close-books]');

    // Открытие выбранной книги и закрытие остальных
    function openBook(targetId, shouldScroll = true) {
        const targetSection = document.getElementById(targetId);
        if (!targetSection) return;

        bookDetailSections.forEach((section) => {
            section.hidden = true;
        });

        bookCards.forEach((card) => {
            card.classList.remove('is-active');
        });

        targetSection.hidden = false;

        const shortKey = targetId.replace('book-', '');
        const activeCard = document.querySelector(`.book-card[data-book="${shortKey}"]`);
        if (activeCard) {
            activeCard.classList.add('is-active');
        }

        history.replaceState(null, '', `#${targetId}`);

        if (shouldScroll) {
            const headerOffset = 84;
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }

    // Закрытие всех детальных секций книг
    function closeAllBooks(scrollToLibrary = true) {
        bookDetailSections.forEach((section) => {
            section.hidden = true;
        });

        bookCards.forEach((card) => {
            card.classList.remove('is-active');
        });

        history.replaceState(null, '', '#books');

        if (scrollToLibrary) {
            const booksSection = document.getElementById('books');
            if (booksSection) {
                booksSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }

    openBookTriggers.forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = trigger.getAttribute('data-open-book');
            openBook(targetId, true);
        });
    });

    closeBookTriggers.forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            closeAllBooks(true);
        });
    });

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash === 'book-niko' || initialHash === 'book-pis') {
        openBook(initialHash, true);
    }

    // Мобильное меню
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Модальное окно подписки
    const ctaForm = document.getElementById('cta-form');
    const modal = document.getElementById('modal');
    if (ctaForm && modal) {
        ctaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            modal.hidden = false;
            ctaForm.reset();
        });

        modal.querySelectorAll('.modal-close, .modal-overlay').forEach((el) => {
            el.addEventListener('click', () => {
                modal.hidden = true;
            });
        });
    }

    // Лайтбокс: увеличение любой картинки в блоке книг при клике
    let lightbox = document.getElementById('lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.id = 'lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.hidden = true;
        lightbox.innerHTML = `
            <div class="lightbox-overlay"></div>
            <button type="button" class="lightbox-close" aria-label="Закрыть фото">&times;</button>
            <figure class="lightbox-figure">
                <img src="" alt="" id="lightbox-img">
                <figcaption id="lightbox-caption"></figcaption>
            </figure>
        `;
        document.body.appendChild(lightbox);
    }

    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');

    function openLightbox(src, altText, captionText) {
        if (!src || !lightboxImg) return;
        lightboxImg.src = src;
        lightboxImg.alt = altText || '';
        if (lightboxCaption) {
            lightboxCaption.textContent = captionText || '';
            lightboxCaption.hidden = !captionText;
        }
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.hidden = true;
        document.body.style.overflow = '';
        if (lightboxImg) lightboxImg.src = '';
    }

    // Вешаем клик на все изображения в блоке книг (.books и .book-detail)
    document.querySelectorAll('.books img, .book-detail img').forEach((img) => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const figure = img.closest('figure');
            const figcaption = figure ? figure.querySelector('figcaption') : null;
            const titleEl = !figure
                ? (img.closest('.book-card')?.querySelector('.book-card-title') ||
                   img.closest('.book-detail')?.querySelector('.section-title'))
                : null;

            const captionText = figcaption
                ? figcaption.textContent.trim()
                : (titleEl ? titleEl.textContent.trim() : (img.alt || '').trim());

            openLightbox(img.currentSrc || img.src, img.alt, captionText);
        });
    });

    lightbox.querySelectorAll('.lightbox-close, .lightbox-overlay').forEach((el) => {
        el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal && !modal.hidden) modal.hidden = true;
            if (lightbox && !lightbox.hidden) closeLightbox();
        }
    });

    // Плавное появление элементов при прокрутке
    const revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }
});