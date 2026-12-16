import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import PlaybookCta, { PlaybookCover } from '@/components/PlaybookCta';
import { Num } from '@/components/site/Blocks';
import { Hero, Section } from '@/components/site/Frame';
import { createMetadata } from '@/lib/metadata';
import Motion from '@/components/site/Motion';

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

export default function PlaybookPage() {
  return (
    <main id="main-content">
      <StructuredData type="DigitalDocument" data={playbookData} />
      <Breadcrumbs items={[{ name: 'Home', url: siteUrl }, { name: 'Playbook', url: `${siteUrl}/playbook` }]} />

      <Hero
        label="Free playbook · 11 pages"
        title="Productize and Scale"
        aside={
          <div className="flex justify-center py-6">
            <PlaybookCover />
          </div>
        }
      >
        <p className="max-w-[620px] text-[clamp(18px,1.6vw,21px)] leading-[1.55] text-warm-muted">
          I founded division5 in Albania in May 2015, when I was 23. Since then I’ve learned that whatever is holding a
          company back is usually something that only exists in the founder’s head. This playbook helps you get it out of
          yours and onto paper, so the business has a foundation it can grow on.
        </p>
        <div className="max-w-[560px] pt-2">
          <PlaybookCta variant="form" />
        </div>
      </Hero>

      <Section
        id="inside"
        label="What is inside"
        title="Eight steps, each ending in something you write down."
        note="Writing the answers down keeps you honest. You finish with your own document, ready to work from."
      >
        <ol className="grid gap-x-12 sm:grid-cols-2">
          {CONTENTS.map(([title, note], i) => (
            <li key={title} className="flex gap-6 border-t border-stone py-6">
              <Num className="w-[48px] shrink-0 text-[40px] !text-forest">{String(i + 1).padStart(2, '0')}</Num>
              <div className="flex min-w-0 flex-col gap-2">
                <h3 className="text-[clamp(20px,2vw,24px)] font-semibold leading-[1.2] tracking-[-0.015em]">{title}</h3>
                <p className="text-[16px] leading-[1.6] text-ink-2">{note}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <section className="sec-sand" aria-label="More">
        <div className="wrap flex flex-wrap gap-x-16 gap-y-10 py-std">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-4">
            <p className="eyebrow">Where it came from</p>
            <p className="text-body text-ink-2">
              The playbook came out of{' '}
              <Link href="/journal/how-to-scale-a-service-business-in-the-ai-era" className="text-ink underline underline-offset-4 hover:text-forest">
                this essay
              </Link>
              , which tells the story behind it. Read that first if you want to know whether this is worth an hour of your
              time.
            </p>
            <p className="text-body text-ink-2">
              Building in Albania or Kosovo?{' '}
              <Link href="/building-in-albania" className="text-ink underline underline-offset-4 hover:text-forest">
                How to build a profitable company in Albania
              </Link>{' '}
              is the guide I’m writing, one chapter at a time.
            </p>
          </div>
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-4">
            <p className="eyebrow">Rather not do it alone?</p>
            <p className="text-body text-ink-2">
              For plenty of people the playbook is enough. If you want to talk it through,{' '}
              <Link href="/work#contact" className="text-ink underline underline-offset-4 hover:text-forest">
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
