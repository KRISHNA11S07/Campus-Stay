# R3 editorial verification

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
