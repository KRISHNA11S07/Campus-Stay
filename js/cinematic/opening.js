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

  // Measure after fonts settle. The sunrise and Campus land on their own nav boxes.
  function compose(gsap) {
    const hero = root.querySelector('.cinema-hero');
    const nav = hero.querySelector('.navbar');
    const mark = nav.querySelector('.logo svg');
    const type = nav.querySelector('.logo span');
    const campus = type.firstElementChild;
    const stay = type.querySelector('em');
    // The outgoing italic can keep moving right while its nav counterpart resolves.
    const departing = stay.cloneNode(true);
    departing.className = 'departing-stay';
    departing.setAttribute('aria-hidden', 'true');
    type.append(departing);
    signal.addEventListener('abort', () => departing.remove(), { once: true });
    const iris = hero.querySelector('.hero-aperture');
    const w = hero.clientWidth, heroHeight = hero.clientHeight;
    // In short landscape viewports the form makes the hero taller than the screen.
    const h = Math.min(heroHeight, innerHeight);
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
    const scale = width / box.width;
    const baseline = top + icon + gap + height / 2;
    function place(el, x, y, size) {
      const rect = el.getBoundingClientRect();
      return { x: x - rect.left - rect.width / 2, y: y - rect.top - rect.height / 2, scale: size };
    }
    function reveal(el) {
      const rect = el.getBoundingClientRect();
      const x = (w - width) / 2 + (rect.left - box.left + rect.width / 2) * scale;
      return place(el, x, baseline, scale);
    }
    const left = reveal(campus), right = reveal(departing);
    const small = scale * (portrait ? .73 : .86);
    const split = place(campus, w * .235, h * (portrait ? .276 : .34), small);
    const floor = skip.getBoundingClientRect().top - 12 - height * small / scale / 2;
    const lower = place(departing, w * .81, Math.min(floor, h * (portrait ? .745 : .69)), small);
    const sunset = place(departing, w * .835, Math.min(floor + height * .03, h * (portrait ? .8 : .77)), small * .91);
    window.addEventListener('resize', () => {
      if (w !== hero.clientWidth || heroHeight !== hero.clientHeight || h !== Math.min(heroHeight, innerHeight)) finish();
    }, { signal });
    const line = mark.querySelectorAll('path');
    const branch = getComputedStyle(root);
    const tl = gsap.timeline({ id: 'campus-arrival', defaults: { ease: 'power3.out' },
      onComplete: finish });
    tl.set([campus, mark, departing], { transformOrigin: '50% 50%', force3D: false }, 0)
      .set(mark, { ...symbol, opacity: 0 }, 0)
      .to(mark, { opacity: 1, duration: .2 }, .06)
      .set(stay, { x: -5, opacity: 0 }, 0)
      .set(departing, { color: branch.getPropertyValue('--apricot') }, 0)
      .set(line, { strokeDasharray: (_, el) => el.getTotalLength(),
        strokeDashoffset: (_, el) => el.getTotalLength() }, 0)
      .to(line, { strokeDashoffset: 0, duration: .78, stagger: .14, ease: 'power2.inOut' }, .05);
    for (const [word, pose] of [[campus, left], [departing, right]]) {
      tl.set(word, { ...pose, opacity: 0, y: pose.y + height * .24 }, 0)
        .to(word,
        { y: pose.y, opacity: 1, duration: .62, ease: 'power2.out' }, .29);
    }
    // The arch leads the upward movement. Let the two halves frame the aperture
    // before Campus joins the sunrise and the italic hands off across the image.
    tl.to(mark, { y: 0, scale: 1, duration: 1.07, ease: 'sine.inOut' }, .96)
      .to(mark, { x: 0, duration: 1.1, ease: 'sine.inOut' }, 1.13)
      .to(campus, { ...split, duration: .94, ease: 'sine.inOut' }, 1.02)
      .to(departing, { ...lower, duration: 1.04, ease: 'sine.inOut' }, 1.04)
      .to(departing, { ...sunset, opacity: 0, duration: .86, ease: 'sine.inOut' }, 2.08)
      .to(campus, { scale: 1, duration: .77, ease: 'sine.inOut' }, 1.96)
      .to(campus, { x: 0, y: 0, duration: .96, ease: 'sine.inOut' }, 1.96)
      .to(stay, { x: 0, opacity: 1, duration: .4, ease: 'sine.inOut' }, 2.78);

    // Open a doorway over the lit window, then straighten the jambs to full bleed.
    const aperture = (cx, cy, width, height, round) =>
      'inset(' + [cy - height / 2, 100 - cx - width / 2, 100 - cy - height / 2, cx - width / 2]
        .map(n => n + '%').join(' ') + ' round ' + round + 'px ' + round + 'px 0px 0px)';
    const cx = portrait ? 50 : 54;
    const cy = 51 * h / heroHeight;
    const archWidth = portrait ? 42 : Math.min(26, 40 * h / w);
    const radius = w * archWidth / 200;
    // CSS serializes symmetrical insets with fewer terms. Tween the geometry
    // itself so no edge can be mistaken for a radius at a keyframe boundary.
    const mask = { cx, cy, width: 0, height: 0, radius };
    const paint = () => {
      iris.style.clipPath = aperture(mask.cx, mask.cy, mask.width, mask.height, mask.radius);
    };
    const doorway = 2.23;
    tl.set(iris, { clipPath: aperture(cx, cy, 0, 0, radius) }, 0)
      .to(mask, { width: archWidth, height: (portrait ? 45 : 62) * h / heroHeight,
        duration: .81, ease: 'sine.inOut', onUpdate: paint }, doorway - .81)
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
