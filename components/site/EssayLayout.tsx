import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import ShareRow from '@/components/ShareRow';
import { Rule, Trail } from '@/components/site/Frame';
import Motion from '@/components/site/Motion';
import EssayContents, { EssayProgress } from '@/components/site/EssayContents';
import './essay.css';

/*
 * The reading page of an essay, English (/journal/[slug]) and Albanian
 * (/sq/shkrime/[slug]), in the open spread style of the Notes page: a wide
 * headline, the byline beside the summary, a quiet rail with the theme, date
 * and sharing next to the text, then what to read or get next on stone.
 * Every class starts with es-.
 */

export type EssayNextItem = { href: string; title: string; meta: string; hrefLang?: string };

export type EssayCta = {
  eyebrow: string;
  title: string;
  text: string;
  action: ReactNode;
};

export default function EssayLayout({
  lang = 'en',
  trail,
  title,
  lede,
  author,
  dateIso,
  dateText,
  readText,
  imageUrl,
  imageAlt,
  rail,
  shareUrl,
  shareLabel,
  hook,
  children,
  cta,
  nextLabel,
  next,
  allHref,
  allText,
}: {
  lang?: 'en' | 'sq';
  trail: { name: string; url?: string }[];
  title: string;
  lede?: string | null;
  author: string;
  dateIso?: string | null;
  dateText?: string | null;
  readText: string;
  imageUrl?: string | null;
  imageAlt?: string;
  rail: { label: string; value: ReactNode }[];
  shareUrl: string;
  shareLabel: string;
  hook?: string | null;
  children: ReactNode;
  cta?: EssayCta;
  nextLabel: string;
  next: EssayNextItem[];
  allHref: string;
  allText: string;
}) {
  return (
    <main id="main-content" className="es" lang={lang === 'sq' ? 'sq' : undefined}>
      <EssayProgress />
      <header className="es-head">
        <div className="wrap es-grid">
          <div className="es-trail">
            <Trail items={trail} />
          </div>
          <h1 className="es-title">{title}</h1>
          <div className="es-byline">
            <Rule />
            <div className="es-author">
              <span className="es-avatar">
                <Image src="/IMG_0466.JPG" alt="" fill quality={85} sizes="48px" className="object-cover" style={{ objectPosition: '50% 24%', transform: 'scale(2.4)', transformOrigin: '50% 33%' }} />
              </span>
              <span>
                <span className="es-name">{author}</span>
                <span className="es-when">
                  {dateIso && dateText && <time dateTime={dateIso}>{dateText}</time>}
                  {dateIso && dateText && <span aria-hidden="true"> · </span>}
                  {readText}
                </span>
              </span>
            </div>
          </div>
          {lede && <p className="es-lede">{lede}</p>}
        </div>
      </header>

      {imageUrl && (
        <figure className="wrap es-figure">
          <div className="es-photo">
            <Image src={imageUrl} alt={imageAlt ?? ''} fill quality={85} priority sizes="(min-width: 1440px) 1312px, 100vw" className="object-cover" />
          </div>
        </figure>
      )}

      <div className="wrap es-grid es-body">
        <aside className="es-rail" aria-label={lang === 'sq' ? 'Rreth shkrimit' : 'About this essay'}>
          <dl>
            {rail.map((r) => (
              <div key={r.label} className="es-rail-row">
                <dt className="eyebrow">{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
          <EssayContents lang={lang} />
          <div className="es-rail-share">
            <p className="eyebrow">{shareLabel}</p>
            <ShareRow url={shareUrl} title={title} lang={lang} />
          </div>
        </aside>
        <article className="es-article">
          <EssayContents lang={lang} variant="inline" />
          {hook && <p className="es-hook">{hook}</p>}
          {children}
          <div className="es-end">
            <p className="eyebrow">{shareLabel}</p>
            <ShareRow url={shareUrl} title={title} lang={lang} />
          </div>
        </article>
      </div>

      <section className="es-next" aria-labelledby="es-next-title">
        <div className="wrap es-grid">
          {cta && (
            <div className="es-cta">
              <p className="eyebrow">{cta.eyebrow}</p>
              <h2 data-m="lines">{cta.title}</h2>
              <p className="es-cta-text">{cta.text}</p>
              <div className="es-cta-action">{cta.action}</div>
            </div>
          )}
          <div className={cta ? 'es-related' : 'es-related es-related-wide'}>
            <h2 id="es-next-title" className="eyebrow">
              {nextLabel}
            </h2>
            <ul>
              {next.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} hrefLang={n.hrefLang}>
                    <span className="es-rel-meta">{n.meta}</span>
                    <span className="es-rel-title">{n.title}</span>
                    <span className="es-rel-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={allHref} className="es-arrow">
              {allText} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
