import Image from 'next/image';
import { Rule } from '@/components/site/Frame';
import type { ReactNode } from 'react';
import { CLIENT_LOGOS, FOUNDER_QUOTE } from '@/lib/proof';

/** Eyebrow + headline + optional lede: how every section opens. */
export function SectionHead({
  eyebrow,
  title,
  lede,
  id,
  as: Tag = 'h2',
  size = 'section',
  className = '',
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'section' | 'big';
  className?: string;
}) {
  return (
    <div className={`flex max-w-[760px] flex-col gap-[18px] ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} data-m={Tag === 'h1' ? undefined : 'lines'} className={size === 'big' ? 'h-big' : 'h-section'}>
        {title}
      </Tag>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}

/** Inner-page opening: eyebrow, H1, lede. */
export function PageIntro({ eyebrow, title, lede, children }: { eyebrow: ReactNode; title: ReactNode; lede?: ReactNode; children?: ReactNode }) {
  return (
    <section className="sec-paper">
      <div className="wrap pb-std pt-[clamp(24px,3vw,40px)]">
        <div className="flex max-w-[900px] animate-slide-up flex-col gap-7">
          <div><Rule /><p className="eyebrow">{eyebrow}</p></div>
          <h1 className="h-display">{title}</h1>
          {lede && <p className="lede max-w-[640px]">{lede}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

/** A big Bebas number. */
export function Num({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`num block leading-[0.88] text-[var(--ink)] ${className}`}>{children}</span>;
}

/** Client logos on paper tiles. */
export function ClientLogos({ tile = 'paper' }: { tile?: 'paper' | 'card' }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(128px,1fr))]">
      {CLIENT_LOGOS.map((l) => (
        <li
          key={l.src}
          className={`flex h-[76px] items-center justify-center rounded-card px-[18px] ${tile === 'paper' ? 'bg-paper' : 'bg-card'}`}
        >
          {/* Plain img: small PNG logos with fixed heights, nothing to optimise. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.src} alt={l.alt} loading="lazy" className="block h-auto w-auto max-w-full opacity-[0.82]" style={{ maxHeight: l.h }} />
        </li>
      ))}
    </ul>
  );
}

/** The signed founder quote on forest, with an optional photo beside it. */
export function FounderQuote({
  quote = FOUNDER_QUOTE,
  photo,
}: {
  quote?: string;
  photo?: { src: string; alt: string; position?: string };
}) {
  const signature = (
    <footer className="flex flex-col gap-1">
      <span className="text-[17px] font-semibold text-white">Engjell Rraklli</span>
      <span className="text-[15px] text-forest-mint">Founder of division5</span>
    </footer>
  );
  if (!photo) {
    return (
      <section aria-label="Founder quote" className="sec-forest">
        <div className="wrap py-std">
          <blockquote className="flex flex-col gap-8">
            <p className="max-w-[1000px] text-[clamp(28px,3.4vw,46px)] font-normal leading-[1.25] tracking-[-0.015em] text-white">
              “{quote}”
            </p>
            {signature}
          </blockquote>
        </div>
      </section>
    );
  }
  return (
    <section aria-label="Founder quote" className="sec-forest flex flex-wrap">
      <div className="flex min-w-0 flex-[1_1_560px] flex-col justify-center px-[clamp(20px,4vw,48px)] py-std lg:pl-[max(48px,calc(50%-592px))] lg:pr-16">
        <blockquote className="flex max-w-[560px] flex-col gap-9">
          <p className="text-[clamp(28px,3vw,40px)] font-normal leading-[1.2] tracking-[-0.02em] text-white">“{quote}”</p>
          {signature}
        </blockquote>
      </div>
      <div className="relative min-h-[360px] min-w-0 flex-[1_1_560px] bg-[#075143] lg:min-h-[600px]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          quality={85}
          sizes="(min-width: 1120px) 50vw, 100vw"
          className="object-cover"
          style={{ objectPosition: photo.position ?? '50% 35%' }}
        />
      </div>
    </section>
  );
}
