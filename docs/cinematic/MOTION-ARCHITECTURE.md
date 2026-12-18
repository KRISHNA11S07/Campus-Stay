# R1 motion lifecycle

| Owner | Homepage responsibility |
|---|---|
| `js/main.js` | Existing theme, identity, dynamic role links, account menu, consent and data helpers. A cinematic-only branch skips legacy scroll, reveal, loader, tilt, parallax and transition startup. Other pages retain the former path. |
| `js/home.js` | College options and chips, search, permission callbacks, independent FAQ disclosures, live featured listings, wishlist binding and empty/error states. |
| `js/experience.js` | One menu disclosure with aria state, outside dismissal, focus and Escape. Actual touch clicks preview once. Modified clicks, keyboard activation and normal mouse links stay native. No animation loop. |
| `js/fx.js` | Unchanged, excluded from index. Its word wrappers, alternate navbar threshold, entrance effects, page veil and delegated click handling do not run here. |
| `js/cinematic/media.js` | Deferred catalogue binding before DOM ready. No time-based behaviour. |
| `js/cinematic/motion.js` | One session with a root sentinel, GSAP context, registration, optional Lenis and refresh lifecycle. CSS owns control and category transitions. |

## Execution order

1. HTML contains complete readable content and real anchors. No animation must finish for search or navigation to work. The existing Lenis 1.1.18, GSAP 3.12.5 and ScrollTrigger 3.12.5 scripts retain their versions. Auth and listings remain independent.
2. At DOM ready, shared and home listeners run in script order. The motion coordinator starts after them without waiting on listings. The session guard also handles pageshow and duplicate execution.
3. Reduced motion exits before startup. CSS transition durations are zero. Touch uses native scrolling. Without the animation stack, layout, menus, links and data continue. Fine pointers with the full stack get one Lenis instance. The GSAP ticker supplies seconds converted to milliseconds. Lenis updates ScrollTrigger. No extra application frame loop runs.
4. A 120 ms debounce groups size, orientation, font readiness and main-content resize notifications. Preference or pointer changes abort and reconstruct the session. Pagehide cancels pending refreshes, disconnects observation, unregisters the ticker callback, destroys the local scroller and reverts the scoped context. Pageshow can mount a fresh session. Document-lifetime controls remain single-bound across history restores.
5. Add future timelines inside the scoped context. Assign one writer per element and property. Use a wrapper when independent transforms are needed. Keep document flow, focus, fragment navigation, media loading and the reduced state independent of scroll progress. Track and dispose external work explicitly.

No scene is registered in R1. The two old scroll thresholds were confirmed in code. No simultaneous counters or timed showcase were present on this branch. Main-only effects remain outside this change.
