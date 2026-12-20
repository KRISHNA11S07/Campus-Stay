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

  // Keep the real pointer hot spot. Only the painted dot eases towards it.
  function mountPointer(gsap, signal) {
    const eligible = matchMedia('(hover: hover) and (pointer: fine) and (forced-colors: none)');
    if (!eligible.matches || !CSS.supports('mix-blend-mode', 'difference')) return;
    const dot = document.createElement('div');
    dot.className = 'campus-pointer';
    dot.setAttribute('aria-hidden', 'true');
    root.append(dot);
    let x, y, tx, ty, running = false;
    function stopTick() {
      if (running) gsap.ticker.remove(draw);
      running = false;
    }
    function hide() {
      stopTick();
      root.classList.remove('has-pointer');
      x = y = undefined;
    }
    function draw(_, dt) {
      const fraction = 1 - Math.exp(-dt / 13);
      x += (tx - x) * fraction;
      y += (ty - y) * fraction;
      if (Math.abs(tx - x) + Math.abs(ty - y) < .2) {
        x = tx;
        y = ty;
        stopTick();
      }
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    }
    function point(event) {
      const target = event.target;
      if (event.pointerType !== 'mouse' || !eligible.matches || target.isContentEditable ||
          target.closest('input, textarea, select, [contenteditable], :disabled')) return hide();
      dot.classList.toggle('over-action', !!target.closest('a[href], button, summary, [role="button"]'));
      tx = event.clientX;
      ty = event.clientY;
      if (x === undefined) {
        x = tx;
        y = ty;
        draw(0, 0);
        root.classList.add('has-pointer');
      } else if (!running) {
        running = true;
        gsap.ticker.add(draw);
      }
    }
    for (const name of ['pointerover', 'pointermove']) {
      document.addEventListener(name, point, { passive: true, signal });
    }
    document.addEventListener('pointerout', e => { if (!e.relatedTarget) hide(); }, { signal });
    document.addEventListener('pointercancel', hide, { signal });
    document.addEventListener('visibilitychange', hide, { signal });
    document.addEventListener('keydown', hide, { signal });
    window.addEventListener('blur', hide, { signal });
    eligible.addEventListener('change', hide, { signal });
    signal.addEventListener('abort', () => { hide(); dot.remove(); }, { once: true });
  }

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
        window.CampusFinale?.mount(root, gsap);
        return () => {
          clearEditorial?.();
          light(1);
          frame(0);
          copy(0);
        };
      }, root);
      if (!coarse.matches) mountPointer(gsap, signal);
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
