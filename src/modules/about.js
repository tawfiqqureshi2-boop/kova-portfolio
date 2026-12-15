import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONFIG } from '../config.js';

gsap.registerPlugin(ScrollTrigger);

export function initAbout({ onOpenInquiry, scrollToTarget }) {
  const headingEl = document.getElementById('about-heading');
  const avatarsEl = document.getElementById('about-avatars');
  const countEl = document.getElementById('about-count');
  const captionEl = document.getElementById('about-caption');
  const midEl = document.getElementById('about-mid');
  const partnersEl = document.getElementById('about-partners');
  const statsEl = document.getElementById('about-stats');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (headingEl) {
    headingEl.innerHTML = `${CONFIG.about.headingLead}<em>${CONFIG.about.headingAccent}</em>`;
  }

  if (avatarsEl) {
    avatarsEl.innerHTML = CONFIG.about.teamInitials
      .map((init) => `<span class="about__avatar" aria-hidden="true">${init}</span>`)
      .join('');
  }

  function formatMetric(val, prefix, suffix, decimals) {
    const numStr = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
    return `${prefix}${numStr}${suffix}`;
  }

  if (countEl) {
    const m = CONFIG.about.teamCountMetric;
    const startVal = m.decimals > 0 ? 0.1 : 1;
    countEl.setAttribute('data-count-target', String(m.value));
    countEl.setAttribute('data-prefix', m.prefix);
    countEl.setAttribute('data-suffix', m.suffix);
    countEl.setAttribute('data-decimals', String(m.decimals));
    countEl.textContent = reduced
      ? formatMetric(m.value, m.prefix, m.suffix, m.decimals)
      : formatMetric(startVal, m.prefix, m.suffix, m.decimals);
  }

  if (captionEl) captionEl.textContent = CONFIG.about.teamCaption;

  if (midEl) {
    const statementsHTML = CONFIG.about.statements
      .map(
        (stmt) => `
        <div class="about__statement" data-reveal>
          <span class="about__brace" aria-hidden="true">{/}</span>
          <p>${stmt}</p>
        </div>`
      )
      .join('');

    const actionsHTML = `
      <div class="about__actions" data-reveal>
        <span class="about__actions-label">${CONFIG.about.actionsLabel}</span>
        <div class="about__action-row">
          <button type="button" class="about__pill-btn" id="copy-email-btn">Copy Email</button>
          <button type="button" class="about__pill-btn" id="about-brief-btn">Start Brief</button>
          <button type="button" class="about__pill-btn" id="about-work-btn">Selected Work</button>
        </div>
      </div>`;

    midEl.innerHTML = statementsHTML + actionsHTML;

    const copyBtn = document.getElementById('copy-email-btn');
    copyBtn?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.brand.email);
        copyBtn.textContent = 'Copied email';
      } catch {
        copyBtn.textContent = CONFIG.brand.email;
      }
      window.setTimeout(() => {
        copyBtn.textContent = 'Copy Email';
      }, 2200);
    });

    document.getElementById('about-brief-btn')?.addEventListener('click', () => onOpenInquiry?.());
    document.getElementById('about-work-btn')?.addEventListener('click', () => scrollToTarget?.('#work'));
  }

  if (partnersEl) {
    partnersEl.innerHTML = CONFIG.about.partners
      .map((name) => `<span class="about__partner">${name}</span>`)
      .join('');
  }

  if (statsEl) {
    statsEl.innerHTML = CONFIG.about.proofStats
      .map((st) => {
        const startVal = st.decimals > 0 ? 0.1 : 1;
        const initialText = reduced
          ? formatMetric(st.num, st.prefix, st.suffix, st.decimals)
          : formatMetric(startVal, st.prefix, st.suffix, st.decimals);

        return `
        <div class="about__stat">
          <span>${st.label}</span>
          <strong data-count-target="${st.num}" data-prefix="${st.prefix}" data-suffix="${st.suffix}" data-decimals="${st.decimals}">${initialText}</strong>
        </div>`;
      })
      .join('');
  }

  function toMetricItems(elements) {
    return elements
      .filter(Boolean)
      .map((el) => {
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
  }

  function animateGroup(triggerEl, startPos, elements) {
    const items = toMetricItems(elements);
    if (!triggerEl || !items.length) return;
    const shared = { progress: 0 };

    ScrollTrigger.create({
      trigger: triggerEl,
      start: startPos,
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

  return {
    registerCountUp() {
      if (reduced) return;

      const statEls = statsEl ? Array.from(statsEl.querySelectorAll('strong[data-count-target]')) : [];
      const mm = gsap.matchMedia();

      mm.add('(min-width: 901px)', () => {
        animateGroup(statsEl || countEl, 'top 92%', [countEl, ...statEls]);
      });

      mm.add('(max-width: 900px)', () => {
        if (countEl) animateGroup(countEl, 'top 84%', [countEl]);
        if (statsEl && statEls.length) animateGroup(statsEl, 'top 84%', statEls);
      });
    }
  };
}
