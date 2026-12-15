import Image from 'next/image';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/StructuredData';
import { Monogram, type LogoTone } from '@/components/brand/Logo';
import CopyButton from '@/components/site/CopyButton';
import { PageIntro, SectionHead } from '@/components/site/Blocks';
import { createMetadata } from '@/lib/metadata';
import { BIOS, wordCount } from '@/lib/bio';
import { PRESS } from '@/lib/press';
import { PROOF } from '@/lib/proof';

/*
 * Press kit (docs/redesign-2026-12/pages/press.html): fact sheet, three bios
 * that open with the same sentence, photos, the monogram, and coverage.
 */
export const metadata: Metadata = createMetadata({
  title: 'Press Kit: Facts, Bios and Photos',
  description:
    'Press kit for Engjell Rraklli, Albanian entrepreneur and founder of division5: fact sheet, short, medium and long bios, photos and the ER monogram.',
  path: '/press',
});

const FACTS = [
  { k: 'Name', v: 'Engjell Rraklli (in Albanian: Engjëll Rraklli)' },
  { k: 'Based in', v: 'Tirana, Albania' },
  { k: 'Role', v: 'Founder of division5 (2015) and divisionAI (2025)' },
  {
    k: 'division5',
    v: `${PROOF.peopleToday} people today · ${PROOF.employedAlongTheWay} employed along the way · ${PROOF.clients} clients · profitable within ${PROOF.profitableWithinYears} years`,
  },
  { k: 'Podcast', v: 'Scaling the Unscalable' },
  { k: 'Jury and mentoring', v: 'Albanian Skills jury, entrepreneurship (2021 to 2024) · Pirate Summit ambassador (2019 to 2023)' },
  // TODO(redesign): add a "Press contact" row once the press email is confirmed.
];

const BIO_LIST = [
  { name: 'Short', text: BIOS.short },
  { name: 'Medium', text: BIOS.medium },
  { name: 'Long', text: BIOS.long },
];

const PHOTOS = [
  { src: '/photos/hero-portrait.jpg', alt: 'Engjell Rraklli in the podcast studio', caption: 'Portrait, studio' },
  { src: '/photos/stage.jpg', alt: 'Engjell Rraklli on stage in Pristina', caption: 'On stage, Pristina 2023' },
  { src: '/photos/quote-conversation.jpg', alt: 'Engjell Rraklli in conversation at an event', caption: 'At an event' },
];

const MARKS: { tone: LogoTone; bg: string; caption: string; file: string }[] = [
  { tone: 'ink', bg: 'bg-paper', caption: 'Warm black on paper', file: '/brand/er-monogram-black.svg' },
  { tone: 'forest', bg: 'bg-paper', caption: 'Forest on paper', file: '/brand/er-monogram-forest.svg' },
  { tone: 'paper', bg: 'bg-forest', caption: 'Paper on forest', file: '/brand/er-monogram-paper.svg' },
];

export default function PressPage() {
  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Press kit', url: '/press' }]} />

      <PageIntro
        eyebrow="Press kit"
        title="Facts, bios and photos."
        lede="For journalists, event hosts and anyone introducing Engjell. Every bio opens with the same sentence, so the facts stay the same wherever they appear."
      />

      <section className="sec-paper" aria-label="Fact sheet and bios">
        <div className="wrap flex flex-wrap gap-x-16 gap-y-12 pb-[clamp(80px,9vw,112px)]">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
            <SectionHead eyebrow="Fact sheet" title="The facts, in one place." />
            <dl className="ruled-strong">
              {FACTS.map((f) => (
                <div key={f.k} className="flex flex-wrap gap-x-8 gap-y-1.5 py-[18px]">
                  <dt className="eyebrow eyebrow-muted flex-[0_0_160px]">{f.k}</dt>
                  <dd className="min-w-0 flex-[1_1_300px] text-[18px] leading-[1.45] text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex min-w-0 flex-[1.2_1_520px] flex-col gap-4">
            <p className="eyebrow">Bios</p>
            {BIO_LIST.map((b) => (
              <article key={b.name} className="flex flex-col gap-4 rounded-card border border-stone bg-card p-[clamp(24px,3vw,32px)]">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="eyebrow">
                    {b.name} · {wordCount(b.text)} words
                  </h2>
                  <CopyButton text={b.text} />
                </div>
                <p className="text-[18px] leading-[1.65] text-ink-2">{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-sand" aria-labelledby="photos">
        <div className="wrap flex flex-col gap-8 py-[clamp(80px,9vw,112px)]">
          <SectionHead eyebrow="Photos" title="High-resolution, free to use with credit." id="photos" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PHOTOS.map((p) => (
              <figure key={p.src} className="m-0 flex flex-col gap-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-stone">
                  <Image src={p.src} alt={p.alt} fill quality={85} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="flex justify-between text-[14px] text-warm-muted">
                  <span>{p.caption}</span>
                  <a href={p.src} download className="border-b border-ink text-ink hover:text-forest">
                    Download
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-paper" aria-labelledby="logo">
        <div className="wrap flex flex-col gap-8 py-[clamp(80px,9vw,112px)]">
          <SectionHead
            eyebrow="Logo"
            title="The ER monogram."
            lede="Use it in warm black, forest green, or paper on forest. Never stretch it, outline it or add colours."
            id="logo"
          />
          <div className="grid gap-5 sm:grid-cols-3">
            {MARKS.map((m) => (
              <figure key={m.caption} className="m-0 flex flex-col gap-3">
                <div className={`flex aspect-[4/3] items-center justify-center rounded-card border border-stone ${m.bg}`}>
                  <Monogram height={72} tone={m.tone} title={`ER monogram, ${m.caption.toLowerCase()}`} />
                </div>
                <figcaption className="flex justify-between text-[14px] text-warm-muted">
                  <span>{m.caption}</span>
                  <a href={m.file} download className="border-b border-ink text-ink hover:text-forest">
                    SVG
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {PRESS.length > 0 && (
        <section className="sec-sand" aria-labelledby="coverage">
          <div className="wrap flex flex-col gap-6 py-[clamp(80px,9vw,112px)]">
            <SectionHead eyebrow="Coverage" title="Featured in." id="coverage" />
            <ul className="ruled-strong">
              {[...PRESS]
                .sort((a, b) => a.date.localeCompare(b.date))
                .map((p) => (
                  <li key={p.url}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-wrap items-baseline gap-x-8 gap-y-2 py-[22px]"
                    >
                      <span className="eyebrow eyebrow-muted flex-[0_0_200px]">
                        {p.outlet} · {p.date.slice(0, 4)}
                      </span>
                      <span className="min-w-0 flex-[1_1_400px] text-[20px] text-ink transition-colors group-hover:text-forest">
                        {p.title} ↗
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
