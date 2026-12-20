# CampusStay cinematic redesign · R6 quality review

The published R5.2 checkpoint is `ad2af6d1a1a770b408787f9524a5908945050c63`. All 21 files matched the external R5.2 manifest. The older R5.1 and earlier notes below describe their own checkpoints.

R6 rejects spaces-only college searches, protects small text over the poster on short screens, applies the compact landscape footer from 35rem, and preloads one matching study poster. If replacing the poster, keep the two exclusive media conditions in `index.html` aligned with `js/cinematic/media.js`. No new artwork, dependency, motion timing or production configuration change.

[Local R6 report](http://127.0.0.1:8166/proof/) · [Synthetic preview](http://127.0.0.1:8166/review.html) · [Prior test records](REGRESSION-TESTS.md). The external CampusStay-R6 directory contains the launcher, audit scripts and evidence. Chrome and Edge passed the measured layout and reversal matrix. The first-visit LCP target is still open. The owner wizard uses manual or device coordinates. The unused map module and three associated selectors in the R0 notes are absent from the active wizard at the pre-cinematic baseline too.

Owner review is required before further work. Final footage and publication rights, physical hardware, Firefox, WebKit, Safari, assistive speech, hosted access controls, recovery, backend health and deployment packaging remain separate release checks.

# CampusStay cinematic redesign · R5.1

**Ready for owner visual review.** Sequences 13–17 are implemented in the isolated worktree. The [register](REFERENCE-SEQUENCES.md) now covers all 17. The opening remains 3.80 seconds and sequence 05 still awaits final film. This is a local review checkpoint. No staging, commit, push, PR update, deployment or R6 work.

[Local preview](http://127.0.0.1:8156/review.html) · [Interactive report](http://127.0.0.1:8156/proof/) · [Tests and limits](REGRESSION-TESTS.md) · [Art and rights](ASSET-MANIFEST.md) · [Design](DESIGN-SYSTEM.md) · [Motion](MOTION-ARCHITECTURE.md)

The external `CampusStay-R5.1` directory contains `Phase-R5.1.html`, `start.ps1`, six MP4s, decoded contact sheets, responsive comparisons, the full harness, run results, `file-manifest.json` and `manual-git.txt`. Start the local server there if needed. Choose guest for the empty inventory and student for the synthetic listing and wishlist. All product requests in tests were intercepted. The review server simulates location and exposes no production credentials.

### R5.1 review

The campus link now balances the transition into the mission. The four steps keep their existing order and icons. The listing section separates coverage from result status. Both dashboard links have full-card keyboard targets. The R5.1 delta covers `index.html`, `js/home.js`, `css/cinematic/components.css`, `css/cinematic/finale.css`, `js/cinematic/finale.js` and all six documents listed below. Assets, media registry and controller are unchanged from R5. No dependency changes.

All 17 R5 files matched the saved hashes before editing. The external `before/` checkpoint and `before.json` preserve those contents. The original R5 recordings and failure logs remain in their own folder. [Comparison and fixture gallery](http://127.0.0.1:8156/proof/) · [Hashes and paths](http://127.0.0.1:8156/proof/file-manifest.json)

### Combined R5 and R5.1 file manifest

Clean starting point on `feat/campusstay-cinematic-redesign`. Local HEAD, tracking ref and remote branch all matched `c097556290c7bee2faaa4780e39ac70fd89a1f16`. Main retained `59673f2`. The R5 delta contains exactly 11 modified and 6 new files.

| State | Paths |
|---|---|
| Modified | `index.html`, `css/cinematic/components.css`, `js/home.js`, `js/cinematic/media.js`, `js/cinematic/motion.js` |
| Modified under docs/cinematic/ | `ASSET-MANIFEST.md`, `DESIGN-SYSTEM.md`, `MOTION-ARCHITECTURE.md`, `PROGRESS.md`, `REFERENCE-SEQUENCES.md`, `REGRESSION-TESTS.md` |
| New | `css/cinematic/finale.css`, `js/cinematic/finale.js` |
| New under assets/cinematic/editorial/ | `reading.webp`, `reading-compact.webp`, `lane.webp`, `lane-compact.webp` |

### Before release

- Owner approval remains open for copy, movement, illustrations, rights and final imagery. Obtain matched wide and portrait hero footage. Verify crops and playback on physical hardware. No testimonials or university endorsement were supplied.
- Keep the earlier release blockers open. Address production recovery and access controls separately, verify hosting includes the asset tree, and check real accounts, live inventory, browser engines and assistive technologies in authorized environments. No excluded runtime, database policy, migration, authentication security or deployment workflow change.
- Use the explicit path list in the external manual commands only after review. Check the staged diff before the owner commits. Keep draft PR #2 on the current branch.

## Historical R4.1 checkpoint

**Ready for owner review.** Sequence 11 now contains exactly five cutouts. The lamp and headphones join the three retained objects. The introduction, original SVG, theme logic, scroll length and 3.80 s opening are unchanged. No R5 work. [Preview](http://127.0.0.1:8145/review.html) · [Comparison report](http://127.0.0.1:8145/proof/) · [Evidence and limits](REGRESSION-TESTS.md). The external CampusStay-R4.1 folder also contains `Phase-R4.1.html` and `start.ps1`. R4 remains available as separate evidence.

The starting worktree held the 20 unstaged R4 paths at `be624cfd8da5910c243dbf19504f1926bbcc55f2`. R4.1 updates `index.html`, `css/cinematic/story.css`, `js/cinematic/story.js`, `js/cinematic/media.js` and all six documents listed below. It adds `assets/cinematic/objects/lamp.webp`, `lamp-compact.webp`, `headphones.webp` and `headphones-compact.webp` in the same folder. The remaining ten R4 paths are byte-identical. Cumulative state is 10 modified and 14 untracked. See external `delta.json` for the R4 comparison and `file-manifest.json` for all 24 paths. No staging, commits, PR changes or deployment. Both new illustrations and the existing student story await approval.

## Historical R4 checkpoint

**Local implementation for owner review.** Sequences 10–12 are in the [tracker](REFERENCE-SEQUENCES.md). No work on 13–17. The isolated worktree began clean at `be624cfd8da5910c243dbf19504f1926bbcc55f2` on `feat/campusstay-cinematic-redesign`. Main stays on 59673f2. The 3.80-second opening and hero media remain unchanged. Files are unstaged. No commit, push, PR edit or deployment.

- **The first unpack** pairs student copy with an illustrated desk. The bag, notebook and key then move around a sunrise window. The background resolves to the existing campus search surface in either theme. [Design](DESIGN-SYSTEM.md) · [Lifecycle](MOTION-ARCHITECTURE.md) · [Asset register](ASSET-MANIFEST.md).
- **Verification** covers the eight requested sizes, 1,506 recorded positions, both directions, theme and motion choices, input, restoration, failures and intercepted product suites. The original R3 harness assumes eight triggers. Its inventory failures and the separate ten-trigger run are both recorded in [test results](REGRESSION-TESTS.md).
- **Owner review** is pending for the student story, AI illustrations, original window and motion. The external CampusStay-R4 folder contains `Phase-R4.html`, both MP4s, sheets and measurements. The local preview starts at [review.html](http://127.0.0.1:8144/review.html). Use the external `start.ps1` if it has stopped. Hero footage, rights and prior release constraints remain outstanding.

### R4 file manifest

| State | Paths |
|---|---|
| Modified | `index.html`, `css/cinematic/components.css`, `js/cinematic/media.js`, `js/cinematic/motion.js` |
| Modified under docs/cinematic/ | `ASSET-MANIFEST.md`, `DESIGN-SYSTEM.md`, `MOTION-ARCHITECTURE.md`, `PROGRESS.md`, `REFERENCE-SEQUENCES.md`, `REGRESSION-TESTS.md` |
| New | `css/cinematic/story.css`, `js/cinematic/story.js` |
| New under assets/cinematic/editorial/ | `unpack.webp`, `unpack-compact.webp` |
| New under assets/cinematic/objects/ | `bag.webp`, `bag-compact.webp`, `book.webp`, `book-compact.webp`, `key.webp`, `key-compact.webp` |

## Historical R3 checkpoint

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

## Historical R1 release notes

- Review the opening, obtain matching permissioned wide and portrait footage and validate its crops, bandwidth, decoding and rights. R5 completes the later scenes and footer for review. Final copy and art approval remain pending.
- Separate recovery project. Enforce an authorized read-only audit, reconcile migration and role history, review policies and legacy access, inventory media, encrypt and verify database and Storage backups separately and rehearse restoration. Confirm real identities, recovery callbacks, access boundaries, owner publication and media rendering in isolation before any release decision.
- Separately review production configuration handling and deployment packaging. The candidate copy step includes HTML, JS and CSS while omitting these assets. The older main deployment path and documentation also have gaps. Authentication packaging tests do not establish asset coverage.
- Separate R0 main backend health failure, possible analytics export response mismatch, live image provenance, remote map dependencies, and untested legacy paths remain open. No backend, SQL, auth security, runtime or CI edits.
