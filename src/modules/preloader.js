export function runPreloader(onComplete) {
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloader-counter');

  if (!preloader) {
    onComplete?.();
    return;
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let alreadySeen = false;

  try {
    alreadySeen = sessionStorage.getItem('kova_preloader_seen') === '1';
  } catch {
    alreadySeen = false;
  }

  if (reduced || alreadySeen) {
    preloader.classList.add('is-done');
    onComplete?.();
    return;
  }

  try {
    sessionStorage.setItem('kova_preloader_seen', '1');
  } catch {
    // Storage unavailable in private contexts; continue cleanly.
  }

  const start = performance.now();
  const minDuration = 1250;
  let settled = false;

  const firstHeroImg = document.querySelector('#hero-media img');
  const mediaReady = firstHeroImg
    ? firstHeroImg.complete
      ? Promise.resolve()
      : new Promise((resolve) => {
          firstHeroImg.addEventListener('load', resolve, { once: true });
          firstHeroImg.addEventListener('error', resolve, { once: true });
        })
    : Promise.resolve();

  const fontsReady = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();

  function finish() {
    if (settled) return;
    settled = true;
    if (counterEl) counterEl.textContent = '100';
    preloader.classList.add('is-exiting');
    window.setTimeout(() => {
      preloader.classList.add('is-done');
      onComplete?.();
    }, 520);
  }

  function tick(now) {
    if (settled) return;
    const progress = Math.min(1, (now - start) / minDuration);
    const eased = 1 - Math.pow(1 - progress, 3);
    if (counterEl) {
      counterEl.textContent = String(Math.floor(eased * 99)).padStart(2, '0');
    }
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);

  // Wait for fonts + first hero image + minDuration (1.25s), with a hard 3s failsafe
  const failsafe = window.setTimeout(finish, 3000);
  Promise.all([
    fontsReady,
    mediaReady,
    new Promise((resolve) => window.setTimeout(resolve, minDuration))
  ]).then(() => {
    window.clearTimeout(failsafe);
    finish();
  });
}
