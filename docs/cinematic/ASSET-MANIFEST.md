# Media ownership and replacement

The private catalogue in `js/cinematic/media.js` is the authority for editorial media. `CampusMedia` exposes only image binding, film metadata and optional video preparation. Homepage DOM uses `data-media` or existing `data-category` identifiers. Motion code contains no media paths. Photos used in property results continue to come from the existing listing and signed Storage path. Never fill a missing listing image with an illustration.

## Active assets

All paths below are relative to `assets/cinematic/`. The study and four category interiors are original AI-generated development illustrations created in the built-in imagegen mode. No reference images, proprietary media or owner uploads were supplied. Local WebP encoding used quality 86. The four separate assets were extracted from the original four-image sheet. The illustration notice is next to the category introduction. Confirm usage rights and owner approval before public use.

| ID | File | Intrinsic size | Bytes | Display |
|---|---|---|---:|---|
| study | posters/study.webp | 1672 × 941 | 183510 | Eager, high priority, 63% 50% focal position |
| study, portrait through 48rem | posters/study-compact.webp | 704 × 941 | 130200 | Eager, high priority, 60% 50% |
| room | categories/room.webp | 619 × 619 | 71888 | Lazy, centred |
| pg | categories/pg.webp | 619 × 619 | 80034 | Lazy, centred |
| hostel | categories/hostel.webp | 619 × 619 | 69060 | Lazy, centred |
| flat | categories/flat.webp | 619 × 619 | 95526 | Lazy, centred |

The decorative hero has empty alt text. Category descriptions identify the work as illustration. If a photo fails the independent frame and text remain. The hero uses an olive fallback. The brand and small control icons are original inline SVGs in `index.html`. Any future icon set can occupy `icons/`. The main-only sunset is excluded pending source and rights confirmation.

## Replacing media

1. Check permission, credit, releases, privacy, intended use, crop and dimensions. Retain a source record with each entry. Keep masters outside the served tree.
2. Export files under the relevant subfolder. Use `hero/`, `gallery/`, `editorial/` or `objects/` when actual files are available. Empty slots carry pending rights and make no requests.
3. Keep the ID. Supply `credit.origin`, `credit.rights`, `alt`, `priority` and a desktop variant. Each image variant stores `file`, `width`, `height` and `position` with a percentage focal point. Add a mobile variant for an art-directed crop. The compact media query updates the binding on viewport changes. Check text contrast over each new crop.
4. For a future film, set `opening.poster` to an image ID and assign independent desktop and mobile `webm` and `mp4` paths, dimensions and position. WebM is first. `CampusMedia.film('opening')` resolves the current list. Leave unapproved sources null. `prepareVideo(video, id)` prepares a dedicated empty element with no preload, keeps it hidden until decoded data arrives, and returns teardown. Keep the poster mounted underneath. Recreate the binding when changing breakpoints. No video element, playback or expansion is active in R1.
5. Test offline, missing files, slow loading, variant changes, reduced motion and keyboard order. Never put access credentials or signed URLs in this catalogue.

## Font records

Fontsource v5 Latin WOFF2 downloads via jsDelivr, copied without edits. The local license notices cover the exact shipped families under SIL Open Font License 1.1. Keep both notices with redistribution.

| Family | Files in fonts/ | Source |
|---|---|---|
| Instrument Serif, 2022 project authors | `instrument-serif-latin-400-normal.woff2`, `instrument-serif-latin-400-italic.woff2`, `instrument-serif-LICENSE.txt` | [Fontsource package](https://cdn.jsdelivr.net/npm/@fontsource/instrument-serif@5/) |
| DM Sans, 2014 project authors | `dm-sans-latin-wght-normal.woff2`, `dm-sans-LICENSE.txt` | [Fontsource variable package](https://cdn.jsdelivr.net/npm/@fontsource-variable/dm-sans@5/) |

The external proof also compared Cormorant Garamond 500 under its own OFL notice. That family is absent from the app. The existing Pages packager omits the new asset tree. A future, separately approved release needs explicit package verification.
