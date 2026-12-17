import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import ContactForm from '@/components/ContactForm';
import TopicLink from '@/components/site/TopicLink';
import { Rule } from '@/components/site/Frame';
import { ClientCarousel } from '@/components/site/ClientCarousel';
import Motion from '@/components/site/Motion';
import { createMetadata } from '@/lib/metadata';
import { PROOF } from '@/lib/proof';
import './work.css';

/*
 * Work with me, built to the Work With Me Open Spread draft (16 Dec 2026),
 * copy from the final copy master Edition 06 (17 Dec 2026): four ways to
 * work together, a section for each, and a direct line for anything else.
 * The contact form is the site's working ContactForm. /contact redirects to
 * #contact here. Layout styles: ./work.css.
 */
export const metadata: Metadata = createMetadata({
  title: 'Work with me | Engjell Rraklli',
  description:
    'Find talent through division5, build AI-powered business systems through divisionAI, invite Engjell to speak, or explore backing for your company.',
  path: '/work',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

const PATHS = [
  { n: '01', title: 'Build your team', who: 'Find the people your business needs to grow.', href: '#team' },
  { n: '02', title: 'Build AI into your business', who: 'Improve how your business operates with software and AI.', href: '#ai' },
  { n: '03', title: 'Invite me to speak', who: 'Practical lessons from building companies.', href: '/speaking' },
  { n: '04', title: 'Get backing for your company', who: 'Capital, experience and access for ambitious founders.', href: '/invest' },
];

const STEPS = [
  { title: 'Tell us what you need.', line: 'Share the role, skills, seniority and timing.' },
  {
    title: 'See relevant profiles, usually within 24 hours of receiving a complete brief.',
    line: 'Review their experience, availability and recorded interview where available.',
  },
  { title: 'Meet the people and decide.', line: 'You choose who is right for your team.' },
];

const AI_START = [
  'Understand your processes and bring scattered information together.',
  'Build software around the way your business works.',
  'Introduce AI to support repeatable work while keeping people accountable for decisions.',
];

// The three talks, as on /speaking (copy master Edition 06).
const TALKS = [
  {
    title: 'Services don’t scale, and other things I believed for ten years',
    abstract:
      'For years I believed services can’t scale. The real problem was me, the founder. Which limits turned out to be ones I set myself, and how I got out of the way.',
    audience: 'For founders, particularly bootstrapped and service-based',
  },
  {
    title: 'Building a tech company outside Silicon Valley',
    abstract:
      'What it takes to build a lasting tech business from Albania without venture capital, where cash flow matters more than funding announcements.',
    audience: 'For founders and ecosystem builders in emerging tech markets',
  },
  {
    title: 'What it actually takes to automate a business',
    abstract: 'How we consolidated data, built our own system and introduced agents — and what it took to make them useful.',
    audience: 'For business owners and operators',
  },
];

const STAGES = [
  { year: '2026', event: 'BNA Tirana Conference' },
  { year: '2024', event: 'LEAPin Albania' },
  { year: '2023', event: 'Albanian Developers Conference, Pristina' },
  { year: '2023', event: 'KosICT, Pristina' },
  { year: '2019', event: 'Startup Grind Tirana' },
];

const FORMATS = ['Conference talks and panels', 'Half-day workshops', 'Podcast guest spots'];

const THESES = [
  { name: 'B2B productized services', line: 'A service sold like a product: fixed scope, fixed price, delivered the same way every time.' },
  { name: 'Services as software', line: 'Work that used to be sold by the hour, now done mostly by software. The customer pays for the result.' },
  { name: 'High-ticket B2B products', line: 'Sold to other businesses at a price high enough to need a real sales conversation.' },
];

const WITH_THE_MONEY = [
  'Space in our office, from day one',
  'Introductions to the companies we already work with',
  'Help with marketing and sales, where most companies here get stuck',
  'Time with me on the big decisions',
];

const ROUND = [
  { k: '31 Jan 2027', v: 'First application round closes' },
  { k: 'Application', v: 'Short questions about your business' },
  { k: 'Response', v: 'I’ll let you know if there’s a fit' },
];

export default function WorkPage() {
  const contactPageData = {
    name: 'Work with Engjell Rraklli',
    url: `${siteUrl}/work`,
    mainEntity: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Engjell Rraklli',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'business inquiries',
        url: `${siteUrl}/work#contact`,
        email: 'info@engjellrraklli.com',
        availableLanguage: ['English', 'Albanian'],
      },
    },
  };

  return (
    <main id="main-content" className="wk sec-paper">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Work with me', url: '/work' }]} />
      <StructuredData type="ContactPage" data={contactPageData} />

      {/* Opening: four ways to work together. */}
      <section className="wk-hero" aria-labelledby="page-title">
        <div className="wrap wk-grid">
          <div className="wk-hero-copy">
            <Rule />
            <p className="eyebrow">Work with me</p>
            <h1 id="page-title">Four ways to work together.</h1>
            <p className="wk-lead">
              Whether you’re building a team, improving how your business works or building a company of your own, start with what you
              need.
            </p>
            <div className="wk-direct">
              <div className="wk-photo">
                <Image
                  src="/photos/studio-profile.jpg"
                  alt="Engjell Rraklli in conversation in the podcast studio"
                  width={2000}
                  height={1500}
                  quality={80}
                  sizes="175px"
                  style={{ objectPosition: '48% 46%' }}
                />
              </div>
              <div>
                <p className="eyebrow wk-muted">Something else?</p>
                <a className="wk-arrow" href="#contact">
                  Write to me. <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <a href="#contact" className="wk-arrow wk-direct-mobile">
              Something else? Write to me. <span aria-hidden="true">↓</span>
            </a>
          </div>
          <nav className="wk-paths" aria-label="Ways to work together">
            {PATHS.map((p) => (
              <Link key={p.n} className="wk-path" href={p.href}>
                <span className="num" aria-hidden="true">{p.n}</span>
                <span className="min-w-0">
                  <span className="wk-path-title">{p.title}</span>
                  <span className="wk-path-audience">{p.who}</span>
                </span>
                <span className="wk-path-arrow" aria-hidden="true">{p.href.startsWith('#') ? '↓' : '→'}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* 01 division5 */}
      <section className="wk-d5" id="team" aria-labelledby="team-title">
        <div className="wrap">
          <div className="wk-grid wk-head">
            <div className="wk-heading">
              <p className="eyebrow">01</p>
              <h2 id="team-title" data-m="lines">Build your team with division5.</h2>
            </div>
            <p className="wk-summary">Find the people your business needs to grow.</p>
          </div>
          <div className="wk-grid wk-d5-content">
            <div className="wk-d5-copy">
              <p>
                We help businesses hire developers, marketers and other specialists from across the Balkans. From one person to an entire
                team, we connect companies with the people they need to grow.
              </p>
              <div className="wk-actions">
                <a className="btn btn-primary" href="https://division5.co" target="_blank" rel="noopener noreferrer">
                  Find talent <span aria-hidden="true">↗</span>
                </a>
                <TopicLink topic="Finding talent (division5)" className="wk-arrow">
                  Or tell me about it first <span aria-hidden="true">→</span>
                </TopicLink>
              </div>
            </div>
            <aside className="wk-proof" aria-label="division5 track record">
              <span className="num wk-proof-num">{PROOF.network}</span>
              <p className="wk-proof-desc">professionals across the Balkans</p>
              <p className="wk-proof-row">
                <strong>{PROOF.clients} clients</strong> since {PROOF.founded}
              </p>
              <p className="wk-proof-row">Offices in Tirana and Cologne</p>
            </aside>
          </div>
          <p className="eyebrow wk-process-title">How it works</p>
          <ol className="wk-process">
            {STEPS.map((s, i) => (
              <li key={s.title} className="wk-step">
                <span className="num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </li>
            ))}
          </ol>
          <ClientCarousel label="Selected clients" className="wk-clients" />
        </div>
      </section>

      {/* 02 divisionAI */}
      <section className="wk-ai" id="ai" aria-labelledby="ai-title">
        <div className="wrap">
          <div className="wk-grid wk-head">
            <div className="wk-heading">
              <p className="eyebrow">02</p>
              <h2 id="ai-title" data-m="lines">Build AI into your business with divisionAI.</h2>
            </div>
            <p className="wk-summary">Improve how your business operates with software and AI.</p>
          </div>
          <div className="wk-grid">
            <div className="wk-ai-intro">
              <p>
                We bring a company’s data, tools and workflows together in one system it owns, with AI built in and people responsible for
                the decisions that matter.
              </p>
              <div className="wk-actions">
                <a className="btn btn-primary" href="https://divisionai.co" target="_blank" rel="noopener noreferrer">
                  Explore divisionAI <span aria-hidden="true">↗</span>
                </a>
                <TopicLink topic="AI-powered business systems (divisionAI)" className="wk-arrow">
                  Or tell me about it first <span aria-hidden="true">→</span>
                </TopicLink>
              </div>
            </div>
            <div className="wk-ai-panel">
              <h3>Where we start:</h3>
              <ul>
                {AI_START.map((a) => (
                  <li key={a} className="wk-area">
                    <span className="wk-sign" aria-hidden="true">→</span>
                    <div>
                      <p className="wk-area-line">{a}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="wk-ai-note">
              <p>We started by applying the same approach inside division5.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 Speaking */}
      <section className="wk-speaking" id="speaking" aria-labelledby="speaking-title">
        <div className="wrap">
          <div className="wk-grid wk-speak-grid">
            <figure className="wk-stage">
              <div className="wk-photo" data-m="photo">
                <Image
                  src="/photos/stage-adc-room.jpg"
                  alt="Engjell Rraklli on stage at the Albanian Developers Conference 2023, in front of a full audience"
                  width={3200}
                  height={1800}
                  quality={85}
                  sizes="(min-width: 1440px) 1050px, 90vw"
                />
              </div>
              <figcaption className="wk-caption">Albanian Developers Conference, Pristina, 2023.</figcaption>
            </figure>
            <div className="wk-speak-title">
              <p className="eyebrow">For organisers and podcast hosts</p>
              <h2 id="speaking-title" data-m="lines">Invite me to speak.</h2>
              <p>I talk about what building division5 from Tirana taught me, including the parts that went wrong. In English or Albanian.</p>
              <div className="wk-actions">
                <TopicLink topic="Speaking" className="btn btn-primary">
                  Ask about a date <span aria-hidden="true">→</span>
                </TopicLink>
                <Link className="wk-arrow" href="/speaking">
                  Topics, formats and bios <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="wk-grid wk-speak-bottom">
            <div className="wk-talks">
              <p className="eyebrow">Talks I give</p>
              {TALKS.map((t) => (
                <article key={t.title} className="wk-talk">
                  <h3>{t.title}</h3>
                  <p>{t.abstract}</p>
                  <p className="wk-audience">{t.audience}</p>
                </article>
              ))}
            </div>
            <aside className="wk-stages">
              <p className="eyebrow">Recent stages</p>
              <dl>
                {STAGES.map((s) => (
                  <div key={`${s.year}-${s.event}`} className="wk-event">
                    <dt>{s.year}</dt>
                    <dd>{s.event}</dd>
                  </div>
                ))}
              </dl>
              <p className="eyebrow wk-muted wk-format-label">Formats</p>
              <ul className="wk-formats">
                {FORMATS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* 04 Investing */}
      <section className="wk-invest" id="investing" aria-labelledby="investing-title">
        <div className="wrap">
          <div className="wk-grid wk-head">
            <div className="wk-heading">
              <p className="eyebrow">For founders in Albania and Kosovo</p>
              <h2 id="investing-title" data-m="lines">Get backing for your company.</h2>
            </div>
          </div>
          <div className="wk-grid wk-invest-intro">
            <figure className="wk-statement">
              <blockquote>“You don’t invest in ideas. You invest in people.”</blockquote>
              <figcaption>Engjell Rraklli</figcaption>
            </figure>
            <figure className="wk-jury">
              <div className="wk-photo" data-m="photo">
                <Image
                  src="/photos/jury-albanian-skills-2024.jpg"
                  alt="Engjell Rraklli on the entrepreneurship jury at Albanian Skills 2024"
                  width={1400}
                  height={1131}
                  quality={85}
                  sizes="(min-width: 1440px) 560px, (min-width: 780px) 40vw, 80vw"
                  style={{ objectPosition: '50% 42%' }}
                />
              </div>
              <figcaption className="wk-caption">On the jury, Albanian Skills, 2024.</figcaption>
            </figure>
            <div className="wk-invest-copy">
              <p>
                In 2027, division5 plans to back three B2B companies building from Albania and Kosovo for international markets. Early-stage
                founders are welcome to apply. Alongside capital, I bring experience, infrastructure and introductions.
              </p>
            </div>
          </div>
          <div className="wk-grid wk-fit">
            <div className="wk-focus">
              <p className="eyebrow">What I invest in</p>
              {THESES.map((t) => (
                <article key={t.name} className="wk-fit-item">
                  <h3>{t.name}</h3>
                  <p>{t.line}</p>
                </article>
              ))}
            </div>
            <div className="wk-support">
              <p className="eyebrow">What comes with the money</p>
              <ul>
                {WITH_THE_MONEY.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
              <dl className="wk-round">
                {ROUND.map((r) => (
                  <div key={r.k}>
                    <dt>{r.k}</dt>
                    <dd>{r.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="wk-invest-action">
            <div className="wk-actions">
              <Link className="btn btn-primary" href="/invest#apply">
                Apply for the first round <span aria-hidden="true">→</span>
              </Link>
              <Link className="wk-arrow" href="/invest">
                What I invest in, in full <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Anything else: the working contact form. */}
      <section id="contact" className="wk-contact" aria-labelledby="contact-title">
        <div className="wrap wk-grid">
          <div className="wk-contact-copy">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" data-m="lines">Tell me what you’re working on.</h2>
            <p>
              Or email{' '}
              <a className="wk-email-inline" href="mailto:info@engjellrraklli.com">
                info@engjellrraklli.com
              </a>
              .
            </p>
          </div>
          <div className="wk-form-panel">
            <ContactForm />
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
