/* First-paint gate and the one-shot scene. motion.js supplies GSAP and lifecycle. */
(() => {
  'use strict';
  const root = document.body;
  if (!root.matches('.home-page[data-experience="cinematic"]') || window.CampusOpening) return;

  const key = 'cs:arrival-seen';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const skip = root.querySelector('.intro-skip');
  const scope = new AbortController();
  const { signal } = scope;
  let deadline, scene;

  function lockHero(locked) {
    const hero = root.querySelector('.cinema-hero');
    if (!hero) return;
    hero.inert = locked;
    // Native forms must not accept input or submit until visible or skipped.
    hero.querySelector('#college-input').disabled = locked;
  }

  function finish() {
    if (!root.dataset.intro) return;
    clearTimeout(deadline);
    scope.abort();
    delete root.dataset.intro;
    lockHero(false);
    scene?.revert();
    scene = null;
    root.dispatchEvent(new Event('cs:hero-ready'));
  }

  // The real navbar letters and symbol travel to their measured resting boxes.
  // A separate decorative copy would drift at font, theme and viewport changes.
  function compose(gsap) {
    const hero = root.querySelector('.cinema-hero');
    const nav = hero.querySelector('.navbar');
    const mark = nav.querySelector('.logo svg');
    const type = nav.querySelector('.logo span');
    const iris = hero.querySelector('.hero-aperture');
    const w = hero.clientWidth, h = hero.clientHeight;
    const portrait = h > w;
    const width = Math.min(w * (portrait ? .80 : .56), h * 1.24);
    const icon = Math.min(width * (portrait ? .18 : .126), h * .122);
    const gap = Math.min(h * .034, width * .055);
    const box = type.getBoundingClientRect();
    const height = width * box.height / box.width;
    const center = h * (portrait ? .455 : .49);
    const top = center - (icon + gap + height) / 2;

    function origin(el, size, y) {
      const rect = el.getBoundingClientRect();
      return { x: (w - rect.width) / 2 - rect.left, y: y - rect.top, scale: size / rect.width };
    }
    const symbol = origin(mark, icon, top + (icon - mark.getBoundingClientRect().height) / 2);
    const name = origin(type, width, top + icon + gap + (height - box.height) / 2);
    window.addEventListener('resize', () => {
      if (w !== hero.clientWidth || h !== hero.clientHeight) finish();
    }, { signal });
    const line = mark.querySelectorAll('path');
    const branch = getComputedStyle(root);
    // Start together. Let the arch clear the lettering before the stacked
    // logo settles into its horizontal layout. Neither piece fades on arrival.
    const travel = { x: 0, y: 0, scale: 1, ease: 'sine.inOut' };
    const tl = gsap.timeline({ id: 'campus-arrival', defaults: { ease: 'power3.out' },
      onComplete: finish });
    tl.set([type, mark], { transformOrigin: '50% 50%', force3D: false }, 0)
      .set(mark, { ...symbol, opacity: 0 }, 0)
      .to(mark, { opacity: 1, duration: .2 }, .06)
      .set(type, { ...name, opacity: 0, y: name.y + height * .24 }, 0)
      .set(line, { strokeDasharray: (_, el) => el.getTotalLength(),
        strokeDashoffset: (_, el) => el.getTotalLength() }, 0)
      .to(line, { strokeDashoffset: 0, duration: .78, stagger: .14, ease: 'power2.inOut' }, .05)
      .to(type, { y: name.y, opacity: 1, duration: .67, ease: 'power2.out' }, .32)
      .addLabel('travel', .99)
      .to(mark, { ...travel, duration: 1.2 }, 'travel')
      .to(type, { ...travel, duration: 1.46 }, 'travel')
      .fromTo(type.querySelector('em'), { color: branch.getPropertyValue('--apricot') },
        { color: branch.getPropertyValue('--paper'), duration: 1.2, ease: 'sine.inOut' }, 'travel');

    // Open a doorway over the lit window, then straighten the jambs to full bleed.
    const aperture = (cx, cy, width, height, round) =>
      'inset(' + [cy - height / 2, 100 - cx - width / 2, 100 - cy - height / 2, cx - width / 2]
        .map(n => n + '%').join(' ') + ' round ' + round + 'px ' + round + 'px 0px 0px)';
    const cx = portrait ? 50 : 71;
    const cy = portrait ? 55 : 49;
    const archWidth = portrait ? 58 : Math.min(29, 42 * h / w);
    const radius = w * archWidth / 200;
    // CSS serializes symmetrical insets with fewer terms. Tween the geometry
    // itself so no edge can be mistaken for a radius at a keyframe boundary.
    const mask = { cx, cy, width: 0, height: 0, radius };
    const paint = () => {
      iris.style.clipPath = aperture(mask.cx, mask.cy, mask.width, mask.height, mask.radius);
    };
    const doorway = portrait ? 2.32 : 2.23;
    tl.set(iris, { clipPath: aperture(cx, cy, 0, 0, radius) }, 0)
      .to(mask, { width: archWidth, height: portrait ? 45 : 62,
        duration: .68, ease: 'sine.inOut', onUpdate: paint }, doorway - .68)
      .to(mask, { cx: 50, cy: 50, width: 100, height: 100, radius: 0,
        duration: 1, ease: 'sine.inOut', onUpdate: paint }, doorway)
      .fromTo(hero.querySelector('.hero-media'), { scale: 1.13 },
        { scale: 1, duration: 1.98, ease: 'power2.out' }, 1.62)
      .to(iris, { '--scrim': 1, duration: .72, ease: 'sine.inOut' }, 2.37)
      .to(skip, { autoAlpha: 0, duration: .22 }, 2.85)
      .to(nav, { '--nav-rule': branch.getPropertyValue('--light-line'), duration: .58 }, 2.89)
      .fromTo(nav.querySelectorAll('.nav-links, .nav-actions'), { y: -9 },
        { y: 0, opacity: 1, duration: .57 }, 2.94)
      .fromTo(hero.querySelectorAll('.hero-copy > *'),
        { y: portrait ? 15 : 25 }, { opacity: 1, y: 0, stagger: .075, duration: .57 }, 2.93)
      .to(hero.querySelector('.hero-actions'), { opacity: 1, duration: .57 }, 3.23)
      .call(() => {
        lockHero(false);
        if (document.activeElement === skip) {
          hero.querySelector('#college-input').focus({ preventScroll: true });
        }
      }, [], 3.36);
    tl.render(0, true, true);
  }

  function play(gsap, parent) {
    if (root.dataset.intro !== 'waiting') return;
    parent.addEventListener('abort', finish, { once: true, signal });
    document.fonts.ready.then(() => {
      if (signal.aborted) return;
      if (scrollY || document.hidden || reduce.matches) return finish();
      clearTimeout(deadline);
      root.dataset.intro = 'playing';
      lockHero(true);
      try {
        scene = gsap.context(() => {}, root);
        scene.add(() => compose(gsap));
      } catch {
        finish();
      }
    }, finish);
  }

  window.CampusOpening = { play, finish };
  if (location.hash || reduce.matches || document.hidden ||
      performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch { return; }

  root.dataset.intro = 'waiting';
  // Fail open if a CDN, a font, or the coordinator stalls before startup.
  deadline = setTimeout(finish, 1800);
  const skipToForm = () => {
    finish();
    root.querySelector('#college-input')?.focus({ preventScroll: true });
  };
  skip.addEventListener('click', skipToForm, { signal });
  root.querySelector('.skip').addEventListener('click', finish, { signal });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' || (e.key === 'Tab' && !e.shiftKey && e.target === skip)) {
      e.preventDefault();
      skipToForm();
    }
  }, { signal });
  document.addEventListener('focusin', e => {
    if (e.target.closest('main, footer')) finish();
  }, { signal });
  document.addEventListener('visibilitychange', finish, { signal });
  window.addEventListener('scroll', () => { if (scrollY) finish(); }, { passive: true, signal });
  for (const name of ['orientationchange', 'pagehide', 'hashchange']) {
    window.addEventListener(name, finish, { signal });
  }
})();
