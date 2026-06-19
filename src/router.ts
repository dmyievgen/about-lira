import type { Translations } from './i18n/types';
import { getTranslations, toggleLang } from './i18n';
import { renderHeader } from './components/header';
import { initGallery } from './gallery';
import { homePage } from './pages/home';
import { aboutLiraPage } from './pages/about-lira';
import { donatePage } from './pages/donate';
import { contactPage } from './pages/contact';

type PageRenderer = (t: Translations) => string;

let teardownGallery: (() => void) | null = null;

const routes: Record<string, PageRenderer> = {
  '/': homePage,
  '/about-lira': aboutLiraPage,
  '/donate': donatePage,
  '/contact': contactPage,
};

export const navigate = (path: string): void => {
  window.history.pushState({}, '', path);
  render();
};

export const render = (): void => {
  teardownGallery?.();
  teardownGallery = null;

  const t = getTranslations();
  const currentPath = window.location.pathname;
  const pageRenderer = routes[currentPath] ?? routes['/'];
  const app = document.getElementById('app')!;

  app.innerHTML = `
    ${renderHeader(t, currentPath)}
    <main class="main">
      <div class="container">
        ${pageRenderer(t)}
      </div>
    </main>
  `;

  app.querySelectorAll<HTMLAnchorElement>('[data-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(link.getAttribute('href') ?? '/');
    });
  });

  app.querySelector<HTMLButtonElement>('.lang-switch')?.addEventListener('click', () => {
    toggleLang();
    render();
  });

  teardownGallery = initGallery();
};
