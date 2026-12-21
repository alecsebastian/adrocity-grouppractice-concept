# Halden Therapy Collective: Design System and Build Spec

Concept site by Adrocity Studios. Fictional practice. This document is the single source of truth for every visual, motion and content decision. If code and this file disagree, this file wins until it is updated.

---

## Revision 2 (2026-12-20): the cinematic direction

The first build (dark wall, procedural 3D window, left-aligned beige sections) was rejected by the client as unlike the references. Twelve references now live in `/inspo` (inspo_7 to inspo_12 added). This revision **replaces** the synthesis in section 0, the colour roles in section 2, the 3D language in section 7 and the portrait treatment in section 10. Voice, content rules, roster, type families and the scaling system still stand.

**What the references share:** a vivid, dreamy painted or film-still world fills the frame (golden hour, layered ridges, a person seated in nature), and SaaS polish sits on top: a floating pill nav, centred serif headlines with one italic phrase, glass chips, bento grids, a giant wordmark footer over hills.

**Imagery.** Generated art in `assets/art` (prompts kept in the project chat), one world: the Blue Ridge around Asheville in early summer. `scripts/art.mjs` names each file, removes the generator's corner mark (clone patch on landscapes, a bottom crop on portraits), sharpens lightly and writes AVIF and WebP for every loader width without upscaling. `components/ui/Art.tsx` serves them, with a portrait composition on tall screens for the hero.

| Decision | Value | Reason |
|---|---|---|
| Layout | Centred hero and section heads; asymmetric bento grids below | Centring gives the scene-title moment; the bento carries the asymmetry so the page never reads as one column |
| Framed scenes | `.panel`: inset `0.5rem` to `0.75rem`, radius `1.25rem` to `1.75rem` | Inspo 5, 9, 10: each image is presented, not just placed |
| Colour | Paper `#F4F2EC`, raised `#FFFFFF`, ink `#121816`; accent meadow `#C8E6A0` (ink text on it), accent ink `#3D5F1D` | The art carries the colour, so the interface stays neutral and spends one fresh accent on the main action |
| Glass | `.glass` white 14% + 22px blur on imagery; `.glass-dark` for dense text; `.frost` white 82% for forms | Text on imagery stays legible without dulling the picture |
| Cards | `.card` white, 1px `--line`, radius `1.75rem`; bento gap `0.625rem` to `0.75rem` | Tight gaps inside a grid against wide gaps between sections make each grid read as one object |
| Type | Hero `clamp(3.25rem, 0.6rem + 7.4vw, 7.25rem)`, Gambetta 340, line height 0.96 | Big enough to carry a full-bleed image |
| Buttons | Accent (meadow) for the primary action on imagery; ink on paper; glass for secondary on imagery | One accent moment per view |
| Header | Floating centred pill: glass over scenes, frost over paper | Inspo 2, 7, 10 |
| Motion | Images settle from scale 1.06 to 1; headline mask rise; journey crossfades three stills on scroll | Filmic breath without performing; the 3D scenes are retired |
| Footer | Crisis card first, link columns, then a giant "Halden" set into the hills | Inspo 12; crisis stays first because someone may need it in a hurry |

Home order: hero, at a glance (bento), "Sound familiar?" ring (inspo 5), matcher in a frosted card over the sunlit room, team bento, modality image bento, journey (sticky crossfade), locations bento, breathing moment, FAQ cards, join the team (accent card), footer.

### Revision 2.1 (2026-12-21): mega menu and polish

| Decision | What | Why |
|---|---|---|
| Mega menu | "Find care", "Approaches", "Team" open a `.frost` panel (radius-lg, the pill's 68rem width) under the pill; Locations and FAQ stay plain links | Three menus answer the three questions a visitor arrives with; more would be a sitemap |
| Menu behaviour | Hover opens after 90ms, leaving closes after 220ms; click toggles; Escape returns focus to the trigger; outside press and route change close it; Tab goes from an open trigger into its panel | Hover intent stops flicker, and keyboard and touch users get the same menu |
| Menu rendering | Panels mount the first time the nav is approached, stacked in one grid cell, and crossfade | Images load on hover rather than on every page, and switching never jumps in height |
| Pill tone | Light whenever a panel is open | The pill and panel read as one surface |
| Team filter links | On /team/ they push the URL and fire `halden:filters` instead of navigating | Next does not remount a page whose path is unchanged |
| Mobile | The same groups as `<details>` in the full-screen sheet | Native disclosure, no extra script |
| Hide on scroll | The pill hides after 240px of downward scrolling and returns on any upward scroll; never while a panel is open, while it has focus, or under reduced motion | More of the scene on screen while reading |
| `--color-open` #5fae80 | The "open / accepting" status dot, replacing five literals | One green for one meaning |
| Placeholders | `scripts/art-derived.mjs` writes a 24px blurred WebP per image to `lib/art-placeholders.ts`; `<Art>` paints it behind the image | No grey boxes while images load |
| Press feedback | Buttons scale to 0.98 on press (not under reduced motion); the focus ring keeps the element's own radius | Feels physical; pills no longer get square rings |
| Hero chips | Enter 60ms apart after the panel | The eye is led along the row |

### Revision 3 (2026-12-21): colour, video and the round-3 art

The client found revision 2 calm but sterile: one pastel sunset repeated everywhere, no true darks, images too small. New references: the Stillness rehab site (forest-green bands, "Begin again." close) and a road-trip site (cards floating over a night scene), plus the fluid feel of roveia.com. Prompts for every image are in `IMAGE-PROMPTS.md`; round-3 sources live in `assets/art/r3/` (no generator mark) and go through `scripts/art.mjs` like the rest.

| Decision | What | Why |
|---|---|---|
| Colour world | `--color-forest #1b3328` (bands), `--color-violet #9b7fd0` (phacelia, signature), `--color-amber #e9a456`; text pairs `--color-violet-on-dark` 7.3:1 and `--color-muted-on-forest` 7.4:1 on forest | A dark anchor colour holds the page together; violet comes from the client's own phacelia footage |
| `.tone-forest` | Forest background; `.voice` italics turn violet, `.muted` uses muted-on-forest | The one place the signature colour is text, so it stays special |
| Accent | Meadow `#c8e6a0` kept for the main action | Used in 19 files across pages, and reads well on forest (the Stillness CTA is the same pale green) |
| Home order | Hero, at a glance, Sound familiar (forest split), matcher, team, evening band (approaches), journey, locations, breathing, FAQ (two columns), closing (forest, "Start with one call."), join the team, footer | Dark and light now alternate, so no stretch of the page is all pastel |
| Evening band | The lit cottage at blue hour full-bleed; the five approaches as a `.snap-row` of 4:5 cards with `RowNav` previous/next | The scene stays whole instead of being cut into a grid; native scroll works on touch and keyboard |
| Video | `SceneVideo`: muted loop, poster first, fetched near the viewport, plays only while visible, never under reduced motion or Save-Data. Lillies clip (640px, 12s, 520KB) in the hero's film card, linking to the breathing minute | The clip is 736px at source, so it only goes where it is shown near that size |
| Marquee | In-network insurers drift in a 48s loop, pause on hover, still under reduced motion | The road-trip press strip, with plans instead of logos |
| Lift | `.lift`: cards rise 0.25rem with a deeper shadow on hover (pointer devices only) | The "responds to you" feel of the Roveia reference |
| Footer | Hills are a framed `.panel` with a clean edge; the narrow-screen legal band is forest | A fade from paper into the twilight sky turned grey |
| Still to come | Team portraits, four modality cards, journey stills, offices keep round-2 art until regenerated; full-bleed video for hero and breathing waits on 1080p+ clips | Generated at 1672px, so they are served at native size, never upscaled |

### Revision 3.1 (2026-12-21): a hero that scales, and WCAG 2.2 AA

| Decision | What | Why |
|---|---|---|
| Hero frame unit | `.hero-frame { --u: min(1vw, 1.7778svh, 1.5rem) }`: 1% of a 16:9 frame fitted in the viewport. Headline `calc(var(--u) * 7.6)`; vertical gaps in `--u` | The hero keeps one composition from a 13" laptop to a 27" monitor, bound by whichever side is tighter |
| Hero rem | On wide screens `--hr: max(14.5px, calc(var(--u) * 1.11))`, and the hero remaps the spacing, radius and text tokens onto it, so its utilities scale with the frame | The panel, chips and rail grow with the headline instead of falling behind it; 14.5px keeps small text legible on short laptops |
| One screen | `min-h-[100svh]`; content centred below the nav; rail pinned to the corners outside the centre column. `qa/hero-fit.mjs` checks nine laptop and monitor viewports | Flush when the content fits, and it grows rather than clipping when text is enlarged (WCAG 1.4.4) |
| `.glass` | Smoky `rgb(16 24 22 / 0.34)` instead of a 14% white wash | White text on a white wash failed 1.4.3 over the sunlit scenes |
| Text on imagery | Measured from pixels by `qa/image-contrast.mjs` (worst 5% of the background behind the glyphs): every route passes AA at 1440 and 390. Scrims were deepened where they did not | axe cannot see photographs |
| Night backing | Every dark photo panel also has `bg-night` | White text stays readable if a photo fails to load |
| Motion | Hero film clip plays only on hover or focus; the insurer marquee has a Pause button | WCAG 2.2.2: nothing moves on its own for more than five seconds without a way to stop it |
| Reflow | `qa/reflow.mjs`: no route scrolls sideways at 320px; the crisis helpline link may wrap | WCAG 1.4.10 |
| Known axe reports | `qa/axe.mjs` flags the nav pill on some inner pages at 2.69:1 against the paper colour. The pill sits over the page-header photo there (checked with `elementsFromPoint`), and `qa/image-contrast.mjs` measures it as passing. Axe cannot read photographs | Recorded rather than suppressed, so anyone rerunning the audit knows how it was verified |

---

## 0. Inspiration study

Six references live in `/inspo`. Notes per file, then the shared thread.

### inspo_1.jpg (low resolution thumbnail, wellness hero with backlit portrait)
- Layout: left column serif headline over a full-bleed photo; small pill nav top right; glassy circular badge bottom right.
- Type: transitional serif display, sentence case, large; tiny sans body.
- Colour: cool teal-blue haze with a warm sun flare behind the subject's hair.
- Light and depth: strong backlight and rim light, lens bloom, shallow depth of field. Depth comes from atmosphere, not from UI layers.
- Implied motion: drifting light, slow parallax.
- Why it feels expensive: one warm light source in cool air.
- Take: warm backlight against cool atmosphere; left-anchored serif headline.
- Reject: stock portrait, "Personalized Support for Your Mental Wellbeing" (vague), glass badge, generic layout.

### inspo_2.jpg ("wrot", painted garden in a framed banner)
- Layout: floating dark pill nav; painted landscape banner contained inside vertical page rails; below it an asymmetric split: big headline left, "Trusted by" logos right.
- Type: tight grotesk headline, two lines, comma rhythm ("A place to think, not just write.").
- Colour: saturated painterly greens and sky blue on a pale grey page.
- Light and depth: illustrated, flat light, layered foliage gives depth.
- Implied motion: almost none. Confidence through stillness.
- Why it feels expensive: illustration instead of stock, visible page rails, generous restraint.
- Take: illustrated world instead of photos; hairline page rails; asymmetric headline and trust split; short confident headline.
- Reject: contained banner (we go full-bleed); dark pill nav (common now); logo wall (we have no logos to show, we show insurers as text).

### inspo_3.jpg ("roam", train window)
- Layout: full-bleed photo framed by a foreground train window; centered stack: eyebrow, two-line headline, sub, single CTA; bottom info rail with index "01 / 04", italic aside, "Up next" progress bars.
- Type: tight grotesk line paired with an italic serif line ("Less rush. / More wonder."). Small tracked uppercase eyebrows.
- Colour: muted green-teal photo, deep green-black interior, one lime accent on the CTA and eyebrow.
- Light and depth: foreground frame in shadow, bright view beyond. Strong figure-ground through a window.
- Implied motion: slideshow, the view changing outside the window.
- Why it feels expensive: the framing device, the single accent, the editorial bottom rail.
- Take: the window as framing device (looking out from a calm interior); sans plus italic serif contrast inside one headline; a single accent; the bottom info rail with live, useful information.
- Reject: centered composition; lime (too energetic for an anxious visitor, we translate it to a low-sun ember); DM-Sans-style text face (banned).

### inspo_4.jpg ("ENSO", mountain and maple, anime painting)
- Layout: left column headline, outlined eyebrow pill, two buttons (filled plus outlined), glass card bottom left, scroll cue bottom right; figure seated on a hill at right third.
- Type: high-contrast serif with italic emphasis words ("Clarity in *mind*. Mastery in *action*.").
- Colour: cerulean sky, snow mountain, red maple, green grass. Very saturated.
- Light and depth: atmospheric perspective on the mountain, painted haze.
- Implied motion: falling leaves, drifting clouds.
- Why it feels expensive: italic emphasis on single words, deliberate focal point on a thirds line.
- Take: italic emphasis on one phrase only; a distant mountain as a calm anchor; focal point on the right third; a quiet scroll cue.
- Reject: glass card; saturation and red drama; the samurai; vague "Built with Purpose" copy.

### inspo_5.jpg ("Haumind", golden-hour portrait in a framed device)
- Layout: hero with portrait, serif headline left, sub and CTA right; then a dark section with a circle diagram of "you might be feeling" statements orbiting a central line; then an "About me" split.
- Type: Playfair-like serif (banned for us); light sans body.
- Colour: sky teal fading to peach at the horizon, dropping into near black; teal accent on one word.
- Light and depth: golden hour, eyes closed, warm skin against cool sky, the image dissolving into black.
- Implied motion: slow rotating ring of statements.
- Why it feels expensive: the sky-to-black gradient as section transition; the empathy ring (statements a visitor recognises themselves in).
- Take: the sky gradient language (cool teal to warm horizon); recognition statements as an entry point into the matcher; one accent word.
- Reject: Playfair; "Start Your Journey"; stock portraits; spelling mistakes; framed-device presentation.

### inspo_6.jpg ("Mindloop", dusk above the clouds)
- Layout: centered headline over illustrated dusk, social-proof avatars, glass email input; small human figure on a hillside facing a sea of clouds.
- Type: neutral grotesk, centered.
- Colour: pink-to-violet-to-blue dusk.
- Light and depth: cloud layers as depth planes, small figure for scale.
- Implied motion: clouds drifting.
- Why it feels expensive: scale contrast between a small figure and a large sky. Stillness.
- Take: layered haze planes; a sense of distance and room to breathe.
- Reject: the purple-pink gradient (banned); centered layout; "7,000+ people" fake proof; glass input.

### Shared thread
Every reference looks out at distance through atmosphere at the edges of the day. One warm light source sits in cool air. Depth comes from haze layers, not from stacked UI. Type pairs a calm serif with a quiet sans, and italic carries the one emotional phrase. Each has a single accent. The best ones (roam, wrot) add a structural device: a frame or a rail.

### Our synthesis: "The window at Halden"
A calm interior wall in shadow with a deep arched window. Through it, the layered ridges of the Blue Ridge recede into haze toward a low sun. The visitor is inside, safe, looking out. The arch becomes the system motif: portrait crops, the breathing orb frame, location cards. Asheville is chosen because its layered blue ridges are the clearest real-world example of aerial perspective, which is the visual core of the inspo.

Decisions recorded for ambiguous points:
- The inspo mixes photography and illustration. We use neither: procedural 3D that reads as painted light, because stock photos are banned and illustration commissions are out of scope.
- Inspo heroes are mostly centered. We reject that and anchor the headline to the left on the grid, with the window on the right third.
- Dark hero, light body. The hero is a dark interior (cinematic, premium for the owner). Body sections are warm paper (approachable, readable for the client). Dark returns for the journey, the recruitment strip and the footer as "evening" bookends.

---

## 1. Concept

- Name: **Halden Therapy Collective** (short form "Halden"). "Halden" is a word for a hillside slope. A web search on 2026-12-20 found no US therapy practice by this name (one unrelated sole practitioner in Australia).
- City: Asheville, North Carolina. Timezone `America/New_York`.
- Positioning line: **A group practice in Asheville that takes the guesswork out of starting therapy.**
- Roster: 9 clinicians, two offices (Downtown, West Asheville), telehealth anywhere in North Carolina.
- Commitments (process promises, not statistics): we return every call and message within one business day; we verify your benefits before your first session; if your first clinician is not a fit, we help you switch with no awkward conversation.

### Tone of voice
Warm, plain, specific. A good intake coordinator on the phone.

Voice rules:
1. **Say the practical thing first.** Time, cost, next step, then feeling. ("We call back within one business day. You do not need to know what kind of therapy you want.")
2. **Talk like a person, not a brochure.** Second person, short sentences, no metaphors about journeys, paths, light or healing. Contractions are fine.
3. **Promise process, never outcomes.** We say what we will do, not what the client will become. No statistics, rankings or compliance claims.

Banned in copy and code comments: "journey to healing", "safe space", "unlock", "empower", "holistic", "your path", "Welcome to", "wellbeing journey", invented numbers, em dashes.

### Sample headline copy
- Hero: **Find the therapist** *who fits.*
- Hero sub: Nine clinicians, two offices in Asheville and telehealth across North Carolina. Answer four short questions and we will suggest who to talk to first.
- Matcher: Four questions. *Three people* worth a call.
- Team: The people you would actually see.
- Modalities: What the work looks like in the room.
- Journey: What happens after you reach out.
- Locations: Come in, or log on from anywhere in North Carolina.
- Breathing: Take a minute. *Nothing to fill in.*
- FAQ: Questions people ask before the first call.
- Recruitment: Clinicians: bring your caseload, leave the admin to us.

---

## 2. Colour

### Roles: light ("day", default for body sections)
| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F2EEE6` | Page background |
| `--surface` | `#E9E3D7` | Inset panels, chip fills, alternating section |
| `--raised` | `#FBF9F5` | Cards, form fields, popovers |
| `--ink` | `#18201E` | Primary text, primary button fill |
| `--ink-muted` | `#4F5955` | Secondary text, captions |
| `--line` | `#D6CEBF` | Decorative hairlines and rails (not used as the only boundary of a control) |
| `--line-strong` | `#7F786A` | Input borders, chip borders, control boundaries |
| `--accent` (ember) | `#F0B27A` | Primary accent: fills, highlight bars, active progress |
| `--accent-ink` | `#8A4A1F` | Accent used as text on light |
| `--secondary` (ridge) | `#2F5468` | Links, selected states, data |
| `--focus` | `#2E6E9E` | Focus ring on light |
| `--alert` | `#9E3426` | Crisis and error on light |

### Roles: dark ("evening", hero, journey, recruitment, footer)
| Token | Hex | Role |
|---|---|---|
| `--night` | `#0E1719` | Background |
| `--dusk` | `#16242A` | Surface |
| `--dusk-raised` | `#1F3038` | Raised surface |
| `--ink-on-dark` | `#F2EDE3` | Primary text |
| `--muted-on-dark` | `#A7B2AE` | Secondary text |
| `--line-on-dark` | `#2C3D44` | Decorative hairlines |
| `--line-strong-on-dark` | `#71848C` | Control boundaries |
| `--accent` | `#F0B27A` | Same ember, used directly as text and fill |
| `--secondary-on-dark` | `#9CC2D6` | Links, data, selected |
| `--focus-on-dark` | `#8CC3EA` | Focus ring on dark |
| `--alert-on-dark` | `#F2A291` | Crisis and error on dark |

### Measured contrast (WCAG 2.x relative luminance, computed by script)
| Pair | Ratio | Use and pass |
|---|---|---|
| ink on paper | 14.36 | body, AAA |
| ink on surface | 13.00 | body, AAA |
| ink on raised | 15.80 | body, AAA |
| ink-muted on paper | 6.27 | body, AA |
| ink-muted on surface | 5.68 | body, AA |
| ink-muted on raised | 6.90 | body, AA |
| secondary on paper | 7.01 | links, AAA |
| accent-ink on paper | 5.89 | text, AA |
| accent-ink on surface | 5.34 | text, AA |
| alert on paper | 6.10 | text, AA |
| alert on surface | 5.53 | text, AA |
| focus on paper | 4.73 | non-text 3:1, pass |
| focus on surface | 4.28 | non-text 3:1, pass |
| line-strong on paper / surface / raised | 3.78 / 3.43 / 4.16 | control boundary 3:1, pass |
| paper on ink (primary button) | 14.36 | AAA |
| ink on accent (ember button) | 8.98 | AAA |
| ink-on-dark on night | 15.58 | AAA |
| ink-on-dark on dusk | 13.64 | AAA |
| ink-on-dark on dusk-raised | 11.70 | AAA |
| muted-on-dark on night / dusk / dusk-raised | 8.33 / 7.29 / 6.26 | AA |
| accent on night / dusk | 9.83 / 8.60 | AAA |
| secondary-on-dark on night / dusk | 9.61 / 8.41 | AAA |
| alert-on-dark on night / dusk | 8.96 / 7.84 | AAA |
| focus-on-dark on night / dusk / dusk-raised | 9.62 / 8.42 / 7.22 | pass |
| line-strong-on-dark on night / dusk / dusk-raised | 4.66 / 4.08 / 3.50 | control boundary, pass |
| line and line-on-dark | 1.2 to 1.6 | decorative only, never a control's only boundary |

Ember on paper is 1.60:1, so ember is never text on light and an ember-filled control on light always carries ink text (8.98) and a `--line-strong` hairline.

### Accent rule
At most one accent (ember) moment per viewport. An accent moment is one of: the italic hero phrase, one highlighted word in a section title, the active step bar in the matcher, a selected slot, or an ember CTA on dark. Secondary (ridge) is functional (links, selection, data) and does not count as an accent moment, but never more than one ridge-filled element per component.

Primary CTA mapping: on dark the primary button is paper fill with ink text, because the italic ember phrase already holds the accent. On light the primary button is ink fill with paper text. Ember fill is reserved for the confirmation moment of the consult form and the breathing orb.

### Light recipes (exact)
- **Dusk sky** (hero CSS fallback behind poster, journey stage 1):
  `linear-gradient(180deg, #4E6F82 0%, #7F98A6 30%, #B7B8AE 55%, #E2C6A2 74%, #EFD2AE 82%, #C7A586 100%)`
- **Morning sky** (journey stage 3):
  `linear-gradient(180deg, #8FB3C7 0%, #BFD0D3 45%, #EBDFC8 78%, #F4E6CF 100%)`
- **Sun glow**:
  `radial-gradient(circle at var(--sun-x, 68%) var(--sun-y, 46%), rgba(255,226,184,0.92) 0%, rgba(240,178,122,0.38) 14%, rgba(240,178,122,0) 42%)`
- **Interior wall shade** (hero plaster in CSS fallback):
  `radial-gradient(ellipse 60% 80% at 66% 44%, #2A3537 0%, #172123 55%, #0E1719 100%)`
- **Ridge layers** near to far (3D and SVG): `#1B2B2F`, `#2B4250`, `#476273`, `#718C9C`, `#9FB3BE`, `#C9CFC9`; fog colour equals horizon `#E2C6A2`.
- **Grain**: SVG `feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"`, blended `soft-light`, opacity 0.07 on dark, 0.045 on light.
- **Hero to paper seam**: no gradient blob. The hero ends on a hard edge carrying a `--line-on-dark` hairline rail; the paper section begins with its own top rail. Cinema cut, not a fade.

---

## 3. Type

### Families
| Role | Family | Source | Axes used |
|---|---|---|---|
| Display | **Gambetta** (roman and italic, variable) | Fontshare, ITF Free Font License, self-hosted woff2 via `next/font/local` | `wght` 300 to 700 |
| Text | **Instrument Sans** (roman and italic, variable) | Google Fonts, OFL, self-hosted woff2 via `next/font/local` | `wght` 400 to 700, `wdth` 75 to 100 |
| Label | **Instrument Sans Condensed**: same family at `wdth` 85, uppercase | same file | `wdth` 85, `wght` 520 |

Pairing logic: Gambetta's bracketed transitional serifs and calligraphic italic carry the human voice (the one feeling per screen); Instrument Sans is a quiet grotesk with tabular figures that carries the facts (hours, plans, times), and its width axis gives a condensed label voice without a third family. Their x-heights are close (0.45 and 0.51 of the em) so they sit well on a shared baseline in mixed lines.

Both families are self-hosted through `next/font/local` (with `display: swap`, `adjustFontFallback`, preload only the two roman files) so the site works as a static export with no third-party font requests.

### OpenType features (verified with fontTools against the shipped files)
- Gambetta: `kern`, `liga` on by default; `case` on any uppercase Gambetta; `frac` in prices like 1/2. (Gambetta ships no `onum` or `tnum`, so it is never used for numbers in data.)
- Instrument Sans: `kern`, `liga` default; `tnum` on every live time, slot, phone number, count and price; `case` on all labels and uppercase buttons; `ss` sets not used (default forms are calmer).

### Fluid scale
The root font-size does the desktop scaling (section 4). Type tokens are `clamp(mobileMin, preferred, desktopMax)` where `desktopMax` is in rem and reached at about 1280 wide, so from 1280 to 2560 type scales only through the root. Px values below are the resolved size at each width.

| Token | CSS | 390 | 1280 | 2560 | Line height | Tracking | Weight |
|---|---|---|---|---|---|---|---|
| display-xl | `clamp(3rem, 0.75rem + 6vw, 6rem)` | 48 | 90 | 144 | 0.98 | -0.025em | Gambetta 360 |
| display | `clamp(2.5rem, 0.8rem + 4.6vw, 4.75rem)` | 40 | 71.3 | 114 | 1.02 | -0.022em | Gambetta 360 |
| h1 | `clamp(2.125rem, 0.9rem + 3.2vw, 3.5rem)` | 34 | 52.5 | 84 | 1.06 | -0.018em | Gambetta 380 |
| h2 | `clamp(1.75rem, 1rem + 2vw, 2.5rem)` | 28 | 37.5 | 60 | 1.12 | -0.012em | Gambetta 400 |
| h3 | `clamp(1.375rem, 1.1rem + 0.7vw, 1.625rem)` | 22 | 24.4 | 39 | 1.2 | -0.006em | Gambetta 460 |
| body-l | `clamp(1.125rem, 1rem + 0.35vw, 1.25rem)` | 18 | 18.8 | 30 | 1.5 | -0.004em | Instrument 400 |
| body | `1.0625rem` | 17 | 15.9 | 25.5 | 1.6 | 0 | Instrument 400 |
| small | `0.875rem` | 14 | 13.1 | 21 | 1.5 | 0.004em | Instrument 450 |
| label | `0.8125rem` | 13 | 12.2 | 19.5 | 1.2 | 0.12em | Instrument wdth 85, 520, uppercase |

Mobile root is a fixed 16px (section 4), so 390 values are rem times 16.

- Body measure: `max-width: 64ch` (allowed band 45 to 75ch). Hero sub: `38ch`. FAQ answers: `62ch`. Captions: `48ch`.
- Italic rule: italic Gambetta only for the single emotional phrase in a headline, pull quotes, and the sample dialogue in Couples. Never for whole paragraphs.
- Numbers in data are always Instrument Sans with `tnum`.

---

## 4. Scaling system

### The stage
The composition is designed on a 16:9 stage that scales as one object.

```css
:root {
  --stage-w: min(100vw, 177.78vh);          /* 16:9 frame width bound by height */
  font-size: clamp(15px, calc(6px + min(0.703125vw, 1.25vh)), 24px);
}
@media (max-width: 767px) { :root { font-size: 16px; } }
```
`6px + 0.703125vw` gives 15px at 1280 and 24px at 2560; the `1.25vh` term is the same line expressed through height (177.78vh times 0.00703125) so short and ultrawide windows are bound by height.

Resolved root sizes:
| Viewport | Root | Stage width | Side zone each side |
|---|---|---|---|
| 1280 x 720 | 15px | 1280 | 0 |
| 1440 x 900 | 16.1px | 1440 | 0 |
| 1920 x 1080 | 19.5px | 1920 | 0 |
| 2560 x 1440 | 24px | 2560 | 0 |
| 3440 x 1440 | 24px (capped by height) | 2560 | 440px |
| 820 x 1180 | 15px | 820 | 0 |
| 390 x 844 | 16px | 390 | 0 |

### Rules
- Everything is rem: type, spacing, radii, icon sizes, measures. No px in components except hairlines (1px) and the root.
- Grid width is the exception to rem by design: the grid spans the stage (`--stage-w`) minus margins, so the 12 columns always fill a 16:9 frame. A rem-only container would leave growing dead gutters between 1280 and 1920, because the root grows slower than the viewport.
- Grid: 12 columns desktop (>= 1024), 8 columns tablet (768 to 1023), 4 columns mobile. Gutter `1.5rem` desktop, `1.25rem` tablet, `1rem` mobile. Outer margin `4rem` desktop, `2.5rem` tablet, `1.25rem` mobile.
- Full-bleed sections: every section background, 3D canvas and image runs edge to edge (100vw). Only content sits on the stage grid.
- Ultrawide (stage narrower than viewport): side zones are not empty. They carry marginalia set in `label` style on vertical rails: in the hero, latitude and local time on the left and phone status on the right; elsewhere, section index numbers ("03 / Team") and a continuation of the hairline rails. The 3D scene and section backgrounds simply extend into the zones.
- Hero fills `100svh` with a minimum of `40rem`. Focal point (the window's sun) sits at 66% x, 44% y of the stage at 16:9; 64% x at 16:10 (the camera widens vertical FOV slightly); at 21:9 the stage is centered, the wall extends, and a second, smaller blind arch appears at the far left of the wall to keep the side zone composed.
- Images: authored at 2x the largest displayed size; pre-generated AVIF and WebP at widths 640, 960, 1280, 1920, 2560, 3840 by a `sharp` script; served through `next/image` with a custom static loader (static export cannot use the default optimizer) and explicit `sizes` per usage.
- Verification sizes: 1280x720, 1440x900, 1920x1080, 2560x1440, 3440x1440, 820x1180, 390x844. Playwright screenshots per section, reviewed by eye.

---

## 5. Spacing and rhythm

Spacing scale (rem): `--s-1: 0.25`, `--s-2: 0.5`, `--s-3: 0.75`, `--s-4: 1`, `--s-5: 1.5`, `--s-6: 2`, `--s-7: 3`, `--s-8: 4`, `--s-9: 6`, `--s-10: 8`, `--s-11: 12`.

Radii (rem): `--r-xs: 0.25` (chips focus inner), `--r-sm: 0.375` (inputs, slots), `--r-pill: 999px` (buttons and status pills only), `--r-arch: 50% 50% 0 0 / 2.4rem 2.4rem 0 0` computed per element as `calc(width / 2)` for arch tops. Cards have 0 radius and a hairline; no `rounded-2xl` anywhere.

Section rhythm:
- Standard section: `padding-block: 8rem` desktop, `5rem` mobile.
- Dense band (trust strip, recruitment strip): `3rem` desktop, `2.5rem` mobile.
- Immersive (hero, journey, breathing): full viewport height, internal padding only.
- Section title to content: `3rem`. Eyebrow to title: `1rem`. Title to lede: `1.5rem`. Lede to first control: `2rem`.
- Every section opens with a top hairline rail spanning the stage, with the section index at left in label style. This is the structural device borrowed from wrot and roam.

---

## 6. Motion language

Tone: calm. Slow in, slow out. Motion explains or rests, never performs.

### Durations
| Token | ms | Use |
|---|---|---|
| `--t-press` | 120 | Press feedback |
| `--t-hover` | 220 | Hover colour and underline |
| `--t-state` | 360 | Toggles, chips, accordions |
| `--t-layout` | 560 | Filter reflow, matcher reorder |
| `--t-enter` | 800 | Section content entrance |
| `--t-reveal` | 1200 | Hero headline mask reveal |
| `--t-breath` | 6000 | Ambient 3D breathing cycle |

### Easings
| Name | cubic-bezier | Use |
|---|---|---|
| `settle` | `(0.22, 0.61, 0.36, 1)` | Entrances: decelerate into place |
| `glide` | `(0.65, 0, 0.35, 1)` | Layout changes, camera moves |
| `breath` | `(0.37, 0, 0.63, 1)` | Ambient loops (sine-like, symmetric) |
| `respond` | `(0.2, 0, 0, 1)` | Hover and press |

### Stagger
- Lists and chips: 50ms per item, cap at 6 items (later items enter together).
- Headline lines: 140ms per line.
- Matcher result reorder: 70ms per card.

### Entrance vocabulary (different per element type, never one fade-up for all)
- **Mask rise** (display headlines only): each line rises 0.6em inside an overflow mask, 1200ms `settle`, opacity not animated.
- **Settle** (lede paragraphs, first block of a section): opacity 0 to 1 and translateY 0.75rem to 0, 800ms `settle`. Only the first text block of a section; following paragraphs are already visible.
- **Draw** (hairline rails, timeline lines): scaleX 0 to 1 from left, 900ms `glide`.
- **Develop** (portraits): opacity 0.4 to 1, grain from 0.14 to 0.07, duotone from flat to full, 900ms `settle`.
- **Count-free**: numbers never count up.

### Rules
- At most one dominant animation per viewport (hero camera, journey camera, breathing orb, or matcher reorder). Everything else in view is static or micro.
- Hover: colour shifts and underline draw (220ms). Buttons lift nothing and scale nothing; the arrow glyph shifts 0.2rem right. Cards: hairline darkens to `--line-strong` and the portrait duotone warms. No tilt, no glow.
- Scroll: Lenis for inertia only (`lerp: 0.1`, `smoothWheel: true`, touch untouched). No scroll locking, no snap. Pinned or sticky sequences never exceed 150vh of travel. Scroll-linked motion is limited to the hero camera, the journey camera and hairline draws.
- Never moves: body text while it is readable, form fields, the header (it only shrinks), focus indicators, the crisis bar, prices and insurance results, error messages.
- Reduced motion (`prefers-reduced-motion: reduce`): all entrances resolve instantly to the end state; 3D canvases are replaced by posters; Lenis is not started; layout transitions become 0ms crossfades; the breathing orb becomes a text cue.
- Information is never carried by motion alone: every animated state change also has text or a static visual change.

---

## 7. 3D language

### Stack
React Three Fiber, drei, three. GSAP with ScrollTrigger drives scroll-linked camera values; Framer Motion handles DOM layout transitions only; Lenis handles inertia only. All are dynamically imported; nothing 3D is in the initial bundle of any route.

### Materials and light
- Plaster wall: `MeshStandardMaterial`, colour `#D9CFBF`, roughness 0.94, metalness 0, subtle normal noise (procedural, 0.08 strength). In the shadowed interior it reads as warm charcoal.
- Ceramic (two lathe vessels on the sill): colour `#E8E0D2` and `#46595F`, roughness 0.38.
- Landscape: custom unlit shader planes (ridges) with fbm silhouette edges, vertical value gradient, and exponential fog toward the horizon colour.
- Sky: shader plane with the dusk sky recipe plus a sun disc and bloom term computed in the shader (no post-processing bloom pass).
- Light: one warm directional key (`#FFD6A3`, intensity 2.2) through the window; hemisphere fill (sky `#9FB9C8`, ground `#2E2620`, 0.35); one RectAreaLight in the window opening (`#FFE2BE`, intensity 3) to wash the reveal. Contact shadows on the sill (opacity 0.45, blur 2.6, far 0.8).
- Light shafts: one additive cone mesh with a noise-modulated alpha (max 0.10), so dust-free soft beams. No particles.
- Camera: perspective, vertical FOV 30 at 16:9 (long lens, compressed and calm), 34 at 16:10, 52 at 9:19.5 portrait. Never wide-angle distortion.

### Motion
- Breathing: 6s cycle (`breath` easing in a sine): key light intensity plus or minus 6%, haze density plus or minus 4%, sun bloom radius plus or minus 3%.
- Pointer parallax: yaw max 2.5 degrees, pitch max 1.5 degrees, damped at 0.9s time constant. Disabled on touch.
- Scroll: over the hero's height the camera dollies forward 2.6 units and pitches down 3 degrees, entering the window frame; the scene's exposure lifts by 12% so the cut to paper feels like stepping into light.

### Hero scene: "The window"
Dark plaster wall facing the camera with a deep arched opening (ExtrudeGeometry, bevelled reveal 0.18 units). Inside the opening: six ridge layers receding into haze, a low sun at upper third. On the sill: two small ceramic vessels with contact shadows, giving scale and domestic calm. Headline sits on the wall's shadowed left side.

### Journey scene: "Evening to morning"
One continuous scene, camera on a spline across the ridges, three stations:
1. **First contact** (blue hour): a small house form on a near ridge with one lit window. Copy: you reach out, a person answers within one business day.
2. **Matching** (pre-dawn): two paths (tube geometry, ember and ridge-blue, 0.02 radius) cross the hillside and converge. Copy: we suggest two or three clinicians and tell you why.
3. **First session** (morning): the camera arrives inside a room at a window, two chairs angled toward each other. Copy: your first session, in person or by video.
Lighting and sky interpolate between stations (dusk recipe to morning recipe). Section height 250vh with a sticky 100vh canvas, so sticky travel is 150vh. Copy blocks scroll normally beside the canvas.

### Breathing orb
A sphere with a soft fresnel shader (ember core `#F0B27A` to paper rim) inside an arch frame. 4s in (scale 0.78 to 1.0, `breath`), 4s hold, 6s out (1.0 to 0.78). Four cycles plus a 4s settle equals 60s.

### Performance and fallback
- Lazy-mount canvases when within 1 viewport of entering (IntersectionObserver, rootMargin 100%). Pause the render loop (`frameloop="demand"` plus manual invalidation stops) when fully offscreen. Dispose geometry, materials and render targets on unmount.
- DPR clamped to `[1, 2]`; additionally capped so `width * height * dpr^2 <= 2560 * 1440 * 1.5`. drei `PerformanceMonitor` steps DPR down on sustained frame drops.
- Poster: a still rendered from the same scene through a `/poster` route by a Playwright script at 3840x2160 (landscape) and 1290x2796 (portrait), exported to AVIF and WebP at the standard widths. The poster is the LCP element and is shown while loading.
- Poster permanently (no canvas) when any of: `prefers-reduced-motion: reduce`, `navigator.hardwareConcurrency <= 4`, `navigator.deviceMemory <= 4`, `navigator.connection.saveData`, or WebGL2 unavailable.
- Canvas fades in over the poster (600ms `settle`) only after the first frame renders, so there is no flash.

### Banned
Particle snow, spinning logos, neon, stacked glassmorphism, purple-to-blue gradients, emoji icons, blob illustrations, stock 3D shapes without a purpose, fast rotation, camera shake, flashes.

---

## 8. Component inventory

Global state rules: focus-visible is always a 2px solid ring in `--focus` (light) or `--focus-on-dark` (dark) with 2px offset. Disabled is 45% opacity on the control, `cursor: not-allowed`, and never conveys essential information. All interactive targets are at least 44 x 44 CSS px (2.75rem at 16px root; enforced with `min-height: max(2.75rem, 44px)`).

| Component | Default | Hover | Focus-visible | Active | Disabled | Loading | Error |
|---|---|---|---|---|---|---|---|
| Button primary (light: ink fill, paper text; dark: paper fill, ink text; pill) | as described | fill shifts 8% toward secondary; arrow moves 0.2rem | ring | darken 6%, 120ms | 45% | label replaced by "Sending" plus 3-dot static ellipsis that pulses opacity 0.4 to 1 at 1.2s; width locked | n/a (errors live on fields) |
| Button secondary (transparent, `--line-strong` hairline, pill) | hairline 1px | fill `--surface` (light) or `--dusk` (dark) | ring | fill darkens 4% | 45% | same as primary | n/a |
| Text link (secondary colour, underline 1px offset 0.2em) | underline at 40% opacity | underline 100% | ring | colour to ink | n/a | n/a | n/a |
| Header | transparent over hero, 5.5rem tall | n/a | n/a | n/a | n/a | n/a | n/a. Scrolled: paper 92% with backdrop blur 12px, 4rem tall, bottom hairline, 360ms `glide` |
| Status pill (live) | dot plus "Open until 6:00 pm" | n/a | n/a | n/a | n/a | renders a fixed-width "Phone hours" placeholder until hydrated (no CLS) | n/a |
| Choice card (matcher radio or checkbox) | raised fill, `--line-strong` border | border ink | ring | n/a | 45% | n/a | group message in alert colour plus icon |
| Choice card selected | secondary border 2px plus check glyph | same | ring | n/a | n/a | n/a | n/a |
| Filter chip (toggle) | surface fill, hairline | border ink | ring | n/a | 45% with count 0 | n/a | n/a |
| Filter chip pressed (`aria-pressed`) | ink fill, paper text, check glyph | ink 90% | ring | n/a | n/a | n/a | n/a |
| Reason chip (static) | ember-ink text on `#F6E3CF` wash (13.29 ink, 5.81 muted) | n/a | n/a | n/a | n/a | n/a | n/a |
| Text field | raised fill, `--line-strong` 1px, label above | border ink | ring plus border secondary | n/a | 45% | n/a | border alert 2px, message below with icon, `aria-invalid`, `aria-describedby` |
| Combobox (insurance) | as text field plus chevron | same | ring | option highlighted surface fill | n/a | "Searching" text (instant local search, shown only if >150ms) | "No plan matched. Call us and we will check." |
| Select / segmented control | hairline group | segment fill surface | ring per segment | n/a | 45% | n/a | n/a |
| Availability slot | raised, hairline, `tnum` time | fill `#F6E3CF` (the strip's single accent) | ring | selected: ink fill, paper text | booked: dashed hairline, "Taken" text, not focusable | n/a | n/a |
| Clinician card | portrait arch, name, credential, 3 tags | hairline to line-strong, duotone warms | ring on whole-card link | n/a | n/a | skeleton: arch plus 2 bars, static, no shimmer | n/a |
| Portrait | duotone placeholder with Gambetta italic initials and grain | n/a | n/a | n/a | n/a | develop entrance | broken photo falls back to placeholder |
| Accordion (FAQ) | question in h3, plus glyph | question underline | ring | glyph rotates to minus (360ms) | n/a | n/a | n/a |
| Stepper (matcher progress) | 4 hairline segments, current ember | n/a | n/a | n/a | n/a | n/a | n/a |
| Crisis bar | collapsed: "Need help right now?" text button | underline | ring | expanded panel: 988 call/text, 911, NC hope line link | n/a | n/a | n/a |
| Empty state (directory) | arch outline illustration, sentence, "Clear filters" button | n/a | n/a | n/a | n/a | n/a | n/a |
| Confirmation (consult) | ember arch check, name echoed, "what happens next" 3-step timeline | n/a | focus moves to heading | n/a | n/a | n/a | network error: inline alert with "Try again" and the phone number |

---

## 9. Page and section map

### Routes
- `/` Home (fully built)
- `/team` directory with URL-synced filters
- `/team/[slug]` profiles (two fully built: Dr. Maya Okafor, Daniel Reyes; others generated from the same template with complete data)
- `/services/trauma-and-emdr`
- `/get-started` full-page matcher

### Home sections (one job, one action each)
| # | Section | Job | Action it drives |
|---|---|---|---|
| 00 | Header (sticky, shrinks) | Orient and keep reaching out one tap away | Call, or "Find a clinician" |
| 01 | Hero: the window | Set tone, state the promise in five seconds | Start the matcher |
| 02 | Trust strip | Answer insurance, credentials, places and speed at a glance | Check your plan (insurance checker) |
| 03 | Matcher | Turn "I don't know who to pick" into three named people | Request a consult |
| 04 | Team preview | Show the humans, with live availability | See the whole team |
| 05 | Modalities | Show what therapy here actually looks like | Read the trauma and EMDR page |
| 06 | Journey (3D) | Remove fear of the unknown after reaching out | Get started |
| 07 | Locations and telehealth | Make it physically concrete | Get directions or see telehealth details |
| 08 | Breathing moment | Give something before asking anything | Optional: talk to a person |
| 09 | FAQ | Remove the last objections (speed, insurance, fit, telehealth, cost) | Call |
| 10 | Join our team | Recruit clinicians (and signal health to owners) | Email about open roles |
| 11 | Footer | Crisis resources, contact, hours, legal | Call 988 if in crisis; call the office |

Refinement against the brief: none in order. The trust strip carries the inline insurance checker so the "will insurance work" question is answered before the matcher asks it.

### Modalities: distinct editorial treatment per modality
1. **Trauma and EMDR**: wide split, large Gambetta italic "back and forth", and a single horizontal hairline with a dot that travels left to right on a 2.4s `breath` cycle (bilateral rhythm). Static centered dot under reduced motion.
2. **CBT and ACT**: a typographic thought record table (Situation, First thought, Another way to see it) with a sample row in Gambetta italic, labelled "Sample".
3. **Couples (Gottman, EFT)**: a two-voice dialogue transcript, alternating left and right aligned lines, labelled "Sample exchange".
4. **Groups**: an SVG ring of eight seats beside a real schedule list of the practice's groups (day, time, facilitator, location).
5. **Teens and families**: a short letter to parents in a narrow measure, signed by the clinician, with a pull quote.

---

## 10. People and imagery

### Portrait component
- Arch-top crop, aspect 4:5. Placeholder: duotone field from `--dusk` to `--surface` mapped per clinician (each gets one of four tonal pairs from the ridge palette), Gambetta italic initials at 38% of width, fine grain overlay, a faint horizon line at 62% height.
- Photo mode: same crop, CSS `filter` free duotone done with an SVG `feColorMatrix` plus `feComponentTransfer` mapping to the same tonal pair, so a client drops `/public/team/<slug>.jpg` in and it matches the system. Exported at 2x display size through the image script.

### No stock photos
Imagery is the procedural 3D scene, its posters, SVG contour maps of the two locations, and portraits.

### Roster (fictional)
| Slug | Name | Credential | Pronouns | Focus | Modalities | Languages | Insurance | Setting | Accepting |
|---|---|---|---|---|---|---|---|---|---|
| maya-okafor | Dr. Maya Okafor | PsyD, Clinical Director | she/her | Trauma, PTSD, anxiety | EMDR, CPT, IFS-informed | English | Aetna, Blue Cross NC, Cigna, State Health Plan | Downtown, telehealth | Yes |
| daniel-reyes | Daniel Reyes | LCSW | he/him | Anxiety, depression, men's issues, burnout | CBT, ACT | English, Spanish | Blue Cross NC, UnitedHealthcare, MedCost | West Asheville, telehealth | Yes |
| hannah-lindqvist | Hannah Lindqvist | LMFT | she/her | Couples, premarital, after an affair | Gottman Method, EFT | English | Aetna, Cigna | West Asheville | Yes |
| priya-raman | Priya Raman | LPC | she/her | Perinatal and postpartum, life transitions | IFS, mindfulness-based | English, Tamil | Blue Cross NC, UnitedHealthcare | Telehealth only | Waitlist |
| marcus-bell | Marcus Bell | LCSW | he/him | Teens 13 to 18, ADHD, family conflict | DBT, family systems | English | Blue Cross NC, MedCost, Tricare East | Downtown | Yes |
| sofia-castellanos | Sofia Castellanos | LMFT | she/her | Families, bicultural families, grief | Narrative, structural family therapy | Spanish, English | Aetna, Cigna, UnitedHealthcare | Downtown, telehealth | Yes |
| jonah-whitfield | Jonah Whitfield | LPC, LCAS | he/him | Substance use, grief, men's group | Motivational interviewing, ACT | English | Blue Cross NC, UnitedHealthcare, MedCost | West Asheville, telehealth | Yes |
| ellen-park | Dr. Ellen Park | PsyD | she/her | OCD, health anxiety, panic | CBT, ERP | English, Korean | Aetna, Blue Cross NC, State Health Plan | Downtown, telehealth | Limited |
| ren-takahashi | Ren Takahashi | LCSW | they/them | LGBTQ+ affirming care, gender identity, trauma | EMDR, somatic approaches | English, Japanese | Cigna, UnitedHealthcare, Blue Cross NC | Downtown, telehealth | Yes |

In-network plans (fictional acceptance): Aetna, Blue Cross NC, Cigna, UnitedHealthcare, MedCost, NC State Health Plan, Tricare East. Out-of-network examples for the checker: Humana, Ambetter of North Carolina, Oscar, Medicare, NC Medicaid. Self-pay: individual session (53 min) $160, couples or family (53 min) $180, a limited number of reduced-fee spots. Good Faith Estimate provided on request, as US law requires for self-pay clients.

### Practice facts (fictional)
- Phone: (828) 555-0142. Email: hello@haldentherapy.example
- Downtown office: 21 Carrier Row, Suite 300, Asheville, NC 28801.
- West Asheville office: 418 Laurel Fork Road, Asheville, NC 28806.
- Phone hours: Monday to Friday, 8:00 am to 6:00 pm Eastern. Closed weekends and on listed holidays.
- Intake call windows (honest "next intake call" line): weekdays at 9:30 am, 12:30 pm and 3:30 pm Eastern. Outside hours the line reads the next window, e.g. "Next intake calls: Monday, 9:30 am".
- Groups: Tuesday 6:00 pm grief group (Jonah Whitfield, West Asheville); Wednesday 5:30 pm DBT skills for teens (Marcus Bell, Downtown); Thursday 12:00 pm new parents circle (Priya Raman, telehealth).

### Trust and content rules
- Footer line: "Concept design by Adrocity Studios. Fictional practice."
- No HIPAA claims, no outcomes, rankings or statistics. Sample testimonials are labelled "Sample entry".
- No free-text health details anywhere. The consult form asks only: name, email or phone, best times to contact, insurer. A note above it: "We don't ask about your health here. You can share that with your clinician."
- Crisis copy: "If you are in crisis, call or text 988 to reach the Suicide and Crisis Lifeline. If you are in immediate danger, call 911."
- No em dashes anywhere in copy or code comments.

---

## 11. Engineering notes (summary)
- Next.js App Router, TypeScript, Tailwind v4 with tokens in CSS variables (`@theme`), `output: 'export'`, Netlify static deploy.
- Fonts in `/app/fonts/*.woff2` via `next/font/local`.
- Data in `/content/*.ts` (clinicians, insurers, locations, faq, groups) typed and shared by all features.
- Matcher scoring in `/lib/match.ts` (pure, unit-testable). Consult submission through `/lib/api/consult.ts` with a mock adapter returning a typed result, swappable for a real endpoint.
- 3D in `/components/three/*`, each canvas behind a `<SceneGate>` that decides canvas versus poster.
- Targets: mobile Lighthouse performance 95+ on non-3D routes, LCP under 2.5s, CLS 0, WCAG 2.2 AA.
