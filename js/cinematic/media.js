/* Editorial media only. Listing photos continue through the signed media path. */
(() => {
  'use strict';
  if (window.CampusMedia) return;
  const base = 'assets/cinematic/';
  const generated = {
    origin: 'Original AI-generated interior study for CampusStay R1',
    rights: 'Illustrative development use. Review or replace before publication.'
  };
  const photo = (file, width, height, position = '50% 50%') => ({
    file, width, height, position
  });
  const category = (name, alt) => ({
    alt, credit: generated, priority: 'low',
    desktop: photo('categories/' + name + '.webp', 619, 619)
  });
  const pending = { credit: { origin: 'Pending', rights: 'Uncleared' }, alt: '', priority: 'low' };
  const story = (id, wide, small, alt = '', version = 'R4') => ({
    alt, priority: 'low',
    credit: { origin: 'Original AI-generated student still life for CampusStay ' + version, rights: generated.rights },
    desktop: photo(id + '.webp', ...wide),
    mobile: photo(id + '-compact.webp', ...small)
  });
  const assets = {
    study: {
      alt: '', credit: generated, priority: 'high',
      desktop: photo('posters/study.webp', 1672, 941, '63% 50%'),
      mobile: photo('posters/study-compact.webp', 704, 941, '60% 50%')
    },
    room: category('room', 'Illustration of a single bed and study corner'),
    pg: category('pg', 'Illustration of twin beds in a paying guest room'),
    hostel: category('hostel', 'Illustration of hostel bunk beds'),
    flat: category('flat', 'Illustration of a shared living room'),
    'editorial-01': {
      alt: 'Illustration of sunlight falling across a rust-coloured bedspread beside a study desk',
      credit: {
        origin: 'Original AI-generated bedroom for CampusStay R3',
        rights: 'Illustrative development use. Review or replace before publication.'
      },
      priority: 'low',
      desktop: photo('editorial/daylight.webp', 1672, 941, '52% 54%'),
      mobile: photo('editorial/daylight-compact.webp', 864, 941, '48% 50%')
    },
    'gallery-01': { ...pending },
    reading: {
      alt: 'Illustration of an open book on a green armchair in a sunlit shared living room',
      credit: { origin: 'Original AI-generated reading room for CampusStay R5', rights: generated.rights },
      priority: 'low',
      desktop: photo('editorial/reading.webp', 1672, 941, '49% 52%'),
      mobile: photo('editorial/reading-compact.webp', 824, 941, '50% 51%')
    },
    lane: {
      alt: 'Illustration of a bicycle under flowering branches on a quiet residential lane',
      credit: { origin: 'Original AI-generated neighbourhood study for CampusStay R5', rights: generated.rights },
      priority: 'low',
      desktop: photo('editorial/lane.webp', 1040, 1300, '50% 64%'),
      mobile: photo('editorial/lane-compact.webp', 680, 850, '44% 68%')
    },
    unpack: story('editorial/unpack', [1122, 1402, '50% 70%'], [720, 900, '50% 70%'],
      'Illustration of an open backpack, a notebook and a room key on a sunlit desk'),
    bag: story('objects/bag', [880, 1173], [480, 640]),
    book: story('objects/book', [640, 853], [360, 480]),
    key: story('objects/key', [520, 607], [300, 350]),
    lamp: story('objects/lamp', [600, 800], [320, 427], '', 'R4.1'),
    headphones: story('objects/headphones', [440, 587], [260, 347], '', 'R4.1'),
    opening: {
      ...pending, poster: 'study', loop: true,
      desktop: { webm: null, mp4: null, fit: 'cover', position: '63% 50%' },
      mobile: { webm: null, mp4: null, fit: 'cover', position: '60% 50%' }
    }
  };
  const compact = matchMedia('(max-width: 48rem) and (orientation: portrait)');

  function bindImage(image, id) {
    const entry = assets[id];
    const variant = compact.matches && entry?.mobile?.file ? entry.mobile : entry?.desktop;
    const frame = image.parentElement;
    const missing = () => {
      image.hidden = true;
      frame.dataset.unavailable = '';
    };
    if (!variant?.file) return missing();
    const src = base + variant.file;
    // A persisted page already has its images. Reassigning the same URL can
    // restart requests during restoration and tear down an otherwise intact story.
    if (image.getAttribute('src') === src && !frame.hasAttribute('data-unavailable')) return;
    image.onerror = missing;
    image.onload = () => {
      image.hidden = false;
      delete frame.dataset.unavailable;
    };
    image.alt = entry.alt;
    image.width = variant.width;
    image.height = variant.height;
    if (image.hasAttribute('data-editorial-image')) {
      const [x, y] = variant.position.split(' ');
      image.style.objectPosition = `calc(${x} - 5% * var(--inset)) calc(${y} + 9% * var(--inset))`;
    } else {
      image.style.objectPosition = variant.position;
    }
    image.style.objectFit = variant.fit || 'cover';
    image.loading = entry.priority === 'high' ? 'eager' : 'lazy';
    image.fetchPriority = entry.priority;
    image.decoding = 'async';
    image.src = src;
  }

  // Resolve one crop at a time. Never request an unassigned asset.
  function film(id) {
    const entry = assets[id];
    const variant = compact.matches ? entry.mobile : entry.desktop;
    const sources = ['webm', 'mp4'].filter(type => variant?.[type]).map(type => ({
      src: base + variant[type], type: 'video/' + type
    }));
    return { poster: entry.poster, loop: entry.loop, fit: variant?.fit, sources, width: variant?.width, height: variant?.height,
      position: variant?.position };
  }

  // The poster stays mounted independently, including while the player is buffering.
  function prepareVideo(video, id, info = film(id)) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = !!info.loop;
    video.style.objectFit = info.fit || 'cover';
    video.preload = 'none';
    video.hidden = true;
    const show = () => { video.hidden = false; };
    const hide = () => { video.hidden = true; };
    video.addEventListener('loadeddata', show);
    video.addEventListener('error', hide);
    if (info.position) video.style.objectPosition = info.position;
    if (info.width && info.height) {
      video.width = info.width;
      video.height = info.height;
    }
    const nodes = info.sources.map(({ src, type }) => {
      const source = document.createElement('source');
      source.type = type;
      source.src = src;
      video.append(source);
      return source;
    });
    return () => {
      video.removeEventListener('loadeddata', show);
      video.removeEventListener('error', hide);
      nodes.forEach(node => node.remove());
      video.hidden = true;
      video.load();
    };
  }

// One player per active motion session. The user pause survives tab and crop changes.
  function mount(hero, signal) {
    const host = hero.querySelector('[data-film]');
    const button = hero.querySelector('.film-toggle');
    const frame = hero.querySelector('.hero-aperture');
    const connection = navigator.connection;
    const id = host.dataset.film;
    let dispose, onscreen = hero.getBoundingClientRect().bottom > 0;
    let sync = () => {};

    function choose() {
      dispose?.();
      if (signal.aborted || document.body.dataset.intro) return;
      const info = film(id);
      if (!info.sources.length || connection?.saveData ||
          ['slow-2g', '2g'].includes(connection?.effectiveType)) return;
      const video = document.createElement('video');
      const life = new AbortController();
      const listen = { signal: life.signal };
      let frameId, attempt = 0, stalled, playing = false;
      const paused = () => button.dataset.userPaused === 'true';
      const active = () => onscreen && !document.hidden && !life.signal.aborted;
      const label = () => {
        const text = paused() ? 'Play video' : 'Pause video';
        button.classList.toggle('paused', paused());
        button.querySelector('span').textContent = text;
        button.setAttribute('aria-label', text);
      };
      const reveal = () => {
        if (!active() || paused() || !playing || video.readyState < 2) return;
        clearTimeout(stalled);
        frame.classList.add('has-film');
        video.classList.add('is-playing');
        button.hidden = false;
        label();
      };
      const showPoster = () => {
        playing = false;
        clearTimeout(stalled);
        if (frameId != null) video.cancelVideoFrameCallback(frameId);
        video.classList.remove('is-playing');
        frame.classList.remove('has-film');
      };
      const release = prepareVideo(video, id, info);
      host.append(video);
      dispose = () => {
        life.abort();
        showPoster();
        video.pause();
        release();
        video.remove();
        button.hidden = true;
        sync = () => {};
        dispose = null;
      };
      // A blocked autoplay can be retried by gesture. Media failures stay on the poster.
      const blocked = () => {
        showPoster();
        button.dataset.userPaused = 'true';
        button.hidden = false;
        label();
      };
      sync = () => {
        const token = ++attempt;
        if (!active() || paused()) {
          clearTimeout(stalled);
          video.pause();
          return;
        }
        clearTimeout(stalled);
        stalled = setTimeout(() => dispose?.(), 12000);
        video.play().catch(error => {
          if (life.signal.aborted || token !== attempt) return;
          if (error.name === 'NotAllowedError') blocked();
          else dispose?.();
        });
      };
      video.addEventListener('playing', () => {
        playing = true;
        if (video.requestVideoFrameCallback) frameId = video.requestVideoFrameCallback(reveal);
        else reveal();
      }, listen);
      // With <source> children, exhausted candidates need not reject play().
      // Individual errors do not bubble. Let the browser try the next format.
      const remaining = new Set(video.children);
      for (const source of remaining) {
        source.addEventListener('error', () => {
          remaining.delete(source);
          if (!remaining.size) dispose?.();
        }, listen);
      }
      video.addEventListener('error', () => dispose?.(), listen);
      video.addEventListener('waiting', () => {
        showPoster();
        if (active() && !paused()) stalled = setTimeout(() => dispose?.(), 12000);
      }, listen);
      video.addEventListener('ended', blocked, listen);
      button.addEventListener('click', () => {
        button.dataset.userPaused = String(!paused());
        label();
        sync();
      }, listen);
      if (paused()) {
        button.hidden = false;
        label();
      }
      sync();
    }

    document.body.addEventListener('cs:hero-ready', choose, { once: true, signal });
    compact.addEventListener('change', choose, { signal });
    connection?.addEventListener('change', choose, { signal });
    document.addEventListener('visibilitychange', () => sync(), { signal });
    const observer = new IntersectionObserver(([entry]) => {
      if (onscreen === entry.isIntersecting) return;
      onscreen = entry.isIntersecting;
      sync();
    });
    observer.observe(hero);
    signal.addEventListener('abort', () => {
      observer.disconnect();
      dispose?.();
    }, { once: true });
    choose();
  }

  function render() {
    const host = document.querySelector('[data-film]');
    if (host) bindImage(host.querySelector('img'), film(host.dataset.film).poster);
    document.querySelectorAll('[data-editorial-image]').forEach(img => bindImage(img, img.dataset.editorialImage));
    document.querySelectorAll('[data-finale-image]').forEach(img => bindImage(img, img.dataset.finaleImage));
    document.querySelectorAll('[data-story-image]').forEach(img => bindImage(img, img.dataset.storyImage));
    document.querySelectorAll('[data-category-image]').forEach(img => bindImage(img, img.closest('[data-category]').dataset.category));
  }
  window.CampusMedia = { bindImage, film, prepareVideo, mount };
  render();
  compact.addEventListener('change', render);
  window.addEventListener('pagehide', () => compact.removeEventListener('change', render));
  window.addEventListener('pageshow', event => {
    compact.addEventListener('change', render);
    if (event.persisted) render();
  });
})();
