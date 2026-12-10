import type { Translations } from '../i18n/types';
import { publicAssetPath } from '../constants';

const performerPhotoPath = publicAssetPath('homepage/me.webp');

export const homePage = (t: Translations): string => `
  <section class="page page--home">
    <div class="home-hero archive-panel">
      <figure class="home-hero__photo document-photo">
        <img src="${performerPhotoPath}" alt="${t.pages.home.title}" width="917" height="1000" decoding="async">
      </figure>
      <div class="home-hero__text page-text">
        <h1 class="page-title">${t.pages.home.title}</h1>
        <p>${t.pages.home.bio1}</p>
        <p>${t.pages.home.bio2}</p>
        <p>${t.pages.home.bio3}</p>
        <p class="page-text__label">${t.pages.home.ideaTitle}</p>
        <ul>
          <li>${t.pages.home.idea1}</li>
          <li>${t.pages.home.idea2}</li>
          <li>${t.pages.home.idea3}</li>
        </ul>
        <p>${t.pages.home.genres}</p>
      </div>
    </div>
  </section>
`;
