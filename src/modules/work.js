import { CONFIG } from '../config.js';

export function initWork({ onProjectsUpdated }) {
  const countEl = document.getElementById('work-count');
  const subtitleEl = document.getElementById('work-subtitle');
  const workspaceEl = document.getElementById('work-workspace');
  const mountEl = document.getElementById('work-items-mount');
  const industriesEl = document.getElementById('filter-industries');
  const typesEl = document.getElementById('filter-types');
  const hideBtn = document.getElementById('work-hide-filters');
  const showBtn = document.getElementById('work-show-filters');
  const summaryEl = document.getElementById('work-active-summary');
  const viewBtns = Array.from(document.querySelectorAll('.view-toggle__btn'));

  // Case Study Modal elements
  const modal = document.getElementById('case-modal');
  const modalTitle = document.getElementById('case-modal-title');
  const modalBody = document.getElementById('case-modal-body');
  const modalClose = document.getElementById('case-modal-close');

  if (countEl) countEl.textContent = CONFIG.work.countBadge;
  if (subtitleEl) subtitleEl.textContent = CONFIG.work.subtitle;

  const industries = ['All', ...new Set(CONFIG.work.projects.map((p) => p.industry))];
  const types = ['All', ...new Set(CONFIG.work.projects.flatMap((p) => p.productTypes))];

  let state = {
    view: 'grid',
    industry: 'All',
    type: 'All',
    sidebarHidden: window.matchMedia('(max-width: 900px)').matches
  };

  workspaceEl?.classList.toggle('is-sidebar-hidden', state.sidebarHidden);

  let lastTriggerEl = null;

  function renderScopeHTML(parts) {
    return parts
      .map((part) =>
        part.pill ? `<span class="scope-pill">${part.text}</span>` : part.text
      )
      .join('');
  }

  function renderChips() {
    if (industriesEl) {
      industriesEl.innerHTML = industries
        .map(
          (ind) =>
            `<button type="button" class="filter-chip" data-filter-industry="${ind}" aria-pressed="${state.industry === ind}">${ind}</button>`
        )
        .join('');
    }
    if (typesEl) {
      typesEl.innerHTML = types
        .map(
          (t) =>
            `<button type="button" class="filter-chip" data-filter-type="${t}" aria-pressed="${state.type === t}">${t}</button>`
        )
        .join('');
    }

    industriesEl?.querySelectorAll('[data-filter-industry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.industry = btn.getAttribute('data-filter-industry') || 'All';
        renderChips();
        renderProjects();
      });
    });

    typesEl?.querySelectorAll('[data-filter-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.type = btn.getAttribute('data-filter-type') || 'All';
        renderChips();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    return CONFIG.work.projects.filter((project) => {
      const indOk = state.industry === 'All' || project.industry === state.industry;
      const typeOk = state.type === 'All' || project.productTypes.includes(state.type);
      return indOk && typeOk;
    });
  }

  function openCaseStudy(projectId, triggerEl = null) {
    const project = CONFIG.work.projects.find((p) => p.id === projectId);
    if (!project || !modal || !modalTitle || !modalBody) return;

    lastTriggerEl = triggerEl || document.activeElement;
    modalTitle.textContent = project.title;
    modalBody.innerHTML = `
      <img class="case-modal__cover" src="${project.cover}" alt="${project.title} project preview" width="800" height="600">
      <p>${project.summary}</p>
      <div class="case-modal__metrics">
        ${project.metrics
          .map(
            (m) => `
          <div class="case-modal__metric">
            <strong>${m.value}</strong>
            <span>${m.label}</span>
          </div>`
          )
          .join('')}
      </div>
      <div class="case-modal__block">
        <h4>Challenge</h4>
        <p>${project.challenge}</p>
      </div>
      <div class="case-modal__block">
        <h4>Outcome</h4>
        <p>${project.outcome}</p>
      </div>
      <div class="case-modal__tags">
        ${project.deliverables.map((d) => `<span class="scope-pill">${d}</span>`).join('')}
      </div>
    `;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  }

  function closeCaseStudy() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  modalClose?.addEventListener('click', closeCaseStudy);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeCaseStudy();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
      closeCaseStudy();
    }
  });

  function renderProjects() {
    if (!mountEl) return;
    const filtered = getFilteredProjects();

    const isFiltered = state.industry !== 'All' || state.type !== 'All';
    if (countEl) {
      countEl.textContent = isFiltered ? String(filtered.length) : CONFIG.work.countBadge;
    }

    if (summaryEl) {
      summaryEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'project' : 'projects'}`;
    }

    if (!filtered.length) {
      mountEl.innerHTML = `<div class="work__empty">No projects match that combination. Reset filters to view all work.</div>`;
      onProjectsUpdated?.();
      return;
    }

    if (state.view === 'grid') {
      mountEl.innerHTML = `
        <div class="work__grid">
          ${filtered
            .map(
              (p) => `
            <a class="work-card" href="${p.url}" target="_blank" rel="noopener noreferrer" data-project-id="${p.id}" aria-label="Visit ${p.title} live website (opens in new tab)">
              <div class="work-card__media" style="background:${p.accentTint}">
                <img src="${p.cover}" alt="${p.title} showcase preview" width="800" height="600" loading="lazy" decoding="async">
              </div>
              <div class="work-card__body">
                <div class="work-card__top">
                  <h3 class="work-card__title">${p.title}</h3>
                  <span class="work-card__industry">${p.industry}</span>
                </div>
                <p class="work-card__scope">${renderScopeHTML(p.scopeParts)}</p>
              </div>
            </a>`
            )
            .join('')}
        </div>
      `;
    } else {
      mountEl.innerHTML = `
        <div class="work__list">
          ${filtered
            .map(
              (p) => `
            <a class="work-list-row" href="${p.url}" target="_blank" rel="noopener noreferrer" data-project-id="${p.id}" aria-label="Visit ${p.title} live website (opens in new tab)">
              <span class="work-list-row__title">${p.title}</span>
              <span class="work-list-row__scope">${renderScopeHTML(p.scopeParts)}</span>
              <span class="work-list-row__meta">
                <span class="work-card__industry">${p.industry}</span>
                <span aria-hidden="true">↗</span>
              </span>
            </a>`
            )
            .join('')}
        </div>
      `;
    }

    onProjectsUpdated?.();
  }

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.view = btn.getAttribute('data-view') || 'grid';
      viewBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderProjects();
    });
  });

  hideBtn?.addEventListener('click', () => {
    state.sidebarHidden = true;
    workspaceEl?.classList.add('is-sidebar-hidden');
  });

  showBtn?.addEventListener('click', () => {
    state.sidebarHidden = false;
    workspaceEl?.classList.remove('is-sidebar-hidden');
  });

  renderChips();
  renderProjects();

  return {
    openCaseStudy,
    filterBy({ industry = 'All', type = 'All' }) {
      state.industry = industries.includes(industry) ? industry : 'All';
      state.type = types.includes(type) ? type : 'All';
      renderChips();
      renderProjects();
    }
  };
}
