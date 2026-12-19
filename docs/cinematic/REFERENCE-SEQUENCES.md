# Cinematic sequence register

Source is Phase R0 section 6, including the recording and live reference observations. Ranges are approximate recording offsets in seconds. They describe the observed path through the page. Future timing must respond to the viewer. Use original CampusStay stories and approved media throughout.

| ID | Reference event | Observed seconds | CampusStay implementation or dependency | Status |
|---|---|---|---|---|
| 01 | Dark opening | 0.00–0.80 | First-paint field and immediate skip | Complete |
| 02 | Centered brand reveal | 0.80–1.60, hold through 2.00 | Measured sunrise symbol and intact Instrument Serif name | Complete |
| 03 | Horizontal separation | 2.00–3.20 | Original stacked-to-navbar movement replaces the reference split | Complete |
| 04 | Rounded video reveal | 3.60–4.80 | Arched mask on poster with independent media scale | Complete |
| 05 | Full-screen film | 4.60–11.40, exit by 12.60 | Full-viewport hero, navigation, playback controls and reversible exit. Final film unavailable | MOTION COMPLETE / FINAL MEDIA PENDING |
| 06 | First illuminated statement | 11.40–14.40 | Nine readable words across three lines, reversible colour progression | Implemented · R3 |
| 07 | First photographic expansion | 13.80–17.80 | Daylight bedroom, expanding mask and responsive crop, development illustration | Implemented · R3 |
| 08 | Editorial gallery heading | 16.80–20.50 | Find your kind of home, rising title with static guide | Implemented · R3 |
| 09 | Asymmetrical grid | 18.00–36.50 | Four linked categories, alternate crops, native touch previews and one-column adaptation | Implemented · R3 |
| 10 | Founder introduction | 36.00–40.50 | The first unpack, student story and illustrated desk. Owner approval pending | Implemented · R4 |
| 11 | Floating objects and depth | 41.00–45.30 | Five independently moving objects around a sunrise window, including lamp and headphones | Refined · R4.1 |
| 12 | Dark-to-light transition | 45.10–46.53 | Reversible ink to paper or olive to ink, matched to campus search | Implemented · R4 |
| 13 | Mission statement | 46.10–48.60 | Approved positioning and claims | Pending |
| 14 | Second expanding photograph | 47.90–50.60 | Second independent crop | Pending |
| 15 | Principles | 50.40–54.40 | Substantiated service commitments | Pending |
| 16 | Reviews and location | 54.00–62.60 | Genuine permitted reviews and public location boundaries | Pending |
| 17 | Oversized footer | 61.50–68.53 | Functional links, focus order and final wordmark | Pending |

## R4.1 · Owner refinement

Only 11 changed. The five-object arrangement preserves the R4 window and the handoff at 12. The owner requested additional depth after reviewing both recordings. The comparison captures use the same positions and timing as R4. The paths still respond to normalized scroll progress. No changes to 13–17.

## R4 · Reading the reference

Reviewed the R0 audit and R3 contact sheet, then sampled the original 30 fps recording in memory from 35.50 to 46.85 seconds at 11-frame spacing. These are observations of one scroll through the site. No reference frames or site assets ship with CampusStay.

| Observed | CampusStay interpretation |
|---|---|
| Around 36–40.5 s a large left introduction leads a tall right portrait. Smaller lines rise beneath the heading as the gallery clears. | Keep the ink uninterrupted. Use a student's first unpacking as the subject, an arched desk and offset copy. |
| Around 41–45.3 s small dim objects grow at different rates around a held line. Larger silhouettes leave through different edges. A thin window grows behind the last objects. R0 saw a stable heading top around 310px at two offsets and the composition return near y9562. | Stage the bag nearest and key farthest. Preserve space for both lines throughout. Use normalized scroll distance in either direction. |
| The R0 crop median rises from 16 at 46.00 s to 95 at 46.20, 182 at 46.33 and 240 at 46.53. The reference briefly empties and the next typography comes in. | Retain the words and drawing during the blend. Release them into the existing search surface, with a separate dark treatment. |

The recording alone does not establish reverse easing. The earlier live observations informed the direction change. CampusStay reversal was verified separately with matched offsets. Only 10–12 changed status in R4.

## R3 · Reading the reference

The original local screen recording was sampled in memory at one-second spacing over 11–35 s. The existing R0 luma series and live geometry supply the measurements below. R0 places the end of 09 around 36.50 s. We retained that boundary. No reference assets were copied. Only 06–09 changed status.

| Sequence | Measured or recorded in R0 | Visual estimates and interpretation |
|---|---|---|
| Illumination | At 30 fps frames 342–432 correspond to 11.40–14.40 s. Median crop luma falls from 171 at frame 330 to 16 at 360. Live return from y1080 to roughly y720 dimmed later words. | The outgoing hero overlaps the rising dark field through about 12.60 s. Staggered oversize lines keep their scale while brightness travels across them. The precise easing is unknown. |
| Expansion | Frames 414–534. Live wrapper about 887 × 505 at y1080, 1265 × 720 at y1620, then 887 × 505 on return. | The centre crop moves more slowly than its widening edges. Strong top rounding straightens gradually. The phone region appeared square. |
| Heading | Frames 504–615 overlap the previous image and the first pair. | The photograph clears a broad gap. Small left detail balances a right-aligned heading that appears to rise slightly. Reverse timing was unconfirmed. |
| Gallery | R0 spans frames 540–1095. First pair about 578 × 671 and 578 × 448, phone images roughly 351 px wide. Nine reference links. | Uneven portrait and landscape pairs share a gutter. Modest inner movement, captions below, a short hover preview and pauses between scroll bursts give the images room. Reverse restored the arrangement. |

The recorded speed includes user pauses. CampusStay maps distance to progress and uses original serif typography, four genuine routes and independent illustrations. See [the motion settings](MOTION-ARCHITECTURE.md) and [checks](REGRESSION-TESTS.md).
