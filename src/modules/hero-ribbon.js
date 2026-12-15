import gsap from 'gsap';

/**
 * FeralUI-inspired soft blurred ribbon canvas over Moonwash Blue (#F5F8F8).
 * - Runs immediately so repeat visits still see organic A <-> B <-> A motion.
 * - Smooth harmonic ping-pong between Point A and Point B with zero clipping.
 * - Multi-stop vertical blend into #F5F8F8 over bottom 30% so there is zero hard edge into #work.
 * - Paused offscreen via IntersectionObserver; static resting frame on prefers-reduced-motion.
 */
export function initHeroRibbon(canvasEl) {
  if (!canvasEl) return { playLaunch: () => {} };

  const ctx = canvasEl.getContext('2d');
  if (!ctx) return { playLaunch: () => {} };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = canvasEl.closest('#hero') || canvasEl.parentElement;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let isVisible = true;
  let rafId = null;
  let elapsed = 0;

  const state = {
    launchShift: reduced ? 0 : 0.34
  };

  function resize() {
    const rect = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(320, Math.floor(rect.width));
    height = Math.max(420, Math.floor(rect.height));
    canvasEl.width = Math.floor(width * dpr);
    canvasEl.height = Math.floor(height * dpr);
    draw();
  }

  function draw() {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Base Moonwash Blue paper (#F5F8F8)
    ctx.fillStyle = '#F5F8F8';
    ctx.fillRect(0, 0, width, height);

    const phase = elapsed * 0.56;
    const pingPong = Math.sin(phase);
    const cosWave = Math.cos(phase);

    const drift = state.launchShift + pingPong * 0.24;
    const waveY = cosWave * (height * 0.085);

    const blurPx = Math.round(Math.max(46, Math.min(74, Math.min(width, height) * 0.08)));
    ctx.filter = `blur(${blurPx}px)`;

    const shiftX = drift * width;

    // Main sweeping diagonal ribbon with slightly richer blue & purple saturation
    const grad = ctx.createLinearGradient(
      width * 0.06 + shiftX * 0.42,
      height * 0.9 - waveY * 0.35,
      width * 0.94 + shiftX * 0.42,
      height * 0.08 + waveY * 0.35
    );
    grad.addColorStop(0.0, 'rgba(138, 186, 245, 0.72)');
    grad.addColorStop(0.32, 'rgba(208, 214, 232, 0.46)');
    grad.addColorStop(0.64, 'rgba(146, 68, 228, 0.62)');
    grad.addColorStop(0.86, 'rgba(27, 82, 198, 0.68)');
    grad.addColorStop(1.0, 'rgba(138, 186, 245, 0.52)');

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.max(195, Math.min(width, height) * 0.44);

    ctx.beginPath();
    ctx.moveTo(-width * 0.35 + shiftX * 0.48, height * 0.96 - waveY);
    ctx.bezierCurveTo(
      width * 0.16 + shiftX * 0.58,
      height * 0.88 + waveY,
      width * 0.58 + shiftX * 0.68,
      height * 0.48 - waveY,
      width * 1.32 + shiftX * 0.64,
      height * 0.12 + waveY
    );
    ctx.stroke();

    // Soft counter-ribbon swaying in opposing phase
    const softGrad = ctx.createLinearGradient(0, height, width, 0);
    softGrad.addColorStop(0.0, 'rgba(138, 186, 245, 0.46)');
    softGrad.addColorStop(0.5, 'rgba(245, 248, 248, 0.0)');
    softGrad.addColorStop(1.0, 'rgba(146, 68, 228, 0.42)');

    ctx.strokeStyle = softGrad;
    ctx.lineWidth = Math.max(150, Math.min(width, height) * 0.3);
    ctx.beginPath();
    ctx.moveTo(-width * 0.24 - shiftX * 0.28, height * 0.76 + waveY * 0.8);
    ctx.bezierCurveTo(
      width * 0.26 - shiftX * 0.2,
      height * 0.92 - waveY * 0.4,
      width * 0.74 + shiftX * 0.2,
      height * 0.76 - waveY * 0.7,
      width * 1.24 - shiftX * 0.28,
      height * 0.52 + waveY * 0.4
    );
    ctx.stroke();

    // Airy center luminance veil keeping H1 crisp while letting the drifting gradient breathe
    ctx.filter = `blur(${Math.round(blurPx * 0.8)}px)`;
    const centerVeil = ctx.createRadialGradient(
      width * 0.48,
      height * 0.46,
      width * 0.05,
      width * 0.48,
      height * 0.46,
      Math.max(width, height) * 0.48
    );
    centerVeil.addColorStop(0, 'rgba(245, 248, 248, 0.68)');
    centerVeil.addColorStop(0.56, 'rgba(245, 248, 248, 0.32)');
    centerVeil.addColorStop(1, 'rgba(245, 248, 248, 0)');
    ctx.fillStyle = centerVeil;
    ctx.fillRect(0, 0, width, height);

    // Dissolve bottom 30% cleanly into pure Moonwash Blue (#F5F8F8) so #hero meets #work seamlessly
    ctx.filter = 'none';
    const seamStart = height * 0.7;
    const seamBlend = ctx.createLinearGradient(0, seamStart, 0, height);
    seamBlend.addColorStop(0.0, 'rgba(245, 248, 248, 0)');
    seamBlend.addColorStop(0.28, 'rgba(245, 248, 248, 0.16)');
    seamBlend.addColorStop(0.56, 'rgba(245, 248, 248, 0.54)');
    seamBlend.addColorStop(0.82, 'rgba(245, 248, 248, 0.90)');
    seamBlend.addColorStop(0.95, 'rgba(245, 248, 248, 1)');
    seamBlend.addColorStop(1.0, 'rgba(245, 248, 248, 1)');
    ctx.fillStyle = seamBlend;
    ctx.fillRect(0, seamStart, width, height - seamStart);

    ctx.restore();
  }

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (isVisible && !reduced) {
      elapsed += dt;
      draw();
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !reduced && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(loop);
        }
      });
    },
    { threshold: 0.02 }
  );

  if (hero) observer.observe(hero);
  window.addEventListener('resize', resize, { passive: true });
  resize();

  // Start ambient A <-> B loop immediately on mount
  if (!reduced && isVisible && !rafId) {
    lastTime = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  return {
    playLaunch() {
      if (reduced) {
        state.launchShift = 0;
        draw();
        return;
      }
      gsap.fromTo(
        state,
        { launchShift: 0.34 },
        {
          launchShift: 0,
          duration: 3.4,
          ease: 'power2.out'
        }
      );
      if (!rafId && isVisible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    }
  };
}
