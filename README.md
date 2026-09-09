# Astha & Shobhit — Wedding Website

A static, fully responsive single-page wedding site. No build step, no dependencies —
deploy the folder as-is to GitHub Pages, Netlify, or any static host.

## Structure

```
wedding-site/
├── index.html        # all sections + inline SVG botanical line art
├── css/style.css     # design tokens, layout, day/evening themes
├── js/main.js        # countdown, scroll reveals, lightbox, RSVP, theme toggle
└── assets/           # optimised imagery + favicon
```

## Design system

- **Palette (royal Rajasthani)** — deep saturated jewel grounds throughout: an
  aubergine/wine base (`#2A0F22`) alternating with royal indigo (`#1B1038`),
  surfaces in `#3A1730`, warm ivory text (`#F7E7C8`), marigold gold (`#E3B857`)
  rules and links, rani pink (`#F4A3BD`) for times and details. A second
  "midnight indigo" theme (`#0F1230`) follows the visitor's system preference and
  has a manual toggle in the header.
- **Type** — Marcellus for headings and dates, Cormorant Garamond for the couple's
  names, Inter Light for body text.
- **Motion** — opacity + 14px fade-in on scroll, slow image zooms, a slowly
  rotating mandala behind the hero. All motion is disabled under
  `prefers-reduced-motion`.
- **Motifs** — hand-written inline SVG (`#sprig` lotus rosette, `#divider`
  mandala rule, `#branch` jaali column, `#bloom` mandala) used as section dividers
  and margin accents. Recolour via `currentColor`. Gallery tiles and event cards
  use a jharokha arch silhouette.

## Editing content

| What                | Where                                                      |
| ------------------- | ---------------------------------------------------------- |
| Names, dates, venue | `index.html` — hero, event days, footer                    |
| Countdown target    | `js/main.js` → `new Date('2027-01-17T11:00:00+05:30')`      |
| Event times         | `index.html` → `.event-card .meta`                          |
| RSVP address        | `js/main.js` → `RSVP_EMAIL`                                 |
| Colours             | `css/style.css` → `:root` and `[data-theme='dark']` blocks  |

Gallery images are AI-generated placeholders in the royal Rajasthani palette — swap the files
in `assets/` (keep the filenames) or update the `<button class="shot">` entries.

## RSVP

The form validates in the browser and then opens the guest's mail app with a
pre-filled message. To collect responses automatically instead, point the `<form>`
at a Formspree or Google Forms endpoint and delete the `mailto:` block in
`js/main.js` (section 7).

## Deploy to GitHub Pages

```bash
cd wedding-site
git init && git add . && git commit -m "Wedding site"
git branch -M main
git remote add origin git@github.com:<user>/<repo>.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Source: `main` / root**.
