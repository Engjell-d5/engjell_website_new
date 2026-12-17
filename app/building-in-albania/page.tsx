import Image from 'next/image';
import Link from 'next/link';
import { Rule, Trail } from '@/components/site/Frame';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import QuestionsReveal from '@/components/site/QuestionsReveal';
import { createMetadata } from '@/lib/metadata';
import { yearsInBusinessWord } from '@/lib/site';
import { FOUNDER_QUESTIONS_COPY, QUESTION_COUNT } from '@/lib/founder-questions';
import Motion from '@/components/site/Motion';
import './building.css';

/*
 * The pillar guide. Outline only: the chapter text is still to be written
 * with Engjell, so the page stays out of search (noindex, not in the sitemap)
 * until it is. Each chapter points to the essay it grows out of meanwhile.
 * The questions also have their own page, /founder-questions.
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
    body: 'Why I sold software services when the game money ran out, and why a service business can be a practical route to profitability in Albania.',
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
    <main id="main-content" className="ba sec-paper">
      <Breadcrumbs
        items={[
          { name: 'Home', url: '/' },
          { name: 'Notes', url: '/journal' },
          { name: 'Building in Albania', url: '/building-in-albania' },
        ]}
      />
      <StructuredData type="Article" data={articleData} />

      {/* Opening beside a stage photo, with the guide in one sentence on a pine card. */}
      <section className="ba-hero" aria-labelledby="guide-title">
        <div className="wrap ba-grid">
          <div className="ba-hero-copy">
            <Trail items={[{ name: 'Notes', url: '/journal' }, { name: 'Building in Albania' }]} />
            <Rule />
            <p className="eyebrow">The guide · Building in Albania</p>
            <h1 id="guide-title">How to build a profitable company in Albania.</h1>
            <p className="ba-hero-lead">
              A practical guide from {yearsInBusinessWord().toLowerCase()} years of building division5 in Tirana. Written for founders in Albania, Kosovo and
              the diaspora who want to build companies with lasting value.
            </p>
            <p className="ba-byline">By Engjell Rraklli · Being written, one chapter at a time</p>
          </div>
          <figure className="ba-hero-photo">
            <div className="ba-photo" data-m="photo">
              <Image
                src="/photos/stage-adc-wide.jpg"
                alt="Engjell Rraklli on stage at the Albanian Developers Conference, the audience in front"
                width={2000}
                height={1500}
                quality={85}
                priority
                sizes="(min-width: 1440px) 560px, (min-width: 780px) 40vw, 100vw"
                style={{ objectPosition: '80% 50%' }}
              />
            </div>
            <figcaption className="ba-caption">Albanian Developers Conference, Tirana.</figcaption>
          </figure>
          <div className="ba-short">
            <p className="eyebrow">In short</p>
            <p>
              Sell a service people pay for, to clients who can pay, and stay profitable while you learn. Everything else can
              wait.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters, with the heading held beside them. */}
      <section id="chapters" className="ba-chapters" aria-labelledby="chapters-title">
        <div className="wrap">
          <div className="ba-grid">
            <div className="ba-side">
              <p className="eyebrow">Six chapters</p>
              <h2 id="chapters-title">In the order I had to learn them.</h2>
            </div>
            <ol className="ba-list">
              {CHAPTERS.map((c, i) => (
                <li key={c.title} className="ba-chapter">
                  <span className="num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="ba-chapter-top">
                    <h3>{c.title}</h3>
                    <span className="ba-tag">Being written</span>
                  </div>
                  <p>{c.body}</p>
                  <p className="ba-start">
                    {c.start ? (
                      <>
                        Until it’s written, start with: <Link href={c.start.href}>{c.start.label}</Link>
                      </>
                    ) : (
                      'Coming later.'
                    )}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="ba-quote" aria-label="Quote">
        <div className="wrap ba-grid">
          <figure>
            <blockquote>
              “The only way to keep the company alive was to sell software development services, so that’s what we did.”
            </blockquote>
            <figcaption>
              <strong>Engjell Rraklli</strong>
              Founder of division5
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Questions */}
      <section id="questions" className="ba-questions" aria-labelledby="questions-title">
        <div className="wrap ba-grid">
          <div className="ba-q-copy">
            <p className="eyebrow">Before you start</p>
            <h2 id="questions-title">{QUESTION_COUNT} questions I ask every founder.</h2>
            <p>
              Answer them for yourself first. You often find the answer while you’re writing it down. Every question is
              optional. If you want my honest opinion, send me your answers. Sending them doesn’t commit either of us to
              anything.
            </p>
          </div>
          <ul className="ba-groups">
            {GROUPS.map((g) => (
              <li key={g.title} className="ba-group">
                <p className="ba-group-top">
                  <span>{g.title}</span>
                  <span>{g.count} questions</span>
                </p>
                <p>“{g.sample}”</p>
              </li>
            ))}
          </ul>
          <div className="ba-reveal">
            <QuestionsReveal />
          </div>
        </div>
      </section>

      {/* Where to go next */}
      <section className="ba-next" aria-label="Next steps">
        <div className="wrap ba-grid">
          <div className="ba-next-col">
            <p className="eyebrow">Investing</p>
            <h3>Building in Albania or Kosovo, to sell abroad?</h3>
            <p>In 2027, division5 plans to back three companies. The first application round closes on 31 January 2027.</p>
            <Link href="/invest" className="ba-arrow">
              How to apply <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="ba-next-col">
            <p className="eyebrow">Something else</p>
            <h3>Tell me what you’re working on.</h3>
            <p>I read the messages myself.</p>
            <Link href="/work#contact" className="ba-arrow">
              Write to me <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
