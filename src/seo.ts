import type { Translations } from './i18n/types';
import type { Lang } from './i18n';
import siteConfig from './site-config.json';

const { siteUrl } = siteConfig;

const SITE_NAME: Record<Lang, string> = {
  uk: 'Українська колісна ліра',
  en: 'The Ukrainian Lira',
};

const canonicalPaths: Record<string, string> = {
  '/': '/',
  '/about-performer': '/about-performer/',
  '/donate': '/donate/',
  '/contact': '/contact/',
};

const setMetaContent = (selector: string, content: string): void => {
  document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content);
};

export const updateDocumentMetadata = (t: Translations, lang: Lang, currentPath: string): void => {
  const page = currentPath === '/about-performer'
    ? t.pages.home
    : currentPath === '/donate'
      ? t.pages.donate
      : currentPath === '/contact'
        ? t.pages.contact
        : t.pages.aboutLira;
  const siteName = SITE_NAME[lang];
  const title = `${page.title} | ${siteName}`;
  const canonicalUrl = new URL(canonicalPaths[currentPath] ?? '/', siteUrl).href;

  document.documentElement.lang = lang;
  document.title = title;
  setMetaContent('meta[name="description"]', page.metaDescription);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', page.metaDescription);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:locale"]', lang === 'uk' ? 'uk_UA' : 'en_US');
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', page.metaDescription);
  document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
};
