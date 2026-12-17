# Brand book and drafts

Supplied by Engjell on 16 Dec 2026.

| File | What it is |
|---|---|
| `ER-Brand-Book-Edition-04.pdf` | The working brand book: Edition 03 plus the LinkedIn banner (p28) and the Brand Reveal motion (p29). Current reference. |
| `ER-Brand-Book-Edition-03.pdf` | Edition 03 (27 pages), kept for history. Superseded by Edition 04. |
| `ER-Brand-Book-Edition-02.pdf` | Earlier edition, kept for history. Superseded by Edition 03. |
| `ER-Homepage-Draft.html` | Homepage concept draft (static page, open in a browser). Illustrative, not the live site. |
| `ER-My-Story-Draft.html` | Story page concept draft (static page, open in a browser). Illustrative, not the live site. |
| `ER-Podcast-Draft.html` | Podcast page concept draft (static page, open in a browser). Illustrative, not the live site. |
| `ER-Investment-Draft.html` | Invest page concept draft (static page, open in a browser). Illustrative, not the live site. |
| `ER-Notes-Draft.html` | Notes page concept draft (static page, open in a browser). Illustrative, not the live site. |
| `rings/rings-signature-study.svg` | Outside study, B / Signature. Superseded by `masters/`. |
| `rings/rings-understated-study.svg` | Outside study, A / Understated. Superseded by `masters/`. |
| `masters/` | Outlined name lockup (horizontal, stacked, name alone; pine, white, ink) and the master growth-ring artwork (signature on pine with 2015 in tangerine, understated on warm white and on pine), with generators. See `masters/README.md`. |
| `social/linkedin-banner.png`, `social/linkedin-banner@2x.png` | LinkedIn banner, 1584 x 396 and 3168 x 792 (upload the @2x), Swiss Modernist (chosen 17 Dec 2026): ink ground, "Build what lasts." in white Inter 800 capitals on two lines, the signal rule, and the rings at the right edge with 2015 in red. Source: `social/linkedin-banner.html`. Replaces the pine banner shown on p28 of Edition 04. |

Notes:
- Edition 04 (like 03) is set in Lato as a fallback; the brand type is Schibsted Grotesk + Bebas Neue.
- The ring SVGs are studies. Per Edition 03 the master is 14 rings (one per year from age 21, 2013 to 2026), with the 2015 ring in tangerine and slight variation per ring.

## Motion

### Brand Reveal: "The brand becomes the website"

Home only, on the first visit in a session (Edition 04, p29). The first reveal, with the logo first (Engjell, 16 Dec 2026; the E-and-R opening of 450b164 was dropped). On pine, the white ER appears alone in the middle; it fades to 40% and lifts a little to make room, and "Build what lasts." comes in under it on one line, with the tangerine rule, so the statement leads; then the ER goes to its place in the header and the statement becomes the headline, the pine turns to warm white, and the site is there. Built in `components/site/BrandReveal.tsx` with GSAP; it moves the real header ER (two paths, `.er-e` and `.er-r`, in `components/brand/Logo.tsx`) and the real headline, so the finished frame is the homepage itself.

Opening composition: ER 88 px high (64 px on a phone), then the statement on one line at up to 62% of the width (84% on a phone), then the 48 x 3 tangerine rule, centred as a block.

| Time | What happens | Easing |
|---|---|---|
| 0–450 ms | The ER fades in alone, centred, rising 10 px | power2.out |
| 450–700 ms | Hold on the ER | |
| 700–1200 ms | The ER fades to 40% and lifts a little, making room for the statement | power2.inOut |
| 1100–1550 ms | The statement fades up under it; the tangerine rule fades in | power2.out |
| 1550–1800 ms | Hold | |
| 1800–2000 ms | The rule fades out, before anything moves | power1.in |
| 2000–3000 ms | ER moves to the header; the statement moves into the headline (the second line drops, then slides) | power3.inOut |
| 2000–2500 ms | The ER returns to full strength on its way | power1.inOut |
| 2100–2900 ms | Pine ground turns warm white; ER and statement turn from white to pine (2400–2650 ms) | power1.inOut |
| 2700–3600 ms | Navigation and the rest of the first screen fade in | power2.out |

Rules:
- Not shown with reduced motion, without JavaScript, on any other page, or again in the same session. Internal navigation never replays it.
- Any click, tap, key, wheel or scroll, or the Skip button, goes straight to the end.
- No bounce, rotation or blur. Type only scales evenly, never stretched.
- The overlay is hidden from screen readers; the headline is always read as normal text.

Principles: intentional, restrained, continuous, architectural, confident.
