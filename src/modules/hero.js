import gsap from 'gsap';
import { CONFIG } from '../config.js';
import { initHeroRibbon } from './hero-ribbon.js';

export function initHero({ scrollToTarget }) {
  const hero = document.getElementById('hero');
  const ribbonCanvas = document.getElementById('hero-ribbon');
  const titleEl = document.getElementById('hero-title');
  const supportEl = document.getElementById('hero-support');
  const primaryCtaEl = document.getElementById('hero-primary-cta');
  const secondaryCtaEl = document.getElementById('hero-secondary-cta');

  if (!hero) return { reveal: () => {} };

  const ribbonApi = initHeroRibbon(ribbonCanvas);

  // Build Goodface-inspired centered 3-line headline with interactive inline showcase tile & drawn underline
  if (titleEl) {
    const thumb = CONFIG.hero.inlineShowcaseImages[0];
    titleEl.innerHTML = `
      <span class="hero__line">${CONFIG.hero.titlePrefix}</span>
      <span class="hero__line">
        ${CONFIG.hero.titleMidBefore}<a class="hero__inline-tile" href="#work" id="hero-inline-tile" aria-label="View selected work"><img src="${thumb.src}" alt="${thumb.label}" width="128" height="84" decoding="async"></a>${CONFIG.hero.titleMidAfter}
      </span>
      <span class="hero__line">
        ${CONFIG.hero.titleEndBefore}<span class="hero__accent-phrase">${CONFIG.hero.titleHighlight}<svg class="hero__underline" viewBox="0 0 420 26" aria-hidden="true"><path d="M6 12 C110 5, 290 6, 412 11 M56 21 C164 16, 282 17, 368 20"/></svg></span>
      </span>
    `;

    const tile = document.getElementById('hero-inline-tile');
    const tileImg = tile?.querySelector('img');
    let tileIdx = 0;

    tile?.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToTarget?.('#work');
    });

    // Tactile hover preview cycling across shipped case covers
    tile?.addEventListener('pointerenter', () => {
      tileIdx = (tileIdx + 1) % CONFIG.hero.inlineShowcaseImages.length;
      const next = CONFIG.hero.inlineShowcaseImages[tileIdx];
      if (tileImg && next) {
        tileImg.src = next.src;
        tileImg.alt = next.label;
      }
    });
  }

  // Supporting Line with tilted interactive framed pills combining Goodface + KOVA tilt personality
  if (supportEl) {
    supportEl.innerHTML = CONFIG.hero.supportingParts
      .map((part) =>
        part.pill
          ? `<a class="hero__pill" href="${part.href}" style="--pill-tilt:${part.tilt || '0deg'}" data-hero-pill>${part.text}</a>`
          : part.text
      )
      .join('');

    supportEl.querySelectorAll('[data-hero-pill]').forEach((pill) => {
      pill.addEventListener('click', (e) => {
        const href = pill.getAttribute('href');
        if (href?.startsWith('#')) {
          e.preventDefault();
          scrollToTarget?.(href);
        }
      });
    });
  }

  if (primaryCtaEl) primaryCtaEl.textContent = CONFIG.hero.primaryCta;
  if (secondaryCtaEl) secondaryCtaEl.textContent = CONFIG.hero.secondaryCta;

  // Magnetic quickTo physics on fine pointers
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && window.matchMedia('(pointer: fine)').matches) {
    hero.querySelectorAll('.hero-cta-primary, .hero-cta-secondary').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        xTo((e.clientX - (rect.left + rect.width / 2)) * 0.14);
        yTo((e.clientY - (rect.top + rect.height / 2)) * 0.18);
      });
      btn.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  return {
    reveal() {
      ribbonApi.playLaunch();
      hero.classList.add('is-revealed');

      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!isReduced) {
        document.querySelectorAll('.is-brand-shimmer').forEach((el) => {
          el.classList.remove('is-brand-shimmer');
          void el.offsetWidth;
          el.classList.add('is-brand-shimmer');
        });
      }

      const targets = hero.querySelectorAll('[data-hero-reveal]');

      if (isReduced) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        targets,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'expo.out',
          clearProps: 'transform'
        }
      );
    }
  };
}
