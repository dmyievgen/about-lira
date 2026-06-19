import type { Translations } from './i18n/types';
import { getTranslations, toggleLang } from './i18n';
import { renderHeader } from './components/header';
import { initContactActions } from './contact-actions';
import { initGallery } from './gallery';
import { homePage } from './pages/home';
import { aboutLiraPage } from './pages/about-lira';
import { donatePage } from './pages/donate';
import { contactPage } from './pages/contact';

type PageRenderer = (t: Translations) => string;

let teardownGallery: (() => void) | null = null;
let teardownContactActions: (() => void) | null = null;

const routes: Record<string, PageRenderer> = {
  '/': aboutLiraPage,
  '/about-performer': homePage,
  '/donate': donatePage,
  '/contact': contactPage,
};

const routeAliases: Record<string, keyof typeof routes> = {
  '/': '/',
  '/about-lira': '/',
  '/about-performer': '/about-performer',
  '/donate': '/donate',
  '/contact': '/contact',
};

const normalizePath = (path: string): string => {
  const cleanedPath = path.replace(/^#/, '').split('?')[0]?.trim() ?? '';

  if (!cleanedPath || cleanedPath === '/') {
    return '/';
  }

  const withLeadingSlash = cleanedPath.startsWith('/') ? cleanedPath : `/${cleanedPath}`;
  const normalized = withLeadingSlash.replace(/\/+$/, '');

  return normalized || '/';
};

const getCurrentPath = (): string => {
  const hashPath = normalizePath(window.location.hash);
  if (hashPath !== '/') {
    return routeAliases[hashPath] ?? '/';
  }

  const pathname = normalizePath(window.location.pathname);
  return routeAliases[pathname] ?? '/';
};

export const navigate = (path: string): void => {
  const normalizedPath = normalizePath(path);
  const nextHash = `#${normalizedPath}`;

  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
    return;
  }

  render();
};

export const render = (): void => {
  teardownContactActions?.();
  teardownContactActions = null;
  teardownGallery?.();
  teardownGallery = null;

  const t = getTranslations();
  const currentPath = getCurrentPath();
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
      navigate(link.dataset.route ?? '/');
    });
  });

  app.querySelector<HTMLButtonElement>('.lang-switch')?.addEventListener('click', () => {
    toggleLang();
    render();
  });

  teardownContactActions = initContactActions();
  teardownGallery = initGallery();
};
