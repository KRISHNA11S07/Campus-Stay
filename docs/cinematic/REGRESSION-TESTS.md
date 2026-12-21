# R5.1 · Refinement verification

[Interactive report](http://127.0.0.1:8156/proof/) · [Preview](http://127.0.0.1:8156/review.html) · [Results](http://127.0.0.1:8156/proof/results.json)

- **PASS** R1 22/22, R2 31/31, six focus checks, 15 × 457 motion positions, 114 opening samples and both opening films. R3 28/28, four filters, eight mobile Back cycles. R4.1 24/24 plus 10/10 history checks and 301 positions in each direction across 13 sizes. Both synthetic product suites passed. The R5 inventory of 15 normal triggers and existing asset stems was reused without assertion changes.
- **PASS** R5 42/42. Geometry matched at 7,854 sampled offsets and their return positions over 13 sizes in two themes. The harness recalculates integer positions from actual section boundaries. It captured 221 responsive views. Eighteen additional R5.1 runs covered six widths, both themes, reduced motion, rapid jumps, guide colour and SVG reversal, campus href and keyboard focus. Desktop hover was checked separately. Existing tests cover resize, Back, role routes and wishlist.
- **FAIL then PASS** The first fixture pass found the wishlist button outside the photo in 20 single-result views. Explicitly sharing the first grid cell fixed the alignment. See `initial-fixtures.json` and `fixtures.json` in the external evidence. All 88 captures passed after the fix. The full R5 functional suite also passed on repeat. The offline harness intercepted listing data and local SVGs for zero, one, three and six results, pending and rejected requests, delayed and resolved photos, missing and invalid images and long titles with 12-digit rents. Each state ran in light and dark at 1440, 768, 390 and 320 px. No public data changed.
- **Recordings** The 30 fps comparisons match all 1,229 frame labels and directions, reach each version’s actual bottom and reverse at frame 740. The full desktop and mobile walks decode to 1,477 and 1,436 frames. Focused and full captures use the guest empty state. The first mobile comparison had a 0.65 ms duration discrepancy. Re-encoding with a 90,000-unit clock passed the exact check. The original failure remains in `sync-initial.log`. The R5.1 scroll ends are 13,086 and 10,787 px, down 643 and 202 px. Automated frame measurements and selected visual inspection are distinct. Owner approval remains pending.
- **Performance** In 720 warmed frame intervals per size, both initial comparisons measured 16.7 ms median and 16.8 ms p95. Aggregate task time rose from the archived 0.72/0.68 s to 1.18/1.08 s. On fresh checkpoint runs, R5 measured 1.21/1.10 s and R5.1 measured 1.22/1.16 s. Repeat desktop p95 was 17.2 → 17.3 ms and phone 17.0 → 17.1 ms. No long tasks or intervals over 34 ms. The first checkpoint timing script missed a path helper. The corrected harness and initial error log are retained.
- **BLOCKED / UNTESTED** The offline sign-in decoration is still blocked. Physical devices, other engines, assistive speech, live services, production security and final media remain unverified. Previous R5 failures are retained below and in the original evidence directory.

## R5 · Original homepage finale verification

Headless Chrome 159.0.8154.108, local Playwright, synthetic identities and intercepted requests. The external `CampusStay-R5` folder holds [the report](http://127.0.0.1:8155/proof/), measurements, scripts and recordings. This record covers the isolated homepage branch only.

| Scope | Result | External evidence |
|---|---|---|
| R1 and R2 | PASS 22/22 and 31/31 | `R1-checks/regression.json`, `tests.json` |
| R2.1 | PASS six focus checks, 457 positions at each of 15 sizes, 114 layout samples, two 136-frame captures, no sampled contrast misses | `focus.json`, `motion.json`, `geometry.json`, `contrast.json` |
| R3 | PASS 28/28 with current inventory, four mixed-inventory filters, eight mobile Back cycles at y2644 | `editorial-r5-results.json`, `typed.json`, `repeat.json` |
| R4.1 | PASS 24/24 with current inventory and loopback access. Five objects × 301 offsets in both directions across 13 sizes, no reverse mismatches, collisions with visible window paths, overlap with type, overflow or seam | `edges-r5.json`, `dense.json` |
| Product and authentication | PASS both existing browser suites and preview smoke test | `browser-flows.log`, `auth-runtime.log`, `preview-check.json` |
| R5 functionality | PASS 42/42 across desktop and phone. Includes loading, guest empty, failed request, retry, missing photo, student wishlist, dashboard routing, owner access, FAQ keyboard order, CTA focus, footer routes, KIT link without location, theme persistence, touch, wheel, resize, Back and Forward, duplicate setup, reduced motion, delayed and failed images, missing libraries and injected guide failure | `finale-tests.json` |
| R5 geometry | PASS 7844 sampled offsets and matching return positions across 13 sizes × two themes. All five tracks reached rest. No positive horizontal overflow or coverage gaps. All footer links fit at the end | `layout.json`, `screenshots.json` |
| BLOCKED | Offline CSP blocks a legacy external decoration during authentication. Guest Help reaches sign-in and signed-in Help loads the request form. Publication rights, approval and hero film remain outstanding | `finale-tests.json`, `R1-checks/regression.json` |
| UNTESTED | Physical hardware, mobile browser chrome changes, other engines, screen-reader speech, production data, hosted security, recovery, final footage and cinematic deployment packaging | Separate release work |

### Failures and adjusted verification

- **FAIL on original counts.** Before any inventory adjustment, the accepted R3 harness with the R4.1 inventory passed 7/28 and R4.1 passed 12/24. See `editorial-r4-results.json` and `edges.json`. Counts of 10 and 8 after a failed story became 15 and 13. The gallery suite still checks all earlier IDs and files, plus the five new IDs and the two permitted responsive file stems. No behavioural assertion was dropped.
- **FAIL during inspection.** Refresh could leave a reduced-size wordmark at the bottom. Replaced implicit start-state capture with explicit endpoints. Short landscape and 320 × 560 originally needed another scroll to see the top footer links. Tightened only short-view spacing. See `layout-before-compact.json` and the final `layout.json`.
- **FAIL with loopback unreachable.** The network sandbox timed out on local WebPs during persisted returns. This could trigger the existing missing-image fallback. See `edges-r5-attempt1.json`, `before-rebind-edges-r5.json`, `sandbox-edges-r5.json` and `restore-test.json`. Avoiding reassignment of unchanged image sources alone did not fix the network restriction. With the isolated server reachable, the identical intercepted history scenarios passed 10/10 in `loopback-history.json` and the full 24-case run passed. Both layouts reported persisted pageshow. The R5 KIT link returned at y11909 and y9593 respectively.
- **FAIL on external decoration.** The first R5 pass was 26/32 and an expanded pass 33/34. See `initial-finale-tests.json` and `second-finale-tests.json`. The new tests now require no homepage errors, assert the auth destination and form or dashboard, and record only the known blocked sign-in image separately. The original application suites remain unchanged.
- **Capture tooling.** A first timeline probe passed a live GSAP object across the test boundary. A boolean readiness check fixed the capture. The first MP4 container clock rounded the focused duration by 0.65 ms. A lossless remux with a 90000-unit clock preserved every frame and passed the original duration assertion. See `initial-walk.log`, `decode-before-remux.log` and `decode.log`.

### Measurements and recordings

The eight standard viewports are 1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844 and 360 × 800. Additional geometry covers 844 × 390, 800 × 360, 1024 × 1024, 900 × 1100 and 320 × 560. At each size and theme we measured offsets from all five trigger ranges, then reversed at the same integer positions. Comparisons include word colours, mask, step offsets, image transforms, brand scale, page height and overflow. Minimum sampled image cover margin was 3.15 CSS px. Minimum computed mission contrast was 6.06 to 1 in light and 9.74 to 1 in dark, rounded down. Checks use rendered colour values and exclude antialiasing. The 221 responsive captures include both themes, reduced views and five extra footer sizes. Visual inspection sampled screenshots and all four timestamped sheets. Automated geometry does not certify every pixel.

| H.264 recording at 30 fps | Decoded frames | Duration | Bottom scroll |
|---|---:|---:|---:|
| CampusStay-R5-1440.mp4 | 1229 | 40.967 s | 13729 |
| CampusStay-R5-390.mp4 | 1229 | 40.967 s | 10989 |
| CampusStay-R5-Full-1440.mp4 | 1477 | 49.233 s | 13729 |
| CampusStay-R5-Full-390.mp4 | 1436 | 47.867 s | 10989 |

The focused captures start at 76.2% of the R4.1 journey, hold the real bottom and reverse at 24.67 s back to the five objects. The full walks include the 3.80 s entrance, hero and all intermediate sections with consent previously saved. The guest fixture shows the actual empty state. The full and focused versions share the same forward browser frames. FFprobe counted frames and FFmpeg decoded every frame. `continuity.json` and `recording-*.json` cover direction, positions, cover margin, layout shifts, mask and brand changes. No mismatched offsets or missing in-view images. Maximum focused mask change per frame was .039621 and .034752, and maximum wordmark scale change .0045 and .0053.

A separate real-time run used 720 requestAnimationFrame intervals per viewport over a forward and reverse trip, with images warmed, outside recording. Median 16.7 ms and p95 16.8 ms on both. Worst 17.6 ms desktop and 17.2 ms phone. No long tasks, layout events or added layout shifts during motion. Desktop had a .000919 prior shift. See `performance.json`. These callback intervals do not establish device frame delivery.

### Reproduction

Use a fresh copy of the review folder, the isolated worktree as current directory, the R0 cached SDK and animation libraries, Chrome, Node with Playwright and Sharp, FFmpeg and FFprobe. The preview must be reachable at 127.0.0.1 port 8155 during history checks. Keep the real runtime excluded. Start the external `start.ps1`. Follow the historical R2.1 capture commands below, using the R5 directory, then run the following external scripts. Check the JSON statuses as some harnesses record individual failures and continue.

```powershell
node supabase/tests/browser-flows.cjs
node supabase/tests/auth-runtime.cjs
foreach ($test in 'R1-checks/regress','checks','focus','check-preview','editorial-r5','typed','repeat','edges-r5','dense','loopback-history','finale-tests','layout','responsive','walk','decode','performance-r5') {
  node "$evidence/$test.cjs"
}
git diff --check
```

## Historical R4.1 · Five-object verification

External evidence in CampusStay-R4.1. The interactive report and side-by-side recordings pair each R4 frame on the left with R4.1 on the right. Local headless Chrome 159 used the R0 library cache, synthetic users, intercepted SDK requests and loopback preview. No production runtime or hosted services.

| Check | Result | Evidence |
|---|---|---|
| R1 and R2 | PASS 22/22 and 31/31 | `R1-checks/regression.json`, `tests.json` |
| R2.1 | PASS six focus checks, 15 sizes × 457 positions, 114 layout checkpoints, two 136-frame opening captures, contrast sampling | `focus.json`, `motion.json`, `geometry.json`, `contrast.json` |
| R3 | PASS 28/28 on the accepted baseline and 28/28 with the R4 trigger inventory on R4.1 | `baseline-r3/editorial-results.json`, `editorial-r4-results.json`. The ten trigger IDs are unchanged. Only lamp and headphones were added to the image allowlist. |
| Filters, history, product and authentication | PASS four mixed filters, eight mobile Back cycles and both intercepted app suites | `typed.json`, `repeat.json`, `browser-flows.log`, `auth-runtime.log`, `preview-check.json` |
| Visual checkpoints | PASS 1,280 animated and 32 reduced views at the eight R4 sizes | `r4-checkpoints.json` and `responsive/`. Six story images with five distinct object IDs. |
| Resilience | PASS 24/24 | `edges.json`. The 20 R4 cases use the new counts. Four extra cases fail one new image at a time on desktop and phone. Delayed loading of all six, missing scripts, resize, orientation, direction changes, repeated cycles, touch, wheel, keyboard, Back, Forward and persisted returns passed. |
| Geometry | PASS 301 offsets in both directions at 13 sizes | `dense.json`. All eight R4 sizes plus 844 × 390, 800 × 360, 1024 × 1024, 900 × 1100 and 320 × 560. |
| FAIL | No outstanding failure in these runs | Initial tests found the backpack approaching the lamp and the phone key approaching the headphones. Revised offsets, height caps and arc directions separate them. |
| BLOCKED | Remote decorative auth artwork excluded by offline policy. Owner art approval and hero film pending. | No release decision. |
| UNTESTED | Physical devices, other engines, screen reader speech, real services and final footage. | Browser timings below reflect this machine. |

The dense pass compares the same rounded scroll offsets, including full transforms, scale, rotation, opacity, bounds, text ranges and surface. Zero reverse mismatches. For opacity above .001, minimum box separation was 4.30 CSS px between objects and 37.97 px from text. No object box touched the visible window paths sampled at one SVG unit with a 1 px margin. Fully composed objects cleared the stage from 45–59%. The earliest measured edge crossing was about 61% during exit. No horizontal overflow or surface seam. Calculated minimum large-text contrast was 4.25 to 1 during the light blend and 8.96 to 1 across dark checkpoints.

Both 25.10 s H.264 recordings contain 753 decoded frames at 30 fps with the return starting at 14.93 s. All 1,506 frame positions matched R4 scroll offsets and passed geometry checks. Inspected selected frames, both 24-frame contact sheets and paired views visually. Stage-relative forward distance includes the part of each exit beyond the edge. The smaller key reaches the highest step over its short exit. See `continuity.json` and `comparison/metrics.json`.

| Object | Distance at 1440 / 390, CSS px | Largest forward step at 1440 / 390, CSS px |
|---|---:|---:|
| Bag | 932 / 603 | 36.4 / 24.7 |
| Book | 798 / 453 | 23.2 / 14.7 |
| Key | 857 / 466 | 70.0 / 33.3 |
| Lamp | 694 / 508 | 17.0 / 13.5 |
| Headphones | 534 / 362 | 17.6 / 15.3 |

The separate real-time probe measured 480 requestAnimationFrame intervals per size after settling. Median 16.7 ms in both phases. Desktop p95 moved from 16.8 to 17.2 ms, phone from 17.1 to 17.0 ms. R4.1 worst intervals were 17.7 and 17.6 ms. Two layouts per size, no long tasks or added layout shifts during travel. These single runs allow normal timing variation and do not predict device frame delivery. See `performance.json`.

Repeat the R4 commands below using the R4.1 directory, with the preview on port 8145. Use `baseline.cjs` and `baseline-r3/editorial.cjs` for the original eight-trigger page, and `editorial-r4.cjs` for the ten-trigger page. Run `compare.cjs` after recording and checkpoint capture with the original CampusStay-R4 folder alongside it.

## Historical R4 · The first unpack

Local Chrome 159.0.8154.59 with intercepted services, synthetic data and loopback preview only. The separate CampusStay-R4 review directory contains the scripts, recordings, raw measurements and interactive `Phase-R4.html`. The real runtime remained excluded.

| Check | Result | External evidence |
|---|---|---|
| R1 | PASS 22/22 | `R1-checks/regression.json` |
| R2 | PASS 31/31 | `tests.json`, including geolocation, role menus, interruption, video failures and missing libraries |
| R2.1 | PASS 6 focus checks, 457 motion positions at each of 15 sizes, 114 layout positions, two 136-frame opening captures, sampled hero contrast | `focus.json`, `motion.json`, `geometry.json`, `contrast.json` |
| Application and auth | PASS | `browser-flows.log`, `auth-runtime.log`, intercepted SDK, callbacks, roles, listings, enquiries and saved stays |
| R3 original suite | PASS 28/28 on accepted R3. FAIL 21/28 on the expanded page at the eight-trigger assertion, 7 passed. | `baseline-r3/editorial-results.json` and `editorial-results.json`. The baseline fixture substituted only the four changed frontend files from be624cf. |
| R3 with the R4 inventory | PASS 28/28 | `editorial-r4-results.json`. The separate copy checks ten triggers, exact IDs, all six original image names and permits only the corresponding story variants. Behaviour assertions retained. The original harness stays unchanged in R3. |
| Category filtering and history | PASS 4/4 mixed filters, 8/8 phone Back cycles at y2644 | `typed.json`, `repeat.json` |
| R4 visual positions | PASS 8 sizes in both themes, both directions | `r4-checkpoints.json`, `responsive/`, width and theme JSON files |
| R4 failure and lifecycle | PASS 20/20 | `edges.json`, including disabled JS, individual missing libraries, failed and delayed images, preference changes, duplicate loads, resize and orientation, wheel and touch, keyboard, Back, Forward and persisted returns |
| Interactive preview | PASS guest, student, location and filtered results | `preview-check.json` |
| BLOCKED | Legacy remote auth decoration under offline policy. Owner publication approval and hero footage outstanding. | Existing sign-in path exercised with synthetic identities. |
| UNTESTED | Real devices, mobile browser bars and safe areas, other engines, spoken screen reader output, production services, release packaging of cinematic assets and final film playback. | No production or deployment testing. |

### Geometry and continuity

Measurements cover 1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844 and 360 × 800. For each viewport and theme, capture 40 positions forward and the same 40 backward, including both trigger ranges in 10% steps, additional exit and blend positions, the settled story and campus search. The 1,280 animated captures compare line and object rectangles, transforms, stage location, colour, opacity, page height, overflow and endpoint surface. Another 32 show the reduced layouts. Reversal compares at identical integer scroll offsets. Inspection of the pictures was sampled.

`dense.json` covers 301 positions at each of those eight and five additional sizes including two short landscapes. Minimum separation between transformed object boxes above .001 opacity and the two text range boxes was 12.18 CSS px or more. No measured pair intersected. Minimum calculated large-text contrast was 4.25 to 1 for the light transition and 8.96 to 1 at the dark checkpoints. These use computed foreground and composite background colours, excluding antialiasing and decorative strokes. No horizontal overflow or end seam was measured. Keyboard focus crossed the decoration directly from Flats to the working chip. Chrome reported persisted pageshow and restored y6015 and y4650 with identical object geometry. Search returned at y7727 and y5986.

The first samples exposed a sibling selector resizing the wrong heading and a brief portrait notebook intersection. The search rule now targets the chip section and the notebook starts lower. A queued Lenis velocity reset could reapply classes during teardown. Stopping before destruction settled that state. On missing media, hidden boxes could look like coincident points. The final fallback reverts the entire story context and the failure test checks the stationary drawing, readable copy, remaining eight triggers and working chip. History checks wait for navigation commit and verify restored content because cached pages can skip load. Wheel tests let smooth travel settle before jumping to an exact position.

### Recording and performance

Both `CampusStay-R4-1440.mp4` and `CampusStay-R4-390.mp4` are controlled browser captures of 753 frames at 30 fps, 25.10 s each. Reverse travel starts at 14.93 s. FFprobe checked H.264 metadata. FFmpeg decoded all frames. `R4-contact-1440.jpg` and `R4-contact-390.jpg` each sample 24 timestamps. The two `recording-*.json` files log all 1,506 positions and `continuity.json` summarizes geometry and pixel changes. No geometry failures or new layout shifts during capture. Stage-relative centre distance during forward travel above .001 opacity includes travel beyond the viewport.

| Width | Bag / book / key distance, CSS px | Peak step by object, px | Minimum type clearance, px |
|---|---|---|---:|
| 1440 | 1113 / 883 / 746 | 30.36 / 21.34 / 17.81 | 21.35 |
| 390 | 601 / 474 / 277 | 18.71 / 13.65 / 7.22 | 74.35 |

`performance.json` separately times 480 real requestAnimationFrame intervals per size in headless Chrome after settling. Median 16.7 ms on both. At 1440 the 95th percentile was 16.8 ms and worst 33.3 ms. At 390 these were 17.1 and 17.6 ms. Two layout events per run, no observed long tasks or additional layout-shift entries during travel. These timings exclude startup. Encoded playback rate and browser callback timing do not establish hardware frame delivery.

### Reproduce externally

Use the R3 prerequisites below, the isolated worktree and a fresh copy of the R4 evidence folder with the R0 SDK and library cache. Run the prior suites with `editorial.cjs` and the separate `editorial-r4.cjs` inventory check. The R4 server uses 127.0.0.1 port 8144. After the opening checks run the following from the worktree. Keep performance measurement separate from capture.

```powershell
node "$evidence/checkpoints.cjs"
node "$evidence/dense.cjs"
node "$evidence/edges.cjs"
node "$evidence/record.cjs"
node "$evidence/continuity.cjs"
node "$evidence/performance.cjs"
git diff --check
```

## Historical R3 editorial verification

**PASS for the local Chrome scope.** All review traffic used offline fixtures or the loopback review server. The SDK tests intercepted every request. No production runtime, remote SQL, real identity, deployment or hosted Supabase call.

| Check | Result and evidence in the external R3 folder |
|---|---|
| R1 | PASS 22/22 in `R1-checks/regression.json`. Includes consent, menu, user links, FAQ, theme, location permission and stale location, wishlist, detail and retry. |
| R2 | PASS 31/31 in `tests.json`. First entry, return, skip, resizing, interruption, authentication menus, geolocation, missing libraries, synthetic film and decoder failures. |
| R2.1 | PASS 6/6 focus cases. `motion.json` covers 457 positions at each of 15 sizes, 3.80 s total. `geometry.json` includes eight sizes, 114 opening checkpoints and two 136-frame opening captures. `contrast.json` reports no below-threshold sampled hero pixels. |
| Intercepted application suites | PASS `browser-flows.log` and `auth-runtime.log`. The cached SDK and synthetic identities exercise routing, callback, onboarding, inventory and account logic. |
| Local preview | PASS `preview-check.json`. Guest, student and location-filtered listings with no external requests or page errors observed. |
| R3 | PASS 28/28 in `editorial-results.json`. Eight layout and motion cases, twelve category/input combinations, six fallback cases, one lifecycle and resize case and one wheel/reversal case. |
| Additional category checks | PASS 4/4 in `typed.json`. Each route filtered a mixed fixture to its single matching type and excluded the distant and pending controls. `repeat.json` records eight additional Hostels touch and Back cycles at y2644. |
| FAIL | No outstanding failure in these runs. The fixes below describe the earlier failures. |
| BLOCKED | The offline policy blocks the legacy remote auth decoration. Guest form navigation passed. The final film and publication review remain outstanding. |
| NOT TESTED | Physical touch hardware, browser chrome changes on a real phone, other engines, actual screen-reader speech, real users or networks, hosted security, final video performance, production release and the separate historical backend issues. |

### Reversal and layout

At 1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844 and 360 × 800, the suite sampled 0 through 100% every 10% for hero exit, illumination, frame, title and gallery. The gallery interval ran from first image entry to last image exit. The same offsets were checked in reverse. Each `samples-WIDTH.json` retains forward measurements. The suite compared colour, crop, focus point, scale, title and gallery transforms and panel positions on return. It checked coverage, document width, stable line positions and height, three authored lines and one accessible paragraph. No new layout-shift entry was observed during these scroll passes after initial settling.

| Viewport | Calculated visible dimensions from sampled mask | Scroll offsets for illumination / expansion / title |
|---|---|---|
| 1440 × 900 | 921.6 × 576.72 → 1440 × 801 | 288–1043 / 656–1484 / 1630–2062 |
| 390 × 844 | 304.2 × 351 → 390 × 487.5 | 228–663 / 265–906 / 832–1237 |

Offsets are CSS pixels for the settled fixture with privacy preferences already saved. The first-visit consent path runs separately. Each of Rooms, PGs, Hostels and Flats was exercised with mouse, keyboard and touch, including preview, visible keyboard outline, filter, Back position and Forward navigation. All twelve final scroll offsets matched on Back. The isolated preview's default inventory has one nearby Room for the student. Other types may return an empty state there.

Earlier runs caught overscan widening the document by 109 px at 1366 and 31 px at 390, late words starting bright after a jump, muted colour surviving a live preference change, and an intermittent 25 px Back offset on phone. The final implementation clips the figure, initializes every word, clears inline colours on teardown and excludes the gallery track from scroll anchoring. The first-run logs are retained separately.

### Visual and performance evidence

`CampusStay-R3-1440.mp4` contains 743 frames over 24.77 s with the return beginning around 14.67 s. `CampusStay-R3-390.mp4` contains 763 over 25.43 s with return around 15.07 s. Both start with the already completed hero. These are 30 fps encodings of browser frames at controlled scroll positions. Numeric checks covered all 1,506 positions for image coverage, overflow, progress direction and intro state. FFmpeg decoded both outputs for frame counts and pixel variation. Visual inspection was sampled. The `contact-*` overview and `progress-a-*` and `progress-b-*` sheets show timestamps from the nearest recorded frames. In these sheets gallery 100% means Flats fully presented, before the return. `responsive/` holds ten screenshots per size. The loopback preview uses port 8133.

A separate headless Chrome 159.0.8154.59 run advanced and reversed scroll over 300 animation-frame intervals per size after settling. `performance.json` records a median interval of 16.7 ms on both, 95th percentile 16.9 ms at 1440 × 900 and 17.2 ms at 390 × 844. The browser reported one layout and zero layouts respectively during these passes. No long tasks or added layout-shift entries were observed during those intervals. This synthetic local probe excludes navigation startup and cannot predict physical-device frame delivery.

### Repeat locally

Use the isolated worktree as current directory and a fresh copy of the external evidence harness. Set `$evidence` to that copy and retain the R0 library cache location in both preview helpers. Use the Chrome, Node, Playwright, Sharp and cached SDK setup below, with FFmpeg and FFprobe available. Start `node "$evidence/preview.cjs"` separately for the loopback check. The harnesses, output files and fixture-only dependencies remain external as in R1 and R2.

```powershell
node "$evidence/R1-checks/regress.cjs"
node "$evidence/checks.cjs"
node "$evidence/focus.cjs"
node "$evidence/sample.cjs" after
node "$evidence/motion-test.cjs"
node "$evidence/frames.cjs" all
node "$evidence/contrast.cjs"
node "$evidence/frames.cjs" film
foreach ($width in 1440,390) {
  ffmpeg -framerate 30 -i "$evidence/play-$width/%03d.jpg" -an -c:v libx264 -preset fast -crf 19 -pix_fmt yuv420p -movflags +faststart "$evidence/CampusStay-R2.1-$width.mp4"
}
node "$evidence/analyze.cjs"
node "$evidence/check-preview.cjs"
node supabase/tests/browser-flows.cjs
node supabase/tests/auth-runtime.cjs
node "$evidence/editorial.cjs"
node "$evidence/typed.cjs"
node "$evidence/repeat.cjs"
node "$evidence/responsive.cjs"
node "$evidence/film.cjs"
node "$evidence/sheets.cjs"
node "$evidence/perf.cjs"
git diff --check
```

## Historical R2.1 opening verification

The R2.1 evidence directory is separate from the original R2 captures. Chrome used the same synthetic requests and local dependencies. The measurements below compare the verified R2 files with the refined timeline.

| Measurement | 1440 × 900, R2 → R2.1 | 390 × 844, R2 → R2.1 |
|---|---|---|
| Peak wordmark centre step, 1.0–2.5 s | 74.43 → 25.02 px | 41.19 → 13.85 px |
| Peak aperture width step, 2.5–3.0 s | 9.97 → 3.86 percentage points | 5.68 → 2.20 percentage points |
| Peak top radius step, 2.5–3.0 s | 25.55 → 9.88 px | 15.29 → 5.92 px |
| Overall peak width step, both mask stages | 9.97 → 3.86 percentage points | 7.97 → 4.46 percentage points |
| Search dimensions, rounded CSS px | 562 × 69 → 590 × 74 | 349 × 56 → 349 × 56 |

Steps compare successive samples 1/30 s apart. Width is measured as a share of the stage. The largest portrait width step occurs in the earlier doorway reveal. At 1.65 s the name had covered about 43% of its centre-to-navbar distance on both screens, up from 9%. The 3.80 s duration and 3.36 s unlock remain unchanged.

- `sample.cjs` and `motion-test.cjs` checked 457 positions per viewport in 15 sizes at 1/120 s intervals. The finer sampling found brief bounding-box intersections in R2 between recorded frames. R2.1 maintained positive separation, full opacity during travel, the original logo elements and stable resting positions. The aperture expanded without reversing. Portrait left and right insets matched and the media box followed the same path as R2. Search geometry matched R2 through 74rem.
- `focus.cjs` passed six cases. Wait on Skip intro through the fade on desktop and phone, then check the enabled search input. Repeat on desktop with Tab, Enter, Escape and Shift+Tab. At 3.34 s the lower actions must stay hidden behind keyboard focus. After the transfer they must return.
- Repeated the 31 R2 cases, 22 R1 cases, both isolated browser suites, the loopback check, the eight-size layout and contrast checks and both 136-frame captures. All passed. The R2.1 preview uses port 8123. Compare the paired videos with R2 on the left. The frame sheets put R2 above R2.1.
- Timeline sampling verifies geometry. Sustained device frame rate remains unmeasured. Physical devices, assistive technology, other engines and the final licensed footage still need validation.

## Historical R2 opening verification

**MOTION COMPLETE / FINAL MEDIA PENDING.** Headless Chrome, synthetic profiles, local SDK fixtures and intercepted requests. Evidence stays in R2 beside the R0 and R1 evidence, outside the branch. Use a new output folder for repeat runs to preserve signed-off captures.

## Executed

| Check | Outcome |
|---|---|
| `checks.cjs` | PASS 31/31. First entry and return, focus and skip, refresh during entrance, anchors and history, desktop resize, phone orientation, guest/student/approved owner, both location responses, absent libraries and poster, scroll interruption, rapid changes and reversal. |
| Responsive media within those 31 cases | PASS. Only one crop active, deferred mount, delayed request, alternate MP4 after bad WebM, both corrupt, decoder error, gesture retry, keyboard and touch playback, hidden and offscreen pause, manual pause retention, data saver, live preference change, session teardown and 12 s stall. Synthetic inputs only. |
| `R1-checks/regress.cjs` | PASS 22/22 using the unchanged R1 scenario script in a separate folder. Only its preview helper’s library cache path changed. Includes role links, wishlist, detail, FAQ, consent, theme, focus, search, navigation, missing assets and retry. The offline policy still blocks a legacy auth decoration. |
| `node supabase/tests/browser-flows.cjs` | PASS. Synthetic product flows, onboarding, identity, permissions routing, inventory and communication. |
| `node supabase/tests/auth-runtime.cjs` | PASS. Cached SDK with interception, role redirects, callback errors, restoration and subdirectory checks. |
| `check-preview.cjs` | PASS. Loopback review, guest, student and simulated location-filtered results. No external requests or page errors observed in these paths. |
| `frames.cjs all` and `analyze.cjs` | PASS. 114 requested and additional layout samples across eight sizes. No detected horizontal overflow, clipped brand boxes, colliding icon and wordmark or contracting aperture. |
| `frames.cjs film` | Two deterministic 30 fps timeline recordings, each 136 frames at 1440 × 900 and 390 × 844 respectively. These include the 3.80 s entrance and a hold through 4.50 s. They do not measure realtime device frame rate. |

## Visual evidence

Screenshots cover 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 430×932, 390×844 and 360×800. The 24-frame desktop and phone sheets include 0, 0.35, 0.75, 1.20, 1.65, 2.10, 2.50, 3.00, 3.20, 3.80 and 4.50 s. The browser timeline was paused and sought for captures. The running intro was exercised separately. Frame inspection was sampled. Geometry was checked at every recording step. A synthetic bright signal tested the poster handoff independently of the recordings.

The review caught a startup resize that dismissed the phone scene, asymmetric radius interpolation caused by CSS shorthand, early keyboard and form interaction with inert content, and exhausted media candidates that left a player alive. The final runs include the fixes. A reserved scrollbar gutter on the listings page left 10 px less content than viewport. A direct sideways scroll probe stayed at zero. The width check now flags positive overflow.

`contrast.cjs` sampled fully rendered text and icon areas against a background-only capture. The lowest supporting text sample at 1024 px improved from 4.38 to 5.32 after strengthening its scrim. Native input and button dimensions were also checked. This is a targeted visual test. Screen readers, other browser engines, device safe-area hardware, real networks and actual production footage need independent review.

## Reproduction

Set `$evidence` to the R2 evidence directory. Use the existing R1 Node, Chrome and cached SDK setup below, with the isolated worktree as current directory. The test player expects the local synthetic `test.webm` and `test.mp4`. The loopback preview is started separately via `node "$evidence/preview.cjs"`.

```powershell
node "$evidence/R1-checks/regress.cjs"
node "$evidence/checks.cjs"
node "$evidence/check-preview.cjs"
node "$evidence/frames.cjs" all
node "$evidence/frames.cjs" film
node "$evidence/contrast.cjs"
node "$evidence/analyze.cjs"
node supabase/tests/browser-flows.cjs
node supabase/tests/auth-runtime.cjs
git diff --check
```

## Historical R1 regression record

Headless Chrome and Playwright, local synthetic/intercepted data only. The external R1 evidence directory beside the Phase R0 audit includes `preview.cjs`, `capture.cjs`, `regress.cjs`, `check-preview.cjs`, the report, JSON and logs. Commands assume the isolated worktree as the current directory, the bundled Node dependencies on NODE_PATH, an installed Chrome, and `$audit` set to that local audit folder. Use the R0 SDK cache with the original integrity pin. Never use a production runtime.

```powershell
$evidence = Join-Path $audit R1
$env:CHROME_BINARY = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$env:SUPABASE_BROWSER_SDK = Join-Path $audit sdk.js
node supabase/tests/browser-flows.cjs
node supabase/tests/auth-runtime.cjs
node "$evidence/capture.cjs"
node "$evidence/regress.cjs"
git diff --check
```

The browser harness serves the branch fixture and a synthetic configuration in memory. The existing auth-runtime suite also exercises the cached real SDK with intercepted requests. Start the local review with `node "$evidence/preview.cjs"` and use `http://127.0.0.1:8118/review.html`. `node "$evidence/check-preview.cjs"` exercises that server. Do not overwrite the original baseline evidence with the redesigned page.

## Reproductions

| Observation on the approved SHA | R1 result |
|---|---|
| 390 and 360 open widths became 562 and 518. Hamburger right edges were 439 and 403. Closing by link retained expanded state. | PASS. Open and closed widths equal the viewport. Right edges now 369 and 340. Focus, Escape, second activation and link selection checked. |
| First touch navigated in normal motion. In reduced mode the first tap stayed on the page. | PASS. Touch previews and a second activation opens listings. Mouse, keyboard and modified activation retain native links. |
| Six word wrappers on four initial words, two nested. The last three words were skipped by the splitter but present as text. The exit overlay was display none during its opacity tween. | PASS. Native heading and links. No wrappers, veil or competing navbar handlers on index. |
| With reduced motion, triggers were zero but CSS drift, pulses and gradient effects continued. | PASS. Zero running animations, triggers and smooth scrolling at 1366 and 390. Preference changes, duplicate setup, resize, orientation and pagehide/pageshow exercised. |
| No count targets or timed showcase on this SHA. | NOT TESTED for main-only behaviour. No replacement built. |

## Results and coverage

- PASS at 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 430×932, 390×844 and 360×800. Each initial stage matches viewport height. No unexpected console or network errors on homepage captures. Mobile browser metrics were emulated.
- PASS for 22 focused scenarios including invalid input, allow/deny and stale origin, guest auth entry, student wishlist/detail, approved owner menu, focus return, theme, consent, FAQ, all category routes, back/forward, missing libraries/fonts/images, null film, deliberately unreachable WebM and MP4, listing failure and retry. The film failure uses a disposable video in the test only. No real video or playback was evaluated.
- PASS for both existing suites. Synthetic radius and type filtering, signed-in routing, onboarding, admin decisions, preference choices, draft save/resume, photo failure and retry, ratings display, enquiries, saved stays, callback and error handling. The isolated review server also passed guest, student and location-filtered listing checks.
- BLOCKED for a legacy remote decorative image on auth.html under the offline policy. Its exact request is recorded separately. The sign-in form remained available. All intentional failures remain identified in the logs.
- NOT TESTED for real devices, full browser and assistive technology coverage, account deletion, analytics export, all legacy multi-page editor steps, map tiles, live approval or payment. No hosted service, provider or security boundary is certified.
- R0 recorded a separate main backend FAIL for the directory test invocation, missing Express and database adapter syntax. R1 did not rerun or repair the backend.
