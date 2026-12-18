# CampusStay cinematic redesign · R1

**Complete for isolated foundation review.** All implementation remains uncommitted on `feat/campusstay-cinematic-redesign` at `6db3cb15ba19d39d7f60d61cf59b28876e520ad0`. Production is blocked. R2 has not started.

## Completed

- Verified main `59673f260451d2a3dc9de08cfc8ab453ebfaa1fc` and the hardening tip independently. The linked worktree omits the tracked runtime file using its own skip-worktree index bit. Git history still contains the file. A fresh ordinary checkout would materialize it. Use only the isolated synthetic review harness.
- Reused Phase R0 evidence, including the preservation matrix, visual captures and all 17 reference observations. Reproduced H-specific issues before changes.
- Built [homepage tokens and layouts](DESIGN-SYSTEM.md), [replaceable media](ASSET-MANIFEST.md) and [motion ownership](MOTION-ARCHITECTURE.md). Scoped the shared bootstrap and preserved account routing and live listing paths.
- Verified [browser behaviour and known limits](REGRESSION-TESTS.md). The separate R1 evidence directory contains the review server, before/after snapshots, proof, test scripts, console findings, logs and screenshots. No real configuration or user data is needed.

## Files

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

- [All 17 sequences](REFERENCE-SEQUENCES.md), final brand and media approvals, final copy and production rights. No film plays. The current footer retains navigation and notices. Review R1 before authorizing the next phase.
- Separate recovery project. Enforce an authorized read-only audit, reconcile migration and role history, review policies and legacy access, inventory media, encrypt and verify database and Storage backups separately and rehearse restoration. Confirm real identities, recovery callbacks, access boundaries, owner publication and media rendering in isolation before any release decision.
- Separately review production configuration handling and deployment packaging. The candidate copy step includes HTML, JS and CSS while omitting these assets. The older main deployment path and documentation also have gaps. Authentication packaging tests do not establish asset coverage.
- Separate R0 main backend health failure, possible analytics export response mismatch, live image provenance, remote map dependencies, and untested legacy paths remain open. No backend, SQL, auth security, runtime or CI edits.
