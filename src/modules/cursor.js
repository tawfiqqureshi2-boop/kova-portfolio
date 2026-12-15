import gsap from 'gsap';

/**
 * Subtle custom desktop pointer cursor:
 * - 1.2x baseline pointer scale (24px architectural arrow)
 * - 1.5x total scale on clickable targets with gentle spring overshoot
 * - Desktop fine pointers only; disabled on touch or prefers-reduced-motion
 */
export function initCursor() {
  const isFine = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFine || reduced) return;

  document.documentElement.classList.add('has-custom-cursor');

  const cursor = document.createElement('div');
  cursor.id = 'custom-cursor';
  cursor.className = 'custom-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = `
    <svg class="custom-cursor__svg" viewBox="0 0 24 24" fill="none">
      <path
        d="M4.5 2.5L20 11.2L12.6 13.5L9.8 20.8L4.5 2.5Z"
        fill="#0d1321"
        stroke="#ffffff"
        stroke-width="1.8"
        stroke-linejoin="round"
      />
    </svg>
  `;
  document.body.appendChild(cursor);

  const svgEl = cursor.querySelector('.custom-cursor__svg');
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.08, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.08, ease: 'power3.out' });

  const CLICKABLE_SEL = [
    'a',
    'button',
    '[role="button"]',
    'select',
    'label',
    '.work-card',
    '.work-list-row',
    '.hero__inline-tile',
    '.hero__pill',
    '.result-card',
    '.service-card',
    '.about__avatar',
    '.about__partner'
  ].join(', ');
  const TEXT_INPUT_SEL = 'input[type="text"], input[type="email"], textarea';

  let isClickable = false;

  function setClickable(active) {
    if (isClickable === active) return;
    isClickable = active;
    cursor.classList.toggle('is-clickable', active);
    gsap.to(svgEl, {
      scale: active ? 1.25 : 1, // 1.2x baseline -> 1.5x clickable
      duration: 0.36,
      ease: active ? 'back.out(2.1)' : 'power3.out',
      overwrite: 'auto'
    });
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      cursor.classList.add('is-visible');
      xTo(e.clientX - 4);
      yTo(e.clientY - 3);

      const target = e.target;
      const inTextInput = target?.closest?.(TEXT_INPUT_SEL);
      cursor.classList.toggle('is-hidden-text', Boolean(inTextInput));
      setClickable(Boolean(!inTextInput && target?.closest?.(CLICKABLE_SEL)));
    },
    { passive: true }
  );

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    gsap.to(svgEl, {
      scale: isClickable ? 1.12 : 0.92,
      duration: 0.14,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  });

  window.addEventListener('pointerup', (e) => {
    if (e.pointerType !== 'mouse') return;
    gsap.to(svgEl, {
      scale: isClickable ? 1.25 : 1,
      duration: 0.32,
      ease: 'back.out(2)',
      overwrite: 'auto'
    });
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible');
  });
}
