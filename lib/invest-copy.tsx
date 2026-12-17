import type { ReactNode } from 'react';
import Link from 'next/link';
import { FIRST_BATCH_DEADLINE, FIRST_BATCH_DEADLINE_SQ, INVEST_PATHS, type InvestLocale } from '@/lib/invest';
import { yearsInBusinessWord, yearsInBusinessWordSq } from '@/lib/site';

/**
 * Copy for the investment page, EN (/invest) and SQ (/sq/investim). The
 * layout is components/InvestPage.tsx; both languages share it so a change to
 * the page cannot land in one and not the other.
 *
 * Rules carried over from the English page, keep them in both languages:
 * - No terms (cheque size, stake, structure) until they are real.
 * - The call as published (Business Mag, 11 Dec 2026): division5 backs three
 *   companies in 2027; early-stage founders and businesses outside the three
 *   categories may apply; support is office space, marketing and sales,
 *   mentoring and financing. Paying customers abroad are a strong signal,
 *   not a condition.
 * - The Albanian is written as Albanian, not translated word for word, and
 *   addresses the reader as "ju" like the other /sq pages. "Angel" stays as
 *   the loan word, as on /sq/pyetje-per-themeluesit. In Albanian prose his
 *   name is spelled Engjëll.
 * - Links to pages that exist only in English say so in Albanian.
 *
 * The English was rewritten 2026-12-14 to sound like his LinkedIn posts, and
 * both languages were brought in line with the layout and copy master on
 * 16 Dec 2026: "plans to back", no question count, no response time.
 */

const strong = (t: ReactNode) => <strong className="text-[var(--ink)]">{t}</strong>;
const enOnly = <span className="text-[var(--muted)]"> (në anglisht)</span>;

export interface InvestCopy {
  metaTitle: string;
  metaDescription: string;
  crumbs: { name: string; url: string }[];
  heroLabel: string;
  heroTitle: ReactNode;
  /** The short line under the H1 (Edition 06 master, 17 Dec 2026). */
  heroSub: string;
  /** [0] beside the H1; the rest under the big 2027. */
  heroLede: ReactNode[];
  applyCta: string;
  whatCta: string;
  heroImageAlt: string;
  whatLabel: string;
  whatTitle: string;
  categories: { title: string; body: string }[];
  categoriesNote: string;
  whereLabel: string;
  whereTitle: ReactNode;
  whereImageAlt: string;
  whereBody: ReactNode[];
  /** The label over the big 2027 in the opening (Open Spread layout, 16 Dec 2026). */
  planLabel: string;
  /** His line from the Work with me draft, set on pine beside the jury photo. */
  quote: string;
  quoteBy: string;
  juryAlt: string;
  juryCaption: string;
  /** Why he invests: the personal reason (brand review, 16 Dec 2026). */
  whyLabel: string;
  whyTitle: string;
  whyBody: ReactNode[];
  lookLabel: string;
  lookTitle: string;
  lookingFor: string[];
  lookCta: string;
  lookNote: string;
  bringsLabel: string;
  bringsTitle: string;
  bringsIntro: ReactNode;
  bringsImageAlt: string;
  brings: { title: string; body: string }[];
  playbook: ReactNode;
  notForLabel: string;
  notForTitle: string;
  notForIntro: string;
  notFor: string[];
  applyLabel: string;
  applyTitle: string;
  applyBody: ReactNode[];
}

export const INVEST_COPY: Record<InvestLocale, InvestCopy> = {
  en: {
    metaTitle: 'Angel Investing in Albania and Kosovo',
    // Under 160 characters so Google shows the whole sentence.
    metaDescription:
      'Backing and active support for B2B founders in Albania and Kosovo building for markets abroad. Apply for the 2027 programme.',
    crumbs: [
      { name: 'Home', url: '/' },
      { name: 'Invest', url: INVEST_PATHS.en },
    ],
    heroLabel: 'Investing · Albania and Kosovo',
    // No angel pun (his call, 15 Dec 2026). The meta title keeps "Angel
    // Investing" because that is what founders search for.
    heroTitle: 'Backing founders in Albania and Kosovo.',
    heroSub: 'Build here. Sell abroad.',
    heroLede: [
      <>
        In 2027, division5 plans to back {strong('three B2B companies')} building from Albania and Kosovo for
        international markets. Alongside capital, I bring experience, infrastructure, introductions and the lessons
        I’ve learned from {yearsInBusinessWord().toLowerCase()} years of building businesses here.
      </>,
      <>Early-stage founders are welcome to apply.</>,
      <>{strong(`First application round closes on ${FIRST_BATCH_DEADLINE}.`)}</>,
    ],
    applyCta: 'Apply for the first round',
    whatCta: 'What I invest in',
    heroImageAlt: 'Engjell Rraklli listening during a conversation at KosICT in Prishtina',
    whatLabel: 'What I invest in',
    whatTitle: 'Three kinds of business',
    categories: [
      {
        title: 'B2B productized digital services',
        body: 'A service sold like a product: defined scope, defined price and a repeatable way to deliver it. If serving the second client takes less work than serving the first, you’re moving in the right direction. If every project starts from a blank page, that’s where I’d start.',
      },
      {
        title: 'Services as software',
        body: 'Work that used to be sold by the hour, now delivered mostly by software. Software and AI handle repeatable work, with people retaining judgment. The customer pays for the result instead of a team, and serving additional customers becomes less resource-intensive. If you’re partway there, I’d like to hear from you.',
      },
      {
        title: 'High-ticket B2B products',
        body: 'A product sold to other businesses at a price high enough to need a real sales conversation. Higher-value products can support a sustainable business without mass-market adoption. You need customers who are genuinely better off because of you.',
      },
    ],
    categoriesNote:
      'This is where I can help the most, but it’s not a closed list. If your business is something else and you think it fits, apply anyway.',
    whereLabel: 'Where',
    whereTitle: 'Built here, sold abroad.',
    whereImageAlt: 'Developers in the audience at the Albanian Developers Conference 2023',
    whereBody: [
      <>
        The company and the team are in Albania or Kosovo. The market is abroad. I want to back businesses
        built to sell in {strong('Europe, the US and beyond')}, whether they’ve already started or it’s still
        the plan.
      </>,
      <>
        Customers already paying abroad count in your favour. Winning that first customer can be difficult, but
        it’s not a requirement. If you’re early and the plan makes sense, let’s talk. Getting from the first
        customer abroad to the tenth is where I can help.
      </>,
      <>
        I want people in Albania and Kosovo to have more choices about where they build their future. Backing
        founders who build enduring businesses here is another way I can contribute to that.
      </>,
    ],
    planLabel: 'The 2027 call',
    quote: 'I know how hard it is to build a company from Albania and find customers abroad. I’ve spent more than a decade doing it.',
    quoteBy: 'Engjell Rraklli',
    juryAlt: 'Engjell Rraklli seated with fellow jury members at Albanian Skills',
    juryCaption: 'On the jury, Albanian Skills, 2024.',
    whyLabel: 'Why I invest',
    whyTitle: 'Backing founders who build for the long term.',
    whyBody: [
      <>
        I know how much there is to figure out when you start a business. I want to work with founders who care
        about what they build and how they build it: businesses that solve real problems, earn customers’ trust and
        create opportunities for people here.
      </>,
      <>
        I’m not a fund. I invest directly or through my companies,{' '}
        <Link href="/ventures" className="text-link">
          division5 and divisionAI
        </Link>
        , depending on what the business needs.
      </>,
    ],
    lookLabel: 'What I look for',
    lookTitle: 'Five things that count in your favour',
    lookingFor: [
      'Revenue, however small, or a buyer who has said yes. Early stage is fine, as long as someone has shown they’ll pay',
      'Work you deliver the same way every time, or a clear plan to get there. Selling the same thing twice is worth more to me than one custom project',
      'A founder who knows exactly what the business is stuck on',
      'A market beyond Albania and Kosovo. Customers already paying in Europe or the US count, and a realistic plan to reach them counts too',
      'A founder who treats people fairly, takes responsibility and is honest about what isn’t working',
    ],
    lookCta: 'That’s my business. Apply',
    lookNote: `These are considerations, not automatic exclusions. The first round closes ${FIRST_BATCH_DEADLINE}.`,
    bringsLabel: 'What I bring besides money',
    bringsTitle: 'Six things that come with the money',
    bringsIntro: (
      <>
        I founded{' '}
        <Link href="/ventures" className="text-link">
          division5
        </Link>{' '}
        in 2015. Since then I’ve spent most of my time turning a service business into one that doesn’t depend on
        me remembering everything. You get that experience along with the money.
      </>
    ),
    bringsImageAlt: 'Engjell Rraklli recording an episode of Scaling the Unscalable',
    // The non-cash half of the offer, listed rather than buried in prose: for
    // most founders reading this it is the more valuable half.
    brings: [
      {
        title: 'Office space and infrastructure',
        body: 'Access to office space and infrastructure where it makes sense for your team.',
      },
      {
        title: 'Customers and the network around them',
        body: 'Introductions to the companies we already work with through division5 and divisionAI, and to the people around them. Where there is a genuine fit, I can make introductions to people who can help move things forward.',
      },
      {
        title: 'Marketing and sales',
        body: 'Building a productized service is rarely the hard part. The hard part is getting in front of buyers again and again, without the founder closing every deal. It’s a challenge I’ve spent years working on, and one where I can help.',
      },
      {
        title: 'Mentoring on strategy and running the company',
        body: 'Time with me on the big decisions: what to sell, to whom, at what price, and how to run the company so it doesn’t depend on you remembering everything.',
      },
      {
        title: 'Streamlining how you deliver',
        body: 'Turning work you redo for every client into something that runs the same way every time. That’s what makes a service business worth owning, and you need it before you can automate anything.',
      },
      {
        title: 'Automating what’s left',
        // "A poor job faster" is his own line, from a Threads post.
        body: 'Once delivery is consistent, you can automate it. That’s what divisionAI does: bringing your data, tools and workflows together in a system you own, with AI built in. The order matters. If you did a poor job by hand, automation just lets you do a poor job faster.',
      },
    ],
    playbook: (
      <>
        Want to see how I think before you apply? The{' '}
        <Link href="/playbook" className="text-link">
          playbook
        </Link>{' '}
        is free, and it covers the same approach.
      </>
    ),
    notForLabel: 'Where I’m least useful',
    notForTitle: 'Four cases where I can’t help much',
    notForIntro:
      'The call is open, so none of these rules you out. But I’d rather tell you now than after you’ve spent time on an application.',
    notFor: [
      'Consumer apps. I don’t know that market well enough to help',
      'Agencies that only bill by the hour, without a repeatable offer. I’m most useful when there’s an opportunity to make delivery repeatable',
      'Businesses focused entirely on their local market. They can be excellent businesses, but helping companies sell abroad is where my experience is most relevant',
      'Founders looking exclusively for capital rather than an active partnership',
    ],
    applyLabel: 'Apply',
    applyTitle: 'Tell me about your business.',
    applyBody: [
      <>
        {strong(`The first application round closes on ${FIRST_BATCH_DEADLINE}.`)} Applications after that date will
        be considered for the next round.
      </>,
      <>I read applications myself. I’ll be in touch if I see a fit.</>,
      <>
        Want to go deeper first? The{' '}
        <Link href="/founder-questions" className="text-link">
          23 founder questions
        </Link>{' '}
        are the ones I ask every founder before we work together. Answer them for yourself, and send them to me if
        you want my opinion.
      </>,
    ],
  },

  sq: {
    metaTitle: 'Investime në sipërmarrje në Shqipëri dhe Kosovë',
    metaDescription:
      'Investim dhe mbështetje për themeluesit e bizneseve B2B në Shqipëri dhe Kosovë që synojnë tregjet ndërkombëtare.',
    crumbs: [
      { name: 'Home', url: '/' },
      { name: 'Shqip', url: '/sq' },
      { name: 'Investim', url: INVEST_PATHS.sq },
    ],
    heroLabel: 'Investime · Shqipëri dhe Kosovë',
    // The old headline ("Engjëll, edhe si investitor.") leaned on the same
    // angel pun, which he ruled out on 15 Dec 2026.
    heroTitle: 'Mbështetje për themeluesit në Shqipëri dhe Kosovë.',
    heroSub: 'Ndërto këtu. Shit jashtë.',
    heroLede: [
      <>
        Në vitin 2027, division5 synon të mbështesë {strong('tri kompani B2B')} që ndërtohen në Shqipëri dhe Kosovë
        për tregjet ndërkombëtare. Përveç kapitalit, sjell përvojë, infrastrukturë, njohje dhe mësimet e marra gjatë{' '}
        {yearsInBusinessWordSq().toLowerCase()} viteve të ndërtimit të bizneseve këtu.
      </>,
      <>Edhe themeluesit në fillimet e tyre janë të mirëpritur të aplikojnë.</>,
      <>{strong(`Raundi i parë i aplikimeve mbyllet më ${FIRST_BATCH_DEADLINE_SQ}.`)}</>,
    ],
    applyCta: 'Apliko për raundin e parë',
    whatCta: 'Ku investoj',
    heroImageAlt: 'Engjëll Rraklli duke dëgjuar gjatë një bisede në KosICT, Prishtinë',
    whatLabel: 'Ku investoj',
    whatTitle: 'Tri lloje biznesesh',
    categories: [
      {
        title: 'Shërbime digjitale B2B të standardizuara',
        body: 'Një shërbim që shitet si produkt: me fushë pune dhe çmim të përcaktuar, që ofrohet në mënyrë të përsëritshme. Nëse klienti i dytë kërkon shumë më pak punë se i pari, jeni në rrugën e duhur. Nëse çdo projekt nis nga e para, aty do të filloja.',
      },
      {
        title: 'Shërbime si softuer',
        body: 'Punë që dikur shitej me orë dhe tani kryhet kryesisht nga softueri. AI kryen punën, ndërsa njerëzit mbajnë përgjegjësinë për vendimet. Klienti paguan për rezultatin dhe kostoja e shërbimit për klientët e radhës ulet. Nëse jeni duke bërë këtë kalim, do të doja të dëgjoja nga ju.',
      },
      {
        title: 'Produkte B2B me vlerë të lartë',
        body: 'Një produkt që u shitet bizneseve të tjera me një çmim që kërkon një bisedë të mirëfilltë shitjeje. Një produkt me vlerë të lartë mund të ndërtojë një biznes të qëndrueshëm pa pasur nevojë për një treg masiv. Ju duhen klientë që përfitojnë realisht nga ajo që ofroni.',
      },
    ],
    categoriesNote:
      'Këto janë fushat ku jam më i dobishëm, jo një listë e mbyllur. Nëse biznesi juaj është diçka tjetër dhe mendoni se përshtatet, aplikoni gjithsesi.',
    whereLabel: 'Ku',
    whereTitle: 'Ndërtuar këtu, shitur jashtë.',
    whereImageAlt: 'Zhvillues në publikun e Albanian Developers Conference 2023',
    whereBody: [
      <>
        Kompania dhe ekipi janë në Shqipëri ose Kosovë. Tregu jo. Bizneset që dua të mbështes janë ndërtuar për t’u
        shitur te klientë në {strong('Evropë, SHBA e më gjerë')}, pavarësisht nëse kjo ka nisur tashmë apo është
        ende plan.
      </>,
      <>
        Klientët që paguajnë tashmë jashtë vendit janë një avantazh. Të fitosh klientin e parë jashtë mund të jetë e
        vështirë, por nuk është kusht. Nëse jeni në fillim dhe plani është i besueshëm, ia vlen të flasim. Kalimi nga
        klienti i parë te i dhjeti është pikërisht aty ku mund të ndihmoj.
      </>,
      <>
        Dua që njerëzit në Shqipëri dhe Kosovë të kenë më shumë mundësi për të zgjedhur se ku e ndërtojnë të
        ardhmen e tyre. Mbështetja e themeluesve është një mënyrë tjetër për të kontribuar.
      </>,
    ],
    planLabel: 'Thirrja për 2027',
    quote: 'E di sa e vështirë është të ndërtosh një kompani nga Shqipëria dhe të gjesh klientë jashtë saj. E kam bërë për më shumë se një dekadë.',
    quoteBy: 'Engjëll Rraklli',
    juryAlt: 'Engjëll Rraklli në jurinë e Albanian Skills, me anëtarët e tjerë të jurisë',
    juryCaption: 'Në juri, Albanian Skills, 2024.',
    whyLabel: 'Pse investoj',
    whyTitle: 'Mbështes themeluesit që ndërtojnë për të ardhmen.',
    whyBody: [
      <>
        E di sa shumë gjëra duhet të mësosh kur nis një biznes. Sot mund t’u ofroj themeluesve të tjerë përvojë,
        njohje, infrastrukturë dhe kapital. Dua të punoj me njerëz që kujdesen për atë që ndërtojnë dhe mënyrën se si
        e ndërtojnë: biznese që zgjidhin probleme reale, fitojnë besimin e klientëve dhe krijojnë mundësi këtu.
      </>,
      <>
        Nuk jam fond. Investoj drejtpërdrejt ose përmes kompanive të mia,{' '}
        <Link href="/ventures" className="text-link" hrefLang="en">
          division5 dhe divisionAI
        </Link>
        , në varësi të asaj që i duhet biznesit.
      </>,
    ],
    lookLabel: 'Çfarë kërkoj',
    lookTitle: 'Pesë gjëra që vlerësoj',
    lookingFor: [
      'Të ardhura, sado të vogla, ose një blerës që ka thënë po. Faza e hershme është në rregull; ajo që vlen është prova se dikush do të paguajë, jo hamendja se mund të paguajë',
      'Një shërbim që ofrohet njësoj çdo herë, ose një plan i qartë për ta arritur këtë. E njëjta gjë e shitur dy herë është gjithmonë më mirë se një projekt me porosi i shitur një herë',
      'Një themelues që e thotë ku ka ngecur biznesi pa pasur nevojë ta përgatisë përgjigjen',
      'Një treg përtej Shqipërisë dhe Kosovës. Klientët që paguajnë në Evropë ose SHBA janë avantazh, por vlen edhe një plan i besueshëm për t’i arritur',
      'Një themelues që sillet me drejtësi, merr përgjegjësi dhe flet hapur për atë që nuk funksionon',
    ],
    lookCta: 'Ky është biznesi im. Apliko',
    lookNote: `Këto janë kritere orientuese, jo kushte përjashtuese. Raundi i parë mbyllet më ${FIRST_BATCH_DEADLINE_SQ}.`,
    bringsLabel: 'Çfarë sjell përveç parave',
    bringsTitle: 'Bashkë me investimin vjen një dekadë përvojë',
    bringsIntro: (
      <>
        E themelova{' '}
        <Link href="/ventures" className="text-link" hrefLang="en">
          division5
        </Link>{' '}
        në 2015 dhe dekadën që pasoi e kalova duke e kthyer një biznes shërbimesh në diçka që ecën me procese, jo
        me kujtesën time. Ajo dekadë është vlera.
      </>
    ),
    bringsImageAlt: 'Engjëll Rraklli duke regjistruar një episod të Scaling the Unscalable',
    brings: [
      {
        title: 'Zyrë dhe infrastrukturë',
        body: 'Mundësi për hapësirë pune dhe infrastrukturë, sipas nevojave të ekipit.',
      },
      {
        title: 'Klientë dhe rrjeti përreth tyre',
        body: 'Njohje me kompanitë me të cilat punojmë tashmë përmes division5 dhe divisionAI, dhe me njerëzit përreth tyre. Kur ka përshtatje reale, mund t’ju lidh me njerëz që mund t’ju ndihmojnë të ecni përpara.',
      },
      {
        title: 'Marketing dhe shitje',
        body: 'Pjesa e vështirë e një shërbimi të produktizuar pothuajse kurrë nuk është ndërtimi. Është të dalësh para blerësve vazhdimisht, pa e mbyllur themeluesi vetë çdo marrëveshje. Ky është problemi me të cilin jam marrë më gjatë, dhe ai ku kanë ngecur shumica e kompanive këtu.',
      },
      {
        title: 'Mentorim për strategjinë dhe drejtimin e kompanisë',
        body: 'Kohë me mua për vendimet që i japin formë biznesit: çfarë të shisni, kujt, me çfarë çmimi, dhe si ta drejtoni kompaninë që të mos varet nga kujtesa juaj.',
      },
      {
        title: 'Një mënyrë e qartë për ta ofruar punën',
        body: 'Ta ktheni punën që e rishpikni për çdo klient në diçka që ecën njësoj çdo herë. Kjo e bën një biznes shërbimesh të vlefshëm për ta zotëruar, jo vetëm për të punuar në të, dhe është parakusht për gjithçka më poshtë.',
      },
      {
        title: 'Automatizimi i asaj që mbetet',
        body: 'Kur ofrimi i punës bëhet i qëndrueshëm, mund të automatizohet, dhe këtë bën divisionAI: bashkon të dhënat, mjetet dhe proceset e punës në një sistem që i përket kompanisë, me AI të integruar. Pikërisht në këtë rend, sepse automatizimi i një procesi që askush nuk e ka rregulluar më parë thjesht e bën rrëmujën të ecë më shpejt.',
      },
    ],
    playbook: (
      <>
        Nëse doni të shihni si mendoj para se të aplikoni,{' '}
        <Link href="/playbook" className="text-link" hrefLang="en">
          playbook-u
        </Link>
        {enOnly} është falas dhe është i njëjti material.
      </>
    ),
    notForLabel: 'Ku jam më pak i dobishëm',
    notForTitle: 'Më mirë qartë sesa “ndoshta”',
    notForIntro:
      'Thirrja është e hapur, ndaj asnjë prej këtyre nuk ju përjashton. Janë rastet ku ka gjasa të ndihmoj më pak, dhe më mirë ta them tani sesa pasi të keni harxhuar kohë me aplikimin.',
    notFor: [
      'Aplikacione për konsumatorë. Do të hamendësoja, dhe ju meritoni më shumë se hamendjen time',
      'Agjenci që faturojnë vetëm me orë, pa një ofertë të përsëritshme. Jam më i dobishëm kur ka mundësi për të standardizuar mënyrën e ofrimit të shërbimit',
      'Biznese që synojnë vetëm tregun vendas. Mund të jenë biznese shumë të mira, por përvoja ime lidhet kryesisht me shitjen në tregje ndërkombëtare',
      'Themelues që kërkojnë vetëm kapital, jo një partneritet aktiv',
    ],
    applyLabel: 'Apliko',
    applyTitle: 'Na tregoni për biznesin tuaj.',
    applyBody: [
      <>
        {strong(`Raundi i parë mbyllet më ${FIRST_BATCH_DEADLINE_SQ}.`)} Aplikimet pas kësaj date do të shqyrtohen
        për raundin e radhës.
      </>,
      <>I lexoj vetë aplikimet dhe do t’ju kontaktoj nëse shoh se mund të punojmë së bashku.</>,
      <>
        Doni të shkoni më thellë fillimisht?{' '}
        <Link href="/sq/pyetje-per-themeluesit" className="text-link">
          23 pyetjet për themeluesit
        </Link>{' '}
        janë ato që i bëj çdo themeluesi para se të punojmë bashkë. Përgjigjuni për veten, dhe dërgojini nëse doni
        mendimin tim.
      </>,
    ],
  },
};
