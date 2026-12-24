/* Shared navigation disclosure for secondary cinematic pages.
   No GSAP, Lenis, or scroll locking required. */
(() => {
  'use strict';
  const root = document.querySelector('.cs-page[data-experience="cinematic"]');
  if (!root || root.dataset.shellReady) return;
  root.dataset.shellReady = 'true';

  const trigger = root.querySelector('.hamburger');
  const menu = root.querySelector('.mobile-menu');
  if (!trigger || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle('open', open);
    trigger.setAttribute('aria-expanded', String(open));
  };

  trigger.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  const dismiss = (event) => {
    if (!menu.contains(event.target) && !trigger.contains(event.target)) setOpen(false);
  };
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || event.defaultPrevented || menu.querySelector('.user-dropdown.open')) return;
    if (menu.classList.contains('open')) {
      setOpen(false);
      trigger.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (!trigger.getClientRects().length) setOpen(false);
  });
})();
