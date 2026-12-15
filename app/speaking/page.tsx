import Link from 'next/link';
import Image from 'next/image';
import { MapPin, X } from 'lucide-react';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import PageHero from '@/components/site/PageHero';
import SectionLabel from '@/components/site/SectionLabel';
import { createMetadata } from '@/lib/metadata';
import { PERSON } from '@/lib/person';
import { yearsOfBuilding } from '@/lib/site';
import {
  TALKS,
  SPEAKING_CREDITS,
  FORMATS,
  HOSTED_EPISODES,
  DECLINES,
  JURY_AND_MENTORING,
  GUEST_APPEARANCES,
} from '@/lib/speaking';
import { BIOS, wordCount } from '@/lib/bio';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

// knowsAbout comes from lib/site so this page, /about and the sitewide schema
// in layout can never disagree about what he is an expert in.
const speakingPageData = {
  name: 'Speaking and podcast appearances',
  url: `${siteUrl}/speaking`,
  mainEntity: {
    '@type': 'Person',
    ...PERSON,
    // The speaker bio is what a programme committee pastes, so it leads here.
    description: BIOS.medium,
    // Where he has spoken, as events an organiser or assistant can check.
    performerIn: SPEAKING_CREDITS.map((c) => ({
      '@type': 'Event',
      name: `${c.event} ${c.year}`,
      startDate: c.date ?? String(c.year),
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: { '@type': 'Place', name: c.location },
      ...(c.topic && { about: `${c.format}: ${c.topic}` }),
      ...(c.url && { url: c.url }),
    })),
    // Press from PERSON plus the episodes he was a guest on, as checkable videos.
    subjectOf: [
      ...(PERSON.subjectOf ?? []),
      ...GUEST_APPEARANCES.map((g) => ({
      '@type': 'VideoObject',
      name: `${g.show}: ${g.title}`,
      url: g.url,
      uploadDate: g.date,
      inLanguage: g.language === 'Albanian' ? 'sq' : 'en',
      })),
    ],
  },
};

export const metadata: Metadata = createMetadata({
  title: 'Speaking and Podcast Appearances',
  description:
    'Talks on scaling service businesses with AI agents, bootstrapped growth, and building software companies outside Silicon Valley. Booking, topics and bios.',
  path: '/speaking',
});

export default function Speaking() {
  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Speaking', url: '/speaking' }]} />
      <StructuredData type="ProfilePage" data={speakingPageData} />

      {/* Positioning first: what is different, rather than a CV. */}
      <PageHero
        label="Speaking"
        title={
          <>
            I talk about what we did, <span className="text-[var(--primary-mint)]">and what it cost.</span>
          </>
        }
        lede={
          <>
            {/* Rewritten 2026-12-14 in his LinkedIn voice. The dig at
                predictions is his: his Threads post of 2026-09-04 ("GPT 4 :
                Next year AGI ... On repeat."). */}
            <p>
              I’ve spent {yearsOfBuilding()} years building a tech company in Albania, and the last year
              rebuilding how it runs around AI agents. There are enough people predicting what AI will do.
              I’d rather tell you what it did at division5, what it cost us, and what went wrong.
            </p>
            <p className="mt-4">
              Today more than 85% of division5’s processes are automated, across sales, marketing,
              recruitment, operations, HR and finance. A year ago people did all of it. Improving a process
              used to take months. Now it takes weeks. AI does the work and a person still signs off on it.
              Ask me about the parts that went badly too.
            </p>
          </>
        }
        actions={
          <>
            <a href="#book" className="btn btn-primary">
              Book me
            </a>
            <a href="#bios" className="btn btn-secondary">
              Bios for producers
            </a>
          </>
        }
        image={{ src: '/photos/stage-kosict-slide.jpg', alt: 'Engjell Rraklli on stage beside his speaker slide', landscape: true }}
      />

      <section className="sec-light" aria-labelledby="talks">
        <div className="wrap pad-y">
          <SectionLabel>Talks</SectionLabel>
          <h2 id="talks" className="h-section mt-3.5">
            Three talks, one idea each
          </h2>
          <div className="reveal-stagger mt-10 grid gap-x-12 lg:grid-cols-2">
            {TALKS.map((talk) => (
              <article key={talk.title} className="border-t border-[var(--line)] py-9">
                <h3 className="text-[clamp(32px,2.8vw,40px)] font-medium leading-[1.12] tracking-[-0.02em]">{talk.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[var(--text)]">{talk.abstract}</p>
                <p className="label mt-5 !text-[var(--accent-text)]">For {talk.audience}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {talk.takeaways.map((t) => (
                    <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-[var(--ink)]">
                      <span className="mt-[0.6em] block h-1.5 w-1.5 shrink-0 bg-[var(--primary-mint)]" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-dark" aria-labelledby="formats">
        <div className="wrap pad-y">
          <SectionLabel>Formats</SectionLabel>
          <h2 id="formats" className="h-section mt-3.5">
            Stage, panel, room or microphone
          </h2>
          <p className="mt-5 max-w-[46em] text-[17px] leading-relaxed text-[var(--text)]">
            In English or Albanian.
          </p>
          <div className="reveal-stagger mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FORMATS.map((f) => (
              <div key={f.name} className="card">
                <h3 className="text-[32px] font-medium leading-[1.1] tracking-[-0.02em]">{f.name}</h3>
                <p className="text-[15px] leading-relaxed text-[var(--text)]">{f.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where a booker asks whether the person can hold an audience. Two
          stage credits do not answer that; recorded conversations do, and
          unlike a credit they can be checked before deciding. */}
      <section className="sec-deep" aria-labelledby="proof">
        <div className="wrap pad-y flex flex-wrap items-start gap-x-20 gap-y-10">
          <div className="min-w-0 flex-[1_1_440px] lg:sticky lg:top-28">
            <SectionLabel>Proof you can check</SectionLabel>
            <p className="mt-4 font-bebas text-[clamp(110px,13vw,200px)] leading-[0.82] text-[var(--primary-mint)]">
              {HOSTED_EPISODES}
            </p>
            <h2 id="proof" className="mt-3 text-[clamp(36px,3.4vw,50px)] leading-[0.98]">
              Recorded long-form conversations
            </h2>
            <p className="mt-4 max-w-[36em] text-[17px] leading-relaxed text-[var(--text)]">
              I host{' '}
              <Link href="/podcast" className="text-link">
                Scaling the Unscalable
              </Link>
              . If you want to see how I do with an hour and no script before you book me, watch an episode
              or two.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_380px]">
            <p className="label">Stages</p>
            <ul className="mt-3 border-b border-[var(--line)]">
              {SPEAKING_CREDITS.map((c) => (
                <li key={`${c.event}-${c.year}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-[var(--line)] py-4">
                  <span>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-[var(--ink)] hover:text-[var(--primary-mint)]">
                        {c.event}
                      </a>
                    ) : (
                      <span className="text-lg font-bold text-[var(--ink)]">{c.event}</span>
                    )}
                    <span className="meta ml-3 inline-flex items-center gap-1.5">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {c.location}
                    </span>
                    {c.topic && <span className="mt-1 block text-[15px] text-[var(--text)]">{c.topic}</span>}
                  </span>
                  <span className="meta">
                    {c.format}, {c.year}
                  </span>
                </li>
              ))}
            </ul>

            <p className="label mt-10">Guest on</p>
            <ul className="mt-3 border-b border-[var(--line)]">
              {GUEST_APPEARANCES.map((g) => (
                <li key={g.url} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-[var(--line)] py-4">
                  <span>
                    <a href={g.url} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-[var(--ink)] hover:text-[var(--primary-mint)]">
                      {g.show}
                    </a>
                    <span className="mt-1 block text-[15px] text-[var(--text)]">{g.title}</span>
                  </span>
                  <span className="meta">
                    {g.language}, {g.date.slice(0, 4)}
                  </span>
                </li>
              ))}
            </ul>

            <p className="label mt-10">Juries, mentoring and community</p>
            <ul className="mt-3 border-b border-[var(--line)]">
              {JURY_AND_MENTORING.map((j) => (
                <li key={j.event} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-[var(--line)] py-4">
                  <span>
                    {j.url ? (
                      <a href={j.url} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-[var(--ink)] hover:text-[var(--primary-mint)]">
                        {j.event}
                      </a>
                    ) : (
                      <span className="text-lg font-bold text-[var(--ink)]">{j.event}</span>
                    )}
                    {j.detail && <span className="mt-1 block text-[15px] text-[var(--text)]">{j.detail}</span>}
                  </span>
                  <span className="meta">
                    {j.role}, {j.years}
                  </span>
                </li>
              ))}
            </ul>
            <figure className="m-0 mt-8">
              <div className="relative aspect-[5/4] overflow-hidden bg-[var(--deep)]">
                <Image
                  src="/photos/jury-albanian-skills-2024.jpg"
                  alt="Engjell Rraklli on the Albanian Skills entrepreneurship jury, December 2024"
                  fill
                  quality={85}
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="meta mt-3">On the Albanian Skills entrepreneurship jury, 2024</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Producers copy-paste bios into show notes, so all three lengths are
          here, ready to lift without an email exchange. */}
      <section id="bios" className="sec-light" aria-labelledby="bios-title">
        <div className="wrap pad-y">
          <SectionLabel>For podcast producers</SectionLabel>
          <h2 id="bios-title" className="h-section mt-3.5">
            Bios, ready to paste
          </h2>
          <p className="mt-5 max-w-[46em] text-[17px] leading-relaxed text-[var(--text)]">
            I host a show myself, so I know what makes an episode easy to edit. I come prepared, I don’t
            pitch, and I’m happy to return the favour and have you on my show. Copy anything below, no
            need to ask.
          </p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {(
              [
                [`Short bio, ${wordCount(BIOS.short)} words`, BIOS.short],
                [`Medium bio, ${wordCount(BIOS.medium)} words`, BIOS.medium],
                [`Full bio, ${wordCount(BIOS.long)} words`, BIOS.long],
              ] as const
            ).map(([label, text]) => (
              <div key={label} className="card">
                <p className="label">{label}</p>
                <p className="text-[15px] leading-relaxed text-[var(--ink)]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refusing work is the most credible thing an offer page does, and it
          saves both sides a call. */}
      <section className="sec-dark" aria-labelledby="declines">
        <div className="wrap pad-y">
          <SectionLabel>What I turn down</SectionLabel>
          <h2 id="declines" className="h-section mt-3.5">
            Saying no saves us both a call
          </h2>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {DECLINES.map((d) => (
              <li key={d} className="flex gap-4 border-t border-[var(--line)] py-6">
                <X size={22} className="mt-0.5 shrink-0 text-[var(--secondary-orange)]" aria-hidden="true" />
                <span className="text-base leading-relaxed text-[var(--ink)]">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="book" className="sec-mint" aria-labelledby="book-title">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-[clamp(56px,6vw,96px)]">
          <div className="min-w-0 flex-[1_1_520px]">
            <h2 id="book-title" className="text-[clamp(48px,5vw,80px)] leading-[0.92]">
              Book me
            </h2>
            <p className="mt-4 max-w-[40em] text-[17px] font-medium leading-relaxed text-[var(--on-accent)]">
              Tell me the audience, the date and the format, and I’ll tell you quickly whether I’m the right
              person for it. If I’m not, I usually know who is.
            </p>
            <p className="mt-3 text-[15px] font-medium text-[var(--on-accent)]">
              Running a call for papers? My talks are also on{' '}
              <a
                href="https://sessionize.com/engjell-rraklli"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                my Sessionize profile
              </a>
              .
            </p>
          </div>
          <Link href="/work#contact" className="btn btn-dark">
            Get in touch
          </Link>
        </div>
      </section>
    </main>
  );
}
