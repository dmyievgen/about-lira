import './styles/main.scss';
import { render } from './router';

window.addEventListener('hashchange', render);
window.addEventListener('popstate', render);

render();
