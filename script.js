'use strict';

const nav = document.querySelector('#primary-nav');
const toggle = document.querySelector('.menu-toggle');
const compact = window.matchMedia('(max-width: 48rem)');

function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

if (nav && toggle) {
  toggle.hidden = false;
  toggle.closest('.mast-inner').classList.add('enhanced');
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  nav.addEventListener('click', () => setMenu(false));
  compact.addEventListener('change', () => setMenu(false));
}

const modes = document.querySelector('.modes');
if (modes) {
  const art = document.querySelector('#load-art');
  const profiles = {
    steady: ['steady.jpg', 'Illustrated steady workload with broad, low peaks.'],
    burst: ['burst.jpg', 'Illustrated burst workload with a tall central peak and smaller surrounding peaks.']
  };
  modes.hidden = false;
  modes.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-mode]');
    if (!button) return;
    const [src, alt] = profiles[button.dataset.mode];
    art.src = src;
    art.alt = alt;
    modes.querySelectorAll('button').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  });
}

const printButton = document.querySelector('.print');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}
