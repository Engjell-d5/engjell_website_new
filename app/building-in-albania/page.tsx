import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import QuestionsReveal from '@/components/site/QuestionsReveal';
import { Num } from '@/components/site/Blocks';
import { createMetadata } from '@/lib/metadata';
import { FOUNDER_QUESTIONS_COPY, QUESTION_COUNT } from '@/lib/founder-questions';

/*
 * The pillar guide. Outline only: the chapter text is still to be written
 * with Engjell, so the page stays out of search (noindex, not in the sitemap)
 * until it is. Each chapter points to the essay it grows out of meanwhile.
 * /founder-questions redirects to #questions here.
 *
 * TODO(redesign): write the six chapters; then drop `noindex`, add the page
 * to app/sitemap.ts, and show the reading time and "Updated" date in the byline.
 */
export const metadata: Metadata = createMetadata({
  title: 'How to build a profitable company in Albania',
  description:
    'A practical guide by Engjell Rraklli from eleven years of building division5 in Tirana, for founders in Albania, Kosovo and the diaspora. Being written, one chapter at a time.',
  path: '/building-in-albania',
  noindex: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

const CHAPTERS: { title: string; body: string; start: { label: string; href: string } | null }[] = [
  {
    title: 'Start with a service that pays',
    body: 'Why I sold software services when the game money ran out, and why a service business is the fastest honest route to profit in Albania.',
    start: { label: 'Service vs Product', href: '/journal/service-vs-product' },
  },
  {
    title: 'Sell to clients abroad',
    body: 'Finding the first clients in Europe from Tirana, with no network: what worked, what didn’t, and how long it took.',
    start: { label: 'Provide a service people love to share', href: '/journal/provide-a-service-people-love-to-share' },
  },
  {
    title: 'Hire and keep good people',
    body: 'Hiring engineers in Albania and Kosovo, what they look for, and how more than 500 people passed through one company.',
    start: { label: 'Culture starts at the top', href: '/journal/culture-starts-at-the-top' },
  },
  {
    title: 'Stay profitable',
    body: 'Pricing, cash and saying no. Why being profitable within two years mattered more than growing fast.',
    start: { label: 'The Silicon Valley Illusion', href: '/journal/the-silicon-valley-illusion' },
  },
  {
    title: 'Get out of the way',
    body: 'Writing down how the work gets done, so the company stops depending on the founder.',
    start: { label: 'Story, chapter three', href: '/about#out-of-the-way' },
  },
  {
    title: 'The basics',
    body: 'Company registration, tax and banking in Albania, with links to official sources and the questions to ask an accountant.',
    start: null,
  },
];

// One sample per group, keyed by the group title in lib/founder-questions.ts.
const SAMPLES: Record<string, string> = {
  'About the company': 'When did you start, and how many people work with you today, including freelancers?',
  'Why, and where you are going': 'Have you ever turned down a well-paying project or client? What was it, and why?',
  Focus: 'If you could keep only one product or service, which would it be, and why?',
  'Customers and revenue': 'If your biggest customer left tomorrow, what would change?',
  'The team and your time': 'What gets stuck if you are away for two weeks?',
  Growth: 'What have you tried in order to grow that did not work?',
};

const GROUPS = FOUNDER_QUESTIONS_COPY.en.groups.map((g) => ({
  title: g.title,
  count: g.questions.length,
  sample: SAMPLES[g.title] ?? g.questions[0]?.q ?? '',
}));

export default function BuildingInAlbania() {
  const articleData = {
    headline: 'How to build a profitable company in Albania',
    description:
      'A practical guide from eleven years of building division5 in Tirana, for founders in Albania, Kosovo and the diaspora.',
    url: `${siteUrl}/building-in-albania`,
    inLanguage: 'en',
    author: { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Engjell Rraklli', url: siteUrl },
    publisher: { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Engjell Rraklli' },
    mainEntityOfPage: `${siteUrl}/building-in-albania`,
  };

  return (
    <main id="main-content">
      <Breadcrumbs
        items={[
          { name: 'Home', url: '/' },
          { name: 'Notes', url: '/journal' },
          { name: 'Building in Albania', url: '/building-in-albania' },
        ]}
      />
      <StructuredData type="Article" data={articleData} />

      {/* Hero */}
      <section className="sec-paper">
        <div className="wrap pb-[clamp(64px,8vw,104px)] pt-[clamp(24px,3vw,40px)]">
          <div className="flex max-w-[1100px] animate-slide-up flex-col gap-7">
            <p className="eyebrow">The guide · Building in Albania</p>
            <h1 className="h-display font-semibold">How to build a profitable company in Albania.</h1>
          </div>
          <div className="mt-[clamp(32px,4vw,48px)] flex flex-wrap items-start gap-x-16 gap-y-10">
            <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
              <p className="lede max-w-[680px]">
                A practical guide from eleven years of building division5 in Tirana, with no money and no connections at the
                start. Written for founders in Albania, Kosovo and the diaspora.
              </p>
              <p className="text-[15px] text-warm-muted">By Engjell Rraklli · Being written, one chapter at a time</p>
            </div>
            <aside className="min-w-0 flex-[1_1_340px] border-l-2 border-forest pl-[clamp(20px,2.4vw,32px)]">
              <p className="eyebrow eyebrow-muted">In short</p>
              <p className="mt-4 text-[clamp(22px,2.2vw,28px)] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
                Sell a service people pay for, to clients who can pay, and stay profitable while you learn. Everything else
                can wait.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section id="chapters" className="sec-paper scroll-mt-20" aria-labelledby="chapters-title">
        <div className="wrap flex flex-col gap-8 pb-[clamp(80px,9vw,112px)]">
          <div className="flex flex-col gap-[18px] border-t border-ink pt-10 [&>*]:max-w-[760px]">
            <p className="eyebrow">Six chapters</p>
            <h2 id="chapters-title" className="h-section">
              In the order I had to learn them.
            </h2>
            <p className="text-[17px] leading-[1.6] text-warm-muted">
              Each chapter goes up when it’s written. Until then, each one points to the essay it grows out of.
            </p>
          </div>
          <ol className="ruled">
            {CHAPTERS.map((c, i) => (
              <li key={c.title} className="flex flex-wrap items-start gap-x-10 gap-y-3 py-8">
                <Num className="w-[72px] shrink-0 text-[52px] !text-forest">{String(i + 1).padStart(2, '0')}</Num>
                <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-2.5">
                  <h3 className="text-[clamp(22px,2.2vw,28px)] font-medium leading-[1.2] tracking-[-0.02em]">{c.title}</h3>
                  <p className="max-w-[720px] text-[18px] leading-[1.65] text-ink-2">{c.body}</p>
                  <p className="text-[15px] text-warm-muted">
                    {c.start ? (
                      <>
                        Until it’s written, start with:{' '}
                        <Link href={c.start.href} className="text-ink underline underline-offset-4 hover:text-forest">
                          {c.start.label}
                        </Link>
                      </>
                    ) : (
                      'Coming later, with links to official sources.'
                    )}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-sand px-3.5 py-1.5 text-[13px] text-warm-muted">Being written</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quote */}
      <section aria-label="Quote" className="sec-forest">
        <div className="wrap py-[clamp(80px,9vw,112px)]">
          <blockquote className="m-0 flex flex-col gap-8">
            <p className="max-w-[1000px] text-[clamp(28px,3.4vw,46px)] font-medium leading-[1.2] tracking-[-0.02em] text-white">
              “The only way to keep the company alive was to sell software development services, so that’s what we did.”
            </p>
            <footer className="flex flex-col gap-1">
              <span className="text-[17px] font-semibold text-white">Engjell Rraklli</span>
              <span className="text-[15px] text-forest-mint">Founder of division5</span>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Questions */}
      <section id="questions" className="sec-paper scroll-mt-20" aria-labelledby="questions-title">
        <div className="wrap flex flex-col gap-10 py-[clamp(80px,9vw,112px)]">
          <div className="flex max-w-[760px] flex-col gap-[18px]">
            <p className="eyebrow">Before you start</p>
            <h2 id="questions-title" className="h-section">
              {QUESTION_COUNT} questions I ask every founder.
            </h2>
            <p className="text-[18px] leading-[1.65] text-ink-2">
              Answer them for yourself first. You often find the answer while you’re writing it down. Every question is
              optional. If you want my honest opinion, send me your answers. Sending them doesn’t commit either of us to
              anything.
            </p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GROUPS.map((g) => (
              <li key={g.title} className="flex flex-col gap-3 rounded-card border border-stone bg-card p-[clamp(22px,2.6vw,30px)]">
                <p className="flex items-baseline justify-between gap-4">
                  <span className="text-[19px] font-medium leading-[1.3] text-ink">{g.title}</span>
                  <span className="shrink-0 text-[14px] text-warm-muted">{g.count} questions</span>
                </p>
                <p className="text-[16px] leading-[1.55] text-ink-2">“{g.sample}”</p>
              </li>
            ))}
          </ul>
          <QuestionsReveal />
        </div>
      </section>

      {/* Closing row */}
      <section className="sec-sand" aria-label="Next steps">
        <div className="wrap flex flex-wrap gap-5 py-[clamp(80px,9vw,112px)]">
          <Link href="/work#investing" className="card group flex-[1_1_440px] !gap-4">
            <p className="eyebrow">Investing</p>
            <h3 className="text-[clamp(22px,2.2vw,28px)] font-medium leading-[1.2] tracking-[-0.02em] transition-colors group-hover:text-forest">
              Building in Albania or Kosovo, to sell abroad?
            </h3>
            <p className="text-[17px] leading-[1.6] text-ink-2">
              In 2027, division5 will back three companies. The first batch closes on 31 January 2027.
            </p>
            <span className="link-rule mt-auto">How to apply →</span>
          </Link>
          <Link href="/work#contact" className="card group flex-[1_1_440px] !gap-4">
            <p className="eyebrow">Something else</p>
            <h3 className="text-[clamp(22px,2.2vw,28px)] font-medium leading-[1.2] tracking-[-0.02em] transition-colors group-hover:text-forest">
              Tell me what you’re working on.
            </h3>
            <p className="text-[17px] leading-[1.6] text-ink-2">
              A few lines are enough. I read every message myself, in English or Albanian.
            </p>
            <span className="link-rule mt-auto">Write to me →</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
