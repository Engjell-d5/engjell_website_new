import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import CopyButton from '@/components/site/CopyButton';
import { Num } from '@/components/site/Blocks';
import { ForestBand, Head, Hero, Section } from '@/components/site/Frame';
import { wordCount } from '@/lib/bio';
import { createMetadata } from '@/lib/metadata';
import { PERSON } from '@/lib/person';
import { PROOF } from '@/lib/proof';
import { VENTURES } from '@/lib/ventures';
import { SQ_BIOS, SQ_CHAPTERS, SQ_ESSAYS, SQ_EXPERTISE, SQ_ONE_LINE, SQ_VALUES, SQ_VENTURE_LINES } from '@/lib/sq';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

// The Albanian counterpart of /about. See lib/sq.ts for why it exists.
const profilePageData = {
  name: 'Rreth Engjëll Rraklli',
  url: `${siteUrl}/sq`,
  inLanguage: 'sq',
  mainEntity: { '@type': 'Person', ...PERSON, description: SQ_BIOS.short },
};

export const metadata: Metadata = createMetadata({
  // Both spellings: people search for either, and carrying "Engjell Rraklli"
  // stops createMetadata appending it a second time.
  title: 'Engjëll Rraklli (Engjell Rraklli), sipërmarrës teknologjie',
  description: SQ_ONE_LINE,
  path: '/sq',
  locale: 'sq_AL',
  languages: { en: '/about', sq: '/sq' },
});

// The three ways to work with me from /work, in Albanian. They open the English /work page;
// the Albanian investment page, /sq/investim, is linked from the band below.
const MENYRAT = [
  { n: '01', title: 'Ndërto ekipin tënd me division5', line: 'Për CTO dhe drejtues ekipesh teknike', href: '/work#team' },
  { n: '02', title: 'Më fto të flas', line: 'Për organizatorë eventesh dhe podcastesh', href: '/work#speaking' },
  { n: '03', title: 'Merr mbështetje për kompaninë tënde', line: 'Për themelues në Shqipëri dhe Kosovë', href: '/work#investing' },
];

export default function AboutSq() {
  return (
    <main id="main-content" lang="sq">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Shqip', url: '/sq' }]} />
      <StructuredData type="ProfilePage" data={profilePageData} />

      <Hero
        label="Historia ime · Sipërmarrës shqiptar"
        title="Ndërtoj me kushtet e&nbsp;mia."
        aside={
          <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand">
            <Image
              src="/photos/studio-smile.jpg"
              alt="Engjëll Rraklli në studion e podcastit"
              fill
              quality={85}
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
              style={{ objectPosition: '50% 30%' }}
            />
          </div>
        }
      >
        <p className="max-w-[640px] text-[clamp(18px,1.6vw,21px)] leading-[1.55] text-warm-muted">
          Nisa të ndërtoj biznese në moshën {PROOF.startedAt}-vjeçare. Gjatë rrugës mësova çfarë duhet për të ndërtuar
          diçka që zgjat, çfarë do të thotë vërtet pavarësia, dhe pse mënyra si ia dalim ka po aq rëndësi sa vetë suksesi.
        </p>
        <Link href="/about" className="link-rule" hrefLang="en" lang="en">
          English
        </Link>
      </Hero>

      <Section id="historia" className="!gap-0">
        <h2 id="historia-title" className="sr-only">
          Historia ime
        </h2>
        <ol className="ruled">
          {SQ_CHAPTERS.map((c) => (
            <li key={c.title} className="flex flex-wrap gap-x-12 gap-y-2 py-8 first:border-t-0 first:pt-0">
              <p className="mt-2 flex-[0_0_210px] text-[15px] text-forest">{c.when}</p>
              <div className="flex min-w-0 max-w-[720px] flex-[1_1_520px] flex-col gap-3">
                <h3 className="text-[clamp(24px,2.4vw,32px)] font-semibold leading-[1.15] tracking-[-0.02em]">{c.title}</h3>
                {c.body.map((para) => (
                  <p key={para.slice(0, 32)} className="text-body text-ink-2">
                    {para}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="ekspertiza" label="Çfarë di" title="Çfarë më mësuan njëmbëdhjetë vjet nga afër.">
        <div className="grid gap-x-12 sm:grid-cols-2">
          {SQ_EXPERTISE.map((e) => (
            <div key={e.name} className="flex flex-col gap-3 border-t border-stone py-6">
              <h3 className="text-[clamp(21px,2vw,24px)] font-semibold leading-[1.2] tracking-[-0.015em]">{e.name}</h3>
              <p className="text-body text-ink-2">{e.body}</p>
              {e.link.href.startsWith('http') ? (
                <a href={e.link.href} target="_blank" rel="noopener noreferrer" className="self-start text-[14px] text-ink underline underline-offset-4 hover:text-forest">
                  {e.link.label} ↗
                </a>
              ) : (
                <Link href={e.link.href} className="self-start text-[14px] text-ink underline underline-offset-4 hover:text-forest">
                  {e.link.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      <section className="sec-sand" aria-labelledby="shqiperia-title">
        <div className="wrap flex flex-col gap-12 py-std">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-card bg-stone md:aspect-[21/8]">
            <Image
              src="/photos/stage-adc-room.jpg"
              alt="Engjëll Rraklli duke folur para një salle plot në Albanian Developers Conference 2023 në Prishtinë"
              fill
              quality={85}
              sizes="(min-width: 1280px) 1184px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap gap-x-16 gap-y-10">
            <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-6">
              {/* The Albanian "Why I build" (app/page.tsx, brand review 16 Dec 2026). */}
              <p className="eyebrow">Pse ndërtoj këtu</p>
              <h2 id="shqiperia-title" className="h-section">
                Nuk duhet të ikësh për të ndërtuar diçka të madhe.
              </h2>
              <p className="max-w-[36em] text-body text-ink-2">
                Shumë njerëz të talentuar largohen nga Shqipëria, sepse karriera ose kompania që duan duket e mundur vetëm diku
                tjetër. Dua që më shumë njerëz këtu të kenë zgjedhjen ta ndërtojnë punën dhe jetën që duan pa ikur nga shtëpia.
              </p>
              <p className="max-w-[36em] text-body text-ink-2">
                Shumë njerëz këtu besojnë se suksesi të jepet, përmes lidhjeve të duhura. Gjithçka që ndërtoj synon të tregojë
                se ai mund të fitohet.
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                <Link href="/sq/pyetje-per-themeluesit" className="link-rule">
                  23 pyetje për themeluesit
                </Link>
                <Link href="/sq/investim" className="link-rule">
                  Si i mbështes themeluesit
                </Link>
              </div>
            </div>
            <ul className="ruled min-w-0 flex-[1_1_380px] self-end">
              {VENTURES.map((v) => (
                <li key={v.name}>
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-2 py-5">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-[22px] font-medium text-ink transition-colors group-hover:text-forest">{v.name}</span>
                      <span className="text-[14px] text-warm-muted">Themelues që nga {v.since} ↗</span>
                    </span>
                    <span className="text-[15px] leading-[1.55] text-ink-2">{SQ_VENTURE_LINES[v.name] ?? v.description}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="shkrime" className="sec-paper scroll-mt-20" aria-labelledby="shkrime-title">
        <div className="wrap flex flex-col gap-8 py-std">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <Head id="shkrime" label="Shkrime" title="Në shqip." />
            <Link href="/journal" className="link-rule" hrefLang="en">
              Të gjitha shkrimet, në anglisht
            </Link>
          </div>
          <ul className="ruled">
            {SQ_ESSAYS.map((e) => (
              <li key={e.slug}>
                <Link href={`/sq/shkrime/${e.slug}`} className="group flex flex-col gap-2 py-6">
                  <span className="text-[clamp(22px,2.2vw,28px)] font-medium leading-[1.2] tracking-[-0.02em] text-ink transition-colors group-hover:text-forest">
                    {e.title}
                  </span>
                  <span className="max-w-[46em] text-[16px] leading-[1.6] text-ink-2">{e.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="vlerat" label="Çfarë besoj" title="Disa gjëra nuk negociohen.">
        <div className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-4">
          {SQ_VALUES.map((v) => (
            <div key={v.name} className="flex flex-col gap-3 border-t border-stone py-6">
              <h3 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.02em]">{v.name}</h3>
              <p className="text-[15px] leading-[1.6] text-ink-2">{v.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* For Albanian media and podcasts, the same way /speaking hands out the English ones. */}
      <Section id="biografi" label="Për mediat dhe podcastet" title="Biografi, gati për t’u kopjuar.">
        <div className="grid gap-5 lg:grid-cols-2">
          {(
            [
              ['Biografi e shkurtër', SQ_BIOS.short],
              ['Biografi e mesme', SQ_BIOS.medium],
            ] as const
          ).map(([label, text]) => (
            <article key={label} className="flex flex-col gap-4 rounded-card border border-stone bg-card p-[clamp(22px,2.6vw,30px)]">
              <div className="flex items-center justify-between gap-4">
                <h3 className="flex items-baseline gap-3 text-[19px] font-semibold tracking-[-0.01em]">
                  {label}
                  <span className="text-[14px] font-normal text-warm-muted">{wordCount(text)} fjalë</span>
                </h3>
                <CopyButton text={text} label="Kopjo" />
              </div>
              <p className="text-body text-ink-2">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* The three ways to work with me, as on the English home and /work. */}
      <Section id="puno" label="Puno me mua" title="Tri mënyra për të punuar bashkë.">
        <nav aria-label="Mënyrat për të punuar me mua">
          <ol className="ruled">
            {MENYRAT.map((o) => (
              <li key={o.href}>
                <Link href={o.href} className="group flex items-center gap-5 py-5" hrefLang={o.href.startsWith('/sq') ? undefined : 'en'}>
                  <Num className="w-[48px] shrink-0 text-[38px] !text-forest">{o.n}</Num>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[clamp(20px,2vw,24px)] font-medium leading-[1.25] tracking-[-0.015em] text-ink transition-colors group-hover:text-forest">
                      {o.title}
                    </span>
                    <span className="text-[15px] text-warm-muted">
                      {o.line}
                      {o.href.startsWith('/sq') ? '' : ' (në anglisht)'}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-[22px] text-ink transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </Section>

      <ForestBand
        id="kontakt"
        title="Për një fjalim, një ekip inxhinierësh ose një bisedë."
        action={
          <a href="mailto:info@engjellrraklli.com" className="btn btn-primary">
            info@engjellrraklli.com
          </a>
        }
      >
        <p className="max-w-[40em] text-body">I lexoj vetë të gjitha mesazhet.</p>
      </ForestBand>
    </main>
  );
}
