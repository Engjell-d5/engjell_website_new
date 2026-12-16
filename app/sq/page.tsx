import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import StructuredData, { Breadcrumbs } from '@/components/StructuredData';
import CopyButton from '@/components/site/CopyButton';
import { Num } from '@/components/site/Blocks';
import { Head, Rule, Section } from '@/components/site/Frame';
import Motion from '@/components/site/Motion';
import RingPicker from '@/components/site/RingPicker';
import WhyBand from '@/components/site/WhyBand';
import { wordCount } from '@/lib/bio';
import { createMetadata } from '@/lib/metadata';
import { PERSON } from '@/lib/person';
import { PROOF } from '@/lib/proof';
import { VENTURES } from '@/lib/ventures';
import { SQ_BIOS, SQ_ESSAYS, SQ_INTRO_LINE, SQ_RING_MILESTONES, SQ_VALUES, SQ_VENTURES } from '@/lib/sq';

/*
 * The Albanian home (Edition 05 of the layout and copy master, 16 Dec 2026):
 * the English signature line, then the same story and moves as the English
 * home in Albanian: companies before the evidence, the growing rings. Links
 * to English pages say so; /sq/investim and /sq/pyetje-per-themeluesit are
 * the Albanian pages that exist. See lib/sq.ts for why /sq exists at all.
 */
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
  title: 'Engjëll Rraklli (Engjell Rraklli), sipërmarrës dhe investitor',
  description:
    'Engjëll Rraklli, sipërmarrës dhe investitor nga Tirana, themelues i division5 dhe divisionAI, ndihmon kompani të gjejnë njerëzit që u duhen dhe të ndërtojnë sisteme biznesi me AI.',
  path: '/sq',
  locale: 'sq_AL',
  languages: { en: '/', sq: '/sq' },
});

// The four ways to work with me, as on the English home. Three open the
// English /work page; backing has its Albanian page.
const MENYRAT = [
  { n: '01', title: 'Ndërto ekipin tënd me division5', line: 'Për themelues, CTO dhe drejtues që punësojnë', href: '/work#team' },
  { n: '02', title: 'Integro AI-në në proceset e biznesit tënd me divisionAI', line: 'Për themelues dhe drejtues operacionesh', href: '/work#ai' },
  { n: '03', title: 'Më fto të flas', line: 'Për organizatorë eventesh dhe podcastesh', href: '/work#speaking' },
  { n: '04', title: 'Merr mbështetje për sipërmarrjen tënde', line: 'Për themelues në Shqipëri dhe Kosovë', href: '/sq/investim' },
];

function Arrow({ children, href, en = false }: { children: React.ReactNode; href: string; en?: boolean }) {
  return (
    <Link href={href} className="link-rule text-[15px]" hrefLang={en ? 'en' : undefined}>
      {children}
    </Link>
  );
}

export default function HomeSq() {
  const d5 = VENTURES.find((v) => v.name === 'division5');
  return (
    <main id="main-content" lang="sq">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Shqip', url: '/sq' }]} />
      <StructuredData type="ProfilePage" data={profilePageData} />

      {/* The signature line stays in English; everything under it is Albanian. */}
      <section className="sec-paper" aria-labelledby="hero-title">
        <div className="wrap pb-[clamp(32px,4vw,56px)] pt-[clamp(40px,7vw,104px)]">
          <h1
            id="hero-title"
            lang="en"
            className="animate-slide-up text-[clamp(64px,13vw,200px)] font-semibold leading-[0.9] tracking-[-0.03em] text-forest"
          >
            Build what lasts.
          </h1>
        </div>
      </section>

      {/* The photo (7) beside the Albanian introduction (5), as on the English home. */}
      <section id="hyrje" className="sec-paper scroll-mt-20" aria-label="Hyrje">
        <div className="wrap grid items-end gap-x-6 gap-y-10 pb-std lg:grid-cols-12">
          <figure className="m-0 flex min-w-0 flex-col gap-3.5 lg:col-span-7">
            <div data-m="photo" className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand sm:aspect-[6/5]">
              <Image
                src="/photos/studio-smile.jpg"
                alt="Engjëll Rraklli në studion e podcastit"
                fill
                quality={85}
                priority
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-cover"
                style={{ objectPosition: '50% 30%' }}
              />
            </div>
          </figure>
          <div className="flex min-w-0 flex-col gap-6 pb-9 lg:col-span-5 lg:pl-6">
            <p className="text-[17px] font-semibold text-forest">Engjëll Rraklli, sipërmarrës dhe ndërtues biznesesh.</p>
            <p className="text-[clamp(22px,2vw,28px)] font-medium leading-[1.35] tracking-[-0.015em] text-ink">
              {SQ_INTRO_LINE}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a href="#historia" className="btn btn-primary">
                Lexo historinë time
              </a>
              <a href="#puno" className="link-rule">
                Puno me mua →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Companies first (Edition 05), as on the English home: oversized names, light and stone panels. */}
      <section id="kompanite" className="sec-paper scroll-mt-20" aria-labelledby="kompanite-title">
        <div className="wrap flex flex-col gap-[clamp(40px,5vw,64px)] py-major">
          <div className="grid gap-x-6 gap-y-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Rule />
              <p className="eyebrow">Çfarë kam ndërtuar</p>
              <h2 id="kompanite-title" data-m="lines" className="mt-5 text-[clamp(44px,6.4vw,96px)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
                Dy kompani. Një bindje e përbashkët.
              </h2>
            </div>
            <p className="max-w-[440px] self-end text-[19px] leading-[1.5] text-ink-2 lg:col-span-4">
              Të dyja nisën në Tiranë dhe punojnë për tregjet ndërkombëtare. Me shërbime të ndryshme, ndajmë të njëjtin
              angazhim: t’i ndihmojmë klientët të zhvillojnë aftësi që mund t’i përmirësojnë vazhdimisht.
            </p>
          </div>
          <ul className="grid gap-6 md:grid-cols-2">
            {VENTURES.map((v) => (
              <li
                key={v.name}
                className={`co-panel flex flex-col justify-between gap-14 overflow-hidden rounded-card p-[clamp(24px,3.4vw,48px)] ${
                  v === d5 ? 'border border-stone bg-card' : 'bg-sand'
                }`}
              >
                <div className="flex flex-col gap-6">
                  <h3 className="co-name text-[clamp(56px,7.2vw,116px)] font-semibold leading-[0.9] tracking-[-0.045em] text-ink">{v.name}</h3>
                  <p className="text-[clamp(24px,2.3vw,32px)] font-semibold leading-[1.15] tracking-[-0.02em] text-forest">
                    {SQ_VENTURES[v.name]?.line ?? v.line}
                  </p>
                  <p className="max-w-[520px] text-body text-ink-2">{SQ_VENTURES[v.name]?.pitch ?? v.pitch}</p>
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="link-rule self-start text-[15px]">
                    Vizito {v.name} ↗
                  </a>
                </div>
                <p className="flex items-baseline gap-3 border-t border-stone pt-5">
                  <Num className="text-[52px] leading-none !text-forest">{v.since}</Num>
                  <span className="text-[13px] text-warm-muted">Themelimi{v === d5 ? ' · Tiranë' : ''}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Track record: the same ledger as the English home, all division5's. */}
      <section aria-labelledby="rezultatet-title" className="sec-sand overflow-hidden">
        <div className="wrap flex flex-col gap-10 py-major">
          <h2 id="rezultatet-title" className="eyebrow">
            Rezultatet e <span className="normal-case tracking-normal">division5</span>
          </h2>
          <dl className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {[
              { n: PROOF.employedAlongTheWay, t: `Njerëz të punësuar që nga themelimi; mbi ${PROOF.peopleToday.replace('+', '')} sot.` },
              { n: PROOF.networkSq, t: 'Profesionistë në rrjetin tonë në Ballkan.' },
            ].map((r) => (
              <div key={r.t} className="flex min-w-0 flex-col gap-4 border-t border-ink pt-6">
                <dt>
                  <Num className="text-[clamp(120px,17vw,260px)] leading-[0.82] !text-forest">
                    {r.n}
                  </Num>
                </dt>
                <dd className="max-w-[440px] text-[19px] leading-[1.45] text-ink">{r.t}</dd>
              </div>
            ))}
          </dl>
          <dl className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {[
              { n: PROOF.clients, t: `Klientë të shërbyer që nga viti ${PROOF.founded}.` },
              { n: String(PROOF.founded), t: 'Viti i themelimit.' },
              { n: `Që nga ${PROOF.longestClientSince}`, t: 'Bashkëpunimi ynë më i gjatë me një klient.' },
            ].map((r) => (
              <div key={r.t} className="flex min-w-0 flex-col gap-3 border-t border-ink pt-5">
                <dt>
                  <Num className="text-[clamp(56px,6vw,92px)] leading-[0.88]">
                    {r.n}
                  </Num>
                </dt>
                <dd className="text-[16px] leading-[1.5] text-ink-2">{r.t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The journey in rings, as on the English home: pick a year, see the trunk as it was. */}
      <RingPicker
        id="historia"
        label="Historia"
        title="Një unazë në çdo hap."
        intro="Në moshën 21-vjeçare nisa të provoja ide biznesi. Në moshën 23-vjeçare themelova division5 në Tiranë, fillimisht si studio lojërash. Kur mbaruan paratë, nisëm të ofronim shërbime zhvillimi softueri. Brenda dy vitesh kompania u bë fitimprurëse. Me kalimin e kohës kaluam te shtimi i stafit, dhe sot division5 është një rrjet talentesh në Ballkan. Në vitin 2025 themelova divisionAI për të ndërtuar sisteme rreth mënyrës se si punojmë."
        milestones={SQ_RING_MILESTONES}
        link={{ href: '/about', label: 'Lexo historinë e plotë (në anglisht) →' }}
        pickLabel="Zgjidh një vit"
        ringsLabel={`Unaza rritjeje, një për çdo vit që nga ${SQ_RING_MILESTONES[0].year}. Unaza e vitit ${PROOF.founded}, kur u themelua division5, është me portokalli.`}
      />

      <WhyBand
        label="Pse ndërtoj në Shqipëri"
        title="Karriera nuk duhet të nënkuptojë largimin nga vendi."
        body="Një inxhinier i ri këtu nuk duhet të zgjedhë mes karrierës që dëshiron dhe vendit nga vjen. Dua të ndërtojmë kompani që plotësojnë standardet ndërkombëtare, në mënyrë që më shumë njerëz të kenë mundësi të ndërtojnë të ardhmen e tyre këtu."
        line="Shumë njerëz këtu besojnë se suksesi të jepet, përmes lidhjeve të duhura. Gjithçka që ndërtoj synon të tregojë se ai mund të fitohet."
      />

      {/* Principles: the 2x2 editorial grid from Story. */}
      <section id="parimet" className="sec-paper scroll-mt-20" aria-labelledby="parimet-title">
        <div className="wrap flex flex-col gap-12 py-major">
          <Head id="parimet" label="Çfarë besoj" title="Parimet që më udhëheqin." rule />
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

      <section id="shkrime" className="sec-paper scroll-mt-20" aria-labelledby="shkrime-title">
        <div className="wrap flex flex-col gap-8 pb-std">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t border-ink pt-10">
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

      {/* Founder resources: the stone callout, as on the English home. */}
      <section id="themeluesit" className="sec-sand" aria-labelledby="themeluesit-title">
        <div className="wrap grid gap-x-6 gap-y-8 py-std lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="eyebrow">Për themeluesit</p>
            <h2 id="themeluesit-title" className="h-section">
              Ndihmë praktike për të ndërtuar një biznes.
            </h2>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-6 lg:pt-10">
            <Arrow href="/building-in-albania" en>
              Lexo udhëzuesin për të ndërtuar një kompani fitimprurëse në Shqipëri (në anglisht) →
            </Arrow>
            <Arrow href="/sq/pyetje-per-themeluesit">Përgjigju 23 pyetjeve për themeluesit →</Arrow>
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

      {/* The four ways to work together, as on the English home, then the address. */}
      <section id="puno" className="sec-paper scroll-mt-20" aria-labelledby="puno-title">
        <div className="wrap flex flex-col gap-10 py-major">
          <div>
            <Rule />
            <p className="eyebrow">Puno me mua</p>
            <h2 id="puno-title" data-m="lines" className="mt-5 text-[clamp(44px,6.4vw,96px)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
              Katër mënyra për të punuar bashkë.
            </h2>
          </div>
          <nav aria-label="Mënyrat për të punuar me mua">
            <ol className="border-b border-ink">
              {MENYRAT.map((o) => {
                const en = !o.href.startsWith('/sq');
                return (
                  <li key={o.href} className="border-t border-ink">
                    <Link href={o.href} className="way-row flex items-center gap-5 py-6 pr-2" hrefLang={en ? 'en' : undefined}>
                      <Num className="way-n w-[64px] shrink-0 text-[clamp(40px,4vw,56px)] !text-forest">{o.n}</Num>
                      <span className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="text-[clamp(22px,2.3vw,30px)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">{o.title}</span>
                        <span className="way-line text-[15px] text-warm-muted">
                          {o.line}
                          {en ? ' (në anglisht)' : ''}
                        </span>
                      </span>
                      <span aria-hidden="true" className="way-arrow text-[28px] text-ink">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="text-body text-ink-2">Për diçka tjetër, më shkruaj.</p>
            <a href="mailto:info@engjellrraklli.com" className="btn btn-primary">
              info@engjellrraklli.com
            </a>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
