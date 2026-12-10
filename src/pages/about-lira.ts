import type { Translations } from '../i18n/types';
import { publicAssetPath } from '../constants';

const galleryImages = [
  publicAssetPath('about-lira/gallery/1.webp'),
  publicAssetPath('about-lira/gallery/2.webp'),
  publicAssetPath('about-lira/gallery/3.webp'),
  publicAssetPath('about-lira/gallery/4.webp'),
];

const liraExampleImage = publicAssetPath('about-lira/lira-example.webp');

export const aboutLiraPage = (t: Translations): string => `
  <section class="page page--about">
    <div class="archive-panel page-text">
      <h1 class="page-title">${t.pages.aboutLira.title}</h1>
      <p>${t.pages.aboutLira.p1}</p>
      <p>${t.pages.aboutLira.p2}</p>
      <figure class="about-lira__example document-photo">
        <img src="${liraExampleImage}" alt="${t.pages.aboutLira.title}" width="1509" height="1042" fetchpriority="high" decoding="async">
      </figure>
      <p>${t.pages.aboutLira.p3}</p>
      <p>${t.pages.aboutLira.p4}</p>
      <p>${t.pages.aboutLira.p5}</p>
    </div>
    <section class="gallery archive-panel" aria-label="${t.pages.aboutLira.title}">
      <h2 class="page-text__label gallery__label">${t.pages.aboutLira.galleryTitle}</h2>
      <div class="gallery__stack" id="gallery-stack">
        <figure class="gallery__item" data-pos="0">
          <div class="gallery__photo">
            <img src="${galleryImages[0]}" alt="${t.pages.aboutLira.title} 1" width="1135" height="1436" loading="lazy" decoding="async">
          </div>
        </figure>
        <figure class="gallery__item" data-pos="1">
          <div class="gallery__photo">
            <img src="${galleryImages[1]}" alt="${t.pages.aboutLira.title} 2" width="800" height="559" loading="lazy" decoding="async">
          </div>
        </figure>
        <figure class="gallery__item" data-pos="2">
          <div class="gallery__photo">
            <img src="${galleryImages[2]}" alt="${t.pages.aboutLira.title} 3" width="547" height="800" loading="lazy" decoding="async">
          </div>
        </figure>
        <figure class="gallery__item" data-pos="3">
          <div class="gallery__photo">
            <img src="${galleryImages[3]}" alt="${t.pages.aboutLira.title} 4" width="500" height="777" loading="lazy" decoding="async">
          </div>
        </figure>
      </div>
      <div class="gallery__controls">
        <button class="gallery__btn" type="button" data-gallery-prev aria-label="Previous image">&lt;</button>
        <div class="gallery__dots" aria-label="Gallery navigation">
          <button class="gallery__dot is-active" type="button" data-gallery-dot="0" aria-label="Image 1"></button>
          <button class="gallery__dot" type="button" data-gallery-dot="1" aria-label="Image 2"></button>
          <button class="gallery__dot" type="button" data-gallery-dot="2" aria-label="Image 3"></button>
          <button class="gallery__dot" type="button" data-gallery-dot="3" aria-label="Image 4"></button>
        </div>
        <button class="gallery__btn" type="button" data-gallery-next aria-label="Next image">&gt;</button>
      </div>
      <div class="gallery-modal" data-gallery-modal hidden>
        <button class="gallery-modal__close" type="button" data-gallery-close aria-label="Close image">×</button>
        <img class="gallery-modal__image" src="" alt="">
      </div>
    </section>
  </section>
`;
