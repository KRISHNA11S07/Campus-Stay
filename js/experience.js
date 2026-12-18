/* Homepage interactions are available with native scrolling and without GSAP. */
(() => {
  'use strict';
  const root = document.querySelector('.home-page[data-experience="cinematic"]');
  if (!root || root.dataset.interactions) return;
  root.dataset.interactions = 'ready';

  const menu = root.querySelector('.mobile-menu');
  const trigger = root.querySelector('.hamburger');
  const panels = root.querySelectorAll('.explorer-panel');
  function setOpen(open) {
    menu.classList.toggle('open', open);
    trigger.setAttribute('aria-expanded', String(open));
  }
  function preview(selected) {
    panels.forEach(panel => panel.classList.toggle('is-expanded', panel === selected));
  }

  trigger.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    setOpen(false);
    if (link.hash && link.pathname === location.pathname) {
      const target = document.getElementById(link.hash.slice(1));
      target?.setAttribute('tabindex', '-1');
      target?.focus({ preventScroll: true });
    }
  });
  function dismiss(event) {
    if (!menu.contains(event.target) && !trigger.contains(event.target)) setOpen(false);
    if (!event.target.closest('.explorer-panel')) preview(null);
  }
  document.addEventListener('focusin', dismiss);
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || menu.querySelector('.user-dropdown.open')) return;
    if (menu.classList.contains('open')) {
      setOpen(false);
      trigger.focus();
    }
    preview(null);
  });
  window.addEventListener('resize', () => {
    if (!trigger.getClientRects().length) setOpen(false);
  });
  panels.forEach(panel => {
    panel.addEventListener('click', event => {
      if (event.defaultPrevented || event.detail === 0 || event.button !== 0 ||
          event.altKey || event.ctrlKey || event.shiftKey || event.metaKey) return;
      const touch = event.pointerType ? event.pointerType === 'touch' : matchMedia('(pointer: coarse)').matches;
      if (touch && !panel.classList.contains('is-expanded')) {
        event.preventDefault();
        preview(panel);
      }
    });
  });
})();
