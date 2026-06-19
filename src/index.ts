import './styles/main.scss';
import { uk } from './i18n/uk';

const images = ['1.png', '2.jpg', '3.jpg', '4.jpg'];

const app = document.getElementById('app');
if (app) {
  app.innerHTML = `
    <p style="white-space: pre-line">${uk.test}</p>
    ${images.map(name => `<img src="public/${name}" alt="${name}" style="max-width:100%;display:block;margin-bottom:16px;">`).join('')}
  `;
}
