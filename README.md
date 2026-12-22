# Astha & Shobhit Wedding Invitation

A responsive, single-page wedding invitation with a maroon and floral design. The [public invitation](https://purvivasu2027.pplx.app) is hosted on Perplexity. The site has no build step or runtime package dependencies.

## What guests see

- **Opening cover and couple profiles:** A floral opening cover, the couple's names in Tangerine script in English, their profiles, and a welcome message. The language switch offers English and Hindi.
- **Wedding events:** A live countdown, calendar links, and event cards grouped by day for 17–19 January 2027.
- **Venue & Travel:** JR Grand Resort details, a map link, travel guidance, and a [Taj Mahal photograph by Yann Forget](https://commons.wikimedia.org/wiki/File:Taj_Mahal,_Agra,_India.jpg) under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The photo is credited on the page and served as a lazy-loaded WebP with a JPEG fallback.
- **Blessings & Wishes:** Guests can write a note and open WhatsApp with the message prefilled. The site does not send the note or collect attendance.
- **Closing family invitation:** The parents' names and family line appear above three new sections. **R.S.V.P.** lists family contacts on the left and **With Best Compliments From** lists acknowledgments on the right. They stack on narrow screens. **Child Request** is centered below both. The existing clickable family phone links remain below these sections.

The opening cover, section reveals, and hover effects respect reduced-motion preferences. The flute soundtrack is opt-in and can be paused at any time.

## Editing and previewing

| What to edit | Where in `index.html` |
| --- | --- |
| Welcome message, profile text, and translated labels | The markup and corresponding entries in `COPY` |
| Event dates, times, and descriptions | `EVENT_GROUPS`; the countdown target is in `CONFIG` |
| Venue photo and attribution | The figure in `#venue`; image files are in `assets/` |
| R.S.V.P., compliments, and Child Request | `.family-notes` inside `#family` |
| Theme, layout, and motion | The inline stylesheet |

Run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000` to preview locally. For GitHub Pages or another static host, serve the repository root with its `assets/` directory intact. Pushing to GitHub does not update the Perplexity-hosted invitation; publish that version separately.
