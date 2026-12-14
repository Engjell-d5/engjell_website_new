import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import PageHero from '@/components/site/PageHero';
import SectionLabel from '@/components/site/SectionLabel';
import { createMetadata } from '@/lib/metadata';
import { EXPERTISE } from '@/lib/expertise';
import { PERSON } from '@/lib/person';
import { VENTURES } from '@/lib/ventures';
import { VALUES } from '@/lib/values';
import { PRESS } from '@/lib/press';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

const profilePageData = {
  name: 'About Engjell Rraklli',
  url: `${siteUrl}/about`,
  mainEntity: { '@type': 'Person', ...PERSON },
};

export const metadata: Metadata = createMetadata({
  title: 'About Engjell Rraklli, Homegrown Albanian Tech Entrepreneur',
  description:
    'Albanian tech entrepreneur Engjell Rraklli founded division5 in 2015 at 23. Eleven years of building engineering teams, AI-run operations and a service business.',
  path: '/about',
  languages: { en: '/about', sq: '/sq' },
});

// The story in chapters. Every fact here is from the pillar essay, the
// speaking page or his own LinkedIn posts. Rewritten 2026-12-14 to sound like
// his posts: plain, first person, no one-liners.
const CHAPTERS = [
  {
    // division5 starting as a game studio is from his LinkedIn post about
    // building games since he was 15.
    when: 'May 2015',
    title: 'No money, no network, no plan B',
    body: 'I founded division5 at 23 as a game development company. I had no connections, no money, no references and no experience. The plan lasted until the money ran out, which didn’t take long. The only way to keep the company alive was to sell software development services, so that’s what we did.',
  },
  {
    // Eight years, confirmed by him 2026-11-12 (was "five", while the essay
    // said ten).
    when: 'The first eight years',
    title: 'Trying to escape',
    body: 'Once we could pay salaries, I kept trying to pivot into a product. Every attempt took my attention away from the business that was paying those salaries, and none of the products got far enough to matter. I call it cheating on your business, and looking back, that’s exactly what I was doing.',
  },
  {
    when: 'Six years in',
    title: 'I was the bottleneck',
    body: 'Clients were attached to me, not to the company. Every proposal and every difficult call waited for me, and I took that as a sign I was essential. It was the opposite. I now believe every service business goes through this stage, and the way out is to build systems.',
  },
  {
    when: '2022',
    title: 'Writing it all down',
    body: 'We wrote down how the work gets done and used it to train new people. After that, losing someone slowed us down, but it didn’t stop us.',
  },
  {
    // divisionAI since 2025 (confirmed 2026-11-12); the dates after it are
    // from his BNA 2026 deck. Replacing the ERP is from his LinkedIn post.
    when: '2025',
    title: 'Software first, then AI',
    body: 'I started divisionAI to build software around the way we work, with AI built in from the start. In November 2025 division5 dropped its ERP and moved onto one system of our own, and the first AI agents followed in April 2026.',
  },
  {
    when: 'Today',
    title: 'Where we are now',
    body: 'division5 is a marketplace that connects vetted AI-native engineers across the Balkans with companies in Europe and beyond. AI agents do most of the legwork, and a person still signs off on everything we send out.',
  },
];

export default function About() {
  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'About', url: '/about' }]} />
      <StructuredData type="ProfilePage" data={profilePageData} />

      <PageHero
        label="About"
        title={
          <>
            I started out building games. <span className="text-[var(--primary-mint)]">Then the money ran out.</span>
          </>
        }
        lede={
          <p>
            I’m a tech entrepreneur in Tirana. I founded division5 in 2015 and divisionAI in 2025. For most
            of that time I was the reason my own company couldn’t grow. This is how that happened, and what
            I did about it.
          </p>
        }
        image={{ src: '/photos/studio-smile.jpg', alt: 'Engjell Rraklli smiling in the podcast studio' }}
      />

      <section className="sec-light" aria-label="My story">
        <div className="wrap pad-y">
          <ol className="border-b border-[var(--line)]">
            {CHAPTERS.map((c) => (
              <li key={c.title} className="flex flex-wrap gap-x-12 gap-y-2 border-t border-[var(--line)] py-9">
                <p className="label mt-2 flex-[0_0_210px] !text-[var(--accent-text)]">{c.when}</p>
                <div className="min-w-0 max-w-[720px] flex-[1_1_520px]">
                  <h2 className="text-[clamp(32px,2.8vw,42px)] leading-[1.02] tracking-[0.03em]">{c.title}</h2>
                  <p className="mt-3.5 text-[17px] leading-[1.75] text-[var(--text)]">{c.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What the story added up to. Assistants answer "who is an expert on X"
          from pages that say so plainly and show the proof, so each area states
          the claim, the evidence and where to check it. */}
      <section className="sec-light" aria-labelledby="expertise">
        {/* Same surface as the story above, so it continues without a second top gap. */}
        <div className="wrap pad-y" style={{ paddingTop: 0 }}>
          <SectionLabel>What I know</SectionLabel>
          <h2 id="expertise" className="h-section mt-3.5">
            What I’ve learned by doing it
          </h2>
          <div className="reveal-stagger mt-10 grid gap-x-12 sm:grid-cols-2">
            {EXPERTISE.map((e) => (
              <div key={e.name} className="border-t border-[var(--line)] py-7">
                <h3 className="text-[30px] leading-[1.02] tracking-[0.03em]">{e.name}</h3>
                <p className="mt-3 text-[16px] leading-[1.7] text-[var(--text)]">{e.body}</p>
                {e.link.href.startsWith('http') ? (
                  <a href={e.link.href} target="_blank" rel="noopener noreferrer" className="meta mt-3 inline-block underline underline-offset-4">
                    {e.link.label} ↗
                  </a>
                ) : (
                  <Link href={e.link.href} className="meta mt-3 inline-block underline underline-offset-4">
                    {e.link.label} →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Independent coverage (lib/press.ts). Same light surface as the
          expertise above, so it reads as the evidence for it. */}
      {PRESS.length > 0 && (
        <section className="sec-light" aria-label="Written about me">
          <div className="wrap pad-y" style={{ paddingTop: 0 }}>
            <SectionLabel>Written about me</SectionLabel>
            <ul className="reveal-stagger mt-6 border-b border-[var(--line)]">
              {PRESS.map((p) => (
                <li key={p.url}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block border-t border-[var(--line)] py-6">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-xl font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--primary-mint)]">
                        {p.title}
                      </span>
                      <span className="meta">
                        {p.outlet}, {new Date(p.date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })} ↗
                      </span>
                    </span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-[var(--text)]">{p.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* A photograph at full width, between the reading and the rest. */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--deep)] md:aspect-[21/8]">
        <Image
          src="/photos/stage-adc-room.jpg"
          alt="Engjell Rraklli speaking to a full room at the Albanian Developers Conference 2023 in Pristina"
          fill
          quality={85}
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <section className="sec-deep" aria-labelledby="albania">
        <div className="wrap pad-y">
          <SectionLabel>Why I build in Albania</SectionLabel>
          <div className="mt-4 flex flex-wrap gap-x-20 gap-y-10">
            <div className="min-w-0 flex-[1_1_560px]">
              <h2 id="albania" className="text-balance text-[clamp(44px,4.6vw,70px)] leading-[0.96]">
                Albania exports its best people. Everything I build is a bet that it{' '}
                <span className="text-[var(--primary-mint)]">doesn’t have to.</span>
              </h2>
              <p className="mt-6 max-w-[36em] text-base leading-relaxed text-[var(--text)]">
                A young engineer here shouldn’t have to choose between the career they want and the country
                they’re from. If we build companies here that can compete with anyone, they won’t have to.
                That means serious projects, senior people to learn from, and room to grow into senior work
                without getting on a plane.
              </p>
            </div>
            <ul className="reveal-stagger min-w-0 flex-[1_1_380px] self-end border-b border-[var(--line)]">
              {VENTURES.map((v) => (
                <li key={v.name}>
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="group block border-t border-[var(--line)] py-6">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-xl font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--primary-mint)]">
                        {v.name}
                      </span>
                      <span className="meta">
                        {v.role} since {v.since} ↗
                      </span>
                    </span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-[var(--text)]">{v.description}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec-dark" aria-labelledby="values">
        <div className="wrap pad-y">
          <SectionLabel>What I believe</SectionLabel>
          <h2 id="values" className="h-section mt-3.5">
            Four things I learned the slow way
          </h2>
          <div className="reveal-stagger mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.name} className="border-t border-[var(--line)] py-7">
                <h3 className="text-[34px] leading-none tracking-[0.03em]">{v.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text)]">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-mint">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-8 py-[clamp(56px,6vw,88px)]">
          <div className="min-w-0 flex-[1_1_520px]">
            <h2 className="text-balance text-[clamp(40px,4vw,62px)] leading-[0.96]">
              If this sounds like your company, start with the playbook.
            </h2>
            <p className="mt-4 max-w-[40em] text-base leading-relaxed text-[var(--rich-black)]">
              It’s the same set of questions I go through with leadership teams, written so you can work
              through them on your own.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/playbook" className="btn btn-dark">
              Get the free playbook
            </Link>
            <Link href="/work" className="btn border-[var(--rich-black)] text-[var(--rich-black)] hover:bg-[var(--rich-black)] hover:text-[var(--primary-mint)]">
              Work with me
            </Link>
            <Link href="/speaking" className="btn border-[var(--rich-black)] text-[var(--rich-black)] hover:bg-[var(--rich-black)] hover:text-[var(--primary-mint)]">
              Book a talk
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
