import Image from 'next/image';
import { Rule } from '@/components/site/Frame';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import ContactForm from '@/components/ContactForm';
import TopicLink from '@/components/site/TopicLink';
import { Num } from '@/components/site/Blocks';
import { ClientCarousel } from '@/components/site/ClientCarousel';
import Motion from '@/components/site/Motion';
import { createMetadata } from '@/lib/metadata';
import { FIRST_BATCH_DEADLINE } from '@/lib/invest';
import { PROOF } from '@/lib/proof';

/*
 * Work with me: four ways to work together, and a direct line for anything
 * else (layout and copy master Edition 05, with divisionAI added). /contact
 * redirects to #contact here.
 */
export const metadata: Metadata = createMetadata({
  title: 'Work with me',
  description:
    'Build your team through division5, build AI-powered business systems through divisionAI, invite Engjell to speak, or explore backing for your company.',
  path: '/work',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

const ROUTER = [
  { n: '01', title: 'Build your team with division5', line: 'For founders, CTOs and hiring managers', href: '#team' },
  { n: '02', title: 'Build AI into your business with divisionAI', line: 'For founders and operations leaders', href: '#ai' },
  { n: '03', title: 'Invite me to speak', line: 'For event organisers and podcast hosts', href: '#speaking' },
  { n: '04', title: 'Get backing for your company', line: 'For founders in Albania and Kosovo', href: '#investing' },
];

const AI_HELP = [
  'Turn repeatable work into software-supported workflows.',
  'Build AI agents into the systems your teams use.',
  'Keep human judgment and accountability where they matter.',
];

const STEPS = [
  { title: 'Send the brief.', line: 'The role, the skills, the seniority and when you need them.' },
  {
    title: 'See profiles, usually within 24 hours.',
    line: 'Each with project history, availability and a recorded technical interview you can watch first.',
  },
  {
    title: 'Meet them, then start.',
    line: 'You confirm the fit before anyone starts, and every engagement begins with a 30-day trial.',
  },
];

const TEAM_FACTS = [
  `A network of ${PROOF.networkWords} professionals across the Balkans`,
  'People working on Central European time, with substantial overlap for European clients',
  'Employer of record in Albania and Kosovo, for someone you have already found',
  'Offices in Tirana and Cologne',
  'More than 100 clients since 2015',
];

const STAGES = [
  { year: '2026', event: 'BNA Tirana Conference' },
  { year: '2024', event: 'LEAPin Albania' },
  { year: '2023', event: 'Albanian Developers Conference, Pristina' },
  { year: '2023', event: 'KosICT, Pristina' },
  { year: '2019', event: 'Startup Grind Tirana' },
];

// Two of the three talks in lib/speaking.ts: the AI talk stays on /speaking
// but out of the lead here (his call, 15 Dec 2026). Abstracts as written for
// this page.
const TALKS_HERE = [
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
];

const FORMATS = ['Conference talks and panels', 'Half-day workshops', 'Podcast guest spots'];

const THESES = [
  {
    name: 'B2B productized services',
    line: 'A service sold like a product: fixed scope, fixed price, delivered the same way every time.',
  },
  {
    name: 'Services as software',
    line: 'Work that used to be sold by the hour, now done mostly by software. The customer pays for the result.',
  },
  {
    name: 'High-ticket B2B products',
    line: 'Sold to other businesses at a price high enough to need a real sales conversation.',
  },
];

const WITH_THE_MONEY = [
  'Space in our office, from day one',
  'Introductions to the companies we already work with',
  'Help with marketing and sales, where most companies here get stuck',
  'Time with me on the big decisions',
];

// "31 January 2027" from lib/invest.ts, shortened for the stat.
const deadlineShort = FIRST_BATCH_DEADLINE.replace(/^(\d+) (\w{3})\w* (\d{4})$/, '$1 $2 $3');

// No question count or response time promised (layout and copy master, 16 Dec 2026).
const INVEST_STATS = [
  { n: deadlineShort, t: 'First application round closes' },
  { n: 'Application', t: 'Short questions about your business' },
  { n: 'Response', t: 'I’ll let you know if there’s a fit' },
];

/** Small uppercase label used inside a section. */
function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow eyebrow-muted ${className}`}>{children}</p>;
}

/** Ruled list of plain rows. */
function Ruled({ items }: { items: ReactNode[] }) {
  return (
    <ul className="ruled">
      {items.map((it, i) => (
        <li key={i} className="py-3.5 text-[17px] leading-[1.45] text-ink">
          {it}
        </li>
      ))}
    </ul>
  );
}

/**
 * The frame every section shares: a stone rule, then a left column with
 * the label and headline, and the content on the right.
 */
function Way({
  id,
  label,
  title,
  aside,
  children,
  top,
  band = false,
}: {
  id: string;
  label: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
  top?: ReactNode;
  band?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${band ? 'sec-sand' : 'sec-paper'} scroll-mt-20`}>
      <div className={`wrap ${band ? 'py-std' : 'pb-std'}`}>
        {top}
        <div className="flex flex-wrap gap-x-16 gap-y-10 border-t border-stone pt-10">
          <div className="flex min-w-0 flex-[0_1_400px] flex-col gap-4">
            <p className="eyebrow">{label}</p>
            <h2 id={`${id}-title`} data-m="lines" className="text-[clamp(36px,4.4vw,64px)] font-semibold leading-[1.0] tracking-[-0.03em]">
              {title}
            </h2>
            {aside}
          </div>
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-10">{children}</div>
        </div>
      </div>
    </section>
  );
}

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
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Work with me', url: '/work' }]} />
      <StructuredData type="ContactPage" data={contactPageData} />

      {/* First screen as a decision: headline and note at left, the four ways at right, the photo under them. */}
      <section className="sec-paper">
        <div className="wrap grid gap-x-6 gap-y-12 pb-std pt-[clamp(24px,3vw,40px)] lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div>
              <Rule />
              <p className="eyebrow">Work with me</p>
            </div>
            <h1 className="text-[clamp(52px,7.4vw,112px)] font-semibold leading-[0.94] tracking-[-0.035em] text-ink">
              Four ways to work together.
            </h1>
            <p className="max-w-[440px] text-[clamp(19px,1.7vw,22px)] leading-[1.5] text-ink-2">
              If you’re building something that needs to last, there may be a way we can work together. I read every message
              myself.
            </p>
          </div>
          <div className="flex flex-col gap-8 lg:col-span-7 lg:pt-[clamp(40px,6vw,96px)]">
            <nav aria-label="On this page">
              <ol className="border-b border-ink">
                {ROUTER.map((r) => (
                  <li key={r.href} className="border-t border-ink">
                    <a href={r.href} className="way-row flex items-center gap-5 py-6 pr-2">
                      <Num className="way-n w-[64px] shrink-0 text-[clamp(40px,4vw,56px)] !text-forest">{r.n}</Num>
                      <span className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="text-[clamp(21px,2.1vw,28px)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">{r.title}</span>
                        <span className="way-line text-[15px] text-warm-muted">{r.line}</span>
                      </span>
                      <span aria-hidden="true" className="way-arrow text-[26px] text-ink">
                        ↓
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <a href="#contact" className="link-rule">
              Or just write to me, about anything else ↓
            </a>
          </div>
        </div>
      </section>

      <section className="sec-paper" aria-label="KosICT, Pristina">
        <figure className="wrap m-0 pb-std">
          <div data-m="photo" className="relative aspect-[16/9] overflow-hidden rounded-card bg-sand sm:aspect-[21/8]">
            <Image
              src="/photos/kosict-conversation.jpg"
              alt="Engjell Rraklli talking with another attendee at KosICT in Pristina"
              fill
              quality={85}
              sizes="(min-width: 1280px) 1312px, 100vw"
              className="object-cover"
              style={{ objectPosition: '30% 40%' }}
            />
          </div>
          <figcaption className="meta mt-3">KosICT, Pristina.</figcaption>
        </figure>
      </section>

      {/* Build your team */}
      <Way id="team" label="For founders, CTOs and hiring managers" title="Build a team that lasts with division5.">
        <p className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
          We help you find the people your business needs to grow.
        </p>
        <p className="text-[clamp(19px,1.8vw,22px)] leading-[1.5] text-warm-muted">
          division5 is the company I started in Tirana in 2015. Today it’s a talent network: developers, marketers and other
          specialists from Albania, Kosovo and the rest of the Balkans join teams in Europe and beyond. One person or a whole
          team. They work in your tools and your hours, and you direct the work.
        </p>
        <div className="flex flex-col gap-5">
          <Label>How it works</Label>
          <ol className="grid gap-6 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2.5 border-t border-ink pt-4">
                <Num className="text-[40px] !text-forest">{i + 1}</Num>
                <p className="text-[18px] font-medium leading-[1.3] text-ink">{s.title}</p>
                <p className="text-[15px] leading-[1.55] text-warm-muted">{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
        <ClientCarousel label="Clients include" />
        <Ruled items={TEAM_FACTS} />
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="https://division5.co/en"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-forest"
          >
            Request profiles ↗
          </a>
          <TopicLink topic="Hiring through division5" className="link-rule">
            Or tell me about it first
          </TopicLink>
        </div>
      </Way>

      {/* Build AI into your business (Edition 05): the stone counterpart to division5. */}
      <Way id="ai" label="For founders and operations leaders" title="Build AI into your business with divisionAI." band>
        <p className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
          AI is useful when it changes how work gets done.
        </p>
        <p className="text-[clamp(19px,1.8vw,22px)] leading-[1.5] text-warm-muted">
          divisionAI builds software around real business processes, with agents supporting routine tasks and people retaining
          responsibility for decisions.
        </p>
        <div className="flex flex-col gap-5">
          <Label>Where we can help</Label>
          <ol className="grid gap-6 sm:grid-cols-3">
            {AI_HELP.map((line, i) => (
              <li key={line} className="flex flex-col gap-2.5 border-t border-ink pt-4">
                <Num className="text-[40px] !text-forest">{i + 1}</Num>
                <p className="text-[18px] font-medium leading-[1.3] text-ink">{line}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="text-body text-ink-2">
          We started by applying these ideas inside division5. If you’re looking beyond a proof of concept, let’s talk about the
          work you want to improve.
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="https://divisionai.co" target="_blank" rel="noopener noreferrer" className="btn btn-forest">
            Explore divisionAI ↗
          </a>
          <TopicLink topic="AI-powered business systems (divisionAI)" className="link-rule">
            Or tell me about it first
          </TopicLink>
        </div>
      </Way>

      {/* Invite me to speak */}
      <Way
        id="speaking"
       
        label="For organisers and podcast hosts"
        title="Invite me to speak."
        top={
          <figure className="m-0 mb-[clamp(48px,6vw,72px)]">
            <div data-m="photo" className="relative aspect-[16/9] overflow-hidden rounded-card bg-sand sm:aspect-[21/9]">
              <Image
                src="/photos/stage-adc-room.jpg"
                alt="Engjell Rraklli on stage at the Albanian Developers Conference 2023, in front of a full audience"
                fill
                quality={85}
                sizes="(min-width: 1280px) 1184px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 45%' }}
              />
            </div>
            <figcaption className="meta mt-3">Albanian Developers Conference, Pristina, 2023.</figcaption>
          </figure>
        }
        aside={
          <div className="mt-6 flex flex-col gap-4">
            <Label>Recent stages</Label>
            <ul className="ruled">
              {STAGES.map((s) => (
                <li key={s.event} className="flex items-baseline gap-4 py-3">
                  <Num className="w-[48px] shrink-0 text-[24px] !text-forest">{s.year}</Num>
                  <span className="text-[16px] leading-[1.4] text-ink">{s.event}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <p className="text-[clamp(19px,1.8vw,22px)] leading-[1.5] text-warm-muted">
          I talk about what building division5 from Tirana taught me, including the parts that went wrong. In English or
          Albanian.
        </p>
        <div className="flex flex-col gap-8">
          {TALKS_HERE.map((t) => (
            <article key={t.title} className="flex flex-col gap-3 border-t border-ink pt-5">
              <h3 className="text-[clamp(23px,2.2vw,28px)] font-semibold leading-[1.2] tracking-[-0.02em]">{t.title}</h3>
              <p className="text-body text-ink-2">{t.abstract}</p>
              <p className="text-[15px] text-warm-muted">{t.audience}</p>
            </article>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <Label>Formats</Label>
          <Ruled items={FORMATS} />
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <TopicLink topic="Speaking" className="btn btn-forest">
            Ask about a date
          </TopicLink>
          <Link href="/speaking" className="link-rule">
            Topics, formats and bios
          </Link>
        </div>
      </Way>

      {/* Get backing */}
      <Way
        id="investing"
       
        label="For founders in Albania and Kosovo"
        title="Get backing for your company."
        aside={
          <figure className="m-0 mt-6 max-w-[400px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand">
              <Image
                src="/photos/jury-albanian-skills-2024.jpg"
                alt="Engjell Rraklli on the entrepreneurship jury at Albanian Skills 2024"
                fill
                quality={85}
                sizes="(min-width: 1024px) 400px, 100vw"
                className="object-cover"
                style={{ objectPosition: '55% 40%' }}
              />
            </div>
            <figcaption className="meta mt-3">On the jury, Albanian Skills, 2024.</figcaption>
          </figure>
        }
      >
        <blockquote className="m-0">
          <p className="text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
            “You don’t invest in ideas. You invest in people.”
          </p>
        </blockquote>
        <p className="text-body text-ink-2">
          In 2027 division5 plans to back three companies built in Albania or Kosovo to sell abroad. Early-stage founders can
          apply too. I’m not a fund; investments come from me directly or through my companies.
        </p>
        <div className="flex flex-col gap-4">
          <Label>What I invest in</Label>
          <ul className="ruled">
            {THESES.map((t) => (
              <li key={t.name} className="flex flex-col gap-1 py-4">
                <span className="text-[18px] font-semibold text-ink">{t.name}</span>
                <span className="text-[16px] leading-[1.5] text-warm-muted">{t.line}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <Label>What comes with the money</Label>
          <Ruled items={WITH_THE_MONEY} />
        </div>
        <dl className="grid gap-6 sm:grid-cols-3">
          {INVEST_STATS.map((s) => (
            <div key={s.t} className="flex flex-col-reverse justify-end gap-1.5">
              <dt className="text-[15px] leading-[1.4] text-warm-muted">{s.t}</dt>
              <dd>
                <Num className="text-[clamp(40px,4vw,52px)] !text-forest">{s.n}</Num>
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/invest#apply" className="btn btn-forest">
            Apply for the first batch
          </Link>
          <Link href="/invest" className="link-rule">
            What I invest in, in full
          </Link>
        </div>
      </Way>

      {/* Or just write to me */}
      <Way
        id="contact"
       
        label="Something else"
        title="Tell me what you’re working on."
        band
        aside={
          <div className="mt-2 flex flex-col gap-4">
            <p className="text-[15px] text-warm-muted">
              Or email{' '}
              <a href="mailto:info@engjellrraklli.com" className="text-ink underline underline-offset-4 hover:text-forest">
                info@engjellrraklli.com
              </a>
            </p>
          </div>
        }
      >
        <ContactForm />
      </Way>
      <Motion />
    </main>
  );
}
