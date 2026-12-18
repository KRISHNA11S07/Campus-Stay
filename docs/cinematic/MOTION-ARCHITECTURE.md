# R3 motion lifecycle

| Owner | Homepage responsibility |
|---|---|
| `js/main.js` | Existing theme, identity, dynamic role links, account menu, consent and data helpers. A cinematic-only branch skips legacy scroll, reveal, loader, tilt, parallax and transition startup. Other pages retain the former path. |
| `js/home.js` | College options and chips, search, permission callbacks, independent FAQ disclosures, live featured listings, wishlist binding and empty/error states. |
| `js/experience.js` | One menu disclosure with aria state, outside dismissal, focus and Escape. Actual touch clicks preview once. Modified clicks, keyboard activation and normal mouse links stay native. No animation loop. |
| `js/fx.js` | Unchanged, excluded from index. Its word wrappers, alternate navbar threshold, entrance effects, page veil and delegated click handling do not run here. |
| `js/cinematic/media.js` | Poster binding, source selection and video playback. CSS owns the film crossfade. |
| `js/cinematic/opening.js` | A first-paint gate and the single `campus-arrival` timeline, under the coordinator’s abort signal. |
| `js/cinematic/editorial.js` | Seven scrubbed triggers inside the coordinator context. One word colour track, one frame variable, one heading transform and four image transforms. |
| `js/cinematic/motion.js` | One session with a reversible hero exit, root sentinel, GSAP context, registration, optional Lenis and refresh lifecycle. CSS owns control and category transitions. |

## R3 ownership and refresh

The existing controller calls `CampusEditorial.mount(root, gsap)` once per active session, inside the same GSAP context as the hero exit. It still owns the only optional Lenis instance, ticker connection, 120 ms grouped refresh and abort signal. No R3 pins, spacers, scroll locks, timers, extra animation loop or permanent layer hints. All new triggers use `scrub: true`. Progress follows the scroll position in either direction without a catch-up tween.

| Trigger | Start → end | Owner and output |
|---|---|---|
| `hero-exit` | top top → bottom top | Existing image shell +12% and copy −6%. The aperture opacity now falls from 1 to 0.44 as 1 − 0.56p² over ink. The 3.80 s opening still owns its clip, inner scale and brand. |
| `stay-light` | paragraph top 84% → bottom 49% | Initialize every word to readable grey-brown. Interpolate to the paragraph colour with sine in-out, overlapping at 0.32 of each word’s span. These are relative timeline units. |
| `stay-frame` | figure top bottom → top 8%, or 24% through 48rem | Tween `--inset` from 1 to 0 with sine in-out. CSS derives both clip dimensions, radii, vertical offset and scale. The manifest sets the focal point formula. |
| `stay-title` | intro top bottom → top 52% | Only the heading rises from 15% to rest with power1 out. The guide stays still. |
| `stay-room`, `stay-pg`, `stay-hostel`, `stay-flat` | each art top bottom → bottom top | Linear translation from −4% to +4% or −3% to +3% on alternate images. Compact travel is ±2%. Scale falls by 0.02, leaving at least 1% excess width or height beyond twice the drift. |

At entry the visible frame has an 8% top inset and 20% bottom inset. Each side opens from 18% on wide screens or 11% on compact screens. Top and bottom radii start at 10vw and 2vw. The image underneath uses cover, scale 1.16 → 1 and translation −3% → 0. The reserved box and its neighbours stay fixed in document coordinates. Clipping overflow on the figure contains the overscan even when the mask is small. No layout measurement runs in an application scroll handler.

The figure end is a function of the current media query. Image tweens invalidate their dynamic travel on refresh. The heading trigger measures its stationary parent. The gallery opts out of browser scroll anchoring so a changing preview cannot shift restored offsets. Context reversion kills triggers, restores transforms and clears the frame variable. The returned cleanup explicitly clears inline word colour after stagger reversion. On preference changes, reduced motion bypasses the entire session and shows full text, a full frame and stationary category images. Missing GSAP or ScrollTrigger uses the same static layout. Without Lenis, native scrolling still drives the triggers.

## R2 reference study

R0 identified a 30 fps recording, 2,056 frames over 68.533 s. For R2 we reviewed frame indices 0–341 with the R0 luma series and visual samples every ten frames plus the endpoint. Recording positions are observations, not source animation durations.

| Reference observation | CampusStay choice |
|---|---|
| Dark hold, bright letters apparent near frame 29, then an almost full-width serif line | Start drawing the arch at 0.05 s. Reveal the existing upright and italic name together. |
| A centre gap grows from about 112 to 436 px between frames 60 and 96. Groups later travel toward opposite corners. | Keep the name intact. Move the symbol and name from a stacked arrangement into one real navigation link. |
| Central rounded film window around frames 114–132, broadening rapidly. Content appears to scale less than the opening. | Open a doorway over the right-hand light on desktop, lower centre on portrait. Uncover the full-size image while settling its independent scale from 1.13 to 1. |
| Footage, corner text, navigation, caption and CTA coexist until the outgoing scroll | Use a compact top-left logo and the actual guest or role navigation. Keep the large search headline, form and both existing links in natural flow. The poster stays until decoded footage is available. |

## Timeline in seconds

| Time | Owner and values |
|---|---|
| 0–0.97 | Stroke paths draw with a 0.14 s stagger and power2 in-out. Start with a quiet dark field and live skip. |
| 0.32–0.99 | The name rises 24% of its measured height into place, power2 out. Its width is 56% on wide screens and 80% on portrait, capped by available height. |
| 0.99–2.45 | Start both transforms at the same timeline label with sine in-out. The arch reaches the navbar and the italic accent settles to paper at 2.19 s. The name follows at 2.45 s. Both elements remain fully opaque throughout travel. |
| 1.55–2.23 wide, 1.64–2.32 portrait | Grow the mask to a doorway with sine in-out. Wide centre 71% / 49%, width up to 29%, height 62%. Portrait centre 50% / 55%, width 58%, height 45%. Top radius starts at half doorway width. |
| 2.23–3.23 wide, 2.32–3.32 portrait | Use the same one-second sine in-out curve for centre, dimensions and radii. Move the aperture centre to 50% / 50%, grow both dimensions to 100% and reduce top radii to zero. Numeric interpolation avoids browser shorthand changes. |
| 1.62–3.60 | Inner scale settles. Scrim enters at 2.37–3.09. Skip fades at 2.85–3.07 unless it holds keyboard focus. |
| 2.89–3.80 | Nav rule, links and actions enter. Copy starts at 2.93 with 75 ms stagger and 25 px rise, 15 px in portrait. Unlock at 3.36. Bottom actions finish at 3.80. |

A focused Skip intro stays visible over the poster. Hide the bottom actions while focus remains there to avoid an overlap. If the user waits on the button until 3.36 s, focus moves to the enabled college input without scrolling and the existing focus handler settles the scene. Tab, Enter or Escape can reach search earlier. Shift+Tab returns to Skip to search.

The gate runs before main markup. It bypasses hashes, session returns, history traversal, disabled session storage, background entry and reduced motion. It unlocks after 1.8 s if prerequisites stall before startup. Skip, Escape, navigation, scroll, changed stage dimensions, orientation, page hiding or a motion preference change can settle to the final layout. Only the actual hero becomes inert until the controls are readable. Skip links remain outside that boundary. The one-shot context reverts on completion and is never driven by scroll.

## Execution order

1. HTML contains complete readable content and real anchors. No animation must finish for search or navigation to work. The existing Lenis 1.1.18, GSAP 3.12.5 and ScrollTrigger 3.12.5 scripts retain their versions. Auth and listings remain independent.
2. At DOM ready, shared and home listeners run in script order. The motion coordinator starts after them without waiting on listings. The session guard also handles pageshow and duplicate execution.
3. Reduced motion exits before startup. CSS transition durations are zero. Touch uses native scrolling. Without the animation stack, layout, menus, links and data continue. Fine pointers with the full stack get one Lenis instance. The GSAP ticker supplies seconds converted to milliseconds. Lenis updates ScrollTrigger. No extra application frame loop runs.
4. A 120 ms debounce groups size, orientation, font readiness and main-content resize notifications. Preference or pointer changes abort and reconstruct the session. Pagehide cancels pending refreshes, disconnects observation, unregisters the ticker callback, destroys the local scroller and reverts the scoped context. Pageshow can mount a fresh session. Document-lifetime controls remain single-bound across history restores.
5. Add future timelines inside the scoped context. Assign one writer per element and property. Use a wrapper when independent transforms are needed. Keep document flow, focus, fragment navigation, media loading and the reduced state independent of scroll progress. Track and dispose external work explicitly.

The single `hero-exit` ScrollTrigger reads progress from top/top through bottom/top. It moves the inner image shell down by up to 12% of its own height and the copy up by up to 6%, with no pin, spacer or second ticker. Both reset at progress zero and on disposal. Normal document flow carries the user through any outstanding privacy choices to the statement. Returning to the top restores the completed hero.
