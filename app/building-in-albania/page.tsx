import Link from 'next/link';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/StructuredData';
import { FounderQuote, Num, PageIntro, SectionHead } from '@/components/site/Blocks';
import { createMetadata } from '@/lib/metadata';

/*
 * The pillar guide (docs/redesign-2026-12/pages/building-in-albania.html).
 * Outline only: the chapter text is still to be written with Engjell, so the
 * page stays out of search (noindex, not in the sitemap) until it is.
 *
 * TODO(redesign): write the six chapters; then drop `noindex`, add the page
 * to app/sitemap.ts, add an Article schema, and show the reading time and
 * "Updated" date in the byline.
 */
export const metadata: Metadata = createMetadata({
  title: 'How to Build a Profitable Company in Albania',
  description:
    'A practical guide from eleven years of building division5 in Tirana, with no money and no connections at the start. For founders in Albania, Kosovo and the diaspora.',
  path: '/building-in-albania',
  noindex: true,
});

const CHAPTERS = [
  {
    title: 'Start with a service that pays',
    body: 'Why I sold software services when the game money ran out, and why a service business is the fastest honest route to profit in Albania.',
  },
  {
    title: 'Sell to clients abroad',
    body: 'Finding the first clients in Europe from Tirana, with no network: what worked, what didn’t, and how long it took.',
  },
  {
    title: 'Hire and keep good people',
    body: 'Hiring engineers in Albania and Kosovo, what they look for, and how 500+ people passed through one company.',
  },
  {
    title: 'Stay profitable',
    body: 'Pricing, cash and saying no. Why profitable within two years mattered more than growing fast.',
  },
  {
    title: 'Get out of the way',
    body: 'Writing down how the work gets done, so the company stops depending on the founder.',
  },
  {
    title: 'The basics',
    body: 'Company registration, tax and banking in Albania, with links to official sources and the questions to ask an accountant.',
  },
];

export default function BuildingInAlbania() {
  return (
    <main id="main-content">
      <Breadcrumbs
        items={[
          { name: 'Home', url: '/' },
          { name: 'Notes', url: '/journal' },
          { name: 'Building in Albania', url: '/building-in-albania' },
        ]}
      />

      <PageIntro
        eyebrow="The guide · Building in Albania"
        title="How to build a profitable company in Albania."
        lede="A practical guide from eleven years of building division5 in Tirana, with no money and no connections at the start. Written for founders in Albania, Kosovo and the diaspora."
      >
        {/* TODO(redesign): reading time and "Updated <date>" once written. */}
        <p className="text-[15px] text-warm-muted">By Engjell Rraklli</p>
      </PageIntro>

      <section className="sec-paper" aria-label="Chapters">
        <div className="wrap flex flex-wrap gap-x-16 gap-y-10 pb-[clamp(80px,9vw,112px)]">
          <div className="flex min-w-0 flex-[0_1_360px] flex-col gap-4">
            <p className="eyebrow">In short</p>
            <p className="text-[22px] leading-normal text-ink">
              Sell a service people pay for, to clients who can pay, and stay profitable while you learn. Everything else
              can wait.
            </p>
            {/* TODO(redesign): draft outline; chapter text to be written with Engjell. */}
          </div>
          <ol className="ruled-strong min-w-0 flex-[1_1_560px]">
            {CHAPTERS.map((c, i) => (
              <li key={c.title} className="flex flex-wrap gap-x-10 gap-y-2.5 py-7">
                <Num className="w-[72px] shrink-0 text-[48px] leading-[0.9] !text-forest">{String(i + 1).padStart(2, '0')}</Num>
                <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
                  <h2 className="text-[clamp(22px,2.2vw,26px)] font-medium leading-[1.2] tracking-[-0.015em]">{c.title}</h2>
                  <p className="text-[18px] leading-[1.65] text-ink-2">{c.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FounderQuote quote="The only way to keep the company alive was to sell software development services, so that’s what we did." />

      <section className="sec-sand" aria-labelledby="cta">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-[clamp(80px,9vw,112px)]">
          <SectionHead
            eyebrow="Building in Albania?"
            title="Tell me what you’re working on."
            lede="division5 is backing three companies in 2027."
            id="cta"
            className="max-w-[720px]"
          />
          <Link href="/work#contact" className="btn btn-primary self-start">
            Get in touch
          </Link>
        </div>
      </section>
    </main>
  );
}
