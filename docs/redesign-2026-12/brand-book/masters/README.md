# Engjell Rraklli brand masters (16 Dec 2026)

Closes two Edition 03 handoff gates: the outlined title-case name lockup and the master ring artwork.

## Lockup (outlined, no font needed)
- er-lockup-horizontal-{pine,white,ink}.svg: ER + "Engjell Rraklli" on one line. First introductions, footer, LinkedIn, cards.
- er-lockup-stacked-{pine,white,ink}.svg: name on two lines. Square formats.
- er-name-{pine,white,ink}.svg: the name alone.
- Construction: ER 01 path (cap 100). Name in Schibsted Grotesk SemiBold 600, title case, cap height 44% of the mark, tracking -0.01em, kerned, centred on the mark; gap 40 (0.4 x mark height). Stacked: cap 38, cap tops on the mark top, last baseline on the mark bottom.
- Pine on light, white on pine or dark photos, ink #111110 only for single-colour print.

## Rings (master artwork)
- rings-signature-on-pine.svg: for pine #075143 fields. Hairlines #8EAFA7, outer ring #CBD9D5, 2015 ring in tangerine #FF924F.
- rings-understated-on-light.svg: for warm white #FCFBF9. Hairlines #D5E0DC (pine at 16%).
- rings-understated-on-pine.svg: for pine fields. Hairlines #0E5E4F.
- Construction: refined organic, 14 rings, one per year 2013 to 2026 (from age 21); ring widths vary; one shared shape that grows outward with slight per-ring variation and an off-centre pith. Each path carries data-year. Colours are solid (no transparency) so they print as specified.
- Rules: crop at the edge; never behind running text or on photos; one tangerine ring at most, on 2015, signature level only (pine fields).

## Regenerate
- node make-rings.js OUTDIR (uses rings.js in this folder: kind C, seed 11, R 470)
- python3 make-lockup.py OUTDIR FONT.ttf (needs uharfbuzz and fontTools; FONT is Schibsted Grotesk SemiBold 600 from Google Fonts)
