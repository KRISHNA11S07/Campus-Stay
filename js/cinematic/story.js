/* Scroll owns the whole journey. Each pose is a pure function of current progress. */
(() => {
  'use strict';
  if (window.CampusStory) return;

  // Relative to the CSS pose, in vw and svh. Each route has an origin,
  // a departure vector and a bend. Only the first two cross the lettering.
  const paths = {
    bag: {
      enter: .207, settle: .39, leave: .595, end: .81, ease: 'sine.inOut',
      turn: -16, yaw: 19, gain: 1.02, startScale: .37,
      wide: [32, 14, -42, -34, 4, -1], tall: [20, 36, -42, -46, 1, 5]
    },
    book: {
      enter: .282, settle: .42, leave: .635, end: .885, ease: 'power1.inOut',
      turn: 11, yaw: -20, gain: .8, startScale: .42,
      wide: [-28, 22, 33, -31, -2, 0], tall: [31, -29, -28, 37, -1, -2]
    },
    key: {
      enter: .37, settle: .58, leave: .76, end: .945, ease: 'power2.inOut',
      turn: -26, yaw: 27, gain: 1.23, startScale: .24,
      wide: [-8, -13, 36, 21, 3, 1], tall: [8, 18, -4, -34, -2, -1]
    },
    lamp: {
      enter: .46, settle: .644, leave: .708, end: .969, ease: 'sine.out',
      turn: 13, yaw: -14, gain: .94, startScale: .19,
      wide: [6, -11, -23, 43, -2, 2], tall: [-11, -10, 31, 44, 2, 1]
    },
    headphones: {
      enter: .55, settle: .704, leave: .74, end: .91, ease: 'power1.out',
      turn: -19, yaw: 15, gain: .72, startScale: .32,
      wide: [2, -4, -16, -30, 0, -1], tall: [-5, -9, 28, -28, 1, -1]
    }
  };
  function mount(root, gsap, ScrollTrigger) {
    const scene = root.querySelector('.unpack');
    if (!scene || !window.CampusMedia || scene.querySelector('[data-unavailable]')) return;
    const get = selector => scene.querySelector(selector);
    const room = get('.unpack-room');
    const stage = get('.unpack-stage');
    const words = get('.unpack-words');
    const arch = get('.unpack-window');
    const portrait = matchMedia('(orientation: portrait)');
    const objects = Object.entries(paths).map(([id, path]) => ({
      ...path, node: get('.unpack-' + id), ease: gsap.parseEase(path.ease)
    }));
    const smooth = gsap.parseEase('sine.inOut');
    const clamp = gsap.utils.clamp(0, 1);
    const phase = (p, a, b) => smooth(clamp((p - a) / (b - a)));
    const set = (name, value) => stage.style.setProperty(name, value);
    scene.classList.add('is-moving');

    gsap.timeline({ scrollTrigger: {
      id: 'unpack-room', trigger: room, start: 'top 92%', end: 'top 8%', scrub: true
    }}).from(get('h2'), { yPercent: 24, ease: 'power2.out' }, 0)
      .from(get('.unpack-light img'), { scale: 1.16, ease: 'sine.out' }, 0)
      .from(get('.unpack-portrait'), { yPercent: 8, ease: 'sine.out' }, 0)
      .from(get('.unpack-note'), { yPercent: 18, ease: 'power1.out' }, .09);

    function render({ progress: p }) {
      const opening = phase(p, .10, .39);
      const light = phase(p, .74, 1);
      const drawing = phase(p, .39, .68);
      const release = phase(p, .67, 1);
      // Change large text polarity at mid luminance. The italic accent returns
      // only once the surface has enough contrast for its saturated colour.
      set('--dusk', 1 - light);
      set('--glow', 2.4 * light * (1 - light));
      set('--tint', 100 * (1 - phase(light, .14, .36) + phase(light, .64, .90)) + '%');
      stage.classList.toggle('is-day', light >= .45);
      set('--line-opacity', drawing * (.56 - .21 * release));
      arch.style.transform = `scale(${.78 + .22 * drawing + .12 * release})`;
      words.style.transform = `translateY(${36 * (1 - opening)}%) scale(${.78 + .22 * opening - .12 * release})`;

      const tall = portrait.matches;
      for (const object of objects) {
        const { node, enter, settle, leave, end, turn, yaw, gain, startScale, ease } = object;
        const [x, y, dx, dy, arcX, arcY] = tall ? object.tall : object.wide;
        const approach = 1 - ease(clamp((p - enter) / (settle - enter)));
        const exit = 1 - ease(clamp((end - p) / (end - leave)));
        const bend = 4 * (approach * (1 - approach) + exit * (1 - exit));
        // Continue through the middle of the path, even at full opacity.
        const depth = (p - settle) / (end - enter);
        const offsetX = x * approach + dx * (exit + depth * .055) + arcX * bend;
        const offsetY = y * approach + dy * (exit + depth * .055) + arcY * bend;
        const scale = 1 - (1 - startScale) * approach + gain * (exit + depth * .18);
        const roll = turn * (exit - approach + depth * .93);
        node.style.opacity = phase(p, enter, enter + .05) * (1 - phase(p, leave + (end - leave) * .62, end));
        node.style.transform = `translate(-50%, -50%) translate(${offsetX}vw, ${offsetY}svh)
          perspective(900px) rotateY(${yaw * (approach - exit - depth)}deg)
          rotate(calc(var(--angle) + ${roll}deg)) scale(${scale})`;
      }
      // Hold highlights down under the title, then restore full colour.
      set('--exposure', .59 + .41 * phase(p, .34, .415));
    }
    ScrollTrigger.create({
      id: 'unpack-journey', trigger: get('.unpack-journey'), start: 'top 85%',
      end: () => 'bottom ' + stage.offsetHeight + 'px', onUpdate: render, onRefresh: render
    });

    return () => {
      scene.classList.remove('is-moving');
      stage.classList.remove('is-day');
      for (const name of ['--exposure', '--dusk', '--glow', '--tint', '--line-opacity']) stage.style.removeProperty(name);
      arch.style.removeProperty('transform');
      words.style.removeProperty('transform');
      for (const { node } of objects) {
        node.style.removeProperty('opacity');
        node.style.removeProperty('transform');
      }
    };
  }
  window.CampusStory = { mount };
})();
