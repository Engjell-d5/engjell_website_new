import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/StructuredData';
import PageHero from '@/components/site/PageHero';
import SectionLabel from '@/components/site/SectionLabel';
import { createMetadata } from '@/lib/metadata';
import { FIRST_BATCH_DEADLINE } from '@/lib/invest';

/**
 * The hub behind "Work with me" in the header. The offers used to be
 * reachable only from the footer and from each other; this is the one page
 * that lays them side by side, says who each is for, and points everyone
 * else at the contact form.
 */
export const metadata: Metadata = createMetadata({
  title: 'Work with Engjell Rraklli',
  description:
    'Work with Engjell Rraklli: an AI integration sprint for your business, an engineering team through division5, a talk at your event, or angel investment.',
  path: '/work',
});

const OFFERS = [
  {
    // His core offer since 2026-11-12, so it leads. The Constraint Sprint was
    // merged into it the same day (service businesses productize in session one).
    href: '/ai-sprint',
    image: '/photos/studio-ringlight.jpg',
    for: 'For any business adding AI',
    title: 'The AI Integration Sprint',
    body: 'Four remote sessions over two weeks with you and your leadership team. We go through your processes and your data, decide where AI fits and what comes first, and design the first agents, including who approves their work. Service businesses start by productizing what they sell. You get a written plan at the end.',
    facts: ['€7,500 fixed', 'Four sessions, two weeks, remote', 'Stop after session one and pay nothing'],
    go: 'How the sprint works',
  },
  {
    // The business that pays the salaries, and the one a visitor here is most
    // likely to buy. Every fact is published on division5.co's own page.
    href: 'https://division5.co/en/staff-augmentation',
    image: '/photos/studio-profile.jpg',
    for: 'For CTOs and engineering leads',
    title: 'An engineering team',
    body: 'My company division5 builds software teams from vetted, AI-native engineers in Albania, Kosovo and the rest of the Balkans, for companies in Europe and beyond. One engineer or a whole team. They work in your tools and on your hours.',
    facts: ['Relevant profiles, usually within 24 hours', 'An introduction video for every candidate', 'Central European Time, full overlap with EU teams'],
    go: 'Hire through division5',
  },
  {
    href: '/speaking',
    image: '/photos/stage-adc-wide.jpg',
    for: 'For organisers and podcast hosts',
    title: 'Speaking',
    body: 'I talk about what happened when we put AI agents into division5: what they took over, what we wouldn’t let them touch, and what it cost us.',
    facts: ['Conference talks and panels', 'Half-day workshops', 'Podcast guest spots'],
    go: 'Topics and bios',
  },
  {
    href: '/invest',
    image: '/photos/kosict-smile.jpg',
    for: 'For founders in Albania and Kosovo',
    title: 'Angel investing',
    // "You invest in people" is his own line, from his LinkedIn post on the
    // 2027 batch.
    body: 'I believe you don’t invest in ideas, you invest in people. In 2027 division5 will back three founders from Albania and Kosovo building B2B productized services, services turned into software or high-ticket B2B products to sell abroad. Early-stage founders can apply too. Office space, sales help and mentoring come with the money.',
    facts: ['No fund, no committee', `First batch closes ${FIRST_BATCH_DEADLINE}`, 'An answer within a week'],
    go: 'Apply for the first batch',
  },
];

export default function WorkPage() {
  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Work with me', url: '/work' }]} />

      <PageHero
        label="Work with me"
        size="md"
        title={
          <>
            Four ways to <span className="text-[var(--primary-mint)]">work together</span>
          </>
        }
        lede={
          <p>
            Everything here comes from running my own companies, so each offer is narrow on purpose.
            If none of them fits, write to me anyway.
          </p>
        }
        actions={
          <Link href="/contact" className="btn btn-secondary">
            Something else? Get in touch
          </Link>
        }
      />

      {OFFERS.map((o, i) => (
        <section key={o.href} className={i % 2 === 0 ? 'sec-deep' : 'sec-light'} aria-labelledby={`offer-${i}`}>
          <div className={`wrap flex flex-wrap items-center gap-x-16 gap-y-10 py-[clamp(56px,6vw,96px)] ${i % 2 === 1 ? 'flex-row-reverse' : ''}`}>
            <div className="relative aspect-[4/3] w-full min-w-0 flex-[1_1_420px] overflow-hidden bg-[var(--deep)]">
              <Image src={o.image} alt="" fill quality={85} sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="min-w-0 flex-[1_1_440px]">
              <SectionLabel>{o.for}</SectionLabel>
              <h2 id={`offer-${i}`} className="mt-3.5 text-[clamp(46px,4.8vw,72px)] leading-[0.94]">
                {o.title}
              </h2>
              <p className="mt-5 max-w-[36em] text-[17px] leading-relaxed text-[var(--text)]">{o.body}</p>
              <ul className="mt-6 flex flex-col gap-2 border-t border-[var(--line)] pt-5">
                {o.facts.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[15px] font-semibold text-[var(--ink)]">
                    <span className="block h-2 w-2 shrink-0 bg-[var(--primary-mint)]" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href={o.href} className={`btn mt-8 ${i % 2 === 1 ? 'btn-dark' : 'btn-primary'}`}>
                {o.go}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <section className="sec-mint">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-[clamp(48px,5vw,80px)]">
          <h2 className="max-w-[16em] text-balance text-[clamp(38px,3.8vw,58px)] leading-[0.96]">
            Not sure which one fits? Write to me and I’ll point you to the right one.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-dark">
              Get in touch
            </Link>
            {/* btn-secondary inherits light ink, unreadable on mint, so this
                outline is spelled out in the band's own dark. */}
            <Link
              href="/founder-questions"
              className="btn border-[var(--rich-black)] text-[var(--rich-black)] hover:bg-[var(--rich-black)] hover:text-[var(--primary-mint)]"
            >
              Or answer the founder questions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
