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

/*
 * Press kit: the one-line introduction, fact sheet, three bios that open
 * with the same sentence, photos, the monogram, and coverage.
 */
export const metadata: Metadata = createMetadata({
  title: 'Press kit',
  description:
    'Press kit for Engjell Rraklli, Albanian entrepreneur and founder of division5: one-line introduction, fact sheet, bios in three lengths, photos and the ER monogram.',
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
const PHOTOS = [
  { src: '/photos/hero-portrait.jpg', alt: 'Engjell Rraklli in the podcast studio', caption: 'Portrait, podcast studio' },
  { src: '/photos/stage.jpg', alt: 'Engjell Rraklli speaking on stage in Pristina', caption: 'On stage, Pristina, 2023' },
  {
    src: '/photos/jury-albanian-skills-2024.jpg',
    alt: 'Engjell Rraklli on the jury at Albanian Skills 2024',
    caption: 'On the jury, Albanian Skills, 2024',
  },
  { src: '/photos/quote-conversation.jpg', alt: 'Engjell Rraklli in conversation at an event', caption: 'In conversation, KosICT, 2023' },
];

const MARKS: { tone: LogoTone; bg: string; caption: string; file: string }[] = [
  { tone: 'ink', bg: 'bg-paper border border-stone', caption: 'Warm black on paper · Default', file: '/brand/er-monogram-black.svg' },
  { tone: 'forest', bg: 'bg-paper border border-stone', caption: 'Forest on paper · Signature', file: '/brand/er-monogram-forest.svg' },
  { tone: 'paper', bg: 'bg-forest', caption: 'Paper on forest · Covers and avatars', file: '/brand/er-monogram-paper.svg' },
];

function Head({ id, label, title, note }: { id: string; label: string; title: string; note?: string }) {
  return (
    <div className="flex max-w-[760px] flex-col gap-[18px]">
      <p className="eyebrow">{label}</p>
      <h2 id={`${id}-title`} className="h-section">
        {title}
      </h2>
      {note && <p className="text-[17px] leading-[1.6] text-warm-muted">{note}</p>}
    </div>
  );
}

export default function PressPage() {
  return (
    <main id="main-content">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Press kit', url: '/press' }]} />

      {/* Hero */}
      <section className="sec-paper">
        <div className="wrap flex flex-col gap-[clamp(40px,5vw,64px)] pb-[clamp(64px,8vw,104px)] pt-[clamp(24px,3vw,40px)]">
          <div className="flex max-w-[900px] animate-slide-up flex-col gap-7">
            <p className="eyebrow">Press kit</p>
            <h1 className="h-display font-semibold">Introducing Engjell Rraklli.</h1>
            <p className="lede max-w-[680px]">
              For journalists, event hosts and anyone introducing me. Copy what you need. Every bio starts with the same
              sentence, so the facts read the same wherever they appear.
            </p>
            <nav aria-label="On this page">
              <ul className="flex flex-wrap gap-2.5">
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
          <div className="flex flex-col gap-5 rounded-card border border-stone bg-card p-[clamp(24px,3.6vw,44px)]">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow eyebrow-muted">The one-line introduction</p>
              <CopyButton text={ONE_LINE} />
            </div>
            <p className="max-w-[1000px] text-[clamp(22px,2.6vw,32px)] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
              {ONE_LINE}
            </p>
            <p className="text-[15px] text-warm-muted">
              The same sentence opens every bio on this page, on LinkedIn and in speaker profiles.
            </p>
          </div>
        </div>
      </section>

      {/* Fact sheet */}
      <section id="facts" className="sec-paper scroll-mt-20" aria-labelledby="facts-title">
        <div className="wrap flex flex-col gap-8 pb-[clamp(80px,9vw,112px)]">
          <div className="border-t border-ink pt-10">
            <Head id="facts" label="Fact sheet" title="The facts, in one place." />
          </div>
          <dl className="ruled">
            {FACTS.map((f) => (
              <div key={f.k} className="flex flex-wrap gap-x-8 gap-y-1.5 py-[18px]">
                <dt className="flex-[0_0_200px] text-[16px] text-warm-muted">{f.k}</dt>
                <dd className="min-w-0 flex-[1_1_320px] text-[18px] leading-[1.5] text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Bios */}
      <section id="bios" className="sec-paper scroll-mt-20" aria-labelledby="bios-title">
        <div className="wrap flex flex-col gap-8 pb-[clamp(80px,9vw,112px)]">
          <div className="border-t border-ink pt-10">
            <Head
              id="bios"
              label="Bios"
              title="Three lengths, one first sentence."
              note="Short for a programme, medium for an introduction, long for a profile or an article."
            />
          </div>
          <div className="flex flex-col gap-5">
            {BIO_LIST.map((b) => (
              <article key={b.name} className="flex flex-col gap-4 rounded-card border border-stone bg-card p-[clamp(24px,3vw,36px)]">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="flex items-baseline gap-3 text-[20px] font-medium tracking-[-0.01em]">
                    {b.name}
                    <span className="text-[15px] font-normal text-warm-muted">{wordCount(b.text)} words</span>
                  </h3>
                  <CopyButton text={b.text} />
                </div>
                <p className="max-w-[900px] text-[18px] leading-[1.65] text-ink-2">{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Photos */}
      <section id="photos" className="sec-sand scroll-mt-20" aria-labelledby="photos-title">
        <div className="wrap flex flex-col gap-8 py-[clamp(80px,9vw,112px)]">
          <Head id="photos" label="Photos" title="High resolution, ready to use." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHOTOS.map((p) => (
              <figure key={p.src} className="m-0 flex flex-col gap-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-stone">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    quality={85}
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex flex-col items-start gap-1.5 text-[14px] text-warm-muted">
                  <span>{p.caption}</span>
                  <a href={p.src} download className="self-start text-ink underline underline-offset-4 hover:text-forest">
                    Download
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Logo */}
      <section id="logo" className="sec-paper scroll-mt-20" aria-labelledby="logo-title">
        <div className="wrap flex flex-col gap-8 py-[clamp(80px,9vw,112px)]">
          <Head
            id="logo"
            label="Logo"
            title="The ER monogram."
            note="Three versions and nothing else. Don’t stretch it, outline it, recolour it or put it on a busy photo."
          />
          <div className="grid gap-5 sm:grid-cols-3">
            {MARKS.map((m) => (
              <figure key={m.caption} className="m-0 flex flex-col gap-3">
                <div className={`flex aspect-[4/3] items-center justify-center rounded-card ${m.bg}`}>
                  <Monogram height={72} tone={m.tone} title={`ER monogram, ${m.caption.split(' · ')[0].toLowerCase()}`} />
                </div>
                <figcaption className="flex flex-col items-start gap-1.5 text-[14px] text-warm-muted">
                  <span>{m.caption}</span>
                  <a href={m.file} download className="self-start text-ink underline underline-offset-4 hover:text-forest">
                    Download SVG
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section id="coverage" className="sec-paper scroll-mt-20" aria-labelledby="coverage-title">
        <div className="wrap flex flex-col gap-8 pb-[clamp(80px,9vw,112px)]">
          <div className="border-t border-ink pt-10">
            <Head id="coverage" label="Coverage" title="Written about elsewhere." />
          </div>
          <ul className="ruled">
            {[...PRESS]
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((p) => (
                <li key={p.url} className="flex flex-col gap-2 py-6">
                  <span className="text-[14px] text-warm-muted">
                    {p.outlet}, {p.date.slice(0, 4)}
                  </span>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start text-[clamp(20px,2vw,24px)] font-medium leading-[1.3] tracking-[-0.01em] text-ink transition-colors hover:text-forest"
                  >
                    {p.title} ↗
                  </a>
                  <p className="max-w-[820px] text-[16px] leading-[1.6] text-ink-2">{p.summary}</p>
                </li>
              ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="press-contact" className="sec-forest scroll-mt-20" aria-labelledby="press-contact-title">
        <div className="wrap flex flex-col gap-6 py-[clamp(80px,9vw,112px)]">
          <p className="eyebrow">Interviews and press</p>
          <h2 id="press-contact-title" className="h-section max-w-[860px]">
            Writing a piece, or booking a guest?
          </h2>
          <p className="max-w-[720px] text-[clamp(18px,1.6vw,20px)] leading-[1.6]">
            Email{' '}
            <a href="mailto:info@engjellrraklli.com" className="text-paper underline underline-offset-4 hover:text-white">
              info@engjellrraklli.com
            </a>
            . I read every message myself, in English or Albanian.
          </p>
          <Link href="/work#speaking" className="link-rule">
            Booking a talk? Work with me
          </Link>
        </div>
      </section>
    </main>
  );
}
