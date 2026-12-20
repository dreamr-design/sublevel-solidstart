# Sublevel Audio: design DNA

Sublevel Audio, a fictional label and collective of 26 club producers and DJs (Rotterdam and Montréal, since a 2016 basement Thursday night), selling royalty-free sample packs on a credits subscription (Starter, Producer, Label), a Booth tier of DJ tools (BPM and key finder, Camelot wheel, stem splitter, DJ edits and transitions), and single packs outright.

This file is for whoever extends the site next, a person or an AI assistant. Read it before adding a page or a section, then match the voice below instead of inventing a new one.

## Identity

- Business: Sublevel Audio
- Niche: A music sample site: sample packs for sale plus DJ tools; modern, sexy, sleek and simple
- Voice: real copy, specific numbers, no filler. Never lorem ipsum.

## Art direction

- Reference: 1990s white-label club records and the booth they were played in. Plain black sleeves with a catalogue number stamped in the corner, a DJ booth at 4 AM lit by one warm lamp, and the indigo haze of a smoke machine across the room.
- Signature move: the playable sleeve. Every pack is a CSS-only record sleeve with its catalogue number, and its preview plays like a deck, the waveform filling in ember as it runs.

## Palette

A black room lit by one ember light, with an indigo haze that only ever appears as glow or cover art.

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#08080a` | Page background, near-black |
| `--bg-2` | `#0f0f12` | Tiles, cards, plans, quotes, table header |
| `--bg-3` | `#16161a` | Play buttons, wheel segments, readouts, credit rows, active nav |
| `--bg-4` | `#1e1e23` | Wheel segment hover |
| `--line` / `--line-2` | `#232329` / `#34343c` | Hairlines, borders, idle waveform bars |
| `--text` | `#f3f1ec` | Warm white text |
| `--muted` | `#a3a0a9` | Secondary text, second half of every headline |
| `--ember` | `#ff5a3c` | The one accent: primary buttons, genre labels, played waveform, active key, featured plan, focus rings |
| `--ember-hi` | `#ff7a5f` | Button hover, horizon sun |
| `--on-ember` | `#0b0b0d` | Text on ember and on light avatars |
| `--haze` | `#4636e0` | Indigo glow and cover art only |
| `--lilac` | `#9d92ff` | Stem lanes, crossfade curve, arcs cover |
| `--bone` | `#e8e2d6` | Cover type, bar and dot cover art |

Accent (primary buttons, the chat button): `#ff5a3c`, the ember.

## Type

Funnel Display (500, tight negative tracking) for headlines, prices, figures, the wheel hub and the wordmark, paired with its sibling Funnel Sans for body copy and UI, so the whole site reads as one family. Fragment Mono is the gear voice: kickers, BPM, key and file counts, timers, table heads and the Camelot labels. Fluid `clamp()` scale on `:root`, `--step--1` to `--step-5`.

Families loaded: Funnel Display, Funnel Sans, Fragment Mono.

## Scale and spacing

- `--step--1`: `clamp(0.8rem, 0.78rem + 0.1vw, 0.875rem)`
- `--step-0`: `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)`
- `--step-1`: `clamp(1.2rem, 1.1rem + 0.45vw, 1.45rem)`
- `--step-2`: `clamp(1.5rem, 1.3rem + 0.9vw, 2rem)`
- `--step-3`: `clamp(2rem, 1.55rem + 2vw, 3.2rem)`
- `--step-4`: `clamp(2.5rem, 1.8rem + 3.4vw, 4.75rem)`
- `--step-5`: `clamp(2.9rem, 1.9rem + 5.2vw, 6.5rem)`
- `--space-1`: `0.5rem`
- `--space-2`: `0.75rem`
- `--space-3`: `1rem`
- `--space-4`: `1.5rem`
- `--space-5`: `2.25rem`
- `--space-6`: `3.5rem`

## Signature moves

1. **Club light, not neon.** Every page opens on near-black with two blurred light pools (ember low right, indigo high left) that drift slowly. Headlines split into warm white and muted grey ("Sounds for the hours *after midnight.*"), and ember is reserved for things you can act on or hear.
2. **Cover art as the only imagery.** Six CSS-only sleeve designs (ember rings, an ember-indigo orb, bone bars cut by an ember line, a dot grid with one ember sun, an indigo horizon at sunset, lilac arcs), each with a catalogue number and title. The hero sleeve floats with a frosted "now playing" card over its corner. The only image files are the blog covers (`assets/img/blog/<slug>.svg`), one per post, drawn in the same language: the sleeve designs redrawn as SVG, ember glow, indigo haze, a half-played waveform.
3. **Previews that behave like a player.** Every pack has a play button and a seeded waveform built by `main.js`. Pressing play fills the bars in ember and runs the timer, only one plays at a time, and the fill steps once a second under reduced motion. On phones the pack cards turn into compact rows with the cover as a thumbnail.
4. **DJ tools as a bento.** An interactive SVG Camelot wheel (click or keyboard a key; its neighbours and relative major or minor light up, and a live readout names them), a BPM, key and energy readout, a four-lane stem splitter with a muted vocal, and a 32-bar crossfade diagram. Pricing uses subgrid so every plan's price, credit row and button line up, with a Monthly / Yearly toggle that reprices all four plans.

## Page anatomy

Each page is one `<main>` of sections, in this order:

- **index**: `.hero`, `.section`, `.section`, `.section`, `.section`, `.section`
- **pricing**: `.page-head`, `.section`, `.section`, `.section`, `.section`
- **about**: `.page-head`, `.section`, `.section`, `.section`, `.section`, `.section`, `.section`
- **contact**: `.page-head`, `.section` holding `.contact`: the `.contact-form` panel (a channel strip with mono labels) beside `.tile` panels for the two studios and the before-you-write list
- **blog**: `.page-head`, `.section` holding `.posts`, a grid of identical `.post-card` blocks (the post's cover in a sleeve, tag, title, excerpt, byline and date), one per post, then the `.pagination` bar's newer and older links
- **blog-post**: `article.post` with a `.post-head` page head (kicker, title, lead, `.post-meta`), the post's cover as the `.post-lead` image, the `.post-body` prose column (about 40rem wide) and a back link

Shared across pages: the header (skip link, logo, nav, one primary button) and the footer (logo, link columns, copyright, the credit line).

## Motion

Keyframes: `drift`. Every animation stops under `prefers-reduced-motion: reduce`.

## Rules

- One `h1` per page, headings in order, every image with meaningful `alt`.
- Text contrast at least 4.5:1 on every ground.
- No horizontal scroll from 360px to 1440px wide.
- No em dashes anywhere. Use a comma, a colon, parentheses or a new sentence.
- Behavior lives in `assets/js/main.js`, never inline in HTML or SVG.
- New sections reuse the existing tokens and class patterns before adding any.

## References

- Splice: monthly credit tiers, one credit per sound, sounds kept after cancelling.
- Epidemic Sound (via Mobbin): a dark, restrained music site with big headings and lots of empty space.
- Mixed In Key: the Camelot wheel and energy levels presented as a product feature, not a manual.
