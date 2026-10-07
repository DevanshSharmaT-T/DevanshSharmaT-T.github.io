# Architecture

How the contact page is put together, and why. For setup and an overview,
see the [README](../README.md).

## Principles

- **No build step.** GitHub Pages serves the repository as it is. What is in
  the repo is exactly what the browser gets, so there is nothing to compile,
  bundle or cache-bust. `.nojekyll` stops GitHub from running Jekyll over it.
- **One stylesheet, one inline script.** About 350 lines of CSS and 70 of
  JavaScript. No dependencies at runtime.
- **The effect is the content.** The page has one job (show every way to get
  in touch) and one memorable thing (the holographic card). Everything else
  stays quiet.

## The print system

The page is styled as a sheet from a printed manga weekly. The whole colour
system rests on two variables.

```css
.ch-connect { --paper: var(--stock); --print: var(--ink); }
:root.dark .ch-connect { --paper: var(--ink); --print: var(--stock); }
```

Every element is drawn with `--paper` (background) and `--print` (ink). That
gives two features for free:

- **Paper stocks.** The picker sets `data-stock` on `<html>`, which swaps
  `--stock-connect` and `--ink-connect`. Rose, mint, sky and ash each have
  one paper and one ink.
- **Negative print** (dark mode) swaps paper and ink. Nothing else needs a
  dark variant.

The licence card is printed on the opposite plate to the page: it sets
`--paper: var(--ink)` on itself, so it is dark on a light page and light on
a dark one.

### Process plates

Off-register colour comes from two plates, `--plate-1` and `--plate-2`. On
light paper they overprint with `multiply`, like subtractive ink; in negative
print they switch to `screen`, like light. The card name uses them through
`::before` and `::after` copies of its own text (`content: attr(data-text)`),
nudged a few pixels apart.

### Halftone

The postcard stamp is a one-ink halftone done entirely in CSS:

1. A radial-gradient dot grid is multiplied onto the image
   (`background-blend-mode: multiply`).
2. `filter: grayscale(1) contrast(28)` thresholds it into hard dots.
3. A `::after` layer in `--print` recolours the dots with `lighten` or
   `darken`.

### Grain

An SVG `feTurbulence` noise, inlined as a data URL and drawn once as a
background on `.page::before`. No live filter runs.

## The holographic card

### Motion

The script listens for `pointermove` on the whole window, not only the
card, so the card answers the cursor from anywhere on the page. For each
event it works out where the cursor sits relative to the card's centre, as
`x` and `y` from -1 to 1, and sets a goal for each custom property:

| Property | Meaning | Mapping |
|---|---|---|
| `--rx`, `--ry` | Card rotation | `-y * 18deg`, `x * 22deg` |
| `--gx`, `--gy` | Light point | follows the cursor |
| `--sx`, `--sy` | Diffraction position | against the cursor, fast |
| `--hx`, `--hy` | Hologram position | with the cursor, slower |
| `--tilt` | How far the card leans, 0 to 1 | distance from centre |

A `requestAnimationFrame` loop eases each value 12% of the way to its goal
per frame, so the card glides rather than snapping, and stops itself once
everything has settled. When the cursor leaves the window, every goal resets
to a resting pose. With `prefers-reduced-motion`, the handler does nothing.

### Layers

Four layers sit over the card face, each a full-size absolutely positioned
element.

1. **Diffraction** (`.card::before`). A repeating spectrum built from the
   three foil colours, on a 400% background so it can slide. It is darkened
   with `brightness(0.42)` and then `color-dodge`d. Dodge brightens in
   proportion to what is already light, so the white wall in the photo and
   the card text flare while the dark ink only tints. This is the same trick
   the Pokémon Cards CSS project uses.
2. **Ink tint** (`.card::after`). The same spectrum, `screen`ed at very low
   opacity, so the dark parts of the card read as foil rather than paint.
3. **Security hologram** (`.card-holo`). The spectrum masked twice: by a
   cut-out of the skull from the postcard stamp (white, with the linework in
   the alpha channel), and by a radial gradient at the light point. The two
   masks are combined with `mask-composite: intersect`, so the skull only
   shows where the light falls. It slides the opposite way to the
   diffraction, so the layers move against each other, as real holograms do.
4. **Glare** (`.card-glare`). A white radial gradient at the light point,
   `overlay`.

Every layer's opacity is a function of `--tilt`, close to zero at rest. The
photo reads true while the card is still; the foil only flares when it
leans.

### Negative print

On the light card, `color-dodge` and `screen` have nothing left to brighten,
so the diffraction and hologram switch to `multiply` and the ink tint turns
off. Because the hologram is a cut-out mask rather than white-on-black art,
it works in both modes without inverting.

### Browser notes

- **Firefox and `oklch`.** Repeating gradients that interpolate `in oklch`,
  or that use `color-mix()` stops, render in Firefox as one solid colour
  with a thin stripe. The in-between spectrum colours are fixed hex values
  for that reason.
- **`background-blend-mode` applies to every layer,** including the bottom
  one against the background colour. List one mode per layer
  (`multiply, normal`), or the bottom image blends into black.
- **`mask-composite`.** The standard `intersect` is paired with the WebKit
  `source-in` for Safari.

## Discoverability

The page is built to be found by people, search engines and AI assistants.

| File | Purpose |
|---|---|
| `<head>` meta | Canonical URL, description, Open Graph and Twitter cards with a 1200 x 630 preview (`assets/og-card.jpg`) |
| JSON-LD | A `ProfilePage` whose `mainEntity` is a `Person`, linked by `sameAs` to the main portfolio's `#person` node and every profile |
| `rel="me"` links | Identity links that tie this page to the main site, GitHub, GitLab and LinkedIn |
| `robots.txt` | Allows search, AI retrieval and AI training crawlers by name, and points to the sitemap |
| `sitemap.xml` | The page, its preview image and the résumé |
| `llms.txt` | A plain-language brief for language models: who, how to reach him, what to cite |
| `humans.txt` | Credits for people |
| `site.webmanifest` | Name, colours and icons for "add to home screen" |
| `404.html` | A styled "Return to sender" page; GitHub Pages serves it for any missing path |

## Local preview

`index.ts` is a static file server on `Bun.serve()`. It serves files raw,
not through Bun's HTML bundler, so local behaviour matches GitHub Pages
exactly, including the 404 page for missing paths.
