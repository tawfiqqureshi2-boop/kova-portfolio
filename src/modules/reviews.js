import Swiper from 'swiper';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import { CONFIG } from '../config.js';

export function initReviews(_opts = {}) {
  const section = document.getElementById('reviews');
  const wrapperEl = document.getElementById('reviews-wrapper');
  const dotsEl = document.getElementById('reviews-dots');
  const prevBtn = document.getElementById('reviews-prev');
  const nextBtn = document.getElementById('reviews-next');

  if (!wrapperEl || !dotsEl) return;

  const total = CONFIG.reviews.items.length;

  wrapperEl.innerHTML = CONFIG.reviews.items
    .map((rev, idx) => {
      const needsToggle = rev.fullQuote.length > rev.shortQuote.length + 10;
      const indexText = `${String(idx + 1).padStart(2, '0')} — ${String(total).padStart(2, '0')}`;

      return `
        <div class="swiper-slide">
          <article class="review-card">
            <div class="review-card__main">
              <div class="review-card__badge">
                <span aria-hidden="true">&#9733;</span>
                <span>${rev.rating}</span>
              </div>

              <div>
                <blockquote class="review-card__quote" data-quote-id="${rev.id}">${rev.shortQuote}</blockquote>
                ${
                  needsToggle
                    ? `<button type="button" class="review-card__more" data-quote-toggle="${rev.id}" aria-expanded="false">Read more +</button>`
                    : ''
                }
              </div>

              <div class="review-card__footer">
                <div class="review-card__author">
                  <span class="review-card__initials" aria-hidden="true">${rev.initials}</span>
                  <div>
                    <span class="review-card__name">${rev.author}</span>
                    <span class="review-card__role">${rev.role}</span>
                  </div>
                </div>
                <span class="review-card__index">${indexText}</span>
              </div>
            </div>
          </article>
        </div>`;
    })
    .join('');

  dotsEl.innerHTML = CONFIG.reviews.items
    .map(
      (rev, idx) => `
      <button type="button" class="reviews__dot${idx === 0 ? ' is-active' : ''}" data-slide-to="${idx}" role="tab" aria-selected="${idx === 0}" aria-label="Show review ${idx + 1} from ${rev.author}">
        <span class="reviews__dot-track">
          <span class="reviews__dot-fill"></span>
        </span>
      </button>`
    )
    .join('');

  const dotBtns = Array.from(dotsEl.querySelectorAll('.reviews__dot'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateDots(activeIdx, progress = reduced ? 1 : 0) {
    dotBtns.forEach((btn, i) => {
      const active = i === activeIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.style.setProperty('--slide-progress', active ? String(progress) : '0');
    });
  }

  const swiper = new Swiper('#reviews-swiper', {
    modules: [Navigation, Autoplay],
    slidesPerView: 'auto',
    centeredSlides: true,
    spaceBetween: 24,
    loop: true,
    speed: reduced ? 0 : 750,
    grabCursor: false,
    simulateTouch: false,
    autoplay: reduced
      ? false
      : {
          delay: CONFIG.reviews.autoplayDelayMs,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        },
    navigation: {
      prevEl: prevBtn,
      nextEl: nextBtn
    },
    on: {
      slideChange(sw) {
        updateDots(sw.realIndex, reduced ? 1 : 0);
      },
      autoplayTimeLeft(sw, _timeLeft, percentage) {
        const activeBtn = dotBtns[sw.realIndex];
        if (activeBtn) {
          const elapsed = Math.min(1, Math.max(0, 1 - percentage));
          activeBtn.style.setProperty('--slide-progress', elapsed.toFixed(3));
        }
      }
    }
  });

  dotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-slide-to') || '0', 10);
      swiper.slideToLoop(idx);
    });
  });

  // Reliable hover-to-pause across both the review card viewport and pagination controls
  if (!reduced) {
    const pauseTargets = [
      document.getElementById('reviews-swiper'),
      document.querySelector('.reviews__controls')
    ];
    pauseTargets.forEach((el) => {
      el?.addEventListener('pointerenter', () => swiper.autoplay?.pause());
      el?.addEventListener('pointerleave', () => swiper.autoplay?.resume());
    });
  }

  // Read more / Collapse toggles
  wrapperEl.querySelectorAll('[data-quote-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-quote-toggle');
      const rev = CONFIG.reviews.items.find((r) => r.id === id);
      const quoteEl = wrapperEl.querySelector(`[data-quote-id="${id}"]`);
      if (!rev || !quoteEl) return;

      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.textContent = expanded ? 'Read more +' : 'Collapse −';
      quoteEl.textContent = expanded ? rev.shortQuote : rev.fullQuote;
      swiper.updateAutoHeight?.();
    });
  });

  // Animate hand-drawn SVG oval when heading enters viewport
  if (section) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add('is-oval-visible');
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(section);
  }

  return swiper;
}
