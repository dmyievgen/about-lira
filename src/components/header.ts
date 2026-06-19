import type { Translations } from '../i18n/types';
import { getLang } from '../i18n';

const navLinks: Array<{ href: string; key: keyof Translations['nav'] }> = [
  { href: '/', key: 'aboutLira' },
  { href: '/about-performer', key: 'aboutPerformer' },
  { href: '/donate', key: 'donate' },
  { href: '/contact', key: 'contact' },
];

export const renderHeader = (t: Translations, currentPath: string): string => {
  const lang = getLang();
  const otherLang = lang === 'uk' ? 'EN' : 'UK';

  const links = navLinks
    .map(({ href, key }) => {
      const isActive = href === currentPath ? ' is-active' : '';
      return `<a href="#${href}" class="nav__link${isActive}" data-link data-route="${href}">${t.nav[key]}</a>`;
    })
    .join('');

  return `
    <header class="header">
      <div class="container">
        <nav class="nav">${links}</nav>
        <button class="lang-switch">${otherLang}</button>
      </div>
    </header>
  `;
};
