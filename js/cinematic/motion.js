/* One optional animation session per homepage, including BFCache restores. */
(() => {
  'use strict';
  const root = document.querySelector('.home-page[data-experience="cinematic"]');
  if (!root || root.dataset.motion) return;
  root.dataset.motion = 'native';

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer: coarse)');
  let session;
  let registered = false;

  function stop() {
    session?.abort();
    session = null;
    root.dataset.motion = 'native';
  }

  function start() {
    if (session) return;
    session = new AbortController();
    const { signal } = session;
    const restart = () => { stop(); start(); };
    for (const query of [reduced, coarse]) query.addEventListener('change', restart, { signal });
    if (reduced.matches) {
      root.dataset.motion = 'reduced';
      return;
    }

    const { gsap, ScrollTrigger, Lenis } = window;
    if (!gsap?.ticker || !ScrollTrigger) return;
    let scroll, context, observer, timer;
    const tick = seconds => scroll.raf(seconds * 1000);
    const refresh = () => {
      if (signal.aborted) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        scroll?.resize();
        ScrollTrigger.refresh();
      }, 120);
    };
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      observer?.disconnect();
      gsap.ticker.remove(tick);
      scroll?.destroy();
      context?.revert();
    }, { once: true });

    try {
      if (!registered) {
        gsap.registerPlugin(ScrollTrigger);
        registered = true;
      }
      // All future scene factories belong inside this scoped context.
      context = gsap.context(() => {}, root);
      if (!coarse.matches && Lenis && !CS.lenis) {
        scroll = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false, autoRaf: false });
        scroll.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
        root.dataset.motion = 'smooth';
      }
      window.addEventListener('resize', refresh, { signal });
      window.addEventListener('orientationchange', refresh, { signal });
      document.fonts?.ready.then(refresh);
      if (window.ResizeObserver) {
        observer = new ResizeObserver(refresh);
        observer.observe(root.querySelector('main'));
      }
    } catch {
      stop();
    }
  }

  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', start);
  document.addEventListener('DOMContentLoaded', start, { once: true });
})();
