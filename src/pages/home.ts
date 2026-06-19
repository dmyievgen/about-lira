import type { Translations } from '../i18n/types';

export const homePage = (t: Translations): string => `
  <h1 class="page__title">${t.pages.home.title}</h1>
`;
