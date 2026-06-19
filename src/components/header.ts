import type { Translations } from '../i18n/types';
import { getLang } from '../i18n';

const navLinks: Array<{ href: string; key: keyof Translations['nav'] }> = [
  { href: '/', key: 'home' },
  { href: '/about-lira', key: 'aboutLira' },
  { href: '/donate', key: 'donate' },
  { href: '/contact', key: 'contact' },
];

export const renderHeader = (t: Translations, currentPath: string): string => {
  const lang = getLang();
  const otherLang = lang === 'uk' ? 'EN' : 'UK';

  const links = navLinks
    .map(({ href, key }) => {
      const isActive = href === currentPath ? ' is-active' : '';
      return `<a href="${href}" class="nav__link${isActive}" data-link>${t.nav[key]}</a>`;
    })
    .join('');

  return `
    <header class="header">
      <div class="container">
        <span class="logo">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
            <g fill="currentColor">
              <path id="petal" d="M 50 4 C 43.8 18.5, 44.3 31.5, 50 48 C 55.7 31.5, 56.2 18.5, 50 4 Z"/>
              <use href="#petal"/>
              <use href="#petal" transform="rotate(60 50 50)"/>
              <use href="#petal" transform="rotate(120 50 50)"/>
              <use href="#petal" transform="rotate(180 50 50)"/>
              <use href="#petal" transform="rotate(240 50 50)"/>
              <use href="#petal" transform="rotate(300 50 50)"/>
            </g>
          </svg>
        </span>
        <nav class="nav">${links}</nav>
        <button class="lang-switch">${otherLang}</button>
      </div>
    </header>
  `;
};
