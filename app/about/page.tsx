import Image from 'next/image';
import { Rule } from '@/components/site/Frame';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import { createMetadata } from '@/lib/metadata';
import { PERSON } from '@/lib/person';
import { PRESS } from '@/lib/press';
import { JURY_AND_MENTORING, SPEAKING_CREDITS } from '@/lib/speaking';
import { PROOF } from '@/lib/proof';
import RingsBand from '@/components/site/RingsBand';
import WhyBand from '@/components/site/WhyBand';
import { VALUES } from '@/lib/values';
import { Num, SectionHead } from '@/components/site/Blocks';

/*
 * The story page, in the order of the layout and copy master (16 Dec 2026):
 * introduction, track record, four chapters, the rings timeline, why I build,
 * values, beyond business, stages and press, and an FAQ whose schema is
 * generated from the same list as the visible copy.
 */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

export const metadata: Metadata = createMetadata({
  title: 'My Story',
  description:
    'The story of Engjell Rraklli, an Albanian entrepreneur, from starting division5 in Tirana to building independent businesses and backing founders.',
  path: '/about',
});

/** The first FAQ answer (layout and copy master, 16 Dec 2026). */
const SUMMARY =
  'Engjell Rraklli is an Albanian entrepreneur, investor and founder of division5 and divisionAI. Based in Tirana, he builds businesses for international markets and shares lessons from his entrepreneurial journey.';

/** The first-person lead under the H1. */
const LEAD = `I started testing business ideas at ${PROOF.startedAt} and founded division5 at ${PROOF.foundedAt}. Since then I’ve learned what it takes to keep a business alive, what independence means to me and why how we succeed matters as much as success itself.`;

const FACTS = [
  { k: 'Based in', v: 'Tirana, Albania' },
  { k: 'Founded', v: 'division5 (2015), divisionAI (2025)' },
  { k: 'Hosts', v: 'Scaling the Unscalable' },
];

const AT_A_GLANCE = [
  { n: String(PROOF.founded), t: `Founded division5 in Tirana, at ${PROOF.foundedAt}` },
  { n: String(PROOF.profitableWithinYears), t: 'Years from founding to profitable' },
  { n: PROOF.employedAlongTheWay, t: 'People employed along the way' },
  { n: PROOF.peopleToday, t: 'People at division5 today' },
  { n: PROOF.network, t: 'Professionals in our network across the Balkans' },
  { n: PROOF.clients, t: 'Clients served' },
];

// The four chapters from the layout and copy master (16 Dec 2026). The
// opening no longer says "no money": the money he had ran out.
const CHAPTERS = [
  {
    id: 'money',
    when: `${PROOF.founded} · at ${PROOF.foundedAt}`,
    title: 'The money ran out',
    body: [
      'I founded division5 at 23 as a game development company. I had no connections, no references and no experience.',
      'The plan lasted until the money ran out, which didn’t take long. The only way to keep the company alive was to sell software development services, so that’s what we did.',
    ],
  },
  {
    id: 'cheating',
    when: 'Once we could pay salaries',
    title: 'Cheating on the business',
    body: [
      'Once we could pay salaries, I kept trying to pivot into a product. Every attempt took my attention away from the business that was paying those salaries, and none of the products got far enough to matter.',
      'I call it cheating on your business, and looking back, that’s exactly what I was doing.',
    ],
  },
  {
    id: 'out-of-the-way',
    when: 'Eight years in',
    title: 'Getting out of the way',
    body: [
      'Clients were attached to me, not to the company. Every proposal and every difficult call waited for me, and I took that as a sign I was essential. It was the opposite.',
      'We wrote down how the work gets done and used it to train new people. After that, losing someone slowed us down, but it didn’t stop us.',
    ],
  },
  {
    id: 'now',
    when: 'Today',
    title: 'Building beyond the first company',
    body: [
      'division5 connects engineers across the Balkans with companies in Europe and beyond.',
      'In 2025 I started divisionAI to build software around the way we work. division5 now runs on one system of our own. I’m also sharing what I’ve learned through writing, speaking and conversations with founders.',
    ],
  },
];

// Visible copy and FAQPage schema come from this one list.
const FAQ = [
  { q: 'Who is Engjell Rraklli?', a: SUMMARY },
  {
    q: 'What does division5 do?',
    a: 'division5 is a software engineering company based in Tirana. It connects engineers across the Balkans with companies in Europe and beyond, and has served more than 100 clients since 2015.',
  },
  {
    q: 'How did he start?',
    a: 'division5 began as a game development studio in 2015. When the money ran out, it sold software development services to stay alive, and became profitable within two years.',
  },
  {
    q: 'Does he invest in other founders?',
    a: 'division5 plans to back three companies in 2027, with capital and support including office space, introductions, sales and mentoring.',
  },
  {
    q: 'Where is he based?',
    a: 'Tirana, Albania. He speaks at events across Albania and Kosovo and hosts the podcast Scaling the Unscalable.',
  },
];

// Only the two roles the reference shows. The BLOconomy entry in
// lib/speaking.ts is a candidacy and is never presented as a listing.
const JURY = JURY_AND_MENTORING.filter((j) => j.event === 'Albanian Skills' || j.event === 'Pirate Summit');

const STAGES = [...SPEAKING_CREDITS].sort((a, b) => (b.date ?? `${b.year}`).localeCompare(a.date ?? `${a.year}`));

const FOLLOW = [
  { href: 'https://www.linkedin.com/in/engjell-rraklli-a8b20a68/', label: 'LinkedIn ↗' },
  { href: 'https://x.com/RraklliEngjell', label: 'X ↗' },
  { href: 'https://www.youtube.com/@engjellrraklli', label: 'YouTube ↗' },
  { href: '/podcast', label: 'Podcast' },
];

export default function About() {
  const profilePageData = {
    name: 'About Engjell Rraklli',
    url: `${siteUrl}/about`,
    mainEntity: { '@type': 'Person', ...PERSON },
  };
  const faqData = {
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Story', url: '/about' }]} />
      <StructuredData type="ProfilePage" data={profilePageData} />
      <StructuredData type="FAQPage" data={faqData} />

      {/* Introduction, 7:5: the story's opening beside an event portrait. */}
      <section className="sec-paper">
        <div className="wrap grid items-end gap-x-6 gap-y-10 pb-std pt-[clamp(24px,4vw,48px)] lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-8 lg:col-span-7 lg:pr-10">
            <div>
              <Rule />
              <p className="eyebrow">The story · Albanian entrepreneur</p>
            </div>
            <h1 className="text-[clamp(44px,6vw,76px)] font-semibold leading-[1] tracking-[-0.03em]">Building on my own&nbsp;terms.</h1>
            <p className="max-w-[640px] text-[clamp(20px,1.9vw,24px)] font-medium leading-[1.4] tracking-[-0.01em] text-ink-2">{LEAD}</p>
            <dl className="grid gap-6 border-t border-stone pt-6 sm:grid-cols-3">
              {FACTS.map((f) => (
                <div key={f.k} className="flex flex-col gap-1.5">
                  <dt className="eyebrow eyebrow-muted">{f.k}</dt>
                  <dd className="text-[17px] leading-snug text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="m-0 flex min-w-0 flex-col gap-3.5 lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand">
              <Image
                src="/photos/stage.jpg"
                alt="Engjell Rraklli speaking to a full room at the Albanian Developers Conference 2023 in Pristina"
                fill
                quality={85}
                priority
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 40%' }}
              />
            </div>
            <figcaption className="text-[13px] text-warm-muted">Albanian Developers Conference, Pristina, 2023.</figcaption>
          </figure>
        </div>
      </section>

      {/* At a glance */}
      <section aria-label="Track record" className="sec-sand">
        <div className="wrap py-std">
          <dl className="grid grid-cols-2 gap-x-6 md:grid-cols-3">
            {AT_A_GLANCE.map((f) => (
              <div key={f.t} className="flex flex-col gap-3 border-t border-ink py-7 pr-4">
                <dt className="sr-only">{f.t}</dt>
                <dd className="flex flex-col gap-3">
                  <Num className="text-[clamp(48px,5vw,64px)]">{f.n}</Num>
                  <span aria-hidden="true" className="text-[15px] leading-[1.45] text-ink-2">
                    {f.t}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Four chapters */}
      <section id="chapters" className="sec-paper" aria-label="The story in four chapters">
        <div className="wrap flex flex-wrap items-start gap-x-24 gap-y-14 py-major">
          <aside className="flex w-full flex-col gap-[18px] lg:sticky lg:top-28 lg:w-[300px] lg:flex-[0_0_300px]">
            <p className="eyebrow">In four chapters</p>
            <p className="text-[30px] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
              Eleven years of building, one lesson at a time.
            </p>
            <ol className="ruled mt-2">
              {CHAPTERS.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="group flex items-baseline gap-4 py-3.5">
                    <span className="num w-[34px] shrink-0 text-[26px] leading-none text-forest">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-[17px] font-medium text-ink transition-colors group-hover:text-forest">{c.title}</span>
                      <span className="text-[13px] text-warm-muted">{c.when}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>
          <div className="flex min-w-0 max-w-[720px] flex-[1_1_560px] flex-col gap-16">
            {CHAPTERS.map((c, i) => (
              <div key={c.id} className="contents">
                <article id={c.id} className="flex scroll-mt-28 flex-col gap-5">
                  <p className="eyebrow">
                    Chapter {String(i + 1).padStart(2, '0')} · {c.when}
                  </p>
                  <h2 className="text-[clamp(34px,3.4vw,44px)] font-semibold leading-[1.05] tracking-[-0.025em]">{c.title}</h2>
                  {c.body.map((p) => (
                    <p key={p.slice(0, 24)} className="text-[clamp(18px,1.6vw,20px)] leading-[1.75] text-ink-2">
                      {p}
                    </p>
                  ))}
                </article>
                {c.id === 'cheating' && (
                  <div className="-mt-6 flex flex-col gap-10">
                    <blockquote className="my-2 border-l-[3px] border-forest py-1.5 pl-8 text-[clamp(26px,2.8vw,34px)] leading-[1.3] tracking-[-0.015em] text-ink">
                      “I call it cheating on your business.”
                    </blockquote>
                    <p className="text-[clamp(18px,1.6vw,20px)] leading-[1.75] text-ink-2">
                      Nine other businesses I started along the way failed. division5 survived because it kept doing the one
                      thing clients paid for.
                    </p>
                  </div>
                )}
                {c.id === 'out-of-the-way' && (
                  <figure className="m-0">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-card bg-sand">
                      <Image
                        src="/photos/quote-conversation.jpg"
                        alt="Engjell Rraklli in conversation at an event"
                        fill
                        quality={85}
                        sizes="(min-width: 1120px) 720px, 100vw"
                        className="object-cover"
                        style={{ objectPosition: '50% 30%' }}
                      />
                    </div>
                  </figure>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rings timeline on warm white, closed by the founder quote; then the pine purpose band. */}
      <RingsBand id="timeline" tone="light" label="Timeline" title="Every year had to be earned." />

      <WhyBand link={{ href: '/building-in-albania', label: 'Explore Building in Albania →' }} />

      {/* Beliefs: the four values from lib/values.ts. */}
      <section className="sec-paper" aria-labelledby="beliefs-title">
        <div className="wrap flex flex-col gap-12 py-major">
          <SectionHead eyebrow="Values" title="What I believe." id="beliefs-title" />
          <ol className="grid gap-6 md:grid-cols-2">
            {VALUES.map((v, i) => (
              <li key={v.name} className="flex flex-col gap-3 rounded-card border border-stone bg-card p-[clamp(24px,3vw,36px)]">
                <Num className="text-[44px] leading-none !text-forest">{String(i + 1).padStart(2, '0')}</Num>
                <h3 className="text-[clamp(24px,2.2vw,30px)] font-semibold leading-[1.15] tracking-[-0.02em]">{v.name}</h3>
                <p className="max-w-[36em] text-body text-ink-2">{v.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Beyond business: only facts already on the site (lib/speaking.ts, the podcast). */}
      <section className="sec-sand" aria-labelledby="beyond-title">
        <div className="wrap flex flex-wrap items-center gap-x-20 gap-y-12 py-major">
          <figure className="m-0 flex min-w-0 flex-[1_1_420px] flex-col gap-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-stone">
              <Image
                src="/photos/jury-albanian-skills-2024.jpg"
                alt="Engjell Rraklli on the jury at Albanian Skills 2024"
                fill
                quality={85}
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-[13px] leading-normal text-warm-muted">On the jury, Albanian Skills, 2024.</figcaption>
          </figure>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
            <SectionHead eyebrow="Beyond business" title="Sharing what I’ve learned." id="beyond-title" />
            <ul className="ruled">
              {JURY.map((j) => (
                <li key={j.event} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-4">
                  <span className="text-body text-ink">
                    {j.event === 'Pirate Summit' ? 'Pirate Summit, Cologne' : j.event} <span className="text-warm-muted">· {j.role}</span>
                  </span>
                  <span className="text-[14px] text-warm-muted">{j.years}</span>
                </li>
              ))}
              <li className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-4">
                <span className="text-body text-ink">Talks across Albania and Kosovo</span>
                <Link href="/speaking" className="link-rule text-[15px]">Speaking →</Link>
              </li>
              <li className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-4">
                <span className="text-body text-ink">Scaling the Unscalable <span className="text-warm-muted">· Podcast host</span></span>
                <Link href="/podcast" className="link-rule text-[15px]">Podcast →</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Stages and press */}
      <section className="sec-paper">
        <div className="wrap flex flex-wrap gap-x-20 gap-y-16 py-major">
          <div className="flex min-w-0 flex-[1.1_1_480px] flex-col gap-7">
            <SectionHead eyebrow="On stage" title="Where I’ve spoken." />
            <ul className="ruled">
              {STAGES.map((s) => (
                <li key={`${s.event}-${s.year}`} className="flex items-baseline gap-6 py-3.5">
                  <span className="num w-[60px] shrink-0 text-[26px] leading-none text-forest">{s.year}</span>
                  <span className="min-w-0 flex-auto text-[18px] text-ink">{s.event}</span>
                  <span className="shrink-0 text-[14px] text-warm-muted">{s.location.split(',')[0]}</span>
                </li>
              ))}
            </ul>
            <Link href="/speaking" className="link-rule">
              Book a talk →
            </Link>
          </div>

          <div id="press" className="flex min-w-0 flex-[1_1_420px] flex-col gap-7">
            <SectionHead eyebrow="In the press" title="Where I’ve been featured." />
            <div className="flex flex-col gap-4">
              {[...PRESS]
                .sort((a, b) => a.date.localeCompare(b.date))
                .map((p) => (
                  <a
                    key={p.url}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-3 rounded-card border border-stone bg-card p-7 transition-colors hover:border-ink"
                  >
                    <span className="flex justify-between gap-3">
                      <span className="text-[24px] font-semibold tracking-[-0.01em] text-ink">{p.outlet}</span>
                      <span className="text-[14px] text-warm-muted">{p.date.slice(0, 4)}</span>
                    </span>
                    <span className="text-[18px] leading-[1.45] text-ink-2">{p.title}</span>
                    <span className="link-rule text-[15px]">Read the article ↗</span>
                  </a>
                ))}
            </div>
            <Link href="/press" className="link-rule">
              Press kit and bios →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec-sand" aria-labelledby="faq">
        <div className="wrap flex flex-wrap gap-x-24 gap-y-10 py-major">
          <div className="flex-[0_1_340px]">
            <SectionHead eyebrow="Questions" title="What people ask." id="faq" />
          </div>
          <div className="ruled-strong min-w-0 flex-[1_1_600px]">
            {FAQ.map((f, i) => (
              <details key={f.q} className="group py-6" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[clamp(19px,1.8vw,21px)] font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-[24px] leading-none text-forest">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="mt-3.5 max-w-[820px] text-body text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Follow along */}
      <section className="sec-paper">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-std">
          <p className="text-[28px] font-medium tracking-[-0.015em] text-ink">Follow along.</p>
          <div className="flex flex-wrap gap-3">
            {FOLLOW.map((f) =>
              f.href.startsWith('http') ? (
                <a key={f.href} href={f.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary min-h-[46px]">
                  {f.label}
                </a>
              ) : (
                <Link key={f.href} href={f.href} className="btn btn-secondary min-h-[46px]">
                  {f.label}
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Close: the line, and where to go next. */}
      <section className="sec-paper" aria-label="Build what lasts">
        <div className="wrap flex flex-col gap-10 border-t border-stone py-major">
          <p className="text-[clamp(56px,9vw,128px)] font-semibold leading-[0.92] tracking-[-0.03em] text-forest">Build what lasts.</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/ventures" className="btn btn-primary">
              Explore my companies
            </Link>
            <Link href="/journal" className="link-rule">
              Read my notes →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
