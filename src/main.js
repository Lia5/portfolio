import { initNav } from './js/nav.js';
import { initHeader } from './js/header.js';
import { initScrollSpy } from './js/scroll-spy.js';
import { initReveal } from './js/reveal.js';

document.documentElement.classList.add('js');

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

initNav();
initHeader();
initScrollSpy();
initReveal();
