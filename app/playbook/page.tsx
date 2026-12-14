import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import PlaybookCta, { PlaybookCover } from '@/components/PlaybookCta';
import PageHero from '@/components/site/PageHero';
import SectionLabel from '@/components/site/SectionLabel';
import { createMetadata } from '@/lib/metadata';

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
    'A free playbook for service business founders: eight steps to productize what you sell, see where your work comes from, and add AI in the right order.',
  path: '/playbook',
});

// Mirrors the eight steps in the PDF. If the document changes, this changes with
// it: a lead magnet page that promises different contents to the asset is worse
// than no page at all. The step titles match the PDF word for word; the notes
// were rewritten 2026-12-14 in his plain voice ("a mess, faster" is his own,
// from Threads).
const CONTENTS = [
  ['What you actually sell', 'Start with the offer you’ve already sold more than once. That’s the one people are buying.'],
  ['Who pays, and from where', 'Your last ten customers: where they’re based and how they found you.'],
  ['How the work really happens', 'How the work gets done day to day, workarounds included.'],
  ['Where the work comes from', 'Referrals are great, but they can only take you so far.'],
  ['What only you can do', 'What stops when you’re not there, and which of three reasons explains it.'],
  ['One clean version of your numbers', 'Four rows. If any row has two different answers, the next step won’t work.'],
  ['Only now, automate', 'Most companies start here, and it’s an expensive mistake. Automate a mess and you get a mess, faster.'],
  ['The next ninety days', 'One constraint, one process and one channel, each with an owner and a date.'],
];

export default function PlaybookPage() {
  return (
    <main id="main-content">
      <StructuredData type="DigitalDocument" data={playbookData} />
      <Breadcrumbs items={[{ name: 'Home', url: siteUrl }, { name: 'Playbook', url: `${siteUrl}/playbook` }]} />

      <PageHero
        label="Free playbook · 11 pages"
        title={
          <>
            Productize <span className="text-[var(--primary-mint)]">and Scale</span>
          </>
        }
        lede={
          <>
            <p>
              I founded division5 in Albania in May 2015, when I was 23. Since then I’ve learned that
              whatever is holding a company back is usually something that only exists in the founder’s
              head. This playbook helps you get it out of yours and onto paper.
            </p>
            <div className="mt-8">
              <PlaybookCta variant="form" />
            </div>
          </>
        }
        aside={
          <div className="flex justify-center py-4">
            <PlaybookCover />
          </div>
        }
      />

      <section className="sec-light" aria-labelledby="inside">
        <div className="wrap pad-y">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div>
              <SectionLabel>What is inside</SectionLabel>
              <h2 id="inside" className="h-section mt-3.5">
                Eight steps, each ending in something you write down
              </h2>
            </div>
            <p className="max-w-[30em] text-[15px] leading-relaxed text-[var(--text)]">
              Writing the answers down keeps you honest. You finish with your own document, ready to work
              from.
            </p>
          </div>
          <ol className="mt-12 grid gap-x-12 sm:grid-cols-2">
            {CONTENTS.map(([title, note], i) => (
              <li key={title} className="flex gap-6 border-t border-[var(--line)] py-7">
                <span className="font-bebas text-[44px] leading-none text-[var(--accent-text)]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[30px] leading-[1.02] tracking-[0.03em]">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text)]">{note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec-deep">
        <div className="wrap flex flex-wrap gap-x-20 gap-y-8 py-[clamp(56px,6vw,96px)]">
          <div className="min-w-0 flex-[1_1_480px]">
            <SectionLabel>Where it came from</SectionLabel>
            <p className="mt-4 text-[17px] leading-relaxed text-[var(--text)]">
              The playbook came out of{' '}
              <Link href="/journal/how-to-scale-a-service-business-in-the-ai-era" className="text-link">
                this essay
              </Link>
              , which tells the story behind it. Read that first if you want to know whether this is worth
              an hour of your time.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-[var(--text)]">
              Not a service business?{' '}
              <Link href="/ai-guide" className="text-link">
                Will AI 10x your business?
              </Link>{' '}
              is the free guide for any kind of company.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_480px]">
            <SectionLabel>Rather not do it alone?</SectionLabel>
            <p className="mt-4 text-[17px] leading-relaxed text-[var(--text)]">
              I go through this with leadership teams in{' '}
              <Link href="/ai-sprint" className="text-link">
                the AI Integration Sprint
              </Link>
              , remotely over two weeks. For a service business it starts with productizing what you sell,
              then puts AI in the right order. That said, for plenty of people the playbook is enough.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
