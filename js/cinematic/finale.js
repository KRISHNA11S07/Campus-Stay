/* The coordinator owns the session. Each scene can fall back to its in-flow layout. */
(() => {
  'use strict';
  if (window.CampusFinale) return;

  function mount(root, gsap) {
    function scene(id, selector, start, end, build) {
      const trigger = root.querySelector(selector);
      if (!trigger) return;
      const context = gsap.context(() => {}, trigger);
      try {
        context.add(() => {
          const timeline = gsap.timeline({
            defaults: { ease: 'sine.inOut' },
            scrollTrigger: { id, trigger, start, end, scrub: true }
          });
          build(timeline, trigger);
        });
      } catch (error) {
        context.revert();
        console.warn('CampusStay skipped ' + id, error);
      }
    }

    scene('chapter-light', '.chapter > .container', 'top 90%', 'bottom 56%', (tl, block) => {
      tl.fromTo(block.querySelectorAll('h2 span span'), { '--lit': '0%' },
        { '--lit': '100%', stagger: .14, duration: .55 })
        .fromTo(block.querySelector('h2'), { yPercent: 9 }, { yPercent: 0, duration: 1.1 }, 0);
    });

    scene('reading-frame', '.reading-room', 'top bottom', 'bottom top', (tl, frame) => {
      // The mask finishes near centre. The book continues to drift inside the frame.
      tl.fromTo(frame, { '--frame': 1 }, { '--frame': 0, duration: .53 })
        .fromTo(frame.querySelector('img'), { scale: 1.21, yPercent: -2.5 },
          { scale: 1.07, yPercent: 2.5, duration: 1, ease: 'none' }, 0);
    });

    scene('guide-steps', '.steps-grid', 'top bottom', 'bottom 56%', (tl, list) => {
      // One shared stagger lets each drawing lead its own text into place.
      const stagger = .22;
      tl.fromTo(list.querySelectorAll('.step'), { y: 36, '--emphasis': '0%' },
        { y: 0, '--emphasis': '100%', duration: .46, stagger })
        .fromTo(list.querySelectorAll('svg'), { y: 7, scale: .82, opacity: .62 },
          { y: 0, scale: 1, opacity: 1, duration: .32, stagger }, 0);
    });

    scene('campus-lane', '.neighbourhood figure', 'top bottom', 'bottom top', (tl, figure) => {
      tl.fromTo(figure.querySelector('img'), { scale: 1.13, yPercent: -2 },
        { scale: 1.06, yPercent: 2, ease: 'none' });
    });

    scene('campus-signature', 'footer', 'top bottom', 'bottom bottom', (tl, footer) => {
      tl.fromTo(footer.querySelector('.signature-arch'), { scale: .76, yPercent: 12 },
        { scale: 1, yPercent: 0, duration: .7 }, .24)
        .fromTo(footer.querySelector('.signature-name'), { yPercent: 14, scale: .93 },
          { yPercent: 0, scale: 1, duration: .63 }, .37);
    });
  }

  window.CampusFinale = { mount };
})();
