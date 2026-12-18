# CampusStay cinematic redesign · R3

**Implemented locally for review.** The [tracker](REFERENCE-SEQUENCES.md) records 06–09 as implemented, 05 awaiting film and 10–17 pending. The accepted R2.1 opening remains 3.80 s. Production remains blocked.

### Pre-edit checkpoint

- The isolated `feat/campusstay-cinematic-redesign` worktree was clean at `bb56e26a3975102f214d337fdc9f26f00a2945da`. The local tracking ref and GitHub head of [open draft PR #2](https://github.com/KRISHNA11S07/Campus-Stay/pull/2) matched. The combined R2 and R2.1 commit includes the opening source, styles and polish notes. Its parent is R1 at `1f3a8e5`.
- Main was clean at `59673f260451d2a3dc9de08cfc8ab453ebfaa1fc`. External `before.json` records 146 index entries, tree `d34ef6be1354866c30b7f3337d2d3d93222f2598`, status, GitHub head and main checkpoint. The tracked runtime remained omitted in the isolated checkout. No index, branch, PR, deployment or production changes were requested for R3.

### Acceptance for local review

| Requirement | Result |
|---|---|
| Hero into editorial | PASS · Reversible image dimming, original privacy controls, no opening replay. |
| Progressive typography | PASS · One paragraph with nine readable words, responsive three-line composition and deterministic reverse. |
| Expanding photography in both directions | PASS · Original illustrative bedroom, changing crop and corners, no pin. |
| Editorial gallery | PASS · Oversized heading, staggered pairs and compact sequence. |
| All category destinations | PASS · Rooms, PGs, Hostels and Flats with matching filtered results. |
| Responsive layouts | PASS · Eight requested Chrome viewports and additional resize and orientation cases. |
| Reduced motion | PASS · Initial and live preference changes, stable imagery, readable copy and working links. |
| R1 and R2 behaviour | PASS · Search, permission outcomes, auth menus, listings, history, touch and 3.80 s opening. |
| Applicable regression suites | PASS · [Recorded results, blocked paths and untested scope](REGRESSION-TESTS.md). |
| Visual evidence | PASS · Two recordings with return, timestamped sheets and 80 responsive screenshots outside Git. Visual review was sampled. |
| Asset provenance | PASS · [Illustration sources, file sizes, rights status and replacement](ASSET-MANIFEST.md). Publication approval remains pending. |
| Production isolation | PASS · Local fixtures and intercepted requests only. No hosted SQL, production Supabase or deployment. |

### Complete R3 manifest

15 paths in the isolated worktree, 11 modified and 4 new. Review outputs are separate from these repository paths.

| State | Path |
|---|---|
| New | `assets/cinematic/editorial/daylight-compact.webp` |
| New | `assets/cinematic/editorial/daylight.webp` |
| Modified | `css/cinematic/components.css` |
| New | `css/cinematic/editorial.css` |
| Modified | `css/cinematic/tokens.css` |
| Modified | `docs/cinematic/ASSET-MANIFEST.md` |
| Modified | `docs/cinematic/DESIGN-SYSTEM.md` |
| Modified | `docs/cinematic/MOTION-ARCHITECTURE.md` |
| Modified | `docs/cinematic/PROGRESS.md` |
| Modified | `docs/cinematic/REFERENCE-SEQUENCES.md` |
| Modified | `docs/cinematic/REGRESSION-TESTS.md` |
| Modified | `index.html` |
| New | `js/cinematic/editorial.js` |
| Modified | `js/cinematic/media.js` |
| Modified | `js/cinematic/motion.js` |

See [design decisions](DESIGN-SYSTEM.md) and [motion ownership](MOTION-ARCHITECTURE.md). Final hero footage, real hardware, publication rights and the existing release and recovery work remain open. No R4 scenes were added.

## Historical R2.1 motion polish

- Moved the existing symbol and name together earlier. The symbol clears the lettering before it reaches the navbar. Smoothed both aperture stages and their corner radii while preserving the portrait geometry and poster crop.
- Balanced the desktop search against the headline. Made Skip intro clearer on desktop and preserved keyboard focus through the fade. The search form and navigation logic remain unchanged.
- Changed only `js/cinematic/opening.js`, `css/cinematic/opening.css`, `css/cinematic/components.css` and the progress, motion, design and regression documents in this pass. The cumulative R2 file list below still applies. The separate R2.1 evidence directory includes the recordings and [test results](REGRESSION-TESTS.md).
- The 3.80 s scene still uses the R1 posters. Final footage is pending. No later scene has started.

## Historical R2 opening

- Added `js/cinematic/opening.js` and `css/cinematic/opening.css`. Updated `index.html`, `css/cinematic/components.css` and the existing `js/cinematic/media.js` and `motion.js`. Updated all six cinematic documents. No dependency or binary asset changes.
- One 3.80 s GSAP scene draws and moves the actual navigation mark, reveals an arched view of the study, then opens the existing search and navigation. Pointer, keyboard and scroll can bypass the scene. The hero exit reverses with scroll progress.
- Kept the two R1 illustrative crops. No approved hero film is available. The responsive player was exercised with temporary synthetic decoder inputs outside the repository. The review recordings capture the opening animation.
- See [the timing and ownership notes](MOTION-ARCHITECTURE.md), [the source handoff](ASSET-MANIFEST.md), [the evidence record](REGRESSION-TESTS.md) and [the tracker](REFERENCE-SEQUENCES.md). Sequences 01–04 have CampusStay implementations. Sequence 05 has its presentation and controls, with final footage pending. No work on 06–17.

## R1 checkpoint

- Verified main `59673f260451d2a3dc9de08cfc8ab453ebfaa1fc` and the hardening tip independently. The linked worktree omits the tracked runtime file using its own skip-worktree index bit. Git history still contains the file. A fresh ordinary checkout would materialize it. Use only the isolated synthetic review harness.
- Reused Phase R0 evidence, including the preservation matrix, visual captures and all 17 reference observations. Reproduced H-specific issues before changes.
- Built [homepage tokens and layouts](DESIGN-SYSTEM.md), [replaceable media](ASSET-MANIFEST.md) and [motion ownership](MOTION-ARCHITECTURE.md). Scoped the shared bootstrap and preserved account routing and live listing paths.
- Verified [browser behaviour and known limits](REGRESSION-TESTS.md). The separate R1 evidence directory contains the review server, before/after snapshots, proof, test scripts, console findings, logs and screenshots. No real configuration or user data is needed.

## R1 files

| Status | Files |
|---|---|
| Modified | `index.html`, `js/main.js`, `js/home.js`, `js/experience.js` |
| Added CSS | `css/cinematic/tokens.css`, `layout.css`, `components.css` |
| Added JS | `js/cinematic/media.js` and `motion.js` |
| Added assets | Two posters, four category WebPs, three font binaries and two OFL notices. See the file-level [inventory](ASSET-MANIFEST.md). |
| Added documentation | This file and DESIGN-SYSTEM, ASSET-MANIFEST, MOTION-ARCHITECTURE, REGRESSION-TESTS and REFERENCE-SEQUENCES in this directory. |

## Main-only work

`b1d573a` changed the hero background in both themes, added a light tablet scrim and relaxed small-screen action centering. Keep the intent of contrast and flexible actions through the new scoped hero. The legacy rules and unverified sunset file stay on main. `59673f2` records Phase 02 recovery. Its reference copy stays in external evidence. No merge or cherry-pick occurred.

## Still pending

- Review the opening, obtain matching permissioned wide and portrait footage and validate its crops, bandwidth, decoding and rights. Later scenes, final copy, final illustration approval and the animated footer are pending.
- Separate recovery project. Enforce an authorized read-only audit, reconcile migration and role history, review policies and legacy access, inventory media, encrypt and verify database and Storage backups separately and rehearse restoration. Confirm real identities, recovery callbacks, access boundaries, owner publication and media rendering in isolation before any release decision.
- Separately review production configuration handling and deployment packaging. The candidate copy step includes HTML, JS and CSS while omitting these assets. The older main deployment path and documentation also have gaps. Authentication packaging tests do not establish asset coverage.
- Separate R0 main backend health failure, possible analytics export response mismatch, live image provenance, remote map dependencies, and untested legacy paths remain open. No backend, SQL, auth security, runtime or CI edits.
