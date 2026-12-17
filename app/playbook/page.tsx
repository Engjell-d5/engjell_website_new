import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import PlaybookCta, { PlaybookCover } from '@/components/PlaybookCta';
import { Rule, Trail } from '@/components/site/Frame';
import { createMetadata } from '@/lib/metadata';
import Motion from '@/components/site/Motion';
import './playbook.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

// A standalone URL exists so the playbook can be linked from LinkedIn, a
// podcast description or an email signature without sending people through a
// 3,800 word article first. The in-article CTA catches readers; this catches
// everyone else.
// StructuredData supplies @context and @type, so neither belongs here.
const playbookData = {
  name: 'Productize and Scale',
  author: {
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Engjell Rraklli',
  },
  inLanguage: 'en',
  url: `${siteUrl}/playbook`,
  encodingFormat: 'application/pdf',
  isAccessibleForFree: true,
  description:
    'An eleven page working playbook for founders of service businesses. Eight steps to turn work that is reinvented for every client into something repeatable that runs without you, each ending in something you have to compile.',
};

export const metadata: Metadata = createMetadata({
  title: 'Productize and Scale',
  description:
    'A free playbook for service business founders: eight steps to productize what you sell, see where your work comes from, and automate in the right order.',
  path: '/playbook',
});

// Mirrors the eight steps in the PDF. If the document changes, this changes with
// it: a lead magnet page that promises different contents to the asset is worse
// than no page at all. The step titles match the PDF word for word; the notes
// were rewritten 2026-12-14 in his plain voice ("a mess, faster" is his own,
// from Threads).
const CONTENTS = [
  ['What you actually sell', 'Start with what you’ve already sold more than once. That’s what people are buying.'],
  ['Who pays, and from where', 'Your last ten customers: where they’re based and how they found you.'],
  ['How the work really happens', 'How the work gets done day to day, workarounds included.'],
  ['Where the work comes from', 'Referrals are great, but they can only take you so far.'],
  ['What only you can do', 'What stops when you’re not there, and which of three reasons explains it.'],
  ['One clean version of your numbers', 'Four rows. If any row has two different answers, the next step won’t work.'],
  ['Only now, automate', 'Most companies start here, and it’s an expensive mistake. Automate a mess and you get a mess, faster.'],
  ['The next ninety days', 'One constraint, one process and one channel, each with an owner and a date.'],
];

// Three pages of the PDF, rendered by scripts/build-playbook.ts (design audit,
// 17 Dec 2026: show the inside before asking for an email).
const PEEK = [
  { src: '/playbook/page-02.webp', alt: 'Page two of the playbook: where it comes from and the eight steps', caption: 'Where it comes from, and the eight steps' },
  { src: '/playbook/page-03.webp', alt: 'Page three of the playbook: step one, with a worksheet and lines to write on', caption: 'Step one, with room to write' },
  { src: '/playbook/page-09.webp', alt: 'Page nine of the playbook: step seven, where AI comes in', caption: 'Step seven, where AI comes in' },
];

export default function PlaybookPage() {
  return (
    <main id="main-content" className="pb sec-paper">
      <StructuredData type="DigitalDocument" data={playbookData} />
      <Breadcrumbs items={[{ name: 'Home', url: siteUrl }, { name: 'Playbook', url: `${siteUrl}/playbook` }]} />

      {/* Opening and the form, beside the cover. */}
      <section className="pb-hero" aria-labelledby="playbook-title">
        <div className="wrap pb-grid">
          <div className="pb-hero-copy">
            <Trail items={[{ name: 'Notes', url: '/journal' }, { name: 'Playbook' }]} />
            <Rule />
            <p className="eyebrow">Free playbook · 11 pages</p>
            <h1 id="playbook-title">Productize and Scale</h1>
            <p className="pb-hero-lead">
              I founded division5 in Albania in May 2015, when I was 23. Since then I’ve learned that whatever is holding a
              company back is usually something that only exists in the founder’s head. This playbook helps you get it out of yours and onto paper, so the business
              has a foundation it can grow on.
            </p>
            <div className="pb-form">
              <PlaybookCta variant="form" />
            </div>
          </div>
          <div className="pb-cover">
            <PlaybookCover />
            <p className="pb-cover-meta">PDF · 11 pages · Eight steps</p>
          </div>
        </div>
      </section>

      {/* A look inside: three real pages. */}
      <section className="pb-peek" aria-labelledby="peek-title">
        <div className="wrap">
          <div className="pb-grid pb-peek-head">
            <div className="pb-peek-title">
              <p className="eyebrow">A look inside</p>
              <h2 id="peek-title">Made to be printed and written on.</h2>
            </div>
            <p className="pb-peek-note">
              Every step ends with a worksheet and room for your answers. Print it, give it an afternoon, and you finish with a
              plan for your own company.
            </p>
          </div>
          <ul className="pb-peek-pages">
            {PEEK.map((page) => (
              <li key={page.src}>
                <figure>
                  <Image src={page.src} alt={page.alt} width={900} height={1273} sizes="(max-width: 780px) 72vw, 30vw" />
                  <figcaption>{page.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The eight steps, with the heading held beside them. */}
      <section id="inside" className="pb-inside" aria-labelledby="inside-title">
        <div className="wrap">
          <div className="pb-grid">
            <div className="pb-side">
              <p className="eyebrow">What is inside</p>
              <h2 id="inside-title">Eight steps, each ending in something you write down.</h2>
              <p>Writing the answers down keeps you honest. You finish with your own document, ready to work from.</p>
            </div>
            <ol className="pb-steps">
              {CONTENTS.map(([title, note], i) => (
                <li key={title} className="pb-step">
                  <span className="num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>{title}</h3>
                  <p>{note}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* One line from step seven, his own words. */}
      <section className="pb-line" aria-label="From step seven">
        <div className="wrap pb-grid">
          <figure>
            <p className="eyebrow">From step seven</p>
            <blockquote>Automate a mess and you get a mess, faster.</blockquote>
          </figure>
        </div>
      </section>

      {/* The download again, for anyone who read the steps first (design audit, 17 Dec 2026). */}
      <section className="pb-again" aria-labelledby="again-title">
        <div className="wrap pb-grid">
          <div className="pb-again-panel">
            <div className="pb-again-copy">
              <p className="eyebrow">Free playbook · 11 pages</p>
              <h2 id="again-title">Get the playbook.</h2>
              <p>The eight steps above, with space to write your answers. Give it an afternoon.</p>
            </div>
            <div className="pb-again-form">
              <PlaybookCta variant="form" />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-more" aria-label="More">
        <div className="wrap pb-grid">
          <div className="pb-more-col">
            <p className="eyebrow">Where it came from</p>
            <p>
              The playbook came out of{' '}
              <Link href="/journal/how-to-scale-a-service-business-in-the-ai-era" className="pb-link">
                this essay
              </Link>
              , which tells the story behind it. Read that first if you want to know whether this is worth an hour of your
              time.
            </p>
            <p>
              Building in Albania or Kosovo?{' '}
              <Link href="/building-in-albania" className="pb-link">
                How to build a profitable company in Albania
              </Link>{' '}
              is the guide I’m writing, one chapter at a time.
            </p>
          </div>
          <div className="pb-more-col">
            <p className="eyebrow">Rather not do it alone?</p>
            <p>
              For plenty of people the playbook is enough. If you want to talk it through,{' '}
              <Link href="/work?topic=other#contact" className="pb-link">
                write to me
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
