/* Mounted only inside motion.js's scoped GSAP context. No pinning or time-based replay. */
(() => {
  'use strict';
  if (window.CampusEditorial) return;

  function mount(root, gsap) {
    const statement = root.querySelector('.stay-statement');
    const scene = root.querySelector('.stay-scene');
    const intro = root.querySelector('.explorer-intro');
    const compact = matchMedia('(max-width: 48rem)');
    const track = (id, trigger, start, end) => ({
      id, trigger, start, end, scrub: true
    });

    // Authored inline words keep spaces, reading order and line breaks on every mount.
    const words = statement.querySelectorAll('span');
    // Set every starting colour before staggered children render, including on fast jumps.
    gsap.set(words, { color: '#968f7b' });
    gsap.to(words, {
      color: getComputedStyle(statement).color, stagger: .32, duration: 1, ease: 'sine.inOut',
      scrollTrigger: track('stay-light', statement, 'top 84%', 'bottom 49%')
    });
    gsap.from(scene, {
      '--inset': 1, ease: 'sine.inOut',
      scrollTrigger: track('stay-frame', scene, 'top bottom', () => compact.matches ? 'top 24%' : 'top 8%')
    });
    gsap.from(intro.querySelector('h2'), {
      yPercent: 15, ease: 'power1.out',
      scrollTrigger: track('stay-title', intro, 'top bottom', 'top 52%')
    });

    root.querySelectorAll('.explorer-panel').forEach((panel, index) => {
      const art = panel.querySelector('.explorer-art');
      const drift = () => compact.matches ? 2 : index % 2 ? 3 : 4;
      gsap.fromTo(art.querySelector('img'), {
        yPercent: () => -drift(), scale: () => 1.03 + drift() / 50
      }, {
        yPercent: drift, scale: () => 1.01 + drift() / 50, ease: 'none',
        scrollTrigger: { ...track('stay-' + panel.dataset.category, art, 'top bottom', 'bottom top'), invalidateOnRefresh: true }
      });
    });

    // The stagger can restore its muted start after the zero-duration set reverts.
    return () => words.forEach(word => word.style.removeProperty('color'));
  }
  window.CampusEditorial = { mount };
})();
