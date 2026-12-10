import type { Translations } from './i18n/types';
import { getLang, getTranslations, toggleLang } from './i18n';
import { updateDocumentMetadata } from './seo';
import { renderHeader } from './components/header';
import { initContactActions } from './contact-actions';
import { initGallery } from './gallery';
import { initMobileMenu } from './mobile-menu';
import { homePage } from './pages/home';
import { aboutLiraPage } from './pages/about-lira';
import { donatePage } from './pages/donate';
import { contactPage } from './pages/contact';

type PageRenderer = (t: Translations) => string;

let teardownGallery: (() => void) | null = null;
let teardownContactActions: (() => void) | null = null;
let teardownMobileMenu: (() => void) | null = null;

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
  const pathname = normalizePath(window.location.pathname);
  return routeAliases[pathname] ?? '/';
};

const routeUrl = (path: string): string => path === '/' ? '/' : `${path}/`;

const migrateLegacyHashRoute = (): void => {
  if (!window.location.hash.startsWith('#/')) return;

  const hashPath = normalizePath(window.location.hash);
  const route = routeAliases[hashPath];

  if (route) {
    window.history.replaceState(null, '', routeUrl(route));
  }
};

export const navigate = (path: string): void => {
  const normalizedPath = normalizePath(path);
  const route = routeAliases[normalizedPath] ?? '/';
  const nextUrl = routeUrl(route);

  if (window.location.pathname !== nextUrl) {
    window.history.pushState(null, '', nextUrl);
  }

  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
};

export const render = (): void => {
  teardownMobileMenu?.();
  teardownMobileMenu = null;
  teardownContactActions?.();
  teardownContactActions = null;
  teardownGallery?.();
  teardownGallery = null;

  const t = getTranslations();
  const currentPath = getCurrentPath();
  const pageRenderer = routes[currentPath] ?? routes['/'];
  const app = document.getElementById('app')!;

  updateDocumentMetadata(t, getLang(), currentPath);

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
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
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
  teardownMobileMenu = initMobileMenu();
};

migrateLegacyHashRoute();
