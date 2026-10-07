# DevanshSharmaT-T.github.io

[![Live on GitHub Pages](https://img.shields.io/badge/live-devanshsharmat--t.github.io-2d1f24?style=flat-square)](https://devanshsharmat-t.github.io)
[![Code: MIT](https://img.shields.io/badge/code-MIT-ec0000?style=flat-square)](LICENSE.md)
![No build step](https://img.shields.io/badge/build-none-00aeef?style=flat-square)

A one-page contact card for Devansh Sharma, full-stack developer. It is
designed like a printed manga weekly ("Weekly misprint"): newsprint grain,
off-register ink plates, a halftone stamp, and a developer licence card with
a holographic foil that answers the cursor.

**Live:** [devanshsharmat-t.github.io](https://devanshsharmat-t.github.io) ·
**Main site:** [devansh-sharma-dev-profile.vercel.app](https://devansh-sharma-dev-profile.vercel.app)

![Contact page in light mode: "Write in" heading, a postcard with every address, and a tilted developer licence card with holographic foil](docs/preview-light.webp)

| Negative print | Mobile |
|---|---|
| ![The same page with paper and ink swapped](docs/preview-dark.webp) | ![The page stacked into one column on a phone](docs/preview-mobile.webp) |

## What is on the page

- **Send an email** opens a new email to `sharmadevansh795@gmail.com`.
- **The postcard** lists every address: email, website, LinkedIn, GitHub and
  the résumé PDF.
- **The licence card** leans toward the cursor from anywhere on the page.
  Its foil shifts colour as it tilts, and a security hologram (the skull
  from the postcard stamp) shows in the light around the cursor.
- **Paper stocks** switch between four paper and ink pairs: rose, mint, sky
  and ash. The choice is remembered.
- **Negative print** swaps paper and ink, the site's dark mode.

## How it is built

No framework and no build step. GitHub Pages serves `index.html`,
`styles.css` and the assets as they are, and one small inline script handles
the switches and the card.

### Print effects in CSS

- **One ink on one paper.** Every colour on the page comes from a `--paper`
  and `--print` pair. Paper stocks set the pair; negative print swaps it.
- **Misregistration.** The card name is overprinted by two colour plates, a
  few pixels off, using `mix-blend-mode` (multiply on light paper, screen on
  dark).
- **Halftone.** The postcard stamp is a dot screen made from a radial
  gradient multiplied onto the image, then thresholded with
  `filter: contrast()` and recoloured in the ink.
- **Newsprint grain.** An inline SVG `feTurbulence` texture, drawn once as a
  background image.

### The holographic card

Four layers sit over the card, each set from the cursor through CSS custom
properties:

| Layer | Technique |
|---|---|
| Diffraction | A repeating spectrum built from the three foil colours, darkened and `color-dodge`d, so only the light parts of the card pick up colour. |
| Ink tint | The same spectrum screened faintly over the dark ink, so the card reads as foil. |
| Security hologram | A cut-out of the skull art used as a `mask-image` over the spectrum, intersected with a radial mask at the light point. |
| Glare | A white radial gradient at the cursor, `overlay`. |

The script eases each value per animation frame, so the card glides instead
of snapping. Every layer scales with a `--tilt` value, so the photo reads
true while the card is still and the foil only flares at an angle.

The foil technique is adapted from Simon Goellner's
[Pokémon Cards CSS](https://github.com/simeydotme/pokemon-cards-css).
The full walkthrough, with the maths and the browser quirks, is in
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

### Built to be found

The page is set up for search engines, link previews and AI assistants:

- Open Graph and Twitter cards with a 1200 x 630 preview image.
- JSON-LD `ProfilePage` and `Person` data, linked to the main portfolio and
  every profile through `sameAs` and `rel="me"`.
- `robots.txt` that allows search, AI retrieval and AI training crawlers by
  name, plus a `sitemap.xml`.
- `llms.txt`, a plain-language brief for language models, and `humans.txt`.
- A styled `404.html` ("Return to sender") for any missing path.

### Accessibility

- Visible focus ring on every control, in the accent colour.
- The card is one `role="img"` with a full text label; the foil layers are
  `aria-hidden`.
- Switches are real buttons with `aria-pressed`.
- `prefers-reduced-motion` turns off the tilt and the foil movement.
- Below 768px the layout stacks into one column.

## Run it locally

Needs [Bun](https://bun.sh).

```sh
bun install
bun run dev
```

Then open <http://localhost:4321>. Set `PORT` to use another port. The
server (`index.ts`) serves the files exactly as GitHub Pages does.

URL options for previews:

| Option | Effect |
|---|---|
| `?dark` | Opens in negative print |
| `?stock=mint` | Opens on a paper stock: `rose`, `mint`, `sky` or `ash` |

## Project structure

```
index.html          The page and its inline script
styles.css          Tokens, print effects, layout and the holographic card
404.html            "Return to sender" page for missing paths
index.ts            Local preview server (Bun), serves 404.html like Pages
robots.txt          Crawler rules, by name
sitemap.xml         Page, preview image and résumé
llms.txt            Brief for language models
humans.txt          Credits
site.webmanifest    Name, colours and icons
assets/             Photo, stamp and hologram art, preview image, favicons
Resume/             Résumé PDF
docs/               Architecture notes and README screenshots
```

## License

The code is MIT. The photo, artwork, résumé and biographical text are all
rights reserved, so if you fork this for your own contact page, swap them for
yours. Details in [LICENSE.md](LICENSE.md).

## Credits

- Holographic foil: adapted from
  [simeydotme/pokemon-cards-css](https://github.com/simeydotme/pokemon-cards-css).
- Type: [Dela Gothic One](https://fonts.google.com/specimen/Dela+Gothic+One)
  and [BIZ UDPGothic](https://fonts.google.com/specimen/BIZ+UDPGothic), from
  Google Fonts.
