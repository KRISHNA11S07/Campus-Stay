# R1 regression record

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
