import { App } from './app.js';
import css from './style.css';
const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); new App(document.getElementById('app'));
