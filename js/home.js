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
  const search = document.getElementById('hero-search');
  const input = document.getElementById('college-input');
  // WebKit can consume Enter on a datalist without selecting or submitting.
  // Give the native picker and implicit submit the first chance to handle it.
  let pendingEnter = false;
  input.addEventListener('keydown', (e) => {
    pendingEnter = e.key === 'Enter' && !e.isComposing && !e.repeat && !e.defaultPrevented &&
      !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && input.validity.valid;
  });
  const cancelEnter = () => { pendingEnter = false; };
  input.addEventListener('input', cancelEnter);
  input.addEventListener('blur', cancelEnter);
  input.addEventListener('keyup', (e) => {
    if (e.key !== 'Enter' || !pendingEnter) return;
    cancelEnter();
    if (!e.isComposing && !e.defaultPrevented) search.requestSubmit();
  });

  search.addEventListener('submit', (e) => {
    cancelEnter();
    e.preventDefault();
    const q = input.value;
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
          <div>
            <p>No approved stays to show yet.</p>
            <p>Check back later for new listings near campus.</p>
          </div>
          <a href="listings.html" class="btn btn-primary btn-sm">Explore all stays →</a>
        </div>`;
    }
  } catch (err) {
    console.warn('[CampusStay] Featured listings load failed:', err?.message || err);
    grid.innerHTML = `
      <div class="empty-state-card">
        <div>
          <p>Listings could not be loaded.</p>
          <p>Check your connection and refresh to try again.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" onclick="location.reload()">Refresh Page</button>
      </div>`;
  }
});
