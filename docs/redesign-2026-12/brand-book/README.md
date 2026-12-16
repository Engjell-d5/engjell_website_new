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

Home only, on the first visit in a session (Edition 04, p29; the opening redrawn on 16 Dec 2026 at Engjell's request). The opening is the brand pulled apart: on pine, the white E on the left, the white R on the right and "Build what lasts." between them, E [statement] R. The statement steps down out of the line, the E and R slide together into the ER, and then the mark goes to its place in the header while the statement becomes the headline, the pine turns to warm white, and the site is there. Built in `components/site/BrandReveal.tsx` with GSAP; it moves the real header ER (drawn as two paths, `.er-e` and `.er-r`, in `components/brand/Logo.tsx`) and the real headline, so the finished frame is the homepage itself.

Opening composition: E and R stand 1.3 times the capital height of the statement and are centred on its capitals; each gap is one E wide. The row fills at most 80% of the width (88% on a phone). If that would make the statement smaller than 28 px, it keeps its two lines ("Build what" / "lasts."), centred, with E and R either side of the block. No tangerine in the reveal.

| Time | What happens | Easing |
|---|---|---|
| 0–400 ms | E and R fade in, drifting in a few px from the outside; the statement fades in between them | power2.out |
| 400–1100 ms | Hold | |
| 1100–1750 ms | The statement steps down out of the line (about 1.2 line heights) | power2.inOut |
| 1180–1750 ms | E and R slide together and meet in the ER, starting after the statement so they never cross it | power3.inOut |
| 1750–1950 ms | A 2% settle on the finished mark | power1 |
| 1950–2800 ms | ER moves to the header; the statement moves up into the headline | power3.inOut |
| 1950–2550 ms | Pine ground turns warm white; ER and statement turn from white to pine (2150–2350 ms) | power1.inOut |
| 2300–2800 ms | Navigation and the rest of the first screen fade in | power2.out |

Rules:
- Not shown with reduced motion, without JavaScript, on any other page, or again in the same session. Internal navigation never replays it.
- Any click, tap, key, wheel or scroll, or the Skip button, goes straight to the end.
- No bounce, rotation or blur. Type only scales evenly, never stretched.
- The overlay is hidden from screen readers; the headline is always read as normal text.

Principles: intentional, restrained, continuous, architectural, confident.
