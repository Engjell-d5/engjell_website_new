# Redesign: Build what lasts (December 2026)

Design references and brand direction for the engjellrraklli.com redesign, agreed in the 15 Dec 2026 brand sessions.

- `brand-direction.md`: the brand platform (positioning, proof, voice, look, sitemap). Source of truth for copy and rules.
- `pages/*.html`: one static design reference per page, open in a browser. They are references to port, not code to ship.
- `brand/`: the ER monogram (SVG), favicon, avatars and colour tokens.
- Live canvas with every board: https://claude.ai/artifact/BoAM1U5D7UuEHUdGN2q3Gk

## Pages and routes

| Reference | Route | Notes |
|---|---|---|
| `pages/home.html` | `/` | Hero "Build what lasts.", proof row, rings + timeline, quote band, companies, client logos, notes, work with me |
| `pages/story.html` | `/about` | Entity page: answer-first summary, facts, four chapters, rings timeline, stages and press, FAQ (add FAQPage schema) |
| `pages/companies.html` | `/ventures` | division5 and divisionAI, client logos, engineering team call to action |
| `pages/notes.html` | `/journal` | Guide card, topic filters, essays grid, podcast, annual series and newsletter (both proposals, hide until real) |
| `pages/work.html` | `/work` | Three ways to work together + contact form; `/contact` redirects here |
| `pages/press.html` | `/press` (new) | Fact sheet, three bios that open with the same sentence, photos, logo downloads, coverage |
| `pages/building-in-albania.html` | `/building-in-albania` (new) | Outline only; chapter text still to be written with Engjell |
| [Design canvas: Logos board](https://claude.ai/artifact/BoAM1U5D7UuEHUdGN2q3Gk#artboard-Logos18) | none | The monogram, wordmark, lockups, colour versions, favicon and avatars |

Retire with 301 redirects (check backlinks first): `/ai-guide` → `/journal`, `/founder-questions` → `/building-in-albania`, `/contact` → `/work#contact`.

## Look

- Colours: see `brand/tokens.css`. Pine #075143 and tangerine #FF924F, with graphite #242424 type on warm white #FCFBF9 and stone #EFEDE9 panels, chosen by Engjell on 16 Dec 2026. Pine is the signature and the text accent (ER mark, Home headline, quote band, rings); the footer in pine #075143 too (lifted from deep pine #03261F, which read as black). Tangerine only fills buttons (graphite text), never text or thin lines. Variable names kept from the forest palette: --forest is pine, --paper warm white, --ink graphite, --sand stone.
- Type (locked by Engjell on 16 Dec 2026): Schibsted Grotesk in sentence case. Headlines 600, name beside the ER 600, navigation and buttons 500, small labels 500, body 400. Large statistics in Bebas Neue 400. No ALL CAPS headlines (small uppercase labels are fine). Dropped: Montserrat (15 Dec), Switzer.
- Corners: 4px for cards, photos and panels; 0 for full-bleed bands; 999px only for pill buttons and avatars.
- Logo: the ER monogram. Colour versions: pine on warm white (default, header), graphite on warm white, warm white on pine. The header shows the ER alone (pine, 32px tall), linking home; his name stays in page titles and metadata (16 Dec 2026). Where a wordmark is needed it is "Engjell Rraklli" in graphite, Schibsted Grotesk 600. Favicon uses brand/favicon.svg (same mark; there is no separate small-size cut). The mark is ER 01, chosen by Engjell on 16 Dec 2026 from his logo kit: the E and R side by side with one straight gap, the R with no stem of its own and its bowl opening into the gap, the E's bottom arm running under the R. It replaced the bold joined ER (15 Dec).
- Motion: slow and minimal; sections fade in once; nothing bounces or loops.

## Copy rules

- One H1 per page, real numbers instead of adjectives, first sentence answers the page's search.
- Proof: founded division5 in 2015 at 23, profitable within 2 years, 500+ people employed along the way, 50+ today, a network of 4,000+ professionals in the Balkans, 100+ clients. The longest client since 2016 appears only in the homepage proof row, not in any timeline list.
- BLOconomy 40 under 40: he was a candidate only. Never say listed or named.
- No AI-integration positioning, no AI Integration Sprint.
- Yellow highlighted text in the references marks placeholders to confirm (press email, guide reading time and date).
