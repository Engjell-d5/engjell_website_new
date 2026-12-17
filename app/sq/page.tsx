import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import CopyButton from '@/components/site/CopyButton';
import { ClientCarousel } from '@/components/site/ClientCarousel';
import { Num } from '@/components/site/Blocks';
import { Head, Rule, Section } from '@/components/site/Frame';
import Motion from '@/components/site/Motion';
import RingPicker from '@/components/site/RingPicker';
import { wordCount } from '@/lib/bio';
import { createMetadata } from '@/lib/metadata';
import { PERSON } from '@/lib/person';
import { PROOF } from '@/lib/proof';
import { yearsInBusiness, yearsInBusinessWordSq } from '@/lib/site';

import { VENTURES } from '@/lib/ventures';
import { deadlineFor } from '@/lib/invest';
import { SQ_BIOS, SQ_ESSAYS, SQ_RING_MILESTONES, SQ_VALUES, SQ_VENTURES } from '@/lib/sq';

/*
 * The Albanian home, copy from the final copy master Edition 06 (17 Dec
 * 2026), on the English home's spreads (app/page.tsx). The signature line
 * stays in English. Links to English pages say so ("në anglisht");
 * /sq/investim, /sq/pyetje-per-themeluesit and the essays under /sq/shkrime
 * are the Albanian pages that exist. Two extras the English home leaves to
 * Story and the press kit, because they have no Albanian page: the
 * principles and the bios for media.
 */

// Rendered per request, like the English home (years in the market).
export const dynamic = 'force-dynamic';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

const profilePageData = {
  name: 'Engjëll Rraklli',
  url: `${siteUrl}/sq`,
  inLanguage: 'sq',
  mainEntity: { '@type': 'Person', ...PERSON, description: SQ_BIOS.short },
};

export const metadata: Metadata = createMetadata({
  title: 'Engjëll Rraklli — sipërmarrës dhe investitor',
  description:
    'Engjëll Rraklli, sipërmarrës nga Tirana dhe themelues i division5 e divisionAI, ndihmon bizneset të gjejnë talent dhe të ndërtojnë sistemet e tyre me AI.',
  path: '/sq',
  locale: 'sq_AL',
  languages: { en: '/', sq: '/sq' },
});

// The four ways to work together (copy master Edition 06). Three open
// English pages and say so; backing has its Albanian page.
const MENYRAT = [
  { title: 'Gjej njerëzit që i duhen biznesit tënd me division5', href: '/work#team' },
  { title: 'Integro AI-në në proceset e biznesit tënd me divisionAI', href: '/work#ai' },
  { title: 'Më fto të flas', href: '/speaking' },
  { title: 'Merr mbështetje për sipërmarrjen tënde', href: '/sq/investim' },
];

function Arrow({ children, href, en = false }: { children: React.ReactNode; href: string; en?: boolean }) {
  return (
    <Link href={href} className="link-rule text-[15px]" hrefLang={en ? 'en' : undefined}>
      {children}
    </Link>
  );
}

export default async function HomeSq() {
  const d5 = VENTURES.find((v) => v.name === 'division5');

  return (
    <main id="main-content" lang="sq">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Shqip', url: '/sq' }]} />
      <StructuredData type="ProfilePage" data={profilePageData} />

      {/* The opening, as on the English home: the signature line fills the first screen (in English), then the reason. */}
      <section className="sec-paper" aria-labelledby="hero-title">
        <div className="wrap relative flex min-h-[calc(100svh-73px)] flex-col justify-center pb-[clamp(116px,10vw,140px)] pt-[clamp(28px,3vw,40px)] md:min-h-[calc(100svh-89px)]">
          <h1
            id="hero-title"
            lang="en"
            className="max-w-none animate-slide-up text-[clamp(48px,17vw,110px)] leading-[0.98] tracking-[-0.04em] md:text-[clamp(60px,14.5vw,220px)] md:leading-[0.92] md:tracking-[-0.045em] font-semibold text-forest"
          >
            Build what
            <br /> lasts.
          </h1>
          {/* Quiet identification by the story cue (Edition 08). */}
          <div className="absolute bottom-[clamp(24px,3vw,40px)] left-[var(--margin)] right-[var(--margin)] flex flex-col items-start gap-2 md:left-auto md:items-end md:gap-1">
            <p className="text-[15px] font-medium leading-[22px] text-ink-2">Engjëll Rraklli · Sipërmarrës dhe investitor</p>
            <a
              href="#hyrje"
              className="group flex min-h-[47px] items-center gap-3 text-[15px] font-medium text-forest md:gap-4 md:text-[16px]"
            >
              <span className="underline underline-offset-[5px] group-hover:no-underline">Si nisi e gjitha</span>
              <span
                aria-hidden="true"
                className="grid h-[42px] w-[42px] place-items-center rounded-full border border-[#A9BAAF] text-[21px] transition-[transform,color,border-color] duration-[250ms] group-hover:translate-y-1 group-hover:border-forest group-hover:text-ink motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 md:h-[44px] md:w-[44px] md:text-[23px]"
              >
                ↓
              </span>
            </a>
          </div>
        </div>

        <div id="hyrje" className="wrap grid scroll-mt-20 gap-x-6 gap-y-[clamp(40px,5vw,72px)] pb-[clamp(72px,8vw,120px)] pt-[clamp(24px,3vw,40px)] lg:grid-cols-12">
          <h2
            data-m="lines"
            className="max-w-[24ch] text-[clamp(32px,3.9vw,60px)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink lg:col-span-10"
          >
            Nisa të ndërtoj kompani sepse doja të kisha <span className="text-forest">lirinë të formësoja vetë të ardhmen time.</span>
          </h2>
          <figure className="m-0 flex min-w-0 flex-col gap-3 lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <div data-m="photo" className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand">
              <Image
                src="/photos/hero-portrait.jpg"
                alt="Engjëll Rraklli në studion e podcastit"
                fill
                quality={85}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 30%' }}
              />
            </div>
          </figure>
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5 lg:col-start-7 lg:row-start-2 lg:self-center">
            <p className="text-[clamp(19px,1.5vw,22px)] leading-[1.55] text-ink-2">
              Në moshën {PROOF.startedAt}-vjeçare nisa të provoja ide biznesi. Në moshën {PROOF.foundedAt}-vjeçare themelova{' '}
              <span className="whitespace-nowrap">division5</span> në Tiranë. {yearsInBusinessWordSq()} vjet më
              vonë, kjo ambicie nuk lidhet më vetëm me mua. Dua të ndërtoj kompani që qëndrojnë më vete dhe të krijoj më shumë
              mundësi për njerëzit këtu.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-1">
              <Link href="/about" hrefLang="en" className="btn btn-primary">
                Lexo historinë time (në anglisht) →
              </Link>
              <Arrow href="/work" en>
                Puno me mua (në anglisht) →
              </Arrow>
            </div>
          </div>
        </div>
      </section>

      {/* The companies, as on the English home (design audit, 17 Dec 2026): the shared line first, then each company;
          division5's track record inside division5's block. */}
      <section id="kompanite" className="sec-paper scroll-mt-20" aria-labelledby="kompanite-title">
        <div className="wrap grid gap-x-6 gap-y-6 pt-major lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <Rule />
            <p className="eyebrow">Kompanitë e mia</p>
            <h2 id="kompanite-title" data-m="lines" className="mt-5 max-w-[19ch] text-[clamp(36px,4vw,56px)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
              Kompanitë që ndërtoj i ndihmojnë bizneset të bëhen më të forta.
            </h2>
          </div>
          <p className="max-w-[520px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2 lg:col-span-4 lg:col-start-9 lg:self-end">
            Përmes <span className="whitespace-nowrap">division5</span>, i ndihmojmë bizneset të gjejnë njerëzit e duhur. Përmes
            divisionAI, ndërtojmë sistemet që i ndihmojnë të punojnë më mirë.
          </p>
        </div>

        <div className="wrap flex flex-col gap-[clamp(40px,5vw,72px)] pb-major pt-[clamp(48px,5vw,80px)]">
          {d5 && (
            <article className="co-panel flex flex-col gap-10 border-t border-ink pt-6" aria-labelledby="co-division5">
              <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12">
                <div className="flex min-w-0 flex-col gap-5 lg:col-span-6">
                  <p className="text-[14px] text-warm-muted">{d5.since} · Themelimi · Tiranë</p>
                  <h3 id="co-division5" className="co-name text-[clamp(48px,5vw,76px)] font-semibold leading-[0.9] tracking-[-0.045em] text-ink">
                    {d5.name}
                  </h3>
                  <p className="text-[clamp(24px,2.2vw,32px)] font-semibold leading-[1.1] tracking-[-0.02em] text-forest">
                    {SQ_VENTURES[d5.name]?.line ?? d5.line}
                  </p>
                  <p className="max-w-[560px] text-body text-ink-2">{SQ_VENTURES[d5.name]?.pitch ?? d5.pitch}</p>
                  <a href={d5.url} target="_blank" rel="noopener noreferrer" className="link-rule self-start text-[15px]">
                    Vizito {d5.name} ↗
                  </a>
                </div>
                <div className="min-w-0 rounded-card bg-sand p-[clamp(22px,2.6vw,36px)] lg:col-span-6">
                  <h4 className="eyebrow eyebrow-muted">
                    Rezultatet e <span className="normal-case tracking-normal">division5</span>
                  </h4>
                  <dl className="mt-5 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
                    {[
                      { n: String(yearsInBusiness()), t: 'Vjet në treg' },
                      { n: PROOF.employedAlongTheWay, t: 'Njerëz të punësuar që nga themelimi' },
                      { n: PROOF.networkSq, t: 'Profesionistë në rrjetin tonë në Ballkan' },
                      { n: PROOF.clients, t: 'Klientë që nga themelimi' },
                      { n: PROOF.peopleToday, t: 'Njerëz në division5 sot' },
                      { n: String(PROOF.profitableWithinYears), t: 'Vjet deri në fitimprurje' },
                    ].map((r) => (
                      <div key={r.t} className="flex flex-col gap-2 border-t border-stone py-4">
                        <dt className="order-2 text-[14px] leading-[1.4] text-ink-2">{r.t}</dt>
                        <dd className="order-1">
                          <Num className="text-[clamp(40px,3.4vw,52px)] leading-[0.85] !text-forest">{r.n}</Num>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 text-[14px] leading-[1.5] text-warm-muted">
                    Bashkëpunimi ynë më i gjatë me një klient nisi në vitin {PROOF.longestClientSince}.
                  </p>
                </div>
              </div>
              <ClientCarousel
                className="border-t border-stone pt-6"
                label={<>Klientë të <span className="normal-case tracking-normal">division5</span></>}
              />
            </article>
          )}

          {VENTURES.filter((v) => v !== d5).map((v) => (
            <article
              key={v.name}
              className="co-panel sec-forest grid gap-x-6 gap-y-5 rounded-card p-[clamp(24px,3.4vw,48px)] md:ml-[clamp(0px,8vw,120px)] md:grid-cols-8"
              aria-labelledby={`co-${v.name}`}
            >
              <div className="flex flex-col gap-2 md:col-span-8">
                <p className="text-[14px] text-forest-mint">{v.since} · Themelimi · Tiranë</p>
                <h3 id={`co-${v.name}`} className="co-name text-[clamp(48px,5vw,76px)] font-semibold leading-[0.9] tracking-[-0.045em] text-white">
                  {v.name}
                </h3>
              </div>
              <p className="text-[clamp(24px,2.2vw,32px)] font-semibold leading-[1.1] tracking-[-0.02em] text-white md:col-span-4">
                {SQ_VENTURES[v.name]?.line ?? v.line}
              </p>
              <div className="flex flex-col gap-4 md:col-span-4">
                <p className="text-body text-forest-mint">{SQ_VENTURES[v.name]?.pitch ?? v.pitch}</p>
                <a href={v.url} target="_blank" rel="noopener noreferrer" className="link-rule self-start text-[15px] !text-paper">
                  Vizito {v.name} ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* The story in rings, as on the English home: pick a year, see the trunk as it was. */}
      <RingPicker
        id="historia"
        label="Historia"
        title="Vitet që më kanë formuar."
        intro={`Çdo unazë përfaqëson një vit që nga viti ${SQ_RING_MILESTONES[0].year}, kur nisa të provoja ide biznesi. Së bashku, ato tregojnë çfarë kam ndërtuar, ku kam gabuar dhe çfarë kam mësuar.`}
        milestones={SQ_RING_MILESTONES}
        link={{ href: '/about', label: 'Lexo historinë e plotë (në anglisht) →' }}
        pickLabel="Zgjidh një vit"
        prevLabel="Momenti i mëparshëm"
        nextLabel="Momenti tjetër"
        legend={`${PROOF.founded}, viti kur u themelua division5`}
        ringsLabel={`Unaza rritjeje, një për çdo vit që nga ${SQ_RING_MILESTONES[0].year}. Unaza e vitit ${PROOF.founded}, kur u themelua division5, është me portokalli.`}
      />

      {/* Why Albania: the statement laid over the lower left of a conference photo, as on the English home. */}
      <section id="pse" className="sec-paper scroll-mt-20 overflow-hidden" aria-labelledby="pse-title">
        <div className="wrap grid gap-y-8 py-major lg:grid-cols-12">
          <figure className="m-0 flex min-w-0 flex-col gap-3 lg:col-span-8 lg:col-start-5 lg:row-start-1">
            <div data-m="photo" className="relative aspect-[16/9] overflow-hidden rounded-card bg-sand">
              <Image
                src="/photos/stage-adc-room.jpg"
                alt="Engjëll Rraklli duke folur në skenë para një salle plot"
                fill
                quality={85}
                sizes="(min-width: 1024px) 900px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 40%' }}
              />
            </div>
            <figcaption className="text-right text-[13px] text-warm-muted">Albanian Developers Conference, Prishtinë, 2023.</figcaption>
          </figure>
          <div className="relative z-10 flex min-w-0 flex-col gap-6 bg-paper lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mt-[clamp(150px,16vw,250px)] lg:self-start lg:rounded-tr-card lg:pr-[clamp(32px,4vw,64px)] lg:pt-[clamp(32px,3.6vw,56px)]">
            <div>
              <Rule />
              <p className="eyebrow">Pse ndërtoj</p>
            </div>
            <h2 id="pse-title" data-m="lines" className="text-[clamp(36px,4vw,56px)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
              Karriera nuk duhet të nënkuptojë largimin nga vendi.
            </h2>
            <p className="max-w-[560px] text-[clamp(18px,1.5vw,21px)] leading-[1.55] text-ink-2">
              Dua që brezi i ri në Shqipëri të ketë mundësinë të ndërtojë një karrierë të nivelit ndërkombëtar këtu. Ndërtimi i
              kompanive dhe mbështetja e themeluesve të tjerë janë mënyra ime për ta bërë këtë të mundur.
            </p>
          </div>
        </div>
      </section>

      {/* Principles: four short columns (the Albanian home ran much longer than the English one; design audit, 17 Dec 2026). */}
      <section id="parimet" className="sec-paper scroll-mt-20" aria-labelledby="parimet-title">
        <div className="wrap flex flex-col gap-10 py-std">
          <Head id="parimet" label="Çfarë besoj" title="Parimet që më udhëheqin." rule />
          <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {SQ_VALUES.map((v, i) => (
              <li key={v.name} className="flex flex-col gap-3 border-t border-ink pt-5">
                <Num className="text-[40px] leading-[0.8] !text-forest">{String(i + 1).padStart(2, '0')}</Num>
                <h3 className="text-[clamp(22px,1.8vw,26px)] font-semibold leading-[1.1] tracking-[-0.02em]">{v.name}</h3>
                <p className="text-[16px] leading-[1.5] text-ink-2">{v.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Notes: the question on the left (5), the essays in Albanian on the right (7). */}
      <section id="shkrime" className="sec-paper scroll-mt-20" aria-labelledby="shkrime-title">
        <div className="wrap grid gap-x-6 gap-y-12 py-major lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            <div>
              <Rule />
              <p className="eyebrow">Shkrime</p>
              <h2 id="shkrime-title" data-m="lines" className="mt-5 text-[clamp(36px,4vw,56px)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
                Në shqip.
              </h2>
            </div>
            <div>
              <Arrow href="/journal" en>
                Të gjitha shkrimet, në anglisht →
              </Arrow>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <ul className="border-b border-stone">
              {SQ_ESSAYS.map((e) => (
                <li key={e.slug} className="border-t border-stone first:border-ink">
                  <Link href={`/sq/shkrime/${e.slug}`} className="group flex items-start justify-between gap-6 py-7">
                    <span className="flex min-w-0 flex-col gap-2">
                      <span className="text-[clamp(26px,2.6vw,38px)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink transition-colors group-hover:text-forest">
                        {e.title}
                      </span>
                      <span className="max-w-[560px] text-[16px] leading-[1.5] text-ink-2">{e.description}</span>
                    </span>
                    <span aria-hidden="true" className="pt-2 text-[24px] text-ink transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* For founders: the guide (in English) and the 23 questions (in Albanian). */}
      <section id="burime" className="sec-paper scroll-mt-20" aria-labelledby="burime-title">
        <div className="wrap pb-major">
          <div className="grid gap-x-6 gap-y-8 rounded-card bg-sand p-[clamp(28px,4vw,64px)] lg:grid-cols-12">
            <div className="flex min-w-0 flex-col lg:col-span-6">
              <Rule />
              <p className="eyebrow">Për themeluesit</p>
              <h2 id="burime-title" data-m="lines" className="mt-5 text-[clamp(32px,3.4vw,48px)] font-semibold leading-[1.04] tracking-[-0.03em] text-ink">
                Ndihmë praktike për të ndërtuar një biznes.
              </h2>
            </div>
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-5 lg:col-start-8 lg:self-end">
              <Arrow href="/building-in-albania" en>
                Lexo udhëzuesin për të ndërtuar një kompani fitimprurëse në Shqipëri (në anglisht) →
              </Arrow>
              <Arrow href="/playbook" en>
                Merr playbook-un falas (në anglisht) →
              </Arrow>
              <div>
                <Arrow href="/sq/pyetje-per-themeluesit">Përgjigju 23 pyetjeve për themeluesit →</Arrow>
              </div>
            </div>
          </div>
          {/* Thirrja 2027 (Edition 08): only while the first round is open; after it closes, show the confirmed next step. */}
          <div className="sec-forest mt-6 grid gap-x-6 gap-y-6 rounded-card p-[clamp(28px,4vw,64px)] lg:grid-cols-12 lg:items-end">
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
              <div>
                <Rule />
                <p className="eyebrow">Thirrja 2027 · Për themeluesit</p>
              </div>
              <h3 className="text-[clamp(28px,2.8vw,40px)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
                Ndërto këtu. Shit jashtë.
              </h3>
              <p className="max-w-[600px] text-[clamp(18px,1.5vw,21px)] leading-[1.55] text-paper">
                Në vitin 2027, <span className="whitespace-nowrap">division5</span> synon të mbështesë tri kompani B2B në Shqipëri
                dhe Kosovë që synojnë tregjet ndërkombëtare. Raundi i parë i aplikimeve mbyllet më{' '}
                <span className="whitespace-nowrap">{deadlineFor('sq')}.</span>
              </p>
            </div>
            <div className="flex min-w-0 lg:col-span-4 lg:col-start-9 lg:justify-end">
              <Link href="/sq/investim" className="btn btn-forest">
                Mëso më shumë për investimin →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* For Albanian media and podcasts, the same bios as the press kit, folded away until asked for. */}
      <section id="biografi" className="sec-paper scroll-mt-20" aria-label="Biografi për media">
        <div className="wrap pb-major">
          <details className="group rounded-card border border-stone bg-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-[clamp(20px,2.4vw,28px)] [&::-webkit-details-marker]:hidden">
              <span className="flex flex-col gap-1">
                <span className="eyebrow eyebrow-muted">Për mediat dhe podcastet</span>
                <span className="text-[clamp(22px,1.9vw,28px)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                  Biografi për përdorim në media
                </span>
              </span>
              <span aria-hidden="true" className="text-[26px] text-forest transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="grid gap-5 border-t border-stone p-[clamp(20px,2.4vw,28px)] lg:grid-cols-2">
              {(
                [
                  ['Biografi e shkurtër', SQ_BIOS.short],
                  ['Biografi e mesme', SQ_BIOS.medium],
                ] as const
              ).map(([label, text]) => (
                <article key={label} className="flex flex-col gap-4">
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
          </details>
        </div>
      </section>

      {/* Work with me: the heading and the email (5) beside four big lines (7), as on the English home. */}
      <section id="puno" className="sec-paper scroll-mt-20" aria-labelledby="puno-title">
        <div className="wrap grid gap-x-6 gap-y-14 border-t border-ink pb-major pt-std lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-8 lg:col-span-5">
            <div>
              <Rule />
              <p className="eyebrow">Puno me mua</p>
              <h2 id="puno-title" data-m="lines" className="mt-5 text-[clamp(36px,4vw,56px)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
                Katër mënyra për të punuar bashkë.
              </h2>
            </div>
            <p className="max-w-[420px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">Për diçka tjetër, më shkruaj.</p>
            <a href="mailto:info@engjellrraklli.com" className="btn btn-secondary self-start">
              info@engjellrraklli.com
            </a>
          </div>
          <nav aria-label="Mënyrat për të punuar me mua" className="min-w-0 lg:col-span-7">
            <ol className="border-b border-ink">
              {MENYRAT.map((o) => {
                const en = !o.href.startsWith('/sq');
                return (
                  <li key={o.href} className="border-t border-ink">
                    <Link href={o.href} className="way-row flex items-center gap-5 py-7 pl-1 pr-2" hrefLang={en ? 'en' : undefined}>
                      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                        <span className="text-[clamp(24px,2.5vw,36px)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">{o.title}</span>
                        {en && <span className="way-line text-[15px] text-warm-muted">Në anglisht</span>}
                      </span>
                      <span aria-hidden="true" className="way-arrow text-[30px] text-ink">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </section>
      <Motion />
    </main>
  );
}
