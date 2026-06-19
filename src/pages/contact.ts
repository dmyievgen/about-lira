import type { Translations } from '../i18n/types';
import { email, instagramUrl } from '../constants';

export const contactPage = (t: Translations): string => `
  <section class="page">
    <div class="archive-panel page-text">
      <div class="contact-list">
        <p class="contact-list__item">
          <span class="contact-list__label">${t.pages.contact.p2}</span>
          <a class="contact-list__value" href="${instagramUrl}" target="_blank" rel="noreferrer">${instagramUrl}</a>
        </p>
        <p class="contact-list__item">
          <span class="contact-list__label">${t.pages.contact.p3}</span>
          <a class="contact-list__value" href="mailto:${email}">${email}</a>
        </p>
      </div>
    </div>
  </section>
`;
