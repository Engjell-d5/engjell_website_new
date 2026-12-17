import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/StructuredData';
import { Monogram, type LogoTone } from '@/components/brand/Logo';
import CopyButton from '@/components/site/CopyButton';
import { createMetadata } from '@/lib/metadata';
import { BIOS, ONE_LINE, wordCount } from '@/lib/bio';
import { PRESS } from '@/lib/press';
import { PROOF } from '@/lib/proof';
import { Rule, Trail } from '@/components/site/Frame';
import Motion from '@/components/site/Motion';
import './press.css';

/*
 * Press kit: the one-line introduction, fact sheet, three bios that open
 * with the same sentence, photos, the monogram, and coverage. Layout in the
 * Open Spread language of the other pages (./press.css).
 */
export const metadata: Metadata = createMetadata({
  title: 'Press kit',
  description:
    'Press kit for Engjell Rraklli, Albanian entrepreneur, investor and founder of division5 and divisionAI: biographies, high-resolution photography and the ER mark.',
  path: '/press',
});

const JUMPS = [
  { href: '#facts', label: 'Fact sheet' },
  { href: '#bios', label: 'Bios' },
  { href: '#photos', label: 'Photos' },
  { href: '#logo', label: 'Logo' },
  { href: '#coverage', label: 'Coverage' },
  { href: '#press-contact', label: 'Contact' },
];

const FACTS: { k: string; v: ReactNode }[] = [
  { k: 'Name', v: 'Engjell Rraklli · in Albanian, Engjëll Rraklli' },
  { k: 'Based in', v: 'Tirana, Albania' },
  { k: 'Founder of', v: 'division5 (2015) and divisionAI (2025)' },
  {
    k: 'Company',
    v: `division5: ${PROOF.peopleTodayWords} people today, a network of ${PROOF.networkWords} professionals in the Balkans, more than ${PROOF.employedAlongTheWay.replace('+', '')} employed along the way, more than ${PROOF.clients.replace('+', '')} clients, profitable within ${PROOF.profitableWithinYears === 2 ? 'two' : PROOF.profitableWithinYears} years`,
  },
  { k: 'Podcast', v: 'Scaling the Unscalable, a podcast by Engjell Rraklli' },
  {
    k: 'Recent stages',
    v: 'BNA Tirana Conference 2026 · LEAPin Albania 2024 · Albanian Developers Conference 2023 · KosICT 2023',
  },
  { k: 'Jury and mentoring', v: 'Albanian Skills jury, entrepreneurship (2021 to 2024) · Pirate Summit ambassador (2019 to 2023)' },
  { k: 'Languages', v: 'English and Albanian' },
];

const BIO_LIST = [
  { name: 'Short', text: BIOS.short },
  { name: 'Medium', text: BIOS.medium },
  { name: 'Long', text: BIOS.long },
];

// TODO(redesign) photo credit and usage terms to confirm with Engjell.
// Order sets the spread: the portrait large, then a wide shot, then two side by side.
const PHOTOS = [
  { src: '/photos/hero-portrait.jpg', w: 1200, h: 1500, kb: 186, alt: 'Engjell Rraklli in the podcast studio', caption: 'Portrait, podcast studio' },
  {
    src: '/photos/jury-albanian-skills-2024.jpg',
    w: 1400,
    h: 1131,
    kb: 177,
    alt: 'Engjell Rraklli on the jury at Albanian Skills 2024',
    caption: 'On the jury, Albanian Skills, 2024',
  },
  { src: '/photos/stage.jpg', w: 1000, h: 1250, kb: 122, alt: 'Engjell Rraklli speaking on stage in Pristina', caption: 'On stage, Pristina, 2023' },
  { src: '/photos/quote-conversation.jpg', w: 1600, h: 1200, kb: 277, alt: 'Engjell Rraklli in conversation at an event', caption: 'In conversation, KosICT, 2023' },
];
// Everything below in one file: the four photos, the ER mark and the full
// lockup (SVG and transparent PNG), and the bios. Rebuilt by hand when photos,
// marks or bios change (17 Dec 2026).
const KIT = { href: '/press/engjell-rraklli-press-kit.zip', label: 'ZIP · 1.1 MB' };

const SHOT_CLASS = ['pr-shot-lead', 'pr-shot-wide', 'pr-shot-a', 'pr-shot-b'];

// The full lockup, ER with the name (docs/redesign-2026-12/brand-book/masters).
const LOCKUPS = [
  { file: '/brand/er-lockup-horizontal-pine.svg', tile: 'is-light', caption: 'Full lockup · Pine on warm white', w: 547, h: 100 },
  { file: '/brand/er-lockup-horizontal-white.svg', tile: 'is-pine', caption: 'Full lockup · Warm white on pine', w: 547, h: 100 },
];

const MARKS: { tone: LogoTone; caption: string; file: string }[] = [
  // Captions use the locked colour names (pine, warm white, graphite), brand book Edition 04.
  { tone: 'forest', caption: 'Pine #075143 on warm white #FCFBF9 · Default', file: '/brand/er-monogram-forest.svg' },
  { tone: 'paper', caption: 'Warm white on pine · Reversed', file: '/brand/er-monogram-paper.svg' },
  { tone: 'printInk', caption: 'Ink #111110 · Single-colour print and stamps only', file: '/brand/er-monogram-black.svg' },
];

export default function PressPage() {
  const coverage = [...PRESS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main id="main-content" className="pr sec-paper">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Press kit', url: '/press' }]} />

      {/* Opening beside the portrait, with the one-line introduction on a pine card. */}
      <section className="pr-hero" aria-labelledby="press-title">
        <div className="wrap pr-grid">
          <div className="pr-hero-copy">
            <Trail items={[{ name: 'Home', url: '/' }, { name: 'Press kit' }]} />
            <Rule />
            <h1 id="press-title">Introducing Engjell Rraklli.</h1>
            <p className="pr-hero-lead">For journalists, event hosts and anyone introducing me. Copy what you need.</p>
            <div className="pr-kit">
              <a href={KIT.href} download className="btn btn-primary">
                Download the press kit <span aria-hidden="true">↓</span>
              </a>
              <span>Photos, logos and bios · {KIT.label}</span>
            </div>
            <nav aria-label="On this page">
              <ul className="pr-jumps">
                {JUMPS.map((j) => (
                  <li key={j.href}>
                    <a href={j.href} className="pill">
                      {j.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <figure className="pr-hero-photo">
            <div className="pr-photo">
              <Image
                src="/photos/studio-smile.jpg"
                alt="Engjell Rraklli smiling at the microphone in the podcast studio"
                width={1600}
                height={2000}
                quality={85}
                priority
                sizes="(min-width: 1440px) 560px, (min-width: 780px) 40vw, 100vw"
              />
            </div>
          </figure>
          <div className="pr-oneline">
            <div className="pr-oneline-top">
              <p className="eyebrow">The one-line introduction</p>
              <CopyButton text={ONE_LINE} />
            </div>
            <p>{ONE_LINE}</p>
          </div>
        </div>
      </section>

      {/* Fact sheet, its heading held beside it. */}
      <section id="facts" className="pr-facts" aria-labelledby="facts-title">
        <div className="wrap pr-grid">
          <div className="pr-side">
            <div className="pr-sticky">
              <p className="eyebrow">Fact sheet</p>
              <h2 id="facts-title">The facts, in one place.</h2>
            </div>
          </div>
          <dl className="pr-main">
            {FACTS.map((f) => (
              <div key={f.k} className="pr-fact">
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Bios, in ruled rows with a copy button each. */}
      <section id="bios" className="pr-bios" aria-labelledby="bios-title">
        <div className="wrap pr-grid">
          <div className="pr-side">
            <p className="eyebrow">Bios</p>
            <h2 id="bios-title">Short, medium and long.</h2>
            <p>Short for a programme, medium for an introduction, long for a profile or an article.</p>
          </div>
          <div className="pr-main">
            {BIO_LIST.map((b) => (
              <article key={b.name} className="pr-bio">
                <h3>
                  {b.name}
                  <span>{wordCount(b.text)} words</span>
                </h3>
                <p>{b.text}</p>
                <CopyButton text={b.text} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Photos: the portrait large, three more beside it. */}
      <section id="photos" className="pr-photos" aria-labelledby="photos-title">
        <div className="wrap">
          <div className="pr-grid pr-photos-head">
            <div>
              <p className="eyebrow">Photos</p>
              <h2 id="photos-title">High resolution, ready to use.</h2>
            </div>
          </div>
          <div className="pr-photo-grid">
            {PHOTOS.map((p, i) => (
              <figure key={p.src} className={`pr-shot ${SHOT_CLASS[i]}`}>
                <div className="pr-photo">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.w}
                    height={p.h}
                    quality={85}
                    sizes={i < 2 ? '(min-width: 1440px) 680px, (min-width: 780px) 48vw, 100vw' : '(min-width: 1440px) 340px, (min-width: 780px) 24vw, 50vw'}
                  />
                </div>
                <figcaption>
                  <span>
                    {p.caption}
                    <small className="pr-spec">
                      JPG · {p.w} × {p.h} px · {p.kb} KB
                    </small>
                  </span>
                  <a href={p.src} download className="pr-dl">
                    Download
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* The ER mark. */}
      <section id="logo" className="pr-logo" aria-labelledby="logo-title">
        <div className="wrap pr-grid">
          <div className="pr-side">
            <p className="eyebrow">Logo</p>
            <h2 id="logo-title">The ER monogram and lockup.</h2>
            <p>
              PNG versions are in the press kit. Use only the approved ER artwork. Keep the straight gap and proportions intact. Never stretch it, outline it,
              add effects or put it on a busy photo.
            </p>
          </div>
          <div className="pr-main">
          <div className="pr-lockups">
            {LOCKUPS.map((l) => (
              <figure key={l.file} className="pr-mark">
                <div className={`pr-mark-tile pr-lockup-tile ${l.tile}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.file} alt={`Engjell Rraklli lockup, ${l.caption.split(' · ')[1].toLowerCase()}`} width={l.w} height={l.h} />
                </div>
                <figcaption>
                  <span>{l.caption}</span>
                  <a href={l.file} download className="pr-dl">
                    Download SVG
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="pr-marks">
            {MARKS.map((m) => (
              <figure key={m.caption} className="pr-mark">
                <div className={`pr-mark-tile ${m.tone === 'paper' ? 'is-pine' : 'is-light'}`}>
                  <Monogram height={64} tone={m.tone} title={`ER monogram, ${m.caption.split(' · ')[0].toLowerCase()}`} />
                </div>
                <figcaption>
                  <span>{m.caption}</span>
                  <a href={m.file} download className="pr-dl">
                    Download SVG
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Coverage. */}
      <section id="coverage" className="pr-coverage" aria-labelledby="coverage-title">
        <div className="wrap pr-grid">
          <div className="pr-side">
            <div className="pr-sticky">
              <p className="eyebrow">Coverage</p>
              <h2 id="coverage-title">Written about elsewhere.</h2>
            </div>
          </div>
          <ul className="pr-main">
            {coverage.map((p) => (
              <li key={p.url} className="pr-story">
                <span className="pr-story-meta">
                  {p.outlet}, {p.date.slice(0, 4)}
                </span>
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.title} ↗
                </a>
                <p>{p.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact. */}
      <section id="press-contact" className="pr-contact" aria-labelledby="press-contact-title">
        <div className="wrap pr-grid">
          <div className="pr-contact-copy">
            <p className="eyebrow">Interviews and press</p>
            <h2 id="press-contact-title">Writing a piece, or booking a guest?</h2>
          </div>
          <div className="pr-contact-side">
            <a href="mailto:info@engjellrraklli.com" className="pr-email">
              info@engjellrraklli.com
            </a>
            <p>I read the messages myself.</p>
            <p>
              Booking a talk?{' '}
              <Link href="/work?topic=speaking#contact">
                Work with me <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
