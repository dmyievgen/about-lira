import type { Translations } from '../i18n/types';
import { getLang } from '../i18n';

const navLinks: Array<{ href: string; key: keyof Translations['nav'] }> = [
  { href: '/', key: 'aboutLira' },
  { href: '/about-performer', key: 'aboutPerformer' },
  { href: '/donate', key: 'donate' },
  { href: '/contact', key: 'contact' },
];

const routeHref = (route: string): string => route === '/' ? '/' : `${route}/`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="28" height="28" aria-hidden="true">
  <g fill="currentColor">
    <path id="hl-p" d="M 50 3.5 C 42.2 18.5, 42.8 31, 50 48 C 57.2 31, 57.8 18.5, 50 3.5 Z"/>
    <use href="#hl-p" transform="rotate(60 50 50)"/>
    <use href="#hl-p" transform="rotate(120 50 50)"/>
    <use href="#hl-p" transform="rotate(180 50 50)"/>
    <use href="#hl-p" transform="rotate(240 50 50)"/>
    <use href="#hl-p" transform="rotate(300 50 50)"/>
  </g>
</svg>`;

export const renderHeader = (t: Translations, currentPath: string): string => {
  const lang = getLang();
  const otherLang = lang === 'uk' ? 'EN' : 'UK';

  const links = navLinks
    .map(({ href, key }) => {
      const isActive = href === currentPath ? ' is-active' : '';
      const ariaCurrent = href === currentPath ? ' aria-current="page"' : '';
      return `<a href="${routeHref(href)}" class="nav__link${isActive}" data-link data-route="${href}"${ariaCurrent}>${t.nav[key]}</a>`;
    })
    .join('');

  return `
    <header class="header">
      <div class="container">
        <a class="header__logo" href="/" aria-label="${t.nav.aboutLira}" data-link data-route="/">${logoSvg}</a>
        <nav class="nav" aria-label="${t.nav.label}">${links}</nav>
        <button class="lang-switch" type="button" aria-label="${otherLang}">${otherLang}</button>
      </div>
    </header>
  `;
};
