import { ImageResponse } from 'next/og';
import { getBlogBySlug } from '@/lib/data';

// Branded share card for journal posts (og:image / twitter:image).
// Lives outside /api/ so robots.txt does not block social crawlers.
//
// Edge runtime on purpose: the nodejs OG path mangles its bundled fallback
// font URL on Windows dev, and edge lets the bundler inline the Bebas font
// via import.meta.url. Post data comes from the site's own public API since
// Prisma cannot run on the edge runtime.
export const runtime = 'edge';

// Pine + tangerine palette (16 Dec 2026): warm white card, graphite type,
// pine accents, tangerine base bar.
// Swiss Modernist (17 Dec 2026): the old names, the new colours. "PINE" fields
// are ink black now, "TANGERINE" is the signal red.
const PINE = '#111111';
const PAPER = '#FFFFFF';
const GRAPHITE = '#111111';
const MUTED = '#52525B';
const TANGERINE = '#D12C20';
const BORDER = '#D4D4D8';

const bebasPromise = fetch(
  new URL('../../../fonts/BebasNeue-Bold.ttf', import.meta.url)
).then((res) => res.arrayBuffer());

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  let title = 'Field Notes on Building Tech';
  let category = 'Journal';

  // Straight to the data layer. This used to self-fetch /api/blogs/slug,
  // with a 127.0.0.1-then-public-origin dance because a container often
  // cannot hairpin to its own hostname. Calling the function removes the
  // hop, the fallback and the route it needed; a d5 outage degrades to
  // the generic card exactly as a failed fetch did.
  try {
    const blog = await getBlogBySlug(params.slug);
    if (blog?.published) {
      title = blog.title || title;
      category = blog.category || category;
    }
  } catch {
    // Generic card.
  }
  if (title.length > 120) title = `${title.slice(0, 117)}…`;
  const titleSize = title.length <= 40 ? 96 : title.length <= 80 ? 76 : 60;

  let bebas: ArrayBuffer | null = null;
  try {
    bebas = await bebasPromise;
  } catch {
    // Never fail the card over a font; render with the default face instead.
  }
  const bebasFamily = bebas ? 'Bebas Neue' : 'sans-serif';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: PAPER,
          padding: '56px 64px 0',
        }}
      >
        {/* Top bar: brand + label */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: `1px solid ${BORDER}`,
            paddingBottom: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
            <span style={{ color: PINE, fontSize: 44, fontFamily: bebasFamily }}>/</span>
            <span
              style={{
                color: GRAPHITE,
                fontSize: 40,
                letterSpacing: 6,
                fontFamily: bebasFamily,
              }}
            >
              ENGJELL RRAKLLI
            </span>
          </div>
          <span style={{ color: MUTED, fontSize: 22, letterSpacing: 8 }}>FIELD NOTES</span>
        </div>

        {/* Title */}
        <div style={{ display: 'flex', flexGrow: 1, alignItems: 'center' }}>
          <div
            style={{
              color: GRAPHITE,
              fontSize: titleSize,
              lineHeight: 1.04,
              letterSpacing: 2,
              fontFamily: bebasFamily,
              textTransform: 'uppercase',
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
        </div>

        {/* Bottom row: category + domain */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: `1px solid ${BORDER}`,
            paddingTop: 26,
            paddingBottom: 34,
          }}
        >
          <span style={{ color: PINE, fontSize: 26, letterSpacing: 6, textTransform: 'uppercase' }}>
            {category}
          </span>
          <span style={{ color: MUTED, fontSize: 24, letterSpacing: 2 }}>engjellrraklli.com</span>
        </div>

        {/* Tangerine base bar */}
        <div style={{ display: 'flex', height: 12, margin: '0 -64px', backgroundColor: TANGERINE }} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: bebas
        ? [{ name: 'Bebas Neue', data: bebas, weight: 700 as const, style: 'normal' as const }]
        : undefined,
    }
  );
}
