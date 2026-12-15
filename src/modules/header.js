import gsap from 'gsap';
import { CONFIG } from '../config.js';

export function initHeader(scrollToTarget) {
  const header = document.getElementById('site-header');
  const navEl = document.getElementById('header-nav');
  const ctaLabel = document.getElementById('header-cta-label');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinksEl = document.getElementById('mobile-menu-links');
  const brandLink = document.querySelector('.brand-link');
  const brandMark = document.querySelector('.brand-mark');
  const brandBg = document.querySelector('.brand-mark__bg');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (ctaLabel) ctaLabel.textContent = CONFIG.ctaLabel;

  if (navEl) {
    navEl.innerHTML = CONFIG.nav
      .map(
        (item) =>
          `<a class="header-nav__link" href="${item.href}" data-nav-link>${item.label}</a>`
      )
      .join('');
  }

  if (mobileLinksEl) {
    mobileLinksEl.innerHTML = CONFIG.nav
      .map(
        (item) =>
          `<a class="mobile-menu__link" href="${item.href}" data-mobile-link><span>${item.label}</span><span aria-hidden="true">↗</span></a>`
      )
      .join('');
  }

  function spinLogoGradient() {
    if (reduced || !brandBg || !brandMark) return;
    gsap.fromTo(
      brandBg,
      { rotation: 0 },
      {
        rotation: 360,
        duration: 1.15,
        ease: 'elastic.out(0.85, 0.45)',
        overwrite: 'auto'
      }
    );
    gsap.fromTo(
      brandMark,
      { scale: 1 },
      {
        scale: 1.14,
        duration: 0.24,
        ease: 'power2.out',
        yoyo: true,
        repeat: 1,
        overwrite: 'auto'
      }
    );
  }

  brandLink?.addEventListener('click', spinLogoGradient);

  function setMenuOpen(open, restoreFocus = true) {
    if (!mobileMenu || !toggleBtn) return;
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      const firstLink = mobileMenu.querySelector('a, button');
      firstLink?.focus();
    } else if (restoreFocus) {
      toggleBtn.focus();
    }
  }

  toggleBtn?.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu?.classList.contains('is-open')) {
      setMenuOpen(false);
    }
  });

  document.querySelectorAll('[data-nav-link], [data-mobile-link], .brand-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        if (mobileMenu?.classList.contains('is-open')) {
          setMenuOpen(false);
        }
        scrollToTarget?.(href);
      }
    });
  });

  function updateScrolledState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 80);
  }

  window.addEventListener('scroll', updateScrolledState, { passive: true });
  updateScrolledState();

  return {
    setTheme(theme) {
      if (header) header.setAttribute('data-header-theme', theme === 'light' ? 'light' : 'dark');
    },
    closeMenu(restoreFocus = true) {
      if (mobileMenu?.classList.contains('is-open')) setMenuOpen(false, restoreFocus);
    }
  };
}
