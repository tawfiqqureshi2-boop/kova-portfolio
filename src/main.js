import './styles/tokens.css';
import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/work.css';
import './styles/results.css';
import './styles/services.css';
import './styles/about.css';
import './styles/reviews.css';
import './styles/footer.css';

import { runPreloader } from './modules/preloader.js';
import { initMotion } from './modules/motion.js';
import { initHeader } from './modules/header.js';
import { initHero } from './modules/hero.js';
import { initWork } from './modules/work.js';
import { initResults } from './modules/results.js';
import { initServices } from './modules/services.js';
import { initAbout } from './modules/about.js';
import { initReviews } from './modules/reviews.js';
import { initFooterAndModals } from './modules/footer.js';
import { initCursor } from './modules/cursor.js';

window.addEventListener(
  'pointerdown',
  () => document.documentElement.classList.add('using-pointer'),
  { passive: true, capture: true }
);
window.addEventListener(
  'keydown',
  (e) => {
    if (e.key === 'Tab') {
      document.documentElement.classList.remove('using-pointer');
    }
  },
  { capture: true }
);

initCursor();

let headerApi = null;
const motionApi = initMotion({
  onHeaderThemeChange: (theme) => headerApi?.setTheme(theme)
});

headerApi = initHeader(motionApi.scrollToTarget);

const footerApi = initFooterAndModals({
  onBeforeOpenInquiry: () => headerApi?.closeMenu(false)
});

const heroApi = initHero({
  scrollToTarget: motionApi.scrollToTarget
});

const workApi = initWork({
  onProjectsUpdated: () => motionApi.refresh()
});

const resultsApi = initResults();

initServices({
  onSelectIndustry: (industry) => workApi.filterBy({ industry, type: 'All' }),
  onOpenInquiry: () => footerApi.openInquiry(),
  scrollToTarget: motionApi.scrollToTarget
});

const aboutApi = initAbout({
  onOpenInquiry: () => footerApi.openInquiry(),
  scrollToTarget: motionApi.scrollToTarget
});

initReviews({
  onOpenProject: (projectId, triggerEl) => workApi.openCaseStudy(projectId, triggerEl)
});

motionApi.setupScrollChoreography(() => {
  resultsApi.registerCountUp();
  aboutApi.registerCountUp();
});

runPreloader(() => {
  heroApi.reveal();
  motionApi.refresh();
});
