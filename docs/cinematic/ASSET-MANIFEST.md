# Media ownership and replacement

**R5.1** reuses all four guide icons, the fonts and the media inventory from R5. The artwork and registry match the external R5 checkpoint byte for byte. Synthetic listing images exist only in the offline test harness. Owner approval and replacement requirements below still apply.

The private catalogue in `js/cinematic/media.js` is the authority for editorial media. `CampusMedia` exposes image binding, film metadata, video preparation and a session-scoped player. Homepage DOM uses `data-film`, `data-editorial-image`, `data-story-image`, `data-finale-image` and `data-category` identifiers. Motion code contains no media paths. Photos used in property results continue to come from the existing listing and signed Storage path. Never fill a missing listing image with an illustration.

## Active assets

All paths below are relative to `assets/cinematic/`. The study and four category interiors are original AI-generated development illustrations created in the built-in imagegen mode. No reference images, proprietary media or owner uploads were supplied. Local WebP encoding used quality 86. The four separate assets were extracted from the original four-image sheet. The illustration notice is next to the category introduction. Confirm usage rights and owner approval before public use.

| ID | File | Intrinsic size | Bytes | Display |
|---|---|---|---:|---|
| study | posters/study.webp | 1672 × 941 | 183510 | Eager, high priority, 63% 50% focal position |
| study, portrait through 48rem | posters/study-compact.webp | 704 × 941 | 130200 | Eager, high priority, 60% 50% |
| editorial-01 | editorial/daylight.webp | 1672 × 941 | 205606 | Lazy, low priority, ends at 52% 54% |
| editorial-01, portrait through 48rem | editorial/daylight-compact.webp | 864 × 941 | 120398 | Lazy, low priority, ends at 48% 50% |
| room | categories/room.webp | 619 × 619 | 71888 | Lazy, centred |
| pg | categories/pg.webp | 619 × 619 | 80034 | Lazy, centred |
| hostel | categories/hostel.webp | 619 × 619 | 69060 | Lazy, centred |
| flat | categories/flat.webp | 619 × 619 | 95526 | Lazy, centred |

The decorative hero has empty alt text. Category descriptions identify the work as illustration. If a photo fails the independent frame and text remain. The hero uses an olive fallback. The brand and small control icons are original inline SVGs in `index.html`. Any future icon set can occupy `icons/`. The main-only sunset is excluded pending source and rights confirmation.

## R5 · Morning light and neighbourhood

The built-in OpenAI image generator made two original masters from text alone on 20 December 2026. Both are **AI-generated development illustrations**. The reading room is an imagined shared space with an open paperback on a green armchair, not a listing. The bicycle lane is an impression of residential Kolhapur. It does not depict a documented street, a campus building or an offered address. No people, reference artwork, rental photographs, map tiles or institutional branding were supplied. The external review directory contains the exact prompts in `prompts.json`, master identifiers and output hashes in `assets.json` and Sharp export settings in `export.cjs`.

| ID | WebP under assets/cinematic/editorial/ | Intrinsic pixels | Bytes | Focal point |
|---|---|---|---:|---|
| reading | reading.webp | 1672 × 941 | 245652 | 49% 52% |
| reading | reading-compact.webp | 824 × 941 | 131244 | 50% 51% |
| lane | lane.webp | 1040 × 1300 | 379870 | 50% 64% |
| lane | lane-compact.webp | 680 × 850 | 194642 | 44% 68% |

Sharp exports the full reading room and a crop from x409, y0 at quality 85. The 1122 × 1402 lane master scales to two widths at quality 80. Stable wide and compact pairs cost 625522 and 325886 bytes respectively. The four original single-stroke drawings in `#how` are inline vector artwork. The footer reuses the CampusStay arch with an optically lighter stroke and the existing licensed Instrument Serif faces. Neither requires another request.

**Before publication** obtain owner approval for the new images, captions, illustrations, brand rendering and copy, confirm usage rights and keep evidence of any licences and releases. No stock licence or endorsement is implied. To replace, keep `data-finale-image="reading"` and `"lane"`, update the two catalogue entries with the actual filenames, pixel dimensions, focal percentages, alt descriptions, origin and rights. The compact query is portrait at up to 48rem. Both variants are lazy and low priority. Keep the book near the centre and the bicycle below the arch or retune the focal points. Test coverage in landscape, portrait, both scroll directions and reduced motion. Reserve the CSS frame and retain accurate caption and alternative text. Never substitute these for unavailable inventory photos. Final hero footage remains pending.

## R4.1 · Two additional objects

Two original text-to-image requests to the built-in OpenAI image generator on 19 December 2026 produced unbranded transparent 1086 × 1448 PNG masters. No input photographs, reference artwork or commercial branding. The olive enamel study lamp is unlit, with reflected light on the brass arm. The headphones have leather cushions, a textile panel and brass yokes. Both use the same upper-left light direction as the three retained R4 cutouts. These are **AI-generated development illustrations**. No third-party stock licence was supplied. Publication rights and owner approval remain pending.

| ID | File relative to assets/cinematic/ | Pixels | Bytes |
|---|---|---|---:|
| lamp | objects/lamp.webp | 600 × 800 | 68646 |
| lamp | objects/lamp-compact.webp | 320 × 427 | 26340 |
| headphones | objects/headphones.webp | 440 × 587 | 61020 |
| headphones | objects/headphones-compact.webp | 260 × 347 | 25408 |

Sharp used quality 86, alpha quality 95 and proportional scaling. All four alpha ranges span 0–255. The two additions cost 129666 bytes wide or 51748 bytes compact. Including the R4 desk and all five objects the sets total 814570 and 296512 bytes respectively. The eight existing R4 exports are unchanged. The external R4.1 folder contains the new prompts, master identifiers and measurements in `prompts.json` and `assets.json`.

Keep the IDs and replace the paired WebPs or change the stem and dimensions in the `story` entries in `js/cinematic/media.js`. Preserve transparent margins, 3:4 proportions, empty decorative alt text and the existing portrait query. Update credits and usage permissions, then rerun both motion and reduced-layout checks, including the window outline. The hero and film status are unchanged.

## R4 · The first unpack

All eight local WebPs below are **AI-generated development illustrations**. On 19 December 2026 the built-in OpenAI image generator produced four independent PNG masters from text alone. The scene depicts an imagined student desk in window light. The cutouts are a canvas daypack, a clothbound notebook and a brass key with a leather arch fob. These are decorative objects and an editorial scene, never an available property or an owner endorsement. No reference frames, stock or third-party artwork went into the prompts. No third-party photo licence or model release was supplied. Publication rights and the owner's image and copy approval remain **pending**. The external review folder contains the prompt set in `prompts.json` and master names and export measurements in `assets.json`.

| Registry ID | File relative to assets/cinematic/ | Pixels | Bytes |
|---|---|---|---:|
| unpack | editorial/unpack.webp | 1122 × 1402 | 192690 |
| unpack | editorial/unpack-compact.webp | 720 × 900 | 100278 |
| bag | objects/bag.webp | 880 × 1173 | 282138 |
| bag | objects/bag-compact.webp | 480 × 640 | 78228 |
| book | objects/book.webp | 640 × 853 | 143560 |
| book | objects/book-compact.webp | 360 × 480 | 39652 |
| key | objects/key.webp | 520 × 607 | 66516 |
| key | objects/key-compact.webp | 300 × 350 | 26606 |

Sharp resized each master proportionally with no enlargement and encoded WebP at quality 86, alpha quality 95. The six cutout exports retain alpha from 0 to 255. The wide set is 684904 bytes and the portrait set through 48rem is 244764 bytes. Each image is lazy, low priority and selected by the shared registry. The desk uses a 50% 70% focal point. The original inline window illustration in `index.html` uses a 520 × 650 viewBox and ships with the markup. It needs design sign-off with the other art.

Keep the `data-story-image` IDs stable. In `js/cinematic/media.js` the story helper takes a file stem, wide and compact dimension tuples, optional focal positions and alt text. Provide matching `.webp` and `-compact.webp` files. Preserve the transparent margins, lighting from upper left and similar aspect ratios, then retest object clearance through the entire journey. Update provenance and rights here and in the registry. Keep the visible illustration notice until the replacement and its description are approved. For the vector, edit the inline paths and retain the decorative accessibility treatment. R1 posters and the empty film sources stay unchanged.

## R3 bedroom provenance

Both WebPs come from one original image generated for this phase with the built-in OpenAI image generator on 18 December 2026. The prompt described a modest student bedroom in Kolhapur, window light, a rust coverlet and a desk. No input images, people, existing listing, branded artwork or reference-site assets were used. The original PNG remains outside the served files. Sharp encoded the full image at quality 86 and the 864 × 941 crop starting at x446, y0 at quality 85. Together they occupy 326004 bytes on disk. Only the selected variant loads at a stable viewport.

- `daylight.webp` SHA-256 `807a2692f68743bbde6ed86945b9965aa35b208b1a507117fe33f217136c022f`
- `daylight-compact.webp` SHA-256 `1869c6b6eef0b1c2ea5a13c0cc1adb4188fb1440dea77f9d9c19cca6a4c4aa00`

Status is illustrative development use. No third-party photo licence was acquired. Confirm publication rights and obtain owner approval or substitute authorized photography before public use. The R1 category files are reused unchanged. Their 619 px source width can soften on large or high-density displays. The R3 picture and the four galleries never populate property results. The failed bedroom retains its height and an olive field with a wordmark.

To replace the room, edit only `editorial-01` in the catalogue and supply the files, dimensions, credit, alt and two-number percentage position for each crop. The binding offsets that endpoint by −5 and +9 percentage points at the narrowest mask. Check both ends in landscape and portrait. The animation has no file paths.

## Replacing media

1. Check permission, credit, releases, privacy, intended use, crop and dimensions. Retain a source record with each entry. Keep masters outside the served tree.
2. Export files under the relevant subfolder. Use `hero/`, `gallery/`, `editorial/` or `objects/` when actual files are available. Empty slots carry pending rights and make no requests.
3. Keep the ID. Supply `credit.origin`, `credit.rights`, `alt`, `priority` and a desktop variant. Each image variant stores `file`, `width`, `height` and `position` with a percentage focal point. Add a mobile variant for an art-directed crop. The compact media query updates the binding on viewport changes. Check text contrast over each new crop.
4. Keep the `opening` ID. Its `poster` points to `study`. For each breakpoint provide `webm` and `mp4` relative paths, numeric `width` and `height`, `fit` and a percentage `position`. Set `loop` on the entry. Add the creator, source, rights scope and release record to `credit`. Keep every unavailable candidate null. Check the poster crop against the first decoded frame. No GSAP edits are required.
5. Test offline, missing files, slow loading, variant changes, reduced motion and keyboard order. Never put access credentials or signed URLs in this catalogue.

## R2 film delivery · PENDING

No CampusStay-specific moving footage was supplied or generated. The preview retains the R1 original development illustrations. No frame from the reference, listing photo or signed object was used as a film. The local recordings document the browser animation. Synthetic white-frame decoder samples with a small tan square exist only in the external test directory.

The hero selects `data-film="opening"`. `film(id)` resolves only the current profile. After the one-shot entrance or skip, `mount` creates a muted inline player only when a source is assigned. No requests are made for empty slots, reduced motion, a data-saving connection or 2G. The independent poster remains beneath the player. Playback controls appear on successful playback or when a manual gesture can retry autoplay. A decoded frame callback starts the 600 ms opacity handoff. Older browsers use the playing event and current data readiness. Waiting restores the poster. The player releases exhausted sources, decoder failures or a sustained 12 s stall. Hidden tabs and offscreen stages pause. Manual pause persists when the viewport changes. Switching profiles disposes the previous sources before loading replacements. A missing poster falls back to the olive field and real controls.

Suggested shot list for production starts with a backpack arriving near campus, tracks through a modest room doorway to daylight on a desk, then cuts to a shared study area and evening lamp. Secure permission for subjects and interiors. Encode two matched silent crops and confirm actual text contrast through every shot. Only publish after media and release review.

## Font records

Fontsource v5 Latin WOFF2 downloads via jsDelivr, copied without edits. The local license notices cover the exact shipped families under SIL Open Font License 1.1. Keep both notices with redistribution.

| Family | Files in fonts/ | Source |
|---|---|---|
| Instrument Serif, 2022 project authors | `instrument-serif-latin-400-normal.woff2`, `instrument-serif-latin-400-italic.woff2`, `instrument-serif-LICENSE.txt` | [Fontsource package](https://cdn.jsdelivr.net/npm/@fontsource/instrument-serif@5/) |
| DM Sans, 2014 project authors | `dm-sans-latin-wght-normal.woff2`, `dm-sans-LICENSE.txt` | [Fontsource variable package](https://cdn.jsdelivr.net/npm/@fontsource-variable/dm-sans@5/) |

The external proof also compared Cormorant Garamond 500 under its own OFL notice. That family is absent from the app. The existing Pages packager omits the new asset tree. A future, separately approved release needs explicit package verification.
