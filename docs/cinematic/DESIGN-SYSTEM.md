# CampusStay · R5.1 design system

The homepage starts with a quiet study by a window. The dark left wall holds a single high-contrast heading, a location-aware form and a line of supporting copy. The bright right side carries the image. Portrait crops lift the view of the window above the copy. A custom line drawing of a sun inside an arch sits with the wordmark. The ink field continues through the statement, expanding bedroom and four category links. Live inventory keeps its existing surface and data.

## Style ownership

Only `index.html` loads this stack. Scope is `.home-page[data-experience="cinematic"]`. Selector nesting under `:where(...)` keeps the base specificity low. The top-level font declarations are local to this document.

1. `css/cinematic/tokens.css` owns faces, palette, type sizes, spacing, transitions and layers. The stored theme changes the reading surfaces. The hero, steps and existing footer keep their dark treatment.
2. `layout.css` owns box sizing, native controls, keyboard rings, headings, safe containers and stage geometry. A `.stage` is isolated, with a 100vh fallback and a 100svh minimum. It can grow with text. `.bleed` fills its containing block. `.editorial-grid` uses 7 and 5 fractions, then stacks. `.pin-stage`, `.overlay` and `.object` reserve future geometry only. A stage should use sticky positioning or a JS pin, never both.
3. `components.css` owns navigation, form, existing non-gallery sections, dynamic listing and account HTML, status and consent controls. Breakpoints are adjacent to their owners. Native CSS nesting requires a current browser.
4. `opening.css` owns only the first-visit state, media layers and scrims, skip and playback controls. The mark shares the final navbar link and existing Instrument Serif faces. The arch comes from the CampusStay symbol. Its top corners mirror the sunrise arc. The lower corners remain square as the frame widens.

5. `editorial.css` owns statement line composition, the visible photo frame and the gallery. The existing dark tokens also cover the privacy choices in their original location. Consent stays in flow and can be managed without covering the search or gallery.

## R5 · From campus search to the signature

`css/cinematic/finale.css` follows the story styles on the homepage alone. After the window, the campus prompt and the existing KIT link share the width of the container. The link occupies 42% before stacking at 48rem and below. A ruled baseline and a circular arrow lead into the mission. A fine rule introduces the new chapter without changing the surface beneath the departing window. The six words run across two authored lines in one heading. The opening line starts at the left gutter and the italic ending returns to the opposite edge. A short note about reading and sharing a table leads into the chair and window. The illustration caption stays on the reading surface.

| Sequence | Composition and adaptation |
|---|---|
| 13–14 | Instrument Serif up to 15rem. Portrait through 48rem uses 14vw. A fixed layout box of min(57vw, 94svh) becomes min(122vw, 75svh) in compact portrait. The opening inset falls from 17% per side to 9% on compact screens. Light and dark preferences use their own ink, paper, muted and accent values. |
| 15 | The four numbered instructions and original icons sit on a progression of olive and clay surfaces. Four columns become two at 74rem and one at 40rem. On phones each icon shares a narrow margin with its number. The heading scrolls in flow. |
| Product | The existing renderer supplies recently listed stays. The loading region announces changes. Error, retry, no-photo, empty and wishlist states retain their separate meanings. The caption states the KIT radius in all states. Empty and failed results pair one message with one action. At 48rem and above a single result uses a 5-to-6 photo and details split. The wishlist button shares the photo cell. Student and owner links fill their tinted panels and retain their original targets. Hover and keyboard focus change the tint and arrow, with an outline around the whole focused link. FAQ buttons sit opposite their heading on wide screens. The search link returns focus to the college input. |
| 16 | A tall street scene echoes the sunrise arch, facing the KIT heading, current 5 km scope, campus browse link, moderation terms and review empty state. At smaller widths the image follows the heading and leads into the copy. There is no approved collection of homepage testimonials. Listing-specific reviews stay on their existing detail path. The campus link uses no location prompt. |
| 17 | Three link groups, one large home link containing the arch and fitted SVG text, then the complete copyright notice. The text uses the two local display faces and a shared baseline. Wide screens distribute space over a viewport minimum. Phones group Explore and CampusStay above Support. Short screens tighten vertical spacing and landscape limits the signature width by height. Content can grow with larger text. |

Removed unsupported regional, ranking, verification, brokerage and listing-frequency language from homepage metadata, the footer and the empty state. “Verified” refers to a publication decision as explained in the FAQ. Students should confirm property details with the owner. KIT is the search origin and no affiliation is claimed. Approval of the visual direction, original illustrations and wording remains with the owner.

### R4.1 · Five objects around the window

The new composition supersedes the three-object arrangement described below. On wide screens the backpack lifts to the left foreground, leaving space for an olive study lamp below. Smaller headphones sit above the left shoulder of the arch. A terracotta book and fast-moving key balance the warm brass on the right. The original window paths and both lines of “Make it yours.” stay clear. Use the 55% frame to review all five together.

In portrait the bag, smaller key and headphones occupy the upper part of the stage. The notebook moves to the lower left and the lamp to the lower right. Height caps protect the sill and fanlight on squarer tablets. The window width is limited to 85vw or 41svh, and the lettering to 16vw or 8.2svh, whichever is smaller. The same positions compose the static layout. No additional scroll distance or input handling.

### R4 · The first unpack

Immediately after Flats, the ink background continues into an imagined first evening near KIT Kolhapur. “Somewhere to feel at home.” sits opposite an arched still life. The inset text starts with where a student puts a bag, notebook and key. The same three objects then frame “Make it yours.” The sunrise symbol informs a new open window, with a fanlight and distant hills drawn around the words. The caption identifies the illustration. The student story and imagery need owner approval. There is no approved founder material.

| Area | Wide | Narrow and portrait |
|---|---|---|
| Reading | Two columns in a 1.25 to 1 ratio. Instrument Serif up to 10.25rem, indented 38ch DM Sans copy and a right-hand arch. | Through 48rem the title precedes a right-aligned 83% arch, then supporting text. The heading uses 15vw. Short landscape can scroll naturally. |
| Composition | Nearest bag to the left, notebook upper right and brass key lower right. | Portrait places the bag and smaller key above the centre, notebook below right. The three sizes are limited by both width and height. |
| Handoff | The ink veil lifts over the existing theme surface. Type moves from paper to ink and the accent returns in rust. | The same colour mapping uses a shorter sticky interval. Dark preference lifts the ink towards olive before returning to ink. |

`css/cinematic/story.css` owns the room and stage. The campus search heading rule in `components.css` identifies the section by its chips so insertion leaves its size unchanged. The artwork has no controls or hit targets. With no motion the room and one composed window remain in flow. Without images the gradient arch, text and inline drawing remain. See [motion](MOTION-ARCHITECTURE.md) and [review evidence](REGRESSION-TESTS.md).

### R3 · A room in daylight

“Every new beginning deserves a place to call home.” is a single paragraph. Nine inline words and two authored breaks form a three-line staircase. Regular Instrument Serif gives way to italic on the last line. Text starts at 10.4vw with bounds on wide screens. On narrow screens it uses 11.5vw with shorter indents. No split or duplicate accessible text is generated. Ink behind the statement gives the starting grey-brown `#968F7B` a calculated contrast of 5.89 to 1 and the final paper 17.81 to 1. The apricot accent measures 9.75 to 1.

The top corners of the bedroom echo the softer geometry of the opening. The mask widens to the page edges over a fixed layout box. The next section pairs a short DM Sans guide and illustration notice on the left with a right-aligned two-line serif heading. Its italic second line picks up the colour of the bedspread. Labels, two-digit indices, directional arrows and focus rings live outside the moving images.

| Link in reading order | Wide layout on 12 tracks | Through 48rem |
|---|---|---|
| Rooms | Tracks 1–6, 6:7 | 90% wide, 5:6 |
| PGs | Tracks 8–12, 5:4, lowered 14vw | Right-aligned, 94% wide, 5:4 |
| Hostels | Tracks 2–6, square | 82% wide, 8:9 |
| Flats | Tracks 7–12, 7:6, lowered 8vw | Full column, 5:4 |

Tablet portrait and phone use one column, nearer spacing, a heading above its guide and no row offsets. The gallery keeps four real anchors in visual and keyboard order. Hover and visible focus expose an ink caption. A first touch previews, a second opens. The hint appears on coarse pointers. Link targets and labels remain available without images, scripts or motion. R4 follows Flats with the student story before campus search.

### Opening and hero

The opening uses ink for the field, paper for Campus and apricot for the italic Stay. The accent settles to paper in the navbar. Wide screens use a right-hand aperture over the window and more space to the left for the text. Portrait screens hold the brand higher, open the arch on the centre line below it, then bring the hero content up from a shorter distance. Compact media through 48rem in portrait uses its own crop. The desktop crop remains available for wider tablets.

The background sits below live controls. The aperture clips only its own contents. One nested shell takes vertical scroll displacement, another scales the picture inside the opening. A separate overlay darkens bright video behind reading areas. At small landscape widths the poster needs more shade where the description crosses the desk. The skip control observes horizontal and bottom safe insets. Search, auth, category, owner and listing hooks keep their existing data paths.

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

Above 74rem, the search form uses a 41vw maximum capped at 45rem, with 0.5rem top, bottom and right padding and a 1rem submit label. At 1440 px the form is 590 px wide beneath a 608 px headline line. The desktop Skip intro uses a 1rem label and a quiet border on an ink wash. Its 44 px minimum height, arrow and location stay fixed. Keyboard focus adds an underline and separates the warm outline from the solid ink background by 5 px.

Desktop uses a full navigation row. At 74rem the menu becomes an absolute disclosure anchored to a bounded navbar, outside its flex sizing. At 48rem the copy settles into the lower portion of the poster and the grid stacks. At 37rem the search controls tighten. Safe-area insets and a dvh menu cap accommodate mobile browser controls. Test short landscape, long names, large text, missing images and real touch before release.
