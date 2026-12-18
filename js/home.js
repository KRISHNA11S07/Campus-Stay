/* ============================================================
   CampusStay — homepage logic
   ============================================================ */
document.addEventListener('DOMContentLoaded', async () => {
  /* College autocomplete */
  const datalist = document.getElementById('college-list');
  COLLEGES.forEach((c) => {
    const opt = document.createElement('option');
    opt.value = c.name;
    datalist.appendChild(opt);
  });

  /* College chips */
  const chips = document.getElementById('college-chips');
  chips.innerHTML = COLLEGES.map(
    (c) => `<a class="chip" href="listings.html?college=${c.id}">${c.name}</a>`
  ).join('');

  /* Hero search → geolocation → listings page */
  document.getElementById('hero-search').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('college-input').value;
    const college = CS.findCollege(q);
    if (!college) {
      CS.toast('College not found — try one from the suggestions');
      return;
    }
    const go = (params) => (location.href = 'listings.html?' + new URLSearchParams(params));
    CS.toast('Requesting your location…');
    if (!navigator.geolocation) return go({ college: college.id });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        sessionStorage.setItem('cs:origin', JSON.stringify({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: 'your location' }));
        go({ college: college.id, geo: '1' });
      },
      () => {
        CS.toast('Location denied — searching around ' + college.name);
        sessionStorage.removeItem('cs:origin');
        go({ college: college.id });
      },
      { timeout: 8000 }
    );
  });

  // Disclosure handlers are independent of the listings request.
  const questions = document.querySelectorAll('.faq-q');
  questions.forEach((button, index) => {
    const answer = button.nextElementSibling;
    answer.hidden = true;
    answer.id = 'answer-' + index;
    button.setAttribute('aria-controls', answer.id);
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
      const expand = answer.hidden;
      questions.forEach((other) => {
        const visible = expand && button === other;
        other.setAttribute('aria-expanded', String(visible));
        other.nextElementSibling.hidden = !visible;
      });
    });
  });

  const grid = document.getElementById('featured-grid');
  try {
    const [listings] = await Promise.all([publishedKitListings(), CS.loadWishlist()]);
    if (listings && listings.length) {
      grid.addEventListener('error', (event) => {
        if (!event.target.matches('.lc-media img')) return;
        const fallback = document.createElement('span');
        fallback.textContent = 'No photo available';
        event.target.replaceWith(fallback);
      }, true);
      grid.innerHTML = listings.slice(0, 6).map((l) => CS.listingCard(l, l.distanceKm)).join('');
      CS.bindWishlistButtons(grid);
    } else {
      grid.innerHTML = `
        <div class="empty-state-card">
          <p>No approved stays are currently available within 5 km of KIT.</p>
          <p>New verified properties around campus are added regularly. Check back soon or explore all listings.</p>
          <a href="listings.html" class="btn btn-primary btn-sm">Explore All Stays →</a>
        </div>`;
    }
  } catch (err) {
    console.warn('[CampusStay] Featured listings load failed:', err?.message || err);
    grid.innerHTML = `
      <div class="empty-state-card">
        <p>Listings could not be loaded. Refresh to retry.</p>
        <p>Unable to connect to the properties directory. Check your connection.</p>
        <button type="button" class="btn btn-primary btn-sm" onclick="location.reload()">Refresh Page</button>
      </div>`;
  }
});
