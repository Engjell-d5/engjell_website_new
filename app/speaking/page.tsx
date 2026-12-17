import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import BioTabs from '@/components/site/BioTabs';
import { Rule, Trail } from '@/components/site/Frame';
import { createMetadata } from '@/lib/metadata';
import { PERSON } from '@/lib/person';
import { yearsInBusinessWord } from '@/lib/site';
import {
  TALKS,
  SPEAKING_CREDITS,
  FORMATS,
  HOSTED_EPISODES,
  FIT,
  JURY_AND_MENTORING,
  GUEST_APPEARANCES,
  stagesForHome,
} from '@/lib/speaking';
import { BIOS, wordCount } from '@/lib/bio';
import Motion from '@/components/site/Motion';
import './speaking.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

// The opening note says "Next stage" or "Latest stage" by date, so the page refreshes daily.
export const revalidate = 86400;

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
  title: 'Speaking and Podcast Appearances | Engjell Rraklli',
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
    <li className="sp-credit">
      <span className="sp-credit-main">
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer" className="sp-credit-name">
            {name} ↗
          </a>
        ) : (
          <span className="sp-credit-name">{name}</span>
        )}
        {detail && <span className="sp-credit-detail">{detail}</span>}
      </span>
      <span className="sp-credit-meta">{meta}</span>
    </li>
  );
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const when = (date: string | undefined, year: number) => (date ? `${MONTHS[Number(date.slice(5, 7)) - 1]} ${year}` : String(year));

export default function Speaking() {
  const credits = [...SPEAKING_CREDITS].sort((a, b) => (b.date ?? `${b.year}`).localeCompare(a.date ?? `${a.year}`));
  const stages = stagesForHome(new Date().toISOString().slice(0, 10));
  return (
    <main id="main-content" className="sp sec-paper">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Speaking', url: '/speaking' }]} />
      <StructuredData type="ProfilePage" data={speakingPageData} />

      {/* Opening: the promise beside a stage photo, and a pine note for the latest stage. */}
      <section className="sp-hero" aria-labelledby="speaking-title">
        <div className="wrap sp-grid">
          <div className="sp-hero-copy">
            <Trail items={[{ name: 'Work with me', url: '/work#speaking' }, { name: 'Speaking' }]} />
            <Rule />
            <p className="eyebrow">Speaking</p>
            <h1 id="speaking-title">I talk about what we did and what it&nbsp;cost.</h1>
            {/* Shorter opening so "Book me" sits on the first screen (live-site review, 17 Dec 2026);
                the record moved to the formats section below. */}
            <p className="sp-hero-lead">
              {yearsInBusinessWord()} years of building companies in Albania taught me lessons that don’t come from textbooks.
              I speak about what worked, what went wrong and what it took to build something profitable.
            </p>
            <div className="sp-actions">
              <a href="#book" className="btn btn-primary">
                Book me
              </a>
              <a href="#bios" className="sp-arrow">
                Bios for producers <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <figure className="sp-hero-photo">
            <div className="sp-photo" data-m="photo">
              <Image
                src="/photos/stage-kosict-slide.jpg"
                alt="Engjell Rraklli on stage beside his speaker slide"
                width={2000}
                height={1500}
                quality={85}
                priority
                sizes="(min-width: 1440px) 560px, (min-width: 780px) 40vw, 100vw"
                style={{ objectPosition: '36% 50%' }}
              />
            </div>
            {/* An earlier talk, captioned as such so it can't be read as the latest stage (Edition 08). */}
            <figcaption className="sp-caption">An earlier talk, with a slide about my background in game development.</figcaption>
          </figure>
          {stages && (
            <div className="sp-hero-note">
              <div>
                <p className="eyebrow">{stages.kind === 'next' ? 'Next stage' : 'Latest stage'}</p>
                <p>
                  {stages.featured.event}, {stages.featured.location.split(',')[0]}, {when(stages.featured.date, stages.featured.year)}
                </p>
              </div>
              <a href="#stages">
                Where I’ve spoken <span aria-hidden="true">↓</span>
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Formats beside the record of where he has spoken. */}
      <section id="formats" className="sp-formats" aria-labelledby="formats-title">
        <div className="wrap sp-grid">
          <div className="sp-formats-copy">
            <p className="eyebrow">Formats</p>
            <h2 id="formats-title">Stage, panel, room or microphone.</h2>
            <p>In English or Albanian.</p>
            <dl>
              {FORMATS.map((f) => (
                <div key={f.name} className="sp-format">
                  <dt>{f.name}</dt>
                  <dd>{f.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside id="stages" className="sp-record" aria-label="Where I’ve spoken">
            <p className="eyebrow">Where I’ve spoken</p>
            <ol>
              {credits.map((c) => (
                <li key={`${c.event}-${c.year}`} className="sp-stage">
                  <span className="num">{c.year}</span>
                  <span>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="sp-stage-name">
                        {c.event} ↗
                      </a>
                    ) : (
                      <span className="sp-stage-name">{c.event}</span>
                    )}
                    <span className="sp-stage-detail">
                      {c.format}, {c.location}
                      {c.topic ? ` · ${c.topic}` : ''}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* Talks: one spread each, the takeaways on a sand panel. */}
      <section id="talks" className="sp-talks" aria-labelledby="talks-title">
        <div className="wrap">
          <div className="sp-grid sp-head">
            <div className="sp-heading">
              <p className="eyebrow">Talks</p>
              <h2 id="talks-title">Three talks, one idea each.</h2>
            </div>
          </div>
          {TALKS.map((talk, i) => (
            <article key={talk.title} className="sp-grid sp-talk">
              <span className="num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="sp-talk-copy">
                <h3>{talk.title}</h3>
                <p>{talk.abstract}</p>
                <p className="sp-audience">For {talk.audience.charAt(0).toLowerCase() + talk.audience.slice(1)}</p>
                <Link href="/work?topic=speaking#contact" className="sp-arrow sp-talk-book">
                  Ask about this talk <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="sp-takeaways">
                <p className="eyebrow">What people leave with</p>
                <ul>
                  {talk.takeaways.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Where a booker asks whether the person can hold an audience. Recorded
          conversations answer that, and can be checked before deciding. */}
      <section id="proof" className="sp-proof" aria-labelledby="proof-title">
        <div className="wrap">
          <div className="sp-grid">
            <figure className="sp-proof-photo">
              <div className="sp-photo" data-m="photo">
                <Image
                  src="/photos/jury-albanian-skills-2024.jpg"
                  alt="Engjell Rraklli on the Albanian Skills entrepreneurship jury, December 2024"
                  width={1400}
                  height={1131}
                  quality={85}
                  sizes="(min-width: 1440px) 560px, (min-width: 780px) 40vw, 100vw"
                />
              </div>
              <figcaption className="sp-caption">On the Albanian Skills entrepreneurship jury, 2024.</figcaption>
            </figure>
            <div className="sp-proof-copy">
              <p className="eyebrow">Proof you can check</p>
              <h2 id="proof-title">
                <span className="num sp-proof-num">{HOSTED_EPISODES}</span> Recorded long-form conversations.
              </h2>
              <p>
                I host <Link href="/podcast">Scaling the Unscalable</Link>. If you want to see how I do with an hour and no
                script before you book me, watch an episode or two.
              </p>
              <p className="sp-proof-record">
                division5 became profitable within two years, has employed more than 500 people and served more than 100 clients.
                We’ve also been automating operations while keeping people responsible for decisions.
              </p>
            </div>
          </div>
          <div className="sp-grid sp-lists">
            <div className="sp-list">
              <p className="eyebrow">Guest on</p>
              <ul>
                {GUEST_APPEARANCES.map((g) => (
                  <CreditRow key={g.url} name={g.show} url={g.url} detail={g.title} meta={`${g.language}, ${g.date.slice(0, 4)}`} />
                ))}
              </ul>
            </div>
            <div className="sp-list">
              <p className="eyebrow">Juries, mentoring and community</p>
              <ul>
                {JURY_AND_MENTORING.map((j) => (
                  <CreditRow key={j.event} name={j.event} url={j.url} detail={j.detail} meta={`${j.role}, ${j.years}`} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Where a talk fits best (was "What I turn down"). */}
      <section id="fit" className="sp-fit" aria-labelledby="fit-title">
        <div className="wrap sp-grid">
          <div className="sp-fit-head">
            <p className="eyebrow">Speaking fit</p>
            <h2 id="fit-title">Where I can add the most value.</h2>
            <Link href="/work?topic=speaking#contact" className="btn btn-primary sp-fit-book">
              Ask about a date
            </Link>
          </div>
          <ul className="sp-fit-list">
            {FIT.map((d, i) => (
              <li key={d}>
                <span className="num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Producers copy-paste bios into show notes, so all three lengths are
          here, ready to lift without an email exchange. */}
      <section id="bios" className="sp-bios" aria-labelledby="bios-title">
        <div className="wrap">
          <div className="sp-grid sp-head">
            <div className="sp-heading">
              <p className="eyebrow">For podcast producers</p>
              <h2 id="bios-title">Bios, ready to paste.</h2>
            </div>
            <p className="sp-summary">
              I host a show myself, so I know what makes an episode easy to edit. I come prepared and focus on the conversation, not a
              sales pitch. Copy anything below, no need to ask.
            </p>
          </div>
          <div className="sp-bio-tabs">
            <BioTabs bios={BIO_LIST.map((b) => ({ ...b, words: wordCount(b.text) }))} />
          </div>
        </div>
      </section>

      <section id="book" className="sp-book" aria-labelledby="book-title">
        <div className="wrap sp-grid">
          <div className="sp-book-copy">
            <Rule />
            <h2 id="book-title">Book me</h2>
            <p>Tell me the audience, date and format, and I’ll let you know whether I’m the right fit.</p>
            <div className="sp-actions">
              <Link href="/work?topic=speaking#contact" className="btn btn-primary">
                Ask about a date
              </Link>
            </div>
            <p className="sp-small" style={{ marginTop: 22 }}>
              Running a call for papers? My talks are also on{' '}
              <a href="https://sessionize.com/engjell-rraklli" target="_blank" rel="noopener noreferrer">
                my Sessionize profile ↗
              </a>
              .
            </p>
          </div>
          <figure className="sp-book-photo">
            <div className="sp-photo" data-m="photo">
              <Image
                src="/photos/kosict-conversation.jpg"
                alt="Engjell Rraklli talking with attendees between sessions at KosICT"
                width={1600}
                height={2000}
                quality={85}
                sizes="(min-width: 1440px) 480px, (min-width: 780px) 36vw, 100vw"
                style={{ objectPosition: '40% 40%' }}
              />
            </div>
          </figure>
        </div>
      </section>
      <Motion />
    </main>
  );
}
