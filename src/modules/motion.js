import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export function initMotion({ onHeaderThemeChange }) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis = null;

  if (!reduced) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  function scrollToTarget(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  }

  function setupScrollChoreography(afterRegister) {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Scroll reveals in strict page order (unmasked opacity + gentle vertical drift)
      const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
      revealNodes.forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'expo.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: node,
              start: 'top 88%',
              once: true
            }
          }
        );
      });

      // 2. Results count-up triggers
      afterRegister?.();
    });

    // Bidirectional Header Theme Triggers across all sections in exact page order
    const sections = Array.from(document.querySelectorAll('section[data-theme], footer[data-theme]'));
    sections.forEach((sec) => {
      const resolveTheme = () => sec.getAttribute('data-theme') || 'dark';
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 64px',
        end: 'bottom 64px',
        onEnter: () => onHeaderThemeChange?.(resolveTheme()),
        onEnterBack: () => onHeaderThemeChange?.(resolveTheme())
      });
    });

    // Magnetic micro-physics on fine pointers (Split CTA & Header CTA)
    if (!reduced && window.matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('.split-cta, .afternow-cta').forEach((btn) => {
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });
        btn.addEventListener('pointermove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.12;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
          xTo(dx);
          yTo(dy);
        });
        btn.addEventListener('pointerleave', () => {
          xTo(0);
          yTo(0);
        });
      });
    }

    // Refresh ScrollTrigger after fonts & images finish loading
    if (document.fonts) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }

  function refresh() {
    ScrollTrigger.refresh();
  }

  return { scrollToTarget, setupScrollChoreography, refresh };
}
