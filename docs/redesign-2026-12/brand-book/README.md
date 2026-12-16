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
| `social/linkedin-banner.png`, `social/linkedin-banner@2x.png` | LinkedIn banner, 1584 x 396 and 3168 x 792, made from the masters: pine, the signature rings at the right edge, "Build what lasts." and the tangerine rule. |

Notes:
- Edition 04 (like 03) is set in Lato as a fallback; the brand type is Schibsted Grotesk + Bebas Neue.
- The ring SVGs are studies. Per Edition 03 the master is 14 rings (one per year from age 21, 2013 to 2026), with the 2015 ring in tangerine and slight variation per ring.

## Motion

### Brand Reveal: "The brand becomes the website"

Home only, on the first visit in a session (Edition 04, p29). The opening is the brand: the white ER and "Build what lasts." centred on pine, with the tangerine rule beneath. Then the mark and the statement travel to their places in the header and the first screen, the pine turns to warm white, and the site is there. Built in `components/site/BrandReveal.tsx` with GSAP; it moves the real header ER and the real headline, so the finished frame is the homepage itself.

| Time | What happens | Easing |
|---|---|---|
| 0–450 ms | ER fades in | power2.out |
| 300–750 ms | Statement and rule fade in | power2.out |
| to 1200 ms | Hold (the rule leaves at 1000–1200 ms, before anything moves) | |
| 1200–2200 ms | ER moves to the header; the statement expands into the headline | power3.inOut |
| 1300–2100 ms | Pine ground turns warm white; ER and statement turn from white to pine (1600–1850 ms) | power1.inOut |
| 1900–2500 ms | Navigation fades in | power2.out |
| 2100–2800 ms | The rest of the first screen | power2.out |

Rules:
- Not shown with reduced motion, without JavaScript, on any other page, or again in the same session. Internal navigation never replays it.
- Any click, tap, key, wheel or scroll, or the Skip button, goes straight to the end.
- No bounce, rotation or blur. Type only scales evenly, never stretched.
- The overlay is hidden from screen readers; the headline is always read as normal text.

Principles: intentional, restrained, continuous, architectural, confident.
