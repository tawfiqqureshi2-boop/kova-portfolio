import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONFIG } from '../config.js';

export function initResults() {
  const headingEl = document.getElementById('results-heading');
  const pillarsEl = document.getElementById('results-pillars');
  const metricsEl = document.getElementById('results-metrics');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (headingEl) {
    headingEl.innerHTML = `${CONFIG.results.headingLead}<em>${CONFIG.results.headingAccent}</em>${CONFIG.results.headingTail}`;
  }

  if (pillarsEl) {
    pillarsEl.innerHTML = CONFIG.results.pillars
      .map(
        (text) => `
        <div class="results__pillar" data-reveal>
          <span class="results__brace" aria-hidden="true">{/}</span>
          <p>${text}</p>
        </div>`
      )
      .join('');
  }

  function formatMetric(val, prefix, suffix, decimals) {
    const numStr = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
    return `${prefix}${numStr}${suffix}`;
  }

  if (metricsEl) {
    metricsEl.innerHTML = CONFIG.results.metrics
      .map((m, idx) => {
        const startVal = m.decimals > 0 ? 0.1 : 1;
        const initialText = reduced
          ? formatMetric(m.value, m.prefix, m.suffix, m.decimals)
          : formatMetric(startVal, m.prefix, m.suffix, m.decimals);

        return `
        <article class="result-card" data-result-idx="${idx}" data-reveal>
          <div class="result-card__tags">
            ${m.tags
              .map(
                (t) => `<span class="result-tag result-tag--${t.accent}">${t.text}</span>`
              )
              .join('')}
          </div>
          <div class="result-card__num" data-count-target="${m.value}" data-prefix="${m.prefix}" data-suffix="${m.suffix}" data-decimals="${m.decimals}">
            ${initialText}
          </div>
          <h3 class="result-card__title">${m.title}</h3>
          <p class="result-card__caption">${m.caption}</p>
        </article>`;
      })
      .join('');

    // Arounda spotlight hover (fine pointer only)
    const cards = Array.from(metricsEl.querySelectorAll('.result-card'));
    cards.forEach((card) => {
      card.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse') return;
        metricsEl.classList.add('has-hover');
        cards.forEach((c) => c.classList.toggle('is-hovered', c === card));
      });
    });

    metricsEl.addEventListener('pointerleave', () => {
      metricsEl.classList.remove('has-hover');
      cards.forEach((c) => c.classList.remove('is-hovered'));
    });
  }

  return {
    registerCountUp() {
      if (reduced || !metricsEl) return;

      const items = Array.from(metricsEl.querySelectorAll('.result-card__num')).map((el) => {
        const target = parseFloat(el.getAttribute('data-count-target') || '0');
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        return {
          el,
          start: decimals > 0 ? 0.1 : 1,
          target,
          prefix: el.getAttribute('data-prefix') || '',
          suffix: el.getAttribute('data-suffix') || '',
          decimals
        };
      });

      const shared = { progress: 0 };

      // Single shared ScrollTrigger + shared progress tween so all 3 numbers count fast and stop at the exact same moment
      ScrollTrigger.create({
        trigger: metricsEl,
        start: 'top 84%',
        once: true,
        onEnter: () => {
          gsap.to(shared, {
            progress: 1,
            duration: 0.85,
            ease: 'power3.out',
            onUpdate: () => {
              items.forEach((item) => {
                const current = item.start + (item.target - item.start) * shared.progress;
                item.el.textContent = formatMetric(current, item.prefix, item.suffix, item.decimals);
              });
            },
            onComplete: () => {
              items.forEach((item) => {
                item.el.textContent = formatMetric(item.target, item.prefix, item.suffix, item.decimals);
              });
            }
          });
        }
      });
    }
  };
}
