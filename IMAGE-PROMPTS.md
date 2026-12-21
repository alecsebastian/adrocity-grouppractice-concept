# Halden: image and video prompt pack (landing page, round 3)

Use this file as a spec. Each shot has a job on the page, an aspect ratio, a light, and one colour anchor. Do not swap these between shots: the variety of light and colour is what fixes the "sterile" feeling.

---

## 0. Why the current set feels sterile (so we don't repeat it)

1. **The same picture, again and again.** Hero, team, journey and portraits all show the same hazy ridge at the same peach sunset. Nine views of one mood read as wallpaper.
2. **Low contrast, low saturation.** Everything is milky pastel with no true darks. With paper-white UI around it, the page has no depth.
3. **Low resolution.** The largest file is 1344 px wide. A full-bleed hero on a 1440 px laptop at 2x density needs 2880 px, so the current images go soft.
4. **No colour accent anywhere.** Inspo 1 (Stillness) works because deep forest green holds the page together. Ours has nothing like it.

## 1. The colour world (applies to every shot)

One place: the Blue Ridge around Asheville, early summer. Real, lived-in and rich, not misty pastel.

| Role | Colour | Where it shows up in pictures |
|---|---|---|
| Anchor dark | Deep forest green, near black in shadow (~#1C3328) | Rhododendron thickets, porch shade, pine silhouettes |
| Signature | Phacelia violet / wild bergamot lilac (~#9B7FD0) | Wildflowers, dusk sky, a throw blanket, a mug |
| Warmth | Low golden amber (~#E9A456) | Sun on skin, lamp light, wood grain |
| Breath | Warm cream (~#F3EEE4) | Linen, knitwear, plaster walls |

Each shot below names its **colour anchor**: the one colour that should dominate that frame.

## 2. Master style block (paste at the end of EVERY prompt)

> Shot on a full-frame cinema camera with Kodak Portra 400 colour science, natural film grain, gentle halation around highlights. True deep shadows and clean highlights with real contrast, not hazy or washed out. Rich but believable colour: deep forest greens, warm amber light, touches of violet wildflowers. Editorial photography for a premium wellness brand, quiet and observed, never posed. Photorealistic, sharp focus on the subject, natural skin texture with pores and fine lines, real fabric texture. No text, no letters, no logos, no watermark, no signature, no borders, no frames.

### Negative rules (Midjourney: `--no` list; Gemini: append as "Avoid: ...")

> text, watermark, logo, signage, HDR, oversaturated teal-and-orange grade, plastic or airbrushed skin, stock-photo smile, looking into camera (except portraits), crying, head in hands, tissue box, clipboard, couch with therapist taking notes, extra fingers, warped hands, duplicated limbs, cartoon, illustration, 3D render, lens flare streaks, vignette, haze over the whole frame

### Generator settings

- **Midjourney v7:** add `--style raw --stylize 150 --q 2` plus the `--ar` given per shot. Upscale with **Upscale (Creative)** at 2x. Use `--sref` with your hero image on every later shot so the series stays consistent.
- **Gemini / Nano Banana Pro:** ask for **4K output** and the aspect ratio in words ("16:9, 4K"). For the portraits and the second half of the set, attach the approved hero as a style reference and say "match the colour grade and film look of the reference image".
- **Delivery minimums:** full-bleed images at least **3840 px** on the long edge; framed cards at least **2000 px**. Export PNG. I handle cropping, the generator mark and AVIF/WebP.
- **File names:** use the names given below so they drop straight into the build.

---

## 3. The shots

### 01 `hero` and `hero-mobile`: full-bleed hero (also the source for the hero video)
- **Job:** the five-second frame. "Calm, competent, I can reach out." Huge headline sits centred in the upper third, so that area must be quiet sky.
- **Aspect:** 16:9 (`--ar 16:9`) and a separate 9:16 (`--ar 9:16`) with the person lower in frame.
- **Light:** last 20 minutes before sunset, sun just above the far ridge, camera-left.
- **Colour anchor:** amber against deep forest green.

> Wide cinematic photograph of a sloping mountain meadow in the Blue Ridge at golden hour, early summer. In the lower right third, a woman in her thirties sits in a weathered wooden Adirondack chair, seen from three-quarter behind, wrapped in an oatmeal knit cardigan, holding a ceramic mug in both hands, her face turned toward the view in soft profile. Beside her an empty second chair faces the same view, slightly angled toward her, as if waiting for someone. Foreground of tall grass and violet phacelia and wild bergamot flowers, softly out of focus and backlit so the petals glow. Middle ground of dark rhododendron and pine in deep forest green shadow. Behind, five layered ridges fading from deep green to soft blue. The upper 40 percent of the frame is open clear sky, warm gold at the horizon cooling to pale blue at the top, with one thin wisp of cloud. Low sun camera-left rims her hair and shoulders in amber light. Camera at seated eye height, 35mm lens, f/2.8.

*Why the empty chair:* it says "there is a seat for you" without a word of copy. It is the whole brand promise in one prop.

### 02 `hero-film-card`: small framed card in the hero ("Meet the practice, 60 sec")
- **Job:** the Stillness-style video chip that sits bottom-right of the hero. This still is its poster and the source for the clip.
- **Aspect:** 4:3. **Light:** soft morning window light. **Colour anchor:** cream and amber.

> Interior photograph of a calm therapy room in a converted Asheville craftsman house, morning. Two mismatched armchairs, one moss-green velvet and one cream boucle, face each other at a slight angle beside a tall paned window. Low wooden side table with a ceramic lamp switched on, a stoneware cup and a small jar of violet wildflowers. Sun falls through the window onto the wide-plank oak floor in long soft rectangles. Plaster walls in warm cream, one shelf of books and a trailing pothos. Nobody in the room. Camera at seated height, 28mm, gentle depth of field.

### 03 `feelings`: "Sound familiar?" section
- **Job:** recognition, not distress. A person thinking, not suffering.
- **Aspect:** 4:5 (`--ar 4:5`). **Light:** blue hour, the window glowing warm. **Colour anchor:** dusk violet with one amber window.

> Quiet editorial photograph at blue hour. A man in his late twenties sits on the top step of a wooden front porch of a small mountain house, forearms on his knees, a phone face-down beside him, looking out into the yard deep in thought. Behind him one window glows warm amber. The sky above the treeline is deep violet fading to indigo, the first star visible. Fireflies soft as bokeh in the dark green yard. He is lit only by the window glow on one side of his face. Calm, contemplative, not sad. 50mm, f/2.

### 04 `matcher`: backdrop behind the frosted matcher card
- **Job:** a background that holds a big white form on its left half without fighting it.
- **Aspect:** 16:9. **Light:** bright late morning. **Colour anchor:** cream and fresh green.

> Wide interior photograph of a bright, sunlit waiting room in an Asheville therapy practice. Right half of the frame: a deep window seat with linen cushions and a folded violet wool throw, big windows looking out onto green summer trees, a ceramic water carafe and glasses on a small table, a large fiddle-leaf fig. Left half of the frame: a calm, softly lit plaster wall in warm cream with almost no detail, so text can sit over it. Soft sunbeams across the floor. Nobody in the room. 24mm, f/5.6, everything gently in focus.

### 05 Team portraits (same people, new settings)
- **Job:** "these are real, warm, competent people". Today all six share one sunset backdrop; that is the monotony. Each person now gets their own setting from the practice and their own colour.
- **Aspect:** 4:5. **Framing:** chest up, eyes on the upper third line, looking into camera with a relaxed closed-mouth half smile. 85mm, f/2.
- **For consistency:** attach the person's current portrait as a character reference so faces stay the same (Midjourney `--cref <url> --cw 80`; Gemini: "same person as the reference image").

Template: `Editorial portrait of [PERSON], a therapist, [SETTING]. [LIGHT]. Looking into the camera with a relaxed, closed-mouth half smile, calm and attentive. 85mm, f/2, chest-up, background softly out of focus.` + master style.

| File | PERSON (match current image) | SETTING | LIGHT and colour |
|---|---|---|---|
| `team-maya-okafor` | Black woman in her fifties, short natural curls, rust linen shirt | in her office beside a tall bookshelf and a window | warm lamp plus window, amber and rust |
| `team-daniel-reyes` | Latino man in his late thirties, short dark hair, trimmed beard, navy henley | on the back porch of the practice, string lights out of focus | late golden hour, amber on forest green |
| `team-hannah-lindqvist` | Scandinavian woman in her forties, shoulder-length ash-blonde hair, cream cardigan | in the bright waiting room by the window seat | soft daylight, cream with a violet throw behind |
| `team-priya-raman` | South Asian woman in her late thirties, long dark braid over one shoulder, sage green tunic | in the garden of the West Asheville office among rhododendron in flower | open shade, magenta blossoms behind |
| `team-marcus-bell` | Black man in his early thirties, short hair, grey crewneck sweater | in the group room with a circle of mismatched chairs behind him | overcast window light, slate blue and green |
| `team-sofia-castellanos` | Latina woman in her late forties, shoulder-length wavy dark hair, terracotta knit top | on a stone path in a meadow of violet phacelia | early evening, violet and gold |

### 06 Modalities (bento cards, 4:5 each)
- **Job:** "what the work looks like in the room". Each card shows the setting and the feeling, never the issue.
- One colour per card, so the bento reads as a spectrum, not five beige boxes.

| File | Prompt core (+ master style, `--ar 4:5`) | Colour anchor |
|---|---|---|
| `mod-cbt` | Close detail of two hands at a wooden table, one holding a pencil over an open notebook with a hand-drawn grid (no legible words), a cup of tea, morning window light raking across the paper. | cream and amber |
| `mod-couples` | Two people seen from behind, sitting on a sofa facing a window, a little space between them, one hand resting on the cushion toward the other. Afternoon light, moss green walls. | moss green |
| `mod-groups` | A circle of eight mismatched wooden and upholstered chairs in a wide room with tall windows at dusk, two lamps on, a low table with a jar of wildflowers in the centre. Empty, waiting. | dusk violet and amber |
| `mod-teens` | A teenager in a hoodie sitting sideways in a big armchair, sneakers up, holding a fidget cube, half-smiling at something off-camera. Bright afternoon, colourful books behind. | fresh leaf green and sky blue |
| `mod-trauma` | A single person walking slowly along a sunlit forest path under a canopy of rhododendron, seen from behind, light breaking through in shafts. | deep forest green with gold shafts |

### 07 Journey: three stills that crossfade on scroll (3:2 each)
Same place, three times of day: the story of reaching out is told by the light changing.

| File | Prompt core (+ master style, `--ar 3:2`) |
|---|---|
| `step-1` | Pre-dawn. A kitchen table by a window, a phone glowing face-up beside a mug, the mountains outside deep blue with a violet edge of dawn. Nobody in frame. |
| `step-2` | Mid-morning. The same window from outside: the front door of a craftsman house standing open, porch in sun, two chairs, a fern. |
| `step-3` | Golden hour. Two people seen from behind walking up a meadow path toward the ridge, talking, the low sun ahead of them, violet flowers along the path. |

### 08 Locations (4:3 each)

| File | Prompt core (+ master style, `--ar 4:3`) |
|---|---|
| `office-downtown` | Exterior of a restored two-storey brick building on a quiet downtown Asheville street at early evening, upstairs windows warm and lit, a street tree, people blurred on the sidewalk. No readable signs. |
| `office-west` | A pale sage craftsman bungalow with a deep front porch, rocking chairs, a garden of rhododendron and coneflowers, late afternoon sun. No readable signs. |

### 09 `breathe`: the breathing moment
- **Job:** the one section with no task. This is where your phacelia video belongs (see section 4). This still is its poster and fallback.
- **Aspect:** 16:9, sized for full bleed (3840 px).

> Eye-level photograph from inside a field of violet phacelia flowers at golden hour, the nearest blooms soft and glowing in the foreground, a few tall yellow wild mustard stems rising against the sky. A soft lilac and gold sky with long low clouds, the horizon low in the frame. Calm and spacious, the upper half open sky.

### 10 `footer-hills`: giant wordmark sits over this
- **Aspect:** 21:9 (`--ar 21:9`). **Light:** blue hour. **Colour anchor:** deep forest green to violet.

> Ultra-wide photograph of rolling Blue Ridge hills at blue hour, five ridgelines stepping back from deep forest green in the foreground to violet and soft blue at the horizon, the sky a smooth gradient from lilac to deep indigo, a few warm house lights scattered in the nearest valley. The top half of the frame is clean sky.

### 11 NEW `evening-band`: the dark green band (Stillness "Integrated care" / Road Trips "Trips you'll love")
- **Job:** a cinematic, dark full-bleed scene that service cards float over. This is the section that adds real colour and depth to the page.
- **Aspect:** 16:9, 3840 px.

> Cinematic wide photograph at deep blue hour: a small craftsman house with a lit wraparound porch sits alone on a meadow rise, its windows warm amber, string lights along the porch rail. Around it, dark forest green hills, fireflies in the long grass, the sky deep violet-blue with the first stars. The house sits in the upper middle third; the lower third is dark meadow, quiet enough for cards to sit on top.

---

## 4. Video: yes, with rules

**Your `Lillies.mp4` is beautiful but only 736 × 414.** Full bleed would stretch it about 5x and it would look smeared. Three options, best first:
1. **Find the original.** If it's stock footage, download the 4K or 1080p master (and check the licence covers commercial web use).
2. **Generate it.** Animate still 09 (`breathe`) with image-to-video (Kling 2.x, Veo 3 or Runway Gen-4), using the motion prompt below.
3. **Use it small.** At its size it works only in a card about 400 px wide.

### Where video goes (no more than two on the page)

| Slot | Clip | Why |
|---|---|---|
| Hero background | Still 01, animated: grass and flowers sway, the steam from her mug rises, light shifts slightly. 8 s seamless loop. | Life in the first frame without asking for attention |
| Breathing section | Phacelia field (your clip or the generated one), full bleed, paced to the 4-second breath guide | The one section with no task; motion IS the content |
| Hero film card | Still 02, a slow push-in across the empty room. Plays on hover or tap only | Like the Stillness "Our treatment" chip; a promise of a real place |

### Motion prompt (image-to-video)

> Locked-off camera, no camera movement [hero/breathe] OR an extremely slow push-in [film card]. Gentle breeze moves the grass and flowers in soft, slow waves. Light shifts very slightly as a thin cloud passes. Steam rises softly from the mug. People move only with breathing and small natural shifts, no walking, no gestures, no head turns. No new objects appear. Real-time speed, cinematic, calm. Seamless loop: the last frame matches the first.

**Delivery:** 1080p minimum (4K for the hero if the tool allows), 6 to 10 s, no audio. I'll encode to AV1 + H.264 at about 2 to 4 MB, give each clip a poster frame, and show the still instead under reduced motion and on slow data.

---

## 5. What to send back
- PNGs named as above, at the minimum sizes.
- Pick your favourite of each, but send me two hero options if you're torn.
- Any video clips, plus the original of `Lillies.mp4` if you can find it.
