import Image from 'next/image';
import Link from 'next/link';
import { Check, X } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import PageHero from '@/components/site/PageHero';
import SectionLabel from '@/components/site/SectionLabel';
import { createMetadata } from '@/lib/metadata';
import { AI_SPRINT_PRICE } from '@/lib/site';
import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

/**
 * His core offer (added 2026-11-12): consultancy for any business on how to
 * put AI into it. The paid version of the free guide at /ai-guide, which is
 * the same five steps from his BNA 2026 deck; this walks a leadership team
 * through them for their own company.
 *
 * Since 2026-11-12 this is his only sprint: the Constraint Sprint was merged
 * into it (/sprint redirects here). Service businesses get productizing in
 * session one. It is new and has no client proof yet, so it keeps the
 * Constraint Sprint's "stop after session one, pay nothing" promise and says
 * plainly that it is new.
 *
 * Every number on the page traces to the deck: 85%+ of division5's processes
 * automated, improvement cycles from months to weeks.
 */
const PRICE = AI_SPRINT_PRICE;

const sprintData = {
  name: 'The AI Integration Sprint',
  url: `${siteUrl}/ai-sprint`,
  provider: {
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Engjell Rraklli',
  },
  areaServed: 'Worldwide',
  description:
    'Four remote working sessions across two weeks with a business owner and their leadership team, to decide where AI belongs in the business and in what order, ending in a written AI integration plan. Service businesses also productize what they sell first.',
};

export const metadata: Metadata = createMetadata({
  title: 'The AI Integration Sprint',
  description:
    'AI integration consultancy: four remote sessions with your leadership team to map your processes and data, design the first AI agents, and leave with a written plan. Service businesses productize first. Run by Engjell Rraklli.',
  path: '/ai-sprint',
});

/** The five steps of the guide, worked through over four sessions. */
const AGENDA = [
  {
    when: 'Session one',
    what: 'List the processes and where the hours go',
    detail:
      'We list every recurring process in sales, marketing, operations, HR and finance: who does it today and how many hours it takes. Then we pick the few where AI pays off first. For a service business we also look at what you sell and which parts of it repeat, because that’s where AI helps most.',
    homework: 'Each owner lists the data their processes depend on, and where it lives today.',
  },
  {
    when: 'Session two',
    what: 'Map the data',
    detail:
      'Where each kind of record lives, and where two places give you two different answers. This tells us what needs fixing before any AI goes in, and whether the system your team uses today can handle it.',
    homework: 'List the decisions in those processes that follow a fixed rule every time, with no exceptions.',
  },
  {
    when: 'Session three',
    what: 'Design the agents',
    detail:
      'For each process we picked, we decide which steps an agent takes on (reading, drafting, proposing) and who approves its work. Same rule we use at division5: AI proposes, a person decides.',
    homework: 'Name the person who will approve each agent, and check they have the time.',
  },
  {
    when: 'Session four',
    what: 'Decide the order',
    detail:
      'What becomes a fully automated workflow, what stays with an agent and a person, and a 90-day plan to get the first process running. Every step has an owner, and the plan is small enough that it actually gets done.',
    homework: null,
  },
];

const DELIVERABLES = [
  'A map of your processes, with the ones where AI pays off first marked',
  'A data map: where each record lives, and what to fix before anything else',
  'The first agents: what each one proposes, and who approves it',
  'A 90-day plan with owners and an order, including what it takes to keep it running',
];

const NOT_FOR = [
  'Anyone looking for a tool recommendation. I won’t tell you which AI product to buy',
  'Companies that want a demo for the board but no change in how the work gets done',
  'Teams whose leaders can’t free up four two-hour slots',
  'Anyone who wants AI making decisions with nobody checking them',
];

export default function AiSprintPage() {
  return (
    <main id="main-content">
      <StructuredData type="Service" data={sprintData} />
      <Breadcrumbs
        items={[
          { name: 'Home', url: siteUrl },
          { name: 'AI Integration Sprint', url: `${siteUrl}/ai-sprint` },
        ]}
      />

      <PageHero
        label="AI consultancy"
        title={
          <>
            The AI Integration <span className="text-[var(--primary-mint)]">Sprint</span>
          </>
        }
        lede={
          <p>
            Four sessions over two weeks with you and the people who run your business. We work out where
            AI fits and in what order. It’s all remote, so it works wherever you are. At the end you get a
            written plan: your processes, where your data lives, the first agents and who approves them,
            and what to automate last.
          </p>
        }
        actions={
          <>
            <a href="#book" className="btn btn-primary">
              Tell me about your business
            </a>
            <Link href="/ai-guide" className="btn btn-secondary">
              Read the free guide first
            </Link>
          </>
        }
        aside={
          <div className="border border-[var(--line)] border-t-[3px] border-t-[var(--primary-mint)] p-8">
            <p className="label">Fixed price</p>
            <p className="mt-2 font-bebas text-[84px] leading-none text-[var(--primary-mint)]">{PRICE}</p>
            <ul className="mt-5 flex flex-col gap-2.5 border-t border-[var(--line)] pt-5 text-[15px] font-semibold text-[var(--ink)]">
              <li>Four sessions of about two hours</li>
              <li>Two weeks, run over video</li>
              <li>A written AI integration plan</li>
              <li className="text-[var(--accent-text)]">Not useful after session one? You pay nothing.</li>
            </ul>
          </div>
        }
      />

      <section className="sec-deep">
        <div className="wrap flex flex-wrap items-center gap-x-16 gap-y-10 py-[clamp(48px,5vw,72px)]">
          <div className="relative aspect-[4/3] w-full min-w-0 max-w-[560px] flex-[1_1_360px] overflow-hidden bg-[var(--deep)]">
            <Image
              src="/photos/studio-ringlight.jpg"
              alt="Engjell Rraklli in the podcast studio"
              fill
              quality={85}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 max-w-[40em] flex-[1_1_440px] text-[17px] leading-relaxed text-[var(--text)]">
            {/* "It took months" is his own account (LinkedIn, Nov 2026): he
                replaced the ERP with a custom system and it took months to
                become efficient. */}
            <p>
              At division5, people used to run every process. Today more than 85% of our processes are
              automated, and improving one takes weeks instead of months. But we didn’t start with AI. First we
              listed the work, put our data in one place and built one system. Only then did we add agents
              and workflows, and it still took us months to get it right.
            </p>
            <p className="mt-4">
              The{' '}
              <Link href="/ai-guide" className="text-link">
                free guide
              </Link>{' '}
              lays out that order. The sprint is for companies that want to go through it with someone
              who’s already done it.
            </p>
            <p className="mt-4">
              It’s a new offer, so I don’t have client stories to show you yet. What I can show you is
              division5, and this promise: if the first session isn’t useful, we stop and you pay nothing.
            </p>
          </div>
        </div>
      </section>

      <section className="sec-light" aria-labelledby="agenda">
        <div className="wrap pad-y">
          <SectionLabel>How the two weeks run</SectionLabel>
          <h2 id="agenda" className="h-section mt-3.5">
            Four sessions, with homework in between
          </h2>
          <p className="mt-5 max-w-[46em] text-[17px] leading-relaxed text-[var(--text)]">
            Each session is about two hours, twice a week. In between, your team goes and checks the
            processes and the data, so we’re not working from memory.
          </p>
          <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
            {AGENDA.map((slot, i) => (
              <li key={slot.when} className="border-t border-[var(--line)] py-8">
                <p className="font-bebas text-[20px] tracking-[0.08em] text-[var(--accent-text)]">
                  {String(i + 1).padStart(2, '0')} · {slot.when}
                </p>
                <h3 className="mt-2 text-[clamp(30px,2.6vw,38px)] leading-[1.02] tracking-[0.03em]">{slot.what}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text)]">{slot.detail}</p>
                {slot.homework && (
                  <p className="mt-4 border-l-2 border-[var(--accent-text)] pl-4 text-sm leading-relaxed text-[var(--muted)]">
                    <span className="font-semibold text-[var(--ink)]">Before the next one:</span> {slot.homework}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec-dark" aria-labelledby="leave-with">
        <div className="wrap pad-y">
          <SectionLabel>What you get</SectionLabel>
          <h2 id="leave-with" className="h-section mt-3.5">
            A plan you can build, step by step
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERABLES.map((d) => (
              <li key={d} className="card">
                <Check size={22} className="text-[var(--primary-mint)]" aria-hidden="true" />
                <p className="text-[15px] leading-relaxed text-[var(--ink)]">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec-mint" aria-labelledby="price">
        <div className="wrap flex flex-wrap items-center gap-x-16 gap-y-6 py-[clamp(56px,6vw,96px)]">
          <p id="price" className="font-bebas text-[clamp(96px,12vw,180px)] leading-[0.85] text-[var(--rich-black)]">
            {PRICE}
          </p>
          <p className="max-w-[38em] flex-[1_1_420px] text-[17px] font-medium leading-relaxed text-[var(--rich-black)]">
            Fixed, for all four sessions and the written plan afterwards. It’s all on video, so you can be
            anywhere. If after the first session you don’t think it’s going to be useful, we stop and you
            pay nothing. The plan is yours to build with whoever you like, including{' '}
            <a href="https://divisionai.co" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              divisionAI
            </a>
            , which builds these systems.
          </p>
        </div>
      </section>

      <section className="sec-deep" aria-labelledby="not-for">
        <div className="wrap pad-y">
          <SectionLabel>Who this is not for</SectionLabel>
          <h2 id="not-for" className="h-section mt-3.5">
            When I’d tell you not to book
          </h2>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {NOT_FOR.map((n) => (
              <li key={n} className="flex gap-4 border-t border-[var(--line)] py-6">
                <X size={22} className="mt-0.5 shrink-0 text-[var(--secondary-orange)]" aria-hidden="true" />
                <span className="text-base leading-relaxed text-[var(--ink)]">{n}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-[46em] text-[17px] leading-relaxed text-[var(--text)]">
            Run a service business? Then the sprint starts with productizing what you sell. If every
            project is built from scratch, AI won’t help you much. The free{' '}
            <Link href="/playbook" className="text-link">
              Productize and Scale playbook
            </Link>{' '}
            is the do-it-yourself version of that part.
          </p>
        </div>
      </section>

      <section id="book" className="sec-dark" aria-labelledby="book-title">
        <div className="wrap pad-y flex flex-wrap gap-x-20 gap-y-10">
          <div className="min-w-0 flex-[1_1_400px]">
            <SectionLabel>Book</SectionLabel>
            <h2 id="book-title" className="h-section mt-3.5">
              Tell me about your business
            </h2>
            <p className="mt-5 max-w-[36em] text-[17px] leading-relaxed text-[var(--text)]">
              What you sell, roughly how many people you are, and where the hours go. A paragraph is enough.
              I’ll tell you whether I think a sprint makes sense for you. Sometimes it won’t, and I’ll say so.
            </p>
            <p className="mt-4 max-w-[36em] text-[17px] leading-relaxed text-[var(--text)]">
              Want to think it through first? Answer the{' '}
              <Link href="/founder-questions" className="text-link">
                23 founder questions
              </Link>{' '}
              instead. They’re useful on their own, and they tell me a lot more than a paragraph.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_520px]">
            <ContactForm defaultTopic="AI integration sprint" />
          </div>
        </div>
      </section>
    </main>
  );
}
