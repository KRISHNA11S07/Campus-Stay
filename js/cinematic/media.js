/* Editorial media only. Listing photos continue through the signed media path. */
(() => {
  'use strict';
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
    'editorial-01': { ...pending },
    'gallery-01': { ...pending },
    'object-01': { ...pending },
    opening: {
      ...pending, poster: 'study',
      desktop: { webm: null, mp4: null },
      mobile: { webm: null, mp4: null }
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
    image.onerror = missing;
    image.onload = () => {
      image.hidden = false;
      delete frame.dataset.unavailable;
    };
    image.alt = entry.alt;
    image.width = variant.width;
    image.height = variant.height;
    image.style.objectPosition = variant.position;
    image.loading = entry.priority === 'high' ? 'eager' : 'lazy';
    image.fetchPriority = entry.priority;
    image.decoding = 'async';
    image.src = base + variant.file;
  }

  // A future stage can ask for a source list. R1 never mounts or plays a film.
  function film(id) {
    const entry = assets[id];
    const variant = compact.matches ? entry.mobile : entry.desktop;
    const sources = ['webm', 'mp4'].filter(type => variant?.[type]).map(type => ({
      src: base + variant[type], type: 'video/' + type
    }));
    return { poster: entry.poster, sources, width: variant?.width, height: variant?.height,
      position: variant?.position };
  }

  // Keep the independent picture visible underneath. No playback policy here.
  function prepareVideo(video, id) {
    const info = film(id);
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

  function render() {
    document.querySelectorAll('[data-media] img').forEach(img => bindImage(img, img.parentElement.dataset.media));
    document.querySelectorAll('[data-category-image]').forEach(img => bindImage(img, img.closest('[data-category]').dataset.category));
  }
  window.CampusMedia = { bindImage, film, prepareVideo };
  render();
  compact.addEventListener('change', render);
})();
