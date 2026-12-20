# Current motion notes · R5.2 and R6

These details supersede the earlier opening and object timing tables below. The owner-approved R5.2 implementation is the source for the R6 audit.

- The sunrise settles at 2.23 s. Campus and the outgoing italic separate from 1.02 and 1.04 s. Campus lands by 2.92 s. The outgoing italic fades by 2.94 s and the navbar italic finishes by 3.18 s. The doorway opens at 1.42 s around 54% of the wide frame or 50% in portrait and reaches full bleed at 3.23 s. Controls unlock at 3.36 s and the one-shot timeline ends at 3.80 s.
- `motion.js` draws the pointer only for eligible fine pointers. Its GSAP ticker callback stops at rest and on dismissal. Text inputs, reduced motion and touch keep native behaviour.
- `unpack-journey` introduces the bag, book, key, lamp and headphones at 20.7%, 28.2%, 37%, 46% and 55%. The bag and book deliberately cross beneath the title during approach. The isolated difference blend and fallback shadow protect the letters. The window grows at 39–68% and the surface changes at 74–100%. The last exit ends at 96.9%.
- R6 preserves these timings. On short screens the poster scrim protects the small location and supporting lines. In short landscape layouts at least 35rem wide the three link columns keep the footer navigation in view.

# R5.1 motion lifecycle

| Owner | Homepage responsibility |
|---|---|
| `js/main.js` | Existing theme, identity, dynamic role links, account menu, consent and data helpers. A cinematic-only branch skips legacy scroll, reveal, loader, tilt, parallax and transition startup. Other pages retain the former path. |
| `js/home.js` | College options and chips, search, permission callbacks, independent FAQ disclosures, live featured listings, wishlist binding and empty/error states. |
| `js/experience.js` | One menu disclosure with aria state, outside dismissal, focus and Escape. Actual touch clicks preview once. Modified clicks, keyboard activation and normal mouse links stay native. No animation loop. |
| `js/fx.js` | Unchanged, excluded from index. Its word wrappers, alternate navbar threshold, entrance effects, page veil and delegated click handling do not run here. |
| `js/cinematic/media.js` | Poster binding, source selection and video playback. CSS owns the film crossfade. |
| `js/cinematic/opening.js` | A first-paint gate and the single `campus-arrival` timeline, under the coordinator’s abort signal. |
| `js/cinematic/editorial.js` | Seven scrubbed triggers inside the coordinator context. One word colour track, one frame variable, one heading transform and four image transforms. |
| `js/cinematic/story.js` | Two scoped triggers for the room entrance and reversible objects, illustration and surface blend. |
| `js/cinematic/finale.js` | Five scoped ranges for the mission, shared room, guide, neighbourhood and signature. |
| `js/cinematic/motion.js` | One session with a reversible hero exit, root sentinel, GSAP context, registration, optional Lenis and refresh lifecycle. CSS owns control and category transitions. |

## R5 · Five additional scroll ranges

`js/cinematic/finale.js` mounts once inside the existing controller context, after the story. Five nested contexts hold five scrubbed GSAP timelines. With all modules active the inventory is 15. No pin, new ticker, scroll listener, extra Lenis instance or new dependency. Timeline units below express proportions of scroll distance. There is no playback clock or catch-up delay.

| Trigger | Start → end | Target and interpolation |
|---|---|---|
| `chapter-light` | chapter text block top 90% → bottom 56% | Move the heading down 9% at entry and settle to zero. Each word mixes muted with its inherited theme colour from 0 to 100%, using .55 units and .14 stagger. The accent remains theme-aware. |
| `reading-frame` | frame top bottom → bottom top | Over the first 53%, remove top 5%, bottom 12%, side 17% or 9% and radius 14vw with sine in-out. Across the whole range scale the image 1.21 → 1.07 and translate −2.5% → 2.5% linearly. Overscan covers the entire layout box. |
| `guide-steps` | grid top bottom → bottom 56% | Four steps rise 36px with a .46 duration and .22 stagger while their background and rule move from ink toward the assigned tone. Each SVG moves up 7px, scales .82 → 1 and fades .62 → 1 over .32 with the same stagger. Text remains opaque. |
| `campus-lane` | figure top bottom → bottom top | Scale 1.13 → 1.06 and translate −2% → 2% linearly in a stationary arch. |
| `campus-signature` | footer top bottom → bottom bottom | Arch at .24–.94, scale .76 → 1 and rise from 12%. Name at .37–1, scale .93 → 1 and rise from 14%. Rules, hit target, link groups and copyright remain in flow. |

Every track uses explicit endpoints. Refresh preserves resting transforms. The existing resize, orientation, font and main-size refresh path recalculates boundaries when listing results or FAQ answers change height. Aborting the parent reverts the nested contexts on preference changes and pagehide. Pageshow rebuilds against the restored offset. The registry avoids assigning an unchanged source on return, while unavailable images remain eligible for retry and profile changes still select a new crop.

Each scene catches setup errors and reverts only its own context. Loading failures preserve an olive frame, caption and all controls. All text, routes and the brand are present without the motion libraries. Initial or live reduced motion bypasses the timelines and shows the full frames and signature. Native touch and the fine-pointer smoothing policy are unchanged. R4.1 object trajectories, stage geometry, colour equations and the 3.80 s opening have no new motion writers.

## R4.1 · Five independent paths

The same `unpack-journey` trigger and `motion.js` session drive all five cutouts. The table replaces the three original R4 paths. No new controller, animated filter, persistent layer hints or ticker. The original room entrance, 900px perspective, track height, surface equations and teardown still apply. The window now develops at 39–68%, overlapping the first two departures. Colour starts at 74%. The last object clears at 95%.

| Object | Arrival | Departure | GSAP ease | Wide exit Δx, Δy | Portrait exit Δx, Δy | Scale gain |
|---|---|---|---|---|---|---:|
| Backpack | 10–41% | 59–81% | power1.inOut | −42, −34 | −42, −46 | 1.12 |
| Headphones | 14–47% | 62–86% | power1.out | −16, −30 | +21, −28 | .43 |
| Notebook | 17–50% | 65–89% | sine.inOut | +33, −31 | −28, +37 | .75 |
| Lamp | 23–54% | 69–95% | sine.out | −23, +43 | +31, +44 | .86 |
| Key | 34–52% | 78–93% | power2.inOut | +36, +21 | +9, −34 | 1.05 |

Each route in `story.js` contains three x/y pairs in vw and svh. They set starting offsets, ending offsets and curvature relative to the resting CSS centre. The controller resolves each easing once. It evaluates the departure with the ease reversed. The bend uses 4t(1 − t) on each leg, with a smaller scroll-dependent drift throughout. Each object has its own yaw, roll and scale. Opacity rises through the first 56% of its arrival and falls over the last 38% of its departure. Orientation selects the appropriate route. No pose depends on a previous frame.

## Historical R4 · One room, two scroll ranges

`js/cinematic/story.js` mounts in a nested GSAP context inside the same `motion.js` session. The existing eight triggers keep their owners. Two additional triggers read the document scroll position. No new ticker, scroll listener, smoothing instance, library or GSAP pin. CSS sticky is local to the window. The journey occupies 245svh on wide fine pointers or 196svh through 48rem and on coarse pointers. Its 100svh stage therefore holds for 145 or 96svh. After release, the drawing and words leave with normal document flow while campus search enters.

- `unpack-room` scrubs the room from top at 92% to top at 8% of the viewport. The headline rises 24% of its height, the portrait rises 8%, its image settles from 1.16 scale, and the note rises 18% with a small offset.
- `unpack-journey` starts when the track top reaches 85% of the viewport. It ends when the bottom reaches one measured stage height from the top. Refresh measures this endpoint again. Updates and refreshes call the same pose function. Each phase is a clamped sine in-out of normalized progress. The title rises and scales into place over 10–39%. The window grows and appears at 31–63%, then expands another 12% and softens from 67% to release. The central letters stay intact.

| Object | Start | Departure → end | Wide exit x, y | Portrait exit x, y | Extra scale at exit |
|---|---:|---:|---|---|---:|
| Bag | 8% | 57–82% | −47vw, +22svh | −42vw, −49svh | 1.05 |
| Notebook | 17% | 62–89% | +35vw, −28svh | +34vw, +38svh | .84 |
| Key | 24% | 68–96% | +33vw, +19svh | +28vw, −19svh | .68 |

Offsets are relative to each CSS centre, with a smaller continuous drift. Approach lasts 31 percentage points. Opacity rises over the first 16 and falls over the final 10. Each transform combines translation, 900px perspective, yaw, roll and scale. The centre, angle and size remain CSS decisions. No accumulated deltas, direction flags, delayed playback or random motion.

From 74–100% the eased light fraction L reduces the ink layer to 1 − L above the inherited surface. The large lettering changes polarity at L = .45. Italic colour returns to the main text colour across the middle luminances. Dark preference uses olive at 2.4 × L × (1 − L) opacity over ink. At either endpoint that contribution is zero. No storage writes, global theme changes or layers above search.

The coordinator groups image load and error, font, resize and orientation refreshes. A failed story image reverts just the nested context to the static scene for that session. A missing media registry, missing animation stack or reduced motion also leaves static content. The session abort removes the scoped listeners, stops local Lenis before destruction to settle its queued velocity reset, then reverts the GSAP contexts. Cleanup removes the custom properties, inline transforms, opacity and state classes. The existing pageshow path rebuilds from the restored position. See [measurements](REGRESSION-TESTS.md).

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
