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
    window.CampusOpening?.finish();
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
      window.CampusOpening?.finish();
      root.dataset.motion = 'reduced';
      return;
    }

    const { gsap, ScrollTrigger, Lenis } = window;
    if (!gsap?.ticker || !gsap.context || !ScrollTrigger?.create) {
      window.CampusOpening?.finish();
      return;
    }
    let scroll, context, story, observer, timer;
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
      // Settle native scrolling before destroy so Lenis's pending velocity reset
      // cannot put its root classes back during reduced motion or pagehide.
      scroll?.stop();
      scroll?.destroy();
      context?.revert();
    }, { once: true });

    try {
      if (!registered) {
        gsap.registerPlugin(ScrollTrigger);
        registered = true;
      }
      const hero = root.querySelector('.cinema-hero');
      context = gsap.context(() => {
        // Separate shells keep scroll independent from the timed entrance.
        const frame = gsap.quickSetter(hero.querySelector('.hero-parallax'), 'yPercent');
        const light = gsap.quickSetter(hero.querySelector('.hero-aperture'), 'opacity');
        const copy = gsap.quickSetter(hero.querySelector('.hero-copy'), 'yPercent');
        const update = ({ progress }) => {
          frame(12 * progress);
          light(1 - .56 * progress * progress);
          copy(-6 * progress);
        };
        ScrollTrigger.create({ id: 'hero-exit', trigger: hero, start: 'top top',
          end: 'bottom top', onUpdate: update, onRefresh: update });
        const clearEditorial = window.CampusEditorial?.mount(root, gsap);
        // Keep the story independently reversible if its illustrations fail.
        story = gsap.context(() => window.CampusStory?.mount(root, gsap, ScrollTrigger), root);
        return () => {
          clearEditorial?.();
          light(1);
          frame(0);
          copy(0);
        };
      }, root);
      window.CampusOpening?.play(gsap, signal);
      window.CampusMedia?.mount(hero, signal);
      if (!coarse.matches && Lenis && !CS.lenis) {
        scroll = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false, autoRaf: false });
        scroll.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
        root.dataset.motion = 'smooth';
      }
      window.addEventListener('resize', refresh, { signal });
      window.addEventListener('orientationchange', refresh, { signal });
      document.fonts?.ready.then(refresh);
      root.querySelectorAll('[data-story-image]').forEach(image => {
        image.addEventListener('load', refresh, { signal });
        image.addEventListener('error', () => {
          story.revert();
          refresh();
        }, { signal });
      });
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
