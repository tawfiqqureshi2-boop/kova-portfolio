import { CONFIG } from '../config.js';

export function initFooterAndModals({ onBeforeOpenInquiry } = {}) {
  const statementEl = document.getElementById('footer-statement');
  const ctaLabelEl = document.getElementById('footer-cta-label');
  const nlLabelEl = document.getElementById('newsletter-label');
  const nlInput = document.getElementById('newsletter-email');
  const nlSubmit = document.getElementById('newsletter-submit');
  const nlNote = document.getElementById('newsletter-note');
  const nlForm = document.getElementById('newsletter-form');
  const nlStatus = document.getElementById('newsletter-status');
  const legalEl = document.getElementById('footer-legal-links');
  const copyEl = document.getElementById('footer-copyright');
  const socialsEl = document.getElementById('footer-socials');

  if (statementEl) statementEl.textContent = CONFIG.footer.statement;
  if (ctaLabelEl) ctaLabelEl.textContent = CONFIG.footer.ctaLabel;
  if (nlLabelEl) nlLabelEl.textContent = CONFIG.footer.newsletterLabel;
  if (nlInput) nlInput.placeholder = CONFIG.footer.newsletterPlaceholder;
  if (nlSubmit) nlSubmit.textContent = CONFIG.footer.newsletterButton;
  if (nlNote) nlNote.textContent = CONFIG.footer.newsletterDisclaimer;
  if (copyEl) copyEl.textContent = CONFIG.brand.copyright;

  if (legalEl) {
    legalEl.innerHTML = CONFIG.footer.legalLinks
      .map((l) => `<a class="footer__legal-link" href="${l.href}">${l.label}</a>`)
      .join('');
  }

  if (socialsEl) {
    socialsEl.innerHTML = CONFIG.footer.socialLinks
      .map(
        (s) =>
          `<a class="footer__social-pill" href="${s.href}" target="_blank" rel="noopener noreferrer">${s.label}</a>`
      )
      .join('');
  }

  nlForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = nlInput?.value.trim() || '';
    if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      if (nlStatus) nlStatus.textContent = 'Enter a valid email address so we can reply.';
      nlInput?.focus();
      return;
    }
    if (nlStatus) nlStatus.textContent = `Subscribed ${value}. Expect only shipped work.`;
    nlForm.reset();
  });

  // Project Inquiry Modal
  const inqModal = document.getElementById('inquiry-modal');
  const inqClose = document.getElementById('inquiry-modal-close');
  const inqForm = document.getElementById('inquiry-form');
  const inqStatus = document.getElementById('inquiry-status');
  const inqName = document.getElementById('inq-name');
  let lastTrigger = null;

  function openInquiry(triggerEl = null) {
    if (!inqModal) return;
    onBeforeOpenInquiry?.();
    lastTrigger = triggerEl || document.activeElement;
    inqModal.classList.add('is-open');
    inqModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    inqName?.focus();
  }

  function closeInquiry() {
    if (!inqModal || !inqModal.classList.contains('is-open')) return;
    inqModal.classList.remove('is-open');
    inqModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-open-inquiry]').forEach((btn) => {
    btn.addEventListener('click', () => openInquiry(btn));
  });

  inqClose?.addEventListener('click', closeInquiry);
  inqModal?.addEventListener('click', (e) => {
    if (e.target === inqModal) closeInquiry();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && inqModal?.classList.contains('is-open')) {
      closeInquiry();
    }
  });

  document.querySelectorAll('#inquiry-scopes [data-scope]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const active = chip.getAttribute('aria-pressed') === 'true';
      chip.setAttribute('aria-pressed', String(!active));
    });
  });

  inqForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inq-name')?.value.trim() || '';
    const email = document.getElementById('inq-email')?.value.trim() || '';
    const notes = document.getElementById('inq-notes')?.value.trim() || '';

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !notes) {
      if (inqStatus) inqStatus.textContent = 'Please add your name, work email, and a short note.';
      return;
    }

    if (inqStatus) {
      inqStatus.textContent = `Thanks, ${name}. Your brief is queued — we reply within one business day.`;
    }
    inqForm.reset();
  });

  return { openInquiry };
}
