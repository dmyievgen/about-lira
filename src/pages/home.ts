import type { Translations } from '../i18n/types';

export const homePage = (t: Translations): string => `
  <p>${t.pages.home.bio1}</p>
  <p>${t.pages.home.bio2}</p>
  <p>${t.pages.home.bio3}</p>
  <p>${t.pages.home.bio4}</p>
  <p>${t.pages.home.ideaTitle}</p>
  <ul>
    <li>${t.pages.home.idea1}</li>
    <li>${t.pages.home.idea2}</li>
    <li>${t.pages.home.idea3}</li>
  </ul>
  <p>${t.pages.home.genres}</p>
`;
