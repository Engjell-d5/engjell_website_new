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

Swiss Modernist, chosen by Engjell on 17 Dec 2026 from the concepts canvas (board O, "Your page in Swiss Modernist": his live copy in the third reference he sent). It replaces the pine and tangerine look of 15 to 17 Dec; the copy and the ER mark stay.

- Colours: see `brand/tokens.css`. White #FFFFFF ground, panel grey #F4F4F5, ink #111111 for type, rules, black bands and the footer, one signal red #D12C20. Red is the signal, never decoration: the ER, small labels, the active state, a red rule under links, and at most one red band a page (Home: the 2027 call). Filled blocks that were pine are ink black now.
- Type: Inter for everything you read. Headlines bold (700, the Home line 800) with tight tracking; the Home line and the big band lines in capitals. JetBrains Mono 500 for labels, navigation, buttons, table heads and small print, in spaced capitals. Big numbers in Inter Bold (Bebas Neue retired). Company names stay lower case inside mono capitals ("division5", never "DIVISION5", which reads as DIVISIONS).
- Grid: content in ruled boxes and cells with 1px ink lines; sections close on an ink rule. Home sections are numbered in the labels ("01 / My companies").
- Corners: square everywhere (0), buttons included.
- Buttons: square, ink fill, white mono capitals; hover turns red. On black bands the fill is white; on the red band it stays ink.
- Logo: the ER monogram (ER 01, 16 Dec 2026) in signal red, with "ENGJELL RRAKLLI" in Inter Bold capitals beside it in the header. Favicon and app icons: the white ER on a red square. Logo files in `public/brand` (press kit): the monogram and the full lockup (ER with ENGJELL RRAKLLI in Inter Bold capitals, outlined) in red (name in ink), white and ink, plus avatars; made with `brand-book/masters/make-lockup-swiss.cjs`, zipped with `scripts/build-press-kit.ts`. The old pine file addresses redirect to the new files (next.config.js).
- Playbook (`content/lead-magnets/scaling-playbook.html`, built with `scripts/build-playbook.ts`): same system, black cover with the red ER and `brand-book/masters/rings-signal-on-ink.svg`. The AI guide (`content/lead-magnets/will-ai-10x-your-business{,-sq}.html`, built with `scripts/build-ai-guide.ts`) has the same look; both PDF builds share `scripts/print-html.ts`.
- Home headline: "Build what lasts." in ink capitals, large but not poster size, no red word (his call, 17 Dec 2026).
- Motion: slow and minimal; sections fade in once; nothing bounces or loops.

Superseded on 17 Dec 2026: pine #075143, tangerine #FF924F, warm white #FCFBF9, graphite #242424, Schibsted Grotesk, Bebas Neue, 4px corners and pill buttons (Brand Book Editions 02 to 04 in `brand-book/` describe that look).

## Copy rules

- One H1 per page, real numbers instead of adjectives, first sentence answers the page's search.
- Proof: founded division5 in 2015 at 23, profitable within 2 years, 500+ people employed along the way, 50+ today, a network of 4,000+ professionals in the Balkans, 100+ clients. The longest client since 2016 appears only in the homepage proof row, not in any timeline list.
- BLOconomy 40 under 40: he was a candidate only. Never say listed or named.
- No AI-integration positioning, no AI Integration Sprint.
- Yellow highlighted text in the references marks placeholders to confirm (press email, guide reading time and date).
