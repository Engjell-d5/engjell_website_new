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
import { getVideos } from '@/lib/data';
import { splitEpisodeTitle } from '@/lib/format';
import { createMetadata } from '@/lib/metadata';
import { PERSON } from '@/lib/person';
import { PROOF } from '@/lib/proof';
import { yearsInBusiness } from '@/lib/site';
import { VENTURES } from '@/lib/ventures';
import { SQ_BIOS, SQ_ESSAYS, SQ_RING_MILESTONES, SQ_VALUES, SQ_VENTURES } from '@/lib/sq';

/*
 * The Albanian home: the same spreads and the same story as the English home
 * (app/page.tsx, open spread, 16 Dec 2026), written in Albanian. The
 * signature line stays in English. Links to English pages say so;
 * /sq/investim, /sq/pyetje-per-themeluesit and the essays under /sq/shkrime
 * are the Albanian pages that exist. Two extras the English home leaves to
 * Story and the press kit, because they have no Albanian page: the
 * principles and the bios for media.
 */

// Rendered per request, like the English home (latest episode).
export const dynamic = 'force-dynamic';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

const profilePageData = {
  name: 'Engjëll Rraklli',
  url: `${siteUrl}/sq`,
  inLanguage: 'sq',
  mainEntity: { '@type': 'Person', ...PERSON, description: SQ_BIOS.short },
};

export const metadata: Metadata = createMetadata({
  // Both spellings: people search for either, and carrying "Engjell Rraklli"
  // stops createMetadata appending it a second time.
  title: 'Engjëll Rraklli (Engjell Rraklli), sipërmarrës nga Tirana',
  description:
    'Engjëll Rraklli, sipërmarrës nga Tirana dhe themelues i division5 dhe divisionAI, ndihmon kompani të gjejnë njerëzit që u duhen dhe të ndërtojnë sisteme biznesi me AI.',
  path: '/sq',
  locale: 'sq_AL',
  languages: { en: '/', sq: '/sq' },
});

// The four ways to work together, as on the English home. Three open the
// English /work page; backing has its Albanian page.
const MENYRAT = [
  { title: 'Ndërto ekipin tënd.', who: 'division5', line: 'Themelues, CTO dhe drejtues që punësojnë', href: '/work#team' },
  { title: 'Sill AI-në në biznesin tënd.', who: 'divisionAI', line: 'Themelues dhe drejtues operacionesh', href: '/work#ai' },
  { title: 'Më fto të flas.', who: 'Fjalime', line: 'Evente, ekipe dhe podcaste', href: '/work#speaking' },
  { title: 'Merr mbështetje për kompaninë tënde.', who: 'Investime', line: 'Themelues që ndërtojnë për afat të gjatë në Shqipëri dhe Kosovë', href: '/sq/investim' },
];

const BURIME = [
  { title: '23 pyetje për themeluesit', line: 'Në shqip.', href: '/sq/pyetje-per-themeluesit', en: false },
  { title: 'Productize and Scale', line: 'Një manual praktik, në anglisht.', href: '/playbook', en: true },
  { title: 'Building in Albania', line: 'Mësime nga ndërtimi i një biznesi fitimprurës, në anglisht.', href: '/building-in-albania', en: true },
];

function Arrow({ children, href, en = false }: { children: React.ReactNode; href: string; en?: boolean }) {
  return (
    <Link href={href} className="link-rule text-[15px]" hrefLang={en ? 'en' : undefined}>
      {children}
    </Link>
  );
}

async function latestEpisode() {
  if (!process.env.DATABASE_URL) return null;
  const videos = await getVideos().catch(() => []);
  const featured = videos.find((v) => v.featured) || videos[0];
  return featured ? { videoId: featured.videoId, ...splitEpisodeTitle(featured.title) } : null;
}

export default async function HomeSq() {
  const d5 = VENTURES.find((v) => v.name === 'division5');
  const episode = await latestEpisode();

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
            className="max-w-none animate-slide-up text-[clamp(60px,17.5vw,260px)] font-semibold leading-[0.86] tracking-[-0.045em] text-forest"
          >
            Build what
            <br /> lasts.
          </h1>
          <a
            href="#hyrje"
            className="group absolute bottom-[clamp(28px,3vw,40px)] right-[var(--margin)] flex min-h-[47px] items-center gap-3 text-[15px] font-medium text-forest md:gap-4 md:text-[16px]"
          >
            <span className="underline underline-offset-[5px] group-hover:no-underline">Historia pas saj</span>
            <span
              aria-hidden="true"
              className="grid h-[42px] w-[42px] place-items-center rounded-full border border-[#A9BAAF] text-[21px] transition-[transform,color,border-color] duration-[250ms] group-hover:translate-y-1 group-hover:border-forest group-hover:text-ink motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 md:h-[44px] md:w-[44px] md:text-[23px]"
            >
              ↓
            </span>
          </a>
        </div>

        <div id="hyrje" className="wrap grid scroll-mt-20 gap-x-6 gap-y-[clamp(40px,5vw,72px)] pb-[clamp(72px,8vw,120px)] pt-[clamp(24px,3vw,40px)] lg:grid-cols-12">
          <h2
            data-m="lines"
            className="max-w-[24ch] text-[clamp(32px,3.9vw,60px)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink lg:col-span-10"
          >
            Nisa të ndërtoj kompani sepse doja <span className="text-forest">lirinë për ta formësuar vetë të ardhmen time.</span>
          </h2>
          <figure className="m-0 flex min-w-0 flex-col gap-3 lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <div data-m="photo" className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand">
              <Image
                src="/photos/hero-portrait.jpg"
                alt="Engjëll Rraklli duke qeshur në studion e podcastit"
                fill
                quality={85}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 30%' }}
              />
            </div>
            <figcaption className="text-[13px] leading-normal text-warm-muted">Në studion ku regjistroj Scaling the Unscalable.</figcaption>
          </figure>
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:self-end lg:pb-[clamp(40px,5vw,72px)]">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="eyebrow">Engjëll Rraklli</span>
              <span aria-hidden="true" className="h-px w-10 bg-stone" />
              <span className="eyebrow eyebrow-muted">Themelues, sipërmarrës</span>
            </p>
            <p className="text-[clamp(19px,1.5vw,22px)] leading-[1.55] text-ink-2">
              Në moshën {PROOF.foundedAt}-vjeçare themelova <span className="whitespace-nowrap">division5</span> në Tiranë. Ndërtimi i saj
              më mësoi se pavarësia vjen nga krijimi i diçkaje me vlerë reale, nga besimi që fiton te njerëzit dhe nga puna e bërë me
              qëndrueshmëri ndër vite.
            </p>
            <p className="text-[clamp(19px,1.5vw,22px)] leading-[1.55] text-ink-2">
              Dua të ndërtoj biznese që u japin më shumë njerëzve mundësinë ta formësojnë vetë të ardhmen e tyre, këtu në Shqipëri.
            </p>
            <div className="pt-1">
              <a href="#historia" className="btn btn-primary">
                Historia ime ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Companies (8) beside division5's track record (4), as on the English home. */}
      <section id="kompanite" className="sec-paper scroll-mt-20" aria-labelledby="kompanite-title">
        <div className="wrap grid gap-x-6 gap-y-14 pb-std pt-major lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-[clamp(48px,6vw,80px)] lg:col-span-8">
            <div className="flex flex-col gap-6">
              <div>
                <Rule />
                <p className="eyebrow">Kompanitë</p>
                <h2 id="kompanite-title" data-m="lines" className="mt-5 text-[clamp(44px,5.8vw,92px)] font-semibold leading-[0.96] tracking-[-0.035em] text-ink">
                  Kompani të ndryshme. Një bindje e përbashkët.
                </h2>
              </div>
              <p className="max-w-[620px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">
                <strong className="block pb-2 font-semibold text-ink">Ndërtoj kompani që i ndihmojnë bizneset të ndërtojnë atë që zgjat.</strong>
                Përmes <span className="whitespace-nowrap">division5</span>, i ndihmojmë kompanitë të gjejnë njerëzit që u duhen. Përmes
                divisionAI, ndërtojmë sisteme që përmirësojnë mënyrën si punojnë bizneset. Të dyja nisën në Tiranë.
              </p>
            </div>
            {VENTURES.map((v) =>
              v === d5 ? (
                <article key={v.name} className="co-panel grid gap-x-6 gap-y-5 border-t border-ink pt-6 md:grid-cols-8">
                  <div className="flex flex-col gap-2 md:col-span-8">
                    <p className="text-[14px] text-warm-muted">Themeluar më {v.since} · Tiranë</p>
                    <h3 className="co-name text-[clamp(56px,6.6vw,104px)] font-semibold leading-[0.9] tracking-[-0.045em] text-ink">{v.name}</h3>
                  </div>
                  <p className="text-[clamp(26px,2.4vw,34px)] font-semibold leading-[1.1] tracking-[-0.02em] text-forest md:col-span-4">
                    {SQ_VENTURES[v.name]?.line ?? v.line}
                  </p>
                  <div className="flex flex-col gap-4 md:col-span-4">
                    <p className="text-body text-ink-2">{SQ_VENTURES[v.name]?.pitch ?? v.pitch}</p>
                    <a href={v.url} target="_blank" rel="noopener noreferrer" className="link-rule self-start text-[15px]">
                      Vizito {v.name} ↗
                    </a>
                  </div>
                </article>
              ) : (
                <article
                  key={v.name}
                  className="co-panel sec-forest grid gap-x-6 gap-y-5 rounded-card p-[clamp(24px,3.4vw,48px)] md:ml-[clamp(0px,8vw,120px)] md:grid-cols-8"
                >
                  <div className="flex flex-col gap-2 md:col-span-8">
                    <p className="text-[14px] text-forest-mint">Themeluar më {v.since} · Tiranë</p>
                    <h3 className="co-name text-[clamp(56px,6.6vw,104px)] font-semibold leading-[0.9] tracking-[-0.045em] text-white">{v.name}</h3>
                  </div>
                  <p className="text-[clamp(26px,2.4vw,34px)] font-semibold leading-[1.1] tracking-[-0.02em] text-white md:col-span-4">
                    {SQ_VENTURES[v.name]?.line ?? v.line}
                  </p>
                  <div className="flex flex-col gap-4 md:col-span-4">
                    <p className="text-body text-forest-mint">{SQ_VENTURES[v.name]?.pitch ?? v.pitch}</p>
                    <a href={v.url} target="_blank" rel="noopener noreferrer" className="link-rule self-start text-[15px] !text-paper">
                      Vizito {v.name} ↗
                    </a>
                  </div>
                </article>
              ),
            )}
          </div>

          <aside className="min-w-0 lg:col-span-4" aria-labelledby="rezultatet-title">
            <div className="flex flex-col gap-8 rounded-card bg-sand p-[clamp(24px,2.8vw,40px)] lg:sticky lg:top-[112px]">
              <h2 id="rezultatet-title" className="eyebrow eyebrow-muted">
                Rezultatet e <span className="normal-case tracking-normal">division5</span>
              </h2>
              <div className="flex flex-col gap-4">
                <Num className="text-[clamp(120px,12vw,200px)] leading-[0.78] !text-forest">{yearsInBusiness()}</Num>
                <p className="text-[clamp(24px,2.2vw,30px)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">Vite në treg.</p>
                <p className="text-[15px] leading-[1.55] text-warm-muted">
                  Themeluar në Tiranë në {PROOF.founded}. Klienti me të cilin punojmë më gjatë është me ne prej një dekade.
                </p>
              </div>
              <dl className="flex flex-col">
                {[
                  { n: PROOF.employedAlongTheWay, t: `Njerëz të punësuar që nga themelimi; mbi ${PROOF.peopleToday.replace('+', '')} sot.` },
                  { n: PROOF.clients, t: `Klientë me të cilët kemi punuar që nga viti ${PROOF.founded}.` },
                  { n: PROOF.networkSq, t: 'Profesionistë në rrjetin tonë në Ballkan.' },
                ].map((r) => (
                  <div key={r.t} className="flex items-center gap-5 border-t border-stone py-5">
                    <dt className="w-[46%] shrink-0">
                      <Num className="text-[clamp(44px,4vw,60px)] leading-[0.85] !text-forest">{r.n}</Num>
                    </dt>
                    <dd className="text-[15px] leading-[1.45] text-ink-2">{r.t}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        <div className="wrap pb-major">
          <ClientCarousel
            className="border-t border-stone pt-8"
            label={<>Ndër klientët · <span className="normal-case tracking-normal">division5</span></>}
          />
        </div>
      </section>

      {/* The story in rings, as on the English home: pick a year, see the trunk as it was. */}
      <RingPicker
        id="historia"
        label="Historia ime, vit pas viti"
        title="Çdo vit ka historinë e vet."
        intro={`Çdo unazë shënon një vit që nga ${SQ_RING_MILESTONES[0].year}. Çdo vit u desh të fitohej: nisa të provoja ide biznesi në moshën ${PROOF.startedAt}-vjeçare dhe mësova si ta mbaj një kompani në këmbë duke bërë punë për të cilën njerëzit paguanin.`}
        milestones={SQ_RING_MILESTONES}
        link={{ href: '/about', label: 'Lexo historinë e plotë (në anglisht) →' }}
        pickLabel="Zgjidh një vit"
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
          <div className="relative z-10 flex min-w-0 flex-col gap-6 bg-paper lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mt-[clamp(220px,24vw,360px)] lg:self-start lg:rounded-tr-card lg:pr-[clamp(32px,4vw,64px)] lg:pt-[clamp(32px,3.6vw,56px)]">
            <div>
              <Rule />
              <p className="eyebrow">Pse Shqipëria</p>
            </div>
            <h2 id="pse-title" data-m="lines" className="text-[clamp(44px,5.4vw,84px)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
              Karriera nuk duhet të nënkuptojë largimin nga vendi.
            </h2>
            <p className="max-w-[560px] text-[clamp(18px,1.5vw,21px)] leading-[1.55] text-ink-2">
              Doja lirinë për ta formësuar vetë të ardhmen time. Sot, dua që brezi i ardhshëm në Shqipëri të ketë të njëjtën liri:
              të ndërtojë karriera të nivelit botëror pa qenë nevoja të largohet. Ndërtimi i kompanive dhe mbështetja e themeluesve
              është mënyra ime për ta bërë këtë të mundur.
            </p>
            <p className="max-w-[560px] text-[clamp(18px,1.5vw,21px)] font-medium leading-[1.45] text-forest">
              Besoj se suksesi duhet të fitohet me punë dhe me vlerën që krijon, jo të varet nga lidhjet që ke.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <Arrow href="/sq/investim">Si investoj →</Arrow>
              <Arrow href="/building-in-albania" en>
                Building in Albania (në anglisht) →
              </Arrow>
            </div>
          </div>
        </div>
      </section>

      {/* Principles: the 2x2 editorial grid from Story. */}
      <section id="parimet" className="sec-paper scroll-mt-20" aria-labelledby="parimet-title">
        <div className="wrap flex flex-col gap-12 py-major">
          <Head id="parimet" label="Çfarë besoj" title="Mënyra si ndërtoj ka rëndësi." rule />
          <ol className="grid gap-x-6 gap-y-10 md:grid-cols-2">
            {SQ_VALUES.map((v, i) => (
              <li key={v.name} className="flex flex-col gap-4 border-t border-ink pb-6 pt-6 md:pr-10">
                <Num className="text-[clamp(64px,6vw,96px)] leading-[0.8] !text-forest">{String(i + 1).padStart(2, '0')}</Num>
                <h3 className="text-[clamp(28px,2.8vw,40px)] font-semibold leading-[1.05] tracking-[-0.025em]">{v.name}</h3>
                <p className="max-w-[36em] text-body text-ink-2">{v.description}</p>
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
              <h2 id="shkrime-title" data-m="lines" className="mt-5 text-[clamp(44px,5.4vw,84px)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
                Mësime që i kam paguar shtrenjtë.
              </h2>
            </div>
            <p className="max-w-[440px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">
              Nga përvoja ime në ndërtimin e bizneseve të shërbimeve dhe drejtimin e ekipeve: çfarë funksionoi, çfarë jo dhe çfarë do
              të bëja ndryshe.
            </p>
            <Arrow href="/journal" en>
              Të gjitha shkrimet, në anglisht →
            </Arrow>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow eyebrow-muted pb-4">Në shqip</p>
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

      {/* Podcast: the studio photo (7) with the show's panel laid over its right edge. */}
      <section id="podcast" className="sec-paper" aria-labelledby="podcast-title">
        <div className="wrap grid items-center gap-y-0 pb-major lg:grid-cols-12">
          <div data-m="photo" className="relative aspect-[4/3] overflow-hidden rounded-card bg-sand lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <Image
              src="/photos/studio-profile.jpg"
              alt="Engjëll Rraklli para mikrofonit në studion e podcastit"
              fill
              quality={85}
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-cover"
              style={{ objectPosition: '40% 40%' }}
            />
          </div>
          <div className="relative z-10 -mt-10 mx-4 flex flex-col gap-6 rounded-card bg-sand p-[clamp(28px,3.4vw,52px)] sm:mx-8 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0">
            <div>
              <Rule />
              <p className="eyebrow">Podcasti</p>
            </div>
            <h2 id="podcast-title" data-m="lines" lang="en" className="text-[clamp(40px,4.4vw,68px)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
              Scaling the Unscalable.
            </h2>
            <p className="text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">
              Biseda me themelues dhe CTO të kompanive evropiane të shërbimeve për mënyrën si rriten realisht: produktizimi, AI,
              automatizimi dhe ekipet që nuk varen nga një person i vetëm. Në anglisht.
            </p>
            {episode && (
              <p className="text-[16px] text-ink">
                E fundit:{' '}
                <a
                  href={`https://www.youtube.com/watch?v=${episode.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  lang="en"
                  className="underline underline-offset-4 hover:text-forest"
                >
                  {episode.title}
                  {episode.guest ? `, me ${episode.guest}` : ''} ↗
                </a>
              </p>
            )}
            <Arrow href="/podcast" en>
              Të gjitha episodet →
            </Arrow>
          </div>
        </div>
      </section>

      {/* For Albanian media and podcasts, the same bios as the press kit. */}
      <Section id="biografi" label="Për mediat dhe podcastet" title="Biografi për përdorim në media." afterBand>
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

      {/* Work with me: the question and the resources (5) beside four big lines (7), as on the English home. */}
      <section id="puno" className="sec-paper scroll-mt-20" aria-labelledby="puno-title">
        <div className="wrap grid gap-x-6 gap-y-14 border-t border-ink pb-major pt-std lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-8 lg:col-span-5">
            <div>
              <Rule />
              <p className="eyebrow">Puno me mua</p>
              <h2 id="puno-title" data-m="lines" className="mt-5 text-[clamp(52px,6.4vw,104px)] font-semibold leading-[0.94] tracking-[-0.04em] text-ink">
                Çfarë po ndërton?
              </h2>
            </div>
            <p className="max-w-[420px] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-ink-2">
              Ka katër mënyra si mund të ndihmoj, në varësi të asaj që po ndërton. Nëse asnjëra nuk të përshtatet, më shkruaj direkt.
            </p>
            <a href="mailto:info@engjellrraklli.com" className="link-rule self-start">
              info@engjellrraklli.com ↗
            </a>
            <div className="mt-4 flex max-w-[440px] flex-col rounded-card bg-sand px-6 pb-2 pt-6">
              <p className="eyebrow eyebrow-muted pb-3">Burime për themeluesit</p>
              {BURIME.map((r) => (
                <Link key={r.href} href={r.href} hrefLang={r.en ? 'en' : undefined} className="group flex items-start justify-between gap-4 border-t border-stone py-4">
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[17px] font-medium leading-[1.3] text-ink transition-colors group-hover:text-forest">{r.title}</span>
                    <span className="text-[14px] text-warm-muted">{r.line}</span>
                  </span>
                  <span aria-hidden="true" className="text-[18px] text-ink transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <nav aria-label="Mënyrat për të punuar me mua" className="min-w-0 lg:col-span-7">
            <ol className="border-b border-ink">
              {MENYRAT.map((o) => {
                const en = !o.href.startsWith('/sq');
                return (
                  <li key={o.href} className="border-t border-ink">
                    <Link href={o.href} className="way-row flex items-center gap-5 py-7 pl-1 pr-2" hrefLang={en ? 'en' : undefined}>
                      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                        <span className="text-[clamp(26px,2.9vw,42px)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">{o.title}</span>
                        <span className="way-line text-[15px] text-warm-muted">
                          {o.who} · {o.line}
                          {en ? ' (në anglisht)' : ''}
                        </span>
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
