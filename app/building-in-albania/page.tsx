import Link from 'next/link';
import { Rule, Trail } from '@/components/site/Frame';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import QuestionsReveal from '@/components/site/QuestionsReveal';
import { createMetadata } from '@/lib/metadata';
import { yearsInBusinessWord } from '@/lib/site';
import { FOUNDER_QUESTIONS_COPY, QUESTION_COUNT } from '@/lib/founder-questions';
import Motion from '@/components/site/Motion';
import Rings from '@/components/site/Rings';
import { Monogram } from '@/components/brand/Logo';
import './building.css';

/*
 * The pillar guide. Outline only: the chapter text is still to be written
 * with Engjell, so the page stays out of search (noindex, not in the sitemap)
 * until it is. Each chapter points to the essay it grows out of meanwhile.
 * The questions also have their own page, /founder-questions.
 *
 * Indexed and in the sitemap since 17 Dec 2026 (live-site review): the page
 * already links each chapter to an essay you can read now and to the 23
 * questions. TODO: write the six chapters, then show the reading time and an
 * "Updated" date in the byline.
 */
export const metadata: Metadata = createMetadata({
  title: 'How to build a profitable company in Albania',
  description:
    'A practical guide by Engjell Rraklli from eleven years of building division5 in Tirana, for founders in Albania, Kosovo and the diaspora. Being written, one chapter at a time.',
  path: '/building-in-albania',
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
    start: { label: 'Story, chapter three: Getting out of the way', href: '/about#chapter-three' },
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
            {/* "Start reading" replaces this once the first original chapter is published (Edition 08). */}
            <a href="#chapters" className="btn btn-primary ba-hero-cta">
              Explore the chapters <span aria-hidden="true">↓</span>
            </a>
          </div>
          {/* The guide's cover (design audit, 17 Dec 2026): its own artwork instead of a stage photo. */}
          <figure className="ba-hero-photo ba-cover-wrap">
            <div className="ba-cover" role="img" aria-label="Cover of the guide How to build a profitable company in Albania, by Engjell Rraklli">
              <Rings variant="understatedPine" className="ba-cover-rings" label="" />
              <p className="ba-cover-eyebrow">The guide</p>
              <p className="ba-cover-title">How to build a profitable company in Albania.</p>
              <div className="ba-cover-foot">
                <span>
                  Engjell Rraklli
                  <small>Six chapters · Being written</small>
                </span>
                <Monogram height={30} tone="white" />
              </div>
            </div>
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
              <p className="ba-side-note">
                Each chapter shows “Chapter coming” until it’s published. Until then, the essays and questions are available now.
              </p>
            </div>
            <div className="ba-list">
              <p className="ba-status">
                <span className="ba-status-dot is-coming" aria-hidden="true" />
                {CHAPTERS.length} chapters coming
                <span className="ba-status-dot is-ready" aria-hidden="true" />
                {CHAPTERS.filter((c) => c.start).length} essays to read now
                <span className="ba-status-dot is-ready" aria-hidden="true" />
                <a href="#questions">The {QUESTION_COUNT} questions, ready to use</a>
              </p>
              <ol>
                {CHAPTERS.map((c, i) => (
                  <li key={c.title} className="ba-chapter">
                    <span className="num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="ba-chapter-top">
                      <h3>{c.title}</h3>
                      <span className="ba-tag">Chapter coming</span>
                    </div>
                    <p>{c.body}</p>
                    {c.start ? (
                      <Link href={c.start.href} className="ba-ready">
                        <span className="ba-ready-label">Read now</span>
                        <span className="ba-ready-title">{c.start.label}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    ) : (
                      <p className="ba-start">Nothing to read on this one yet.</p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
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
            <Link href="/founder-questions" className="ba-arrow">
              Answer the questions <span aria-hidden="true">→</span>
            </Link>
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
            <Link href="/work?topic=other#contact" className="ba-arrow">
              Write to me <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
