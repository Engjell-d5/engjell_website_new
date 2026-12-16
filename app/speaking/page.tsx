import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import CopyButton from '@/components/site/CopyButton';
import { Num } from '@/components/site/Blocks';
import { ForestBand, Head, Hero, Section, SmallLabel } from '@/components/site/Frame';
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
    'Talks on building a service business that lasts, growing without outside money, and building a tech company outside Silicon Valley. Booking, topics and bios.',
  path: '/speaking',
});

const BIO_LIST = [
  { name: 'Short', text: BIOS.short },
  { name: 'Medium', text: BIOS.medium },
  { name: 'Long', text: BIOS.long },
];

/** A ruled row: name (linked when there is a source), a muted detail, and a right-hand meta. */
function CreditRow({ name, url, detail, meta }: { name: string; url?: string; detail?: string; meta: string }) {
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
      <span className="flex min-w-0 flex-[1_1_260px] flex-col gap-1">
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-[17px] font-medium text-ink hover:text-forest">
            {name} ↗
          </a>
        ) : (
          <span className="text-[17px] font-medium text-ink">{name}</span>
        )}
        {detail && <span className="text-[15px] leading-[1.5] text-warm-muted">{detail}</span>}
      </span>
      <span className="shrink-0 text-[14px] text-warm-muted">{meta}</span>
    </li>
  );
}

export default function Speaking() {
  const credits = [...SPEAKING_CREDITS].sort((a, b) => (b.date ?? `${b.year}`).localeCompare(a.date ?? `${a.year}`));
  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Speaking', url: '/speaking' }]} />
      <StructuredData type="ProfilePage" data={speakingPageData} />

      <Hero
        label="Speaking"
        title="I talk about what we did, and what it cost."
        aside={
          <figure className="m-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sand">
              <Image
                src="/photos/stage-kosict-slide.jpg"
                alt="Engjell Rraklli on stage beside his speaker slide"
                fill
                quality={85}
                priority
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
                style={{ objectPosition: '30% 40%' }}
              />
            </div>
          </figure>
        }
      >
        <div className="flex max-w-[640px] flex-col gap-4 text-[clamp(18px,1.6vw,21px)] leading-[1.55] text-warm-muted">
          <p>
            I’ve spent {yearsOfBuilding()} years building a tech company in Albania, starting with no money and no
            connections. There are enough people predicting what will happen. I’d rather tell you what happened at
            division5, what it cost us, and what went wrong.
          </p>
          <p>
            division5 became profitable within two years, has employed more than 500 people and has worked with more than
            100 clients. In the last year we also automated more than 85% of how it runs, and a person still signs off on
            the work. Ask me about the parts that went badly too.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
          <a href="#book" className="btn btn-forest">
            Book me
          </a>
          <a href="#bios" className="link-rule">
            Bios for producers
          </a>
        </div>
      </Hero>

      <Section id="talks" label="Talks" title="Three talks, one idea each.">
        <div className="flex flex-col gap-12">
          {TALKS.map((talk, i) => (
            <article key={talk.title} className="flex flex-wrap gap-x-16 gap-y-6 border-t border-ink pt-6">
              <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-3">
                <Num className="text-[44px] !text-forest">{String(i + 1).padStart(2, '0')}</Num>
                <h3 className="text-[clamp(24px,2.4vw,32px)] font-semibold leading-[1.15] tracking-[-0.02em]">{talk.title}</h3>
                <p className="text-[17px] leading-[1.6] text-ink-2">{talk.abstract}</p>
                <p className="text-[15px] text-warm-muted">For {talk.audience.charAt(0).toLowerCase() + talk.audience.slice(1)}</p>
              </div>
              <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3">
                <SmallLabel>What people leave with</SmallLabel>
                <ul className="ruled">
                  {talk.takeaways.map((t) => (
                    <li key={t} className="py-3 text-[16px] leading-[1.5] text-ink">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="formats" label="Formats" title="Stage, panel, room or microphone." note="In English or Albanian.">
        <ul className="ruled">
          {FORMATS.map((f) => (
            <li key={f.name} className="flex flex-wrap items-baseline gap-x-10 gap-y-1 py-5">
              <span className="flex-[0_0_220px] text-[20px] font-medium text-ink">{f.name}</span>
              <span className="min-w-0 flex-[1_1_360px] text-[16px] leading-[1.55] text-ink-2">{f.detail}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Where a booker asks whether the person can hold an audience. Recorded
          conversations answer that, and can be checked before deciding. */}
      <Section id="proof" className="!flex-row flex-wrap !gap-x-16">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
          <p className="eyebrow">Proof you can check</p>
          <Num className="text-[clamp(96px,11vw,160px)] !text-forest">{HOSTED_EPISODES}</Num>
          <h2 id="proof-title" className="text-[clamp(28px,3vw,40px)] font-semibold leading-[1.1] tracking-[-0.02em]">
            Recorded long-form conversations.
          </h2>
          <p className="max-w-[36em] text-[17px] leading-[1.6] text-ink-2">
            I host{' '}
            <Link href="/podcast" className="text-ink underline underline-offset-4 hover:text-forest">
              Scaling the Unscalable
            </Link>
            . If you want to see how I do with an hour and no script before you book me, watch an episode or two.
          </p>
          <figure className="m-0 mt-4 max-w-[480px]">
            <div className="relative aspect-[5/4] overflow-hidden rounded-card bg-sand">
              <Image
                src="/photos/jury-albanian-skills-2024.jpg"
                alt="Engjell Rraklli on the Albanian Skills entrepreneurship jury, December 2024"
                fill
                quality={85}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="meta mt-3">On the Albanian Skills entrepreneurship jury, 2024.</figcaption>
          </figure>
        </div>
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-10">
          <div className="flex flex-col gap-3">
            <SmallLabel>Where I’ve spoken</SmallLabel>
            <ul className="ruled">
              {credits.map((c) => (
                <li key={`${c.event}-${c.year}`} className="flex items-baseline gap-5 py-4">
                  <Num className="w-[52px] shrink-0 text-[26px] !text-forest">{c.year}</Num>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-[17px] font-medium text-ink hover:text-forest">
                        {c.event} ↗
                      </a>
                    ) : (
                      <span className="text-[17px] font-medium text-ink">{c.event}</span>
                    )}
                    <span className="text-[15px] leading-[1.5] text-warm-muted">
                      {c.format}, {c.location}
                      {c.topic ? ` · ${c.topic}` : ''}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <SmallLabel>Guest on</SmallLabel>
            <ul className="ruled">
              {GUEST_APPEARANCES.map((g) => (
                <CreditRow key={g.url} name={g.show} url={g.url} detail={g.title} meta={`${g.language}, ${g.date.slice(0, 4)}`} />
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <SmallLabel>Juries, mentoring and community</SmallLabel>
            <ul className="ruled">
              {JURY_AND_MENTORING.map((j) => (
                <CreditRow key={j.event} name={j.event} url={j.url} detail={j.detail} meta={`${j.role}, ${j.years}`} />
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Producers copy-paste bios into show notes, so all three lengths are
          here, ready to lift without an email exchange. */}
      <Section
        id="bios"
        band
        label="For podcast producers"
        title="Bios, ready to paste."
        note="I host a show myself, so I know what makes an episode easy to edit. I come prepared, I don’t pitch, and I’m happy to return the favour and have you on my show. Copy anything below, no need to ask."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {BIO_LIST.map((b) => (
            <article key={b.name} className="flex flex-col gap-4 rounded-card border border-stone bg-card p-[clamp(22px,2.6vw,30px)]">
              <div className="flex items-center justify-between gap-4">
                <h3 className="flex items-baseline gap-3 text-[19px] font-semibold tracking-[-0.01em]">
                  {b.name}
                  <span className="text-[14px] font-normal text-warm-muted">{wordCount(b.text)} words</span>
                </h3>
                <CopyButton text={b.text} />
              </div>
              <p className="text-[16px] leading-[1.65] text-ink-2">{b.text}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Refusing work is the most credible thing an offer page does. */}
      <section id="declines" className="sec-paper scroll-mt-20" aria-labelledby="declines-title">
        <div className="wrap py-[clamp(80px,9vw,112px)]">
          <div className="flex flex-col gap-10">
            <Head id="declines" label="What I turn down" title="Saying no saves us both a call." />
            <ul className="grid gap-x-12 md:grid-cols-2">
              {DECLINES.map((d) => (
                <li key={d} className="border-t border-stone py-5 text-[17px] leading-[1.55] text-ink">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ForestBand
        id="book"
        title="Book me"
        action={
          <Link href="/work?topic=speaking#contact" className="btn btn-primary">
            Ask about a date
          </Link>
        }
      >
        <p className="max-w-[40em] text-[18px] leading-[1.6]">
          Tell me the audience, the date and the format, and I’ll tell you quickly whether I’m the right person for it. If
          I’m not, I usually know who is.
        </p>
        <p className="text-[15px]">
          Running a call for papers? My talks are also on{' '}
          <a href="https://sessionize.com/engjell-rraklli" target="_blank" rel="noopener noreferrer" className="text-paper underline underline-offset-4">
            my Sessionize profile ↗
          </a>
          .
        </p>
      </ForestBand>
    </main>
  );
}
