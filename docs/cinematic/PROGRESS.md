# CampusStay cinematic redesign · R2.1

**MOTION COMPLETE / FINAL MEDIA PENDING.** R2 and R2.1 remain local and uncommitted on `feat/campusstay-cinematic-redesign`. Its R1 checkpoint is `1f3a8e5bf25def0fd839327ef5640f40cb5ad56a`, the direct child of approved baseline `6db3cb15ba19d39d7f60d61cf59b28876e520ad0`. No hosted operations. Production remains blocked.

## R2.1 motion polish

- Moved the existing symbol and name together earlier. The symbol clears the lettering before it reaches the navbar. Smoothed both aperture stages and their corner radii while preserving the portrait geometry and poster crop.
- Balanced the desktop search against the headline. Made Skip intro clearer on desktop and preserved keyboard focus through the fade. The search form and navigation logic remain unchanged.
- Changed only `js/cinematic/opening.js`, `css/cinematic/opening.css`, `css/cinematic/components.css` and the progress, motion, design and regression documents in this pass. The cumulative R2 file list below still applies. The separate R2.1 evidence directory includes the recordings and [test results](REGRESSION-TESTS.md).
- The 3.80 s scene still uses the R1 posters. Final footage is pending. No later scene has started.

## R2 opening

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
