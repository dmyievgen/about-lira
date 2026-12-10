import type { Translations } from '../i18n/types';
import { email, instagramUrl } from '../constants';

const copyIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect x="9" y="9" width="10" height="11" rx="1.5"></rect>
    <path d="M7 15H6a1 1 0 0 1-1-1V5.5A1.5 1.5 0 0 1 6.5 4h8A1.5 1.5 0 0 1 16 5.5V7"></path>
  </svg>
`;

const renderCopyButton = (value: string, t: Translations): string => `
  <button
    class="contact-copy"
    type="button"
    data-copy-value="${value}"
    aria-label="${t.pages.contact.copy}"
  >
    ${copyIcon}
    <span class="contact-copy__tooltip" data-copy-tooltip role="status" aria-live="polite">${t.pages.contact.copied}</span>
  </button>
`;

export const contactPage = (t: Translations): string => `
  <section class="page">
    <div class="archive-panel page-text">
      <h1 class="page-title">${t.pages.contact.title}</h1>
      <div class="contact-list">
        <p class="contact-list__item">
          <span class="contact-list__label">${t.pages.contact.p2}</span>
          <span class="contact-list__value-group">
            <a class="contact-list__value" href="${instagramUrl}" target="_blank" rel="noreferrer">${instagramUrl}</a>
          </span>
        </p>
        <p class="contact-list__item">
          <span class="contact-list__label">${t.pages.contact.p3}</span>
          <span class="contact-list__value-group">
            <a class="contact-list__value" href="mailto:${email}">${email}</a>
          </span>
        </p>
      </div>
    </div>
  </section>
`;

//             ${renderCopyButton(email, t)}
