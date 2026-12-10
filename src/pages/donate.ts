import type { Translations } from '../i18n/types';
import { monobankaUrl, payPalUrl } from '../constants';

export const donatePage = (t: Translations): string => `
  <section class="page">
    <div class="archive-panel page-text">
      <h1 class="page-title">${t.pages.donate.title}</h1>
      <p>${t.pages.donate.p1}</p>
      <div class="donate-links">
        <a class="donate-link" href="${monobankaUrl}" target="_blank" rel="noreferrer">
          <span class="donate-link__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <path d="M3.5 9.5h17" stroke="currentColor" stroke-width="1.5"/>
              <path d="M8 15.25v-3.5l2.2 2.2 2.1-2.2v3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"/>
            </svg>
          </span>
          <span class="donate-link__label">${t.pages.donate.p3}</span>
        </a>
      </div>
    </div>
  </section>
`;

// <a class="donate-link" href="${payPalUrl}" target="_blank" rel="noreferrer">
//     <span class="donate-link__icon" aria-hidden="true">
//       <svg viewBox="0 0 24 24" focusable="false">
//         <path d="M5 6.5h7.2c2.7 0 4.3 1.4 4.3 3.8 0 2.8-2 4.4-5.2 4.4H8.9L8 19.5H5.4L7.2 6.5Zm4.2 6.1h2.1c1.8 0 2.7-.7 2.7-2 0-1-.7-1.5-2-1.5H9.5l-.3 3.5Z" fill="currentColor"/>
//         <path d="M10.4 10.2h4.7c2.3 0 3.7 1.2 3.7 3.2 0 2.5-1.8 4-4.8 4h-1.7l-.4 2.1H9.6l.8-4.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="miter"/>
//       </svg>
//     </span>
//     <span class="donate-link__label">${t.pages.donate.p2}</span>
//   </a>
