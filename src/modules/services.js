import { CONFIG } from '../config.js';

export function initServices({ onSelectIndustry, onOpenInquiry, scrollToTarget }) {
  const headingEl = document.getElementById('services-heading');
  const subtitleEl = document.getElementById('services-subtitle');
  const gridEl = document.getElementById('services-grid');
  const indLabelEl = document.getElementById('industries-label');
  const indRowEl = document.getElementById('industries-row');

  if (headingEl) headingEl.textContent = CONFIG.services.heading;
  if (subtitleEl) subtitleEl.textContent = CONFIG.services.subtitle;
  if (indLabelEl) indLabelEl.textContent = CONFIG.services.industriesHeading;

  if (gridEl) {
    gridEl.innerHTML = CONFIG.services.cards
      .map(
        (card) => `
        <article class="service-card" data-service-id="${card.id}" data-expanded="false" data-reveal>
          <div class="service-card__top">
            <h3 class="service-card__title">${card.title}</h3>
            <button type="button" class="service-card__toggle" aria-expanded="false" aria-controls="service-panel-${card.id}">
              <span>View services</span>
              <span class="service-card__symbol" aria-hidden="true">+</span>
            </button>
          </div>

          <div class="service-card__visual" aria-hidden="true">
            <div class="service-stack">
              ${card.covers
                .map(
                  (src) => `<img src="${src}" alt="" width="400" height="300" decoding="async">`
                )
                .join('')}
            </div>
          </div>

          <div class="service-card__details" id="service-panel-${card.id}">
            <p class="service-card__desc">${card.description}</p>
            <div class="service-card__pills">
              ${card.deliverables.map((item) => `<span class="service-pill">${item}</span>`).join('')}
            </div>
            <div class="service-card__actions">
              <button type="button" class="btn-dark" data-service-cta>Start a project &rarr;</button>
            </div>
          </div>
        </article>`
      )
      .join('');

    const cards = Array.from(gridEl.querySelectorAll('.service-card'));

    // Single-expand mutex matching Goodface interaction
    function setExpanded(targetCard, open) {
      cards.forEach((card) => {
        const isTarget = card === targetCard && open;
        card.setAttribute('data-expanded', String(isTarget));
        const btn = card.querySelector('.service-card__toggle');
        const symbol = card.querySelector('.service-card__symbol');
        if (btn) btn.setAttribute('aria-expanded', String(isTarget));
        if (symbol) symbol.textContent = isTarget ? '−' : '+';
      });
    }

    cards.forEach((card) => {
      const toggleBtn = card.querySelector('.service-card__toggle');
      toggleBtn?.addEventListener('click', () => {
        const isCurrentlyOpen = card.getAttribute('data-expanded') === 'true';
        setExpanded(card, !isCurrentlyOpen);
      });

      card.querySelector('[data-service-cta]')?.addEventListener('click', () => {
        onOpenInquiry?.();
      });
    });
  }

  if (indRowEl) {
    indRowEl.innerHTML = CONFIG.services.industries
      .map(
        (ind) => `
        <button type="button" class="industry-pill" data-industry-target="${ind}">
          <span>${ind}</span>
          <span aria-hidden="true">&rarr;</span>
        </button>`
      )
      .join('');

    indRowEl.querySelectorAll('[data-industry-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ind = btn.getAttribute('data-industry-target') || 'All';
        onSelectIndustry?.(ind);
        scrollToTarget?.('#work');
      });
    });
  }
}
