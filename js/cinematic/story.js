/* Scroll owns the whole journey. Each pose is a pure function of current progress. */
(() => {
  'use strict';
  if (window.CampusStory) return;

  // Each route gives arrival and departure offsets in vw/svh from the CSS
  // composition. The last pair bends the path between those two legs.
  const paths = {
    bag: {
      enter: .10, settle: .41, leave: .59, end: .81, ease: 'power1.inOut',
      turn: -11, yaw: 16, gain: 1.12, startScale: .28,
      wide: [17, 11, -42, -34, -2, -1], tall: [8, 19, -42, -46, -2, -2]
    },
    book: {
      enter: .17, settle: .50, leave: .65, end: .89, ease: 'sine.inOut',
      turn: 9, yaw: -20, gain: .75, startScale: .26,
      wide: [-16, 9, 33, -31, 2, -4], tall: [6, -12, -28, 37, -3, 2]
    },
    key: {
      enter: .34, settle: .52, leave: .78, end: .93, ease: 'power2.inOut',
      turn: -13, yaw: 23, gain: 1.05, startScale: .32,
      wide: [-13, -9, 36, 21, 4, -4], tall: [1, 19, 9, -34, -2, -1]
    },
    lamp: {
      enter: .23, settle: .54, leave: .69, end: .95, ease: 'sine.out',
      turn: 8, yaw: -14, gain: .86, startScale: .21,
      wide: [9, -13, -23, 43, -2, 4], tall: [-9, -14, 31, 44, 2, 2]
    },
    headphones: {
      enter: .14, settle: .47, leave: .62, end: .86, ease: 'power1.out',
      turn: -8, yaw: 12, gain: .43, startScale: .4,
      wide: [9, 12, -16, -30, 1, -2], tall: [-7, 12, 21, -28, 2, 2]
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
        // Reverse the easing for the departure so the slower planes accelerate
        // away. The small key crosses its entire exit in just 15% of the range.
        const exit = 1 - ease(clamp((end - p) / (end - leave)));
        const bend = 4 * (approach * (1 - approach) + exit * (1 - exit));
        const drift = phase(p, enter, end) - .5;
        const offsetX = x * approach + dx * (exit + drift * .04) + arcX * bend;
        const offsetY = y * approach + dy * (exit + drift * .05) + arcY * bend;
        const scale = 1 - (1 - startScale) * approach + gain * (exit + drift * .13);
        const roll = turn * (exit - approach + drift);
        node.style.opacity = phase(p, enter, enter + (settle - enter) * .56) *
          (1 - phase(p, leave + (end - leave) * .62, end));
        node.style.transform = `translate(-50%, -50%) translate(${offsetX}vw, ${offsetY}svh)
          perspective(900px) rotateY(${yaw * (approach - exit)}deg)
          rotate(calc(var(--angle) + ${roll}deg)) scale(${scale})`;
      }
    }
    ScrollTrigger.create({
      id: 'unpack-journey', trigger: get('.unpack-journey'), start: 'top 85%',
      end: () => 'bottom ' + stage.offsetHeight + 'px', onUpdate: render, onRefresh: render
    });

    return () => {
      scene.classList.remove('is-moving');
      stage.classList.remove('is-day');
      for (const name of ['--dusk', '--glow', '--tint', '--line-opacity']) stage.style.removeProperty(name);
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
