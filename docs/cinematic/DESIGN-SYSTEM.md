# CampusStay · R1 design system

The homepage starts with a quiet study by a window. The dark left wall holds a single high-contrast heading, a location-aware form and a line of supporting copy. The bright right side carries the image. Portrait crops lift the view of the window above the copy. A custom line drawing of a sun inside an arch sits with the wordmark. The four existing category links continue on warm paper. They stay separate from live inventory.

## Style ownership

Only `index.html` loads this stack. Scope is `.home-page[data-experience="cinematic"]`. Selector nesting under `:where(...)` keeps the base specificity low. The top-level font declarations are local to this document.

1. `css/cinematic/tokens.css` owns faces, palette, type sizes, spacing, transitions and layers. The stored theme changes the reading surfaces. The hero, steps and existing footer keep their dark treatment.
2. `layout.css` owns box sizing, native controls, keyboard rings, headings, safe containers and stage geometry. A `.stage` is isolated, with a 100vh fallback and a 100svh minimum. It can grow with text. `.bleed` fills its containing block. `.editorial-grid` uses 7 and 5 fractions, then stacks. `.pin-stage`, `.overlay` and `.object` reserve future geometry only. A stage should use sticky positioning or a JS pin, never both.
3. `components.css` owns navigation, photo scrims, form, explorer, existing sections, dynamic listing and account HTML, status and consent controls. Breakpoints are adjacent to their owners. Native CSS nesting requires a current browser.

The previous order was styles → premium → ultra → apple-polish → luxe → liquid-glass → experience. Repeated selectors for the nav, glass positioning, loader, heading, transitions and reveals crossed these layers. The homepage opts out as a unit. All seven files and every other HTML consumer remain unchanged. The shared JS still supplies real role-dependent links, menu contents and data. There is no page-wide overflow clipping or importance override.

## Palette and controls

| Role | Decision |
|---|---|
| Ink and reading surfaces | `#0E1201` and `#FFF7E5`. Use `#FFF0CA` for warmer emphasis on ink. |
| Text and actions | `#343520` secondary and button fill. Light UI uses a darker rust `#8C4222` for small accent text. `#BC6F45` accents the rules. Dark UI uses `#EFAB7A`. |
| Semantic tokens | `--surface`, `--text`, `--secondary`, `--muted`, `--action`, `--on-action`, `--hover`, `--disabled`, `--focus`, `--line`, `--shade`, `--reading-shade`, `--veil`, `--error` and `--success` separate state from pigment. Never rely solely on colour for feedback. |
| Controls | At least 44 CSS px for primary actions and menu triggers. Warm focus ring with dark separation. Consent sits in normal flow immediately after the hero. The compact menu scrolls internally on short screens. |
| Rhythm | `--s1` to `--s4`, fluid `--section`, `--gutter` and 108rem content cap. Corners use `--radius`, `--round` and `--pill`. Layer order runs from photo and scrim through content, overlays, nav and notices. |

## Type decision

The comparison used both regular and italic faces with the same two statements, controls and backgrounds. Cormorant Garamond 500 was wider and lighter at the same size. Instrument Serif 400 left more breathing room for the desk and supported a stable two-line heading at the eight review widths. The existing commercial Quincy files have no established redistribution evidence here. Earlier pages use externally loaded Inter and Outfit. They retain their own font stacks.

| Role | Local font | Usage |
|---|---|---|
| Display | Instrument Serif regular 400 | `--display`, headline, responsive brand and titles. `--headline` uses viewport width and height with bounds. |
| Editorial | Instrument Serif italic 400 | The concluding thought and title emphasis. `--editorial` provides the italic title style. |
| Functional | DM Sans variable 100–1000 | `--ui` for navigation, form controls, description, listing title, price and status. Inputs use at least 16 CSS px at default settings. |

Local Latin WOFF2 subsets use swap. Only regular display is preloaded. Times New Roman with metric adjustments, Georgia and generic serif cover loading or missing files. Arial and generic sans cover UI. Image dimensions, the stage minimum and form geometry reserve space while assets load. Additional scripts need appropriate supported fonts and language review. Font failures were injected separately.

## Responsive review

Desktop uses a full navigation row. At 74rem the menu becomes an absolute disclosure anchored to a bounded navbar, outside its flex sizing. At 48rem the copy settles into the lower portion of the poster and the grid stacks. At 37rem the search controls tighten and category links become a column. Safe-area insets and a dvh menu cap accommodate mobile browser controls. Test short landscape, long names, large text, missing images and real touch before release.
