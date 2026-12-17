import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import ContactForm from '@/components/ContactForm';
import TopicLink from '@/components/site/TopicLink';
import { Rule } from '@/components/site/Frame';
import Motion from '@/components/site/Motion';
import { createMetadata } from '@/lib/metadata';
import { PROOF } from '@/lib/proof';
import { deadlineFor } from '@/lib/invest';
import './work.css';

/*
 * Work with me, built to the Work With Me Open Spread draft (16 Dec 2026),
 * copy from the final copy master Edition 06 (17 Dec 2026). Since the design
 * audit of 17 Dec 2026 it is a routing page, not a sales page: the four ways,
 * each with one proposition, one piece of evidence and one action, then the
 * form. The detail lives on division5.co, divisionAI.co, /speaking and /invest.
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
  { n: '01', title: 'Build your team', who: 'division5 · Companies and hiring', href: '#team' },
  { n: '02', title: 'Build better systems', who: 'divisionAI · Business operations', href: '#ai' },
  { n: '03', title: 'Invite me to speak', who: 'Events, workshops and podcasts', href: '#speaking' },
  { n: '04', title: 'Get backing for your business', who: 'Investment and founder support', href: '#investing' },
];

const STAGES = ['BNA Tirana Conference, 2026', 'LEAPin Albania, 2024', 'Albanian Developers Conference, 2023'];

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
                <TopicLink topic="Something else" className="wk-arrow">
                  Write to me. <span aria-hidden="true">↓</span>
                </TopicLink>
              </div>
            </div>
            <TopicLink topic="Something else" className="wk-arrow wk-direct-mobile">
              Something else? Write to me. <span aria-hidden="true">↓</span>
            </TopicLink>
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

      {/* The four ways: one proposition, one piece of evidence, one action each. */}
      <section className="wk-routes" aria-label="Ways to work together">
        <div className="wrap">
          <article className="wk-route" id="team" aria-labelledby="team-title">
            <div className="wk-route-head">
              <span className="num" aria-hidden="true">01</span>
              <h2 id="team-title">Build your team</h2>
              <p className="wk-route-tag">
                <span className="whitespace-nowrap">division5</span> · Companies and hiring
              </p>
            </div>
            <p className="wk-route-body">
              We help businesses hire developers, marketers and other specialists from across the Balkans. From one person to an entire
              team, we connect companies with the people they need to grow.
            </p>
            <div className="wk-route-side">
              <p className="wk-evidence">
                <span className="num">{PROOF.network}</span>
                <span>professionals in our Balkan network</span>
              </p>
              <div className="wk-actions">
                <a className="btn btn-primary" href="https://division5.co" target="_blank" rel="noopener noreferrer">
                  Find talent <span aria-hidden="true">↗</span>
                </a>
                <TopicLink topic="Finding talent (division5)" className="wk-arrow">
                  Tell me about it first <span aria-hidden="true">→</span>
                </TopicLink>
              </div>
            </div>
          </article>

          <article className="wk-route" id="ai" aria-labelledby="ai-title">
            <div className="wk-route-head">
              <span className="num" aria-hidden="true">02</span>
              <h2 id="ai-title">Build better systems</h2>
              <p className="wk-route-tag">divisionAI · Business operations</p>
            </div>
            <p className="wk-route-body">
              We bring a company’s data, tools and workflows together in one system it owns, with AI built in and people responsible for
              the decisions that matter.
            </p>
            <div className="wk-route-side">
              <p className="wk-evidence wk-evidence-text">We started by applying the same approach inside division5.</p>
              <div className="wk-actions">
                <a className="btn btn-primary" href="https://divisionai.co" target="_blank" rel="noopener noreferrer">
                  Explore divisionAI <span aria-hidden="true">↗</span>
                </a>
                <TopicLink topic="AI-powered business systems (divisionAI)" className="wk-arrow">
                  Tell me about it first <span aria-hidden="true">→</span>
                </TopicLink>
              </div>
            </div>
          </article>

          <article className="wk-route" id="speaking" aria-labelledby="speaking-title">
            <div className="wk-route-head">
              <span className="num" aria-hidden="true">03</span>
              <h2 id="speaking-title">Invite me to speak</h2>
              <p className="wk-route-tag">Events, workshops and podcasts</p>
            </div>
            <p className="wk-route-body">
              I talk about what building division5 from Tirana taught me, including the parts that went wrong.
            </p>
            <div className="wk-route-side">
              <div className="wk-evidence wk-evidence-text">
                <span className="wk-evidence-label">Recent stages</span>
                <ul>
                  {STAGES.map((st) => (
                    <li key={st}>{st}</li>
                  ))}
                </ul>
              </div>
              <div className="wk-actions">
                <TopicLink topic="Speaking" className="btn btn-primary">
                  Ask about a date <span aria-hidden="true">→</span>
                </TopicLink>
                <Link className="wk-arrow" href="/speaking">
                  Talks and bios <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </article>

          <article className="wk-route" id="investing" aria-labelledby="investing-title">
            <div className="wk-route-head">
              <span className="num" aria-hidden="true">04</span>
              <h2 id="investing-title">Get backing for your business</h2>
              <p className="wk-route-tag">Investment and founder support</p>
            </div>
            <p className="wk-route-body">
              In 2027, division5 plans to back three B2B companies building from Albania and Kosovo for international markets. Alongside
              capital, I bring experience, infrastructure and introductions.
            </p>
            <div className="wk-route-side">
              <p className="wk-evidence">
                <span className="num">3</span>
                <span>companies to back in 2027. The first application round closes on {deadlineFor('en')}.</span>
              </p>
              <div className="wk-actions">
                <Link className="btn btn-primary" href="/invest#apply">
                  Apply for the first round <span aria-hidden="true">→</span>
                </Link>
                <Link className="wk-arrow" href="/invest">
                  What I invest in <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </article>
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
