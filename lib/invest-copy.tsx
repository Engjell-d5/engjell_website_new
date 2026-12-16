import type { ReactNode } from 'react';
import Link from 'next/link';
import { FIRST_BATCH_DEADLINE, FIRST_BATCH_DEADLINE_SQ, INVEST_PATHS, type InvestLocale } from '@/lib/invest';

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
 * The English was rewritten 2026-12-14 to sound like his LinkedIn posts: plain,
 * first person, contractions, no one-liners. Same facts. The Albanian is unchanged.
 */

const strong = (t: ReactNode) => <strong className="text-[var(--ink)]">{t}</strong>;
const enOnly = <span className="text-[var(--muted)]"> (në anglisht)</span>;

export interface InvestCopy {
  metaTitle: string;
  metaDescription: string;
  crumbs: { name: string; url: string }[];
  heroLabel: string;
  heroTitle: ReactNode;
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
      'Investment, office space and mentoring from Engjell Rraklli and division5 for B2B companies built in Albania or Kosovo for markets abroad. Three in 2027.',
    crumbs: [
      { name: 'Home', url: '/' },
      { name: 'Invest', url: INVEST_PATHS.en },
    ],
    heroLabel: 'Investing · Albania and Kosovo',
    // No angel pun (his call, 15 Dec 2026). The meta title keeps "Angel
    // Investing" because that is what founders search for.
    heroTitle: 'Backing for founders in Albania and Kosovo.',
    heroLede: [
      <>
        I invest in B2B companies built in {strong('Albania and Kosovo')}: productized digital services,
        high-ticket B2B products, and services turned into software.
      </>,
      <>
        I’m not a fund and there’s no committee. The money comes from me directly or through my companies,{' '}
        <Link href="/ventures" className="text-link">
          division5 and divisionAI
        </Link>
        , depending on what the business needs.
      </>,
      <>
        In 2027 division5 will back {strong('three companies')}. Early-stage founders are welcome too. If the idea is
        promising, apply even if you don’t tick every box below.
      </>,
      <>Applications for the {strong(`first batch close on ${FIRST_BATCH_DEADLINE}`)}.</>,
    ],
    applyCta: 'Apply for the first batch',
    whatCta: 'What I invest in',
    heroImageAlt: 'Engjell Rraklli listening during a conversation at KosICT in Prishtina',
    whatLabel: 'What I invest in',
    whatTitle: 'Three kinds of business',
    categories: [
      {
        title: 'B2B productized digital services',
        body: 'A service sold like a product: fixed scope, fixed price, delivered the same way every time. Here’s a simple test. If your second client costs you a lot less to serve than your first, you’re productized. If every project starts from a blank page, you’re not, and that’s the first thing to fix.',
      },
      {
        title: 'Services as software',
        body: 'Work that used to be sold by the hour, now done mostly by software. AI does the work and people make the decisions. The customer pays for the result instead of a team, and serving the next customer costs you almost nothing. If you’re partway there, I’d like to hear from you.',
      },
      {
        title: 'High-ticket B2B products',
        body: 'A product sold to other businesses at a price high enough to need a real sales conversation. The high price makes up for a small market. You don’t need a million users in a country of three million people. You need a few hundred customers who are better off because of you.',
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
        A company that sells only at home can’t grow bigger than an economy of a few million people. Customers
        already paying abroad count a lot in your favour, because landing the first one in Berlin or Chicago is
        the hardest step. But it’s not a condition. If you’re early and the plan makes sense, let’s talk. Getting
        from the first customer abroad to the tenth is exactly where I can help.
      </>,
      <>
        Too many of Albania’s best people leave. Everything I’ve built here is meant to give them a reason to
        stay, and investing in founders is one more way to do that.
      </>,
    ],
    whyLabel: 'Why I invest',
    whyTitle: 'Backing people who build.',
    whyBody: [
      <>
        I know what it’s like to start with little behind you. Today I can give founders some of what I had to
        figure out on my own: experience, introductions, an office and capital.
      </>,
      <>I want to work with ambitious people who care about what they build and how they build it.</>,
    ],
    lookLabel: 'What I look for',
    lookTitle: 'Five things that count in your favour',
    lookingFor: [
      'Revenue, however small, or a buyer who has said yes. Early stage is fine, as long as someone has shown they’ll pay',
      'Work you deliver the same way every time, or a clear plan to get there. Selling the same thing twice is worth more to me than one custom project',
      'A founder who knows exactly what the business is stuck on',
      'A founder who does what they say, and treats customers and their team fairly',
      'A market beyond Albania and Kosovo. Customers already paying in Europe or the US count a lot, and a realistic plan to reach them counts too',
    ],
    lookCta: 'That’s my business. Apply',
    lookNote: `None of these are must-haves. The application is eight questions, most of them one line. The first batch closes ${FIRST_BATCH_DEADLINE}.`,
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
        body: 'Space in our office, with everything you need to work, so your team has a proper place to build from on day one instead of kitchen tables and cafés.',
      },
      {
        title: 'Customers and the network around them',
        body: 'Introductions to the companies we already work with through division5 and divisionAI, and to the people around them. I introduce you myself, to the person who makes the decision.',
      },
      {
        title: 'Marketing and sales',
        body: 'Building a productized service is rarely the hard part. The hard part is getting in front of buyers again and again, without the founder closing every deal. I’ve spent more time on that than on anything else, and it’s where most companies here get stuck.',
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
        body: 'Once delivery is consistent, you can automate it. That’s what divisionAI does: software designed around how you work, with AI built in from the start. The order matters. If you did a poor job by hand, automation just lets you do a poor job faster.',
      },
    ],
    playbook: (
      <>
        Want to see how I think before you apply? The{' '}
        <Link href="/playbook" className="text-link">
          playbook
        </Link>{' '}
        is free, and it’s the same material.
      </>
    ),
    notForLabel: 'Where I’m least useful',
    notForTitle: 'Four cases where I can’t help much',
    notForIntro:
      'The call is open, so none of these rules you out. But I’d rather tell you now than after you’ve spent time on an application.',
    notFor: [
      'Consumer apps. I don’t know that market well enough to help',
      'Agencies that only bill by the hour, with no plan to productize. I’m most useful once delivery can be made repeatable',
      'Businesses with no plan to sell beyond Albania and Kosovo. They can be good businesses, but they can only grow as big as the local market, and I can’t change that',
      'Founders who want capital without a partner. The help is the most useful part of what I bring',
    ],
    applyLabel: 'Apply',
    applyTitle: 'Eight questions, most of them one line',
    applyBody: [
      <>
        {strong(`The first batch closes on ${FIRST_BATCH_DEADLINE}.`)} I’ll still read applications that come in
        after that, and they’ll go into the next batch.
      </>,
      <>
        I read every application myself. If it’s a fit, you’ll hear from me within a week. If it’s not, I’ll tell
        you, so you’re not left waiting.
      </>,
      <>
        Want to go deeper first? The{' '}
        <Link href="/building-in-albania#questions" className="text-link">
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
      'Investim, zyrë dhe mentorim nga Engjëll Rraklli dhe division5 për kompani B2B të ndërtuara në Shqipëri ose Kosovë për tregjet e huaja. Tri në 2027.',
    crumbs: [
      { name: 'Home', url: '/' },
      { name: 'Shqip', url: '/sq' },
      { name: 'Investim', url: INVEST_PATHS.sq },
    ],
    heroLabel: 'Investime · Shqipëri dhe Kosovë',
    // The old headline ("Engjëll, edhe si investitor.") leaned on the same
    // angel pun, which he ruled out on 15 Dec 2026.
    heroTitle: 'Mbështetje për themeluesit në Shqipëri dhe Kosovë.',
    heroLede: [
      <>
        Investoj në shërbime B2B të standardizuara që shiten si produkte, në produkte B2B me vlerë të lartë dhe në shërbime të
        shndërruara në softuer, të ndërtuara në {strong('Shqipëri dhe Kosovë')}.
      </>,
      <>
        Nuk jam fond dhe nuk ka komision që vendos. Investimi vjen drejtpërdrejt nga unë ose përmes kompanive të
        mia,{' '}
        <Link href="/ventures" className="text-link" hrefLang="en">
          division5 dhe divisionAI
        </Link>
        , dhe cila prej tyre varet nga ajo që i duhet vërtet biznesit.
      </>,
      <>
        Gjatë vitit 2027, division5 do të mbështesë {strong('tri sipërmarrje')}. Themeluesit në fazë të hershme janë
        të mirëpritur: nëse ideja është premtuese, aplikoni edhe nëse nuk i plotësoni të gjitha kriteret më poshtë.
      </>,
      <>Aplikimet për {strong(`raundin e parë mbyllen më ${FIRST_BATCH_DEADLINE_SQ}`)}.</>,
    ],
    applyCta: 'Apliko për raundin e parë',
    whatCta: 'Ku investoj',
    heroImageAlt: 'Engjëll Rraklli duke dëgjuar gjatë një bisede në KosICT, Prishtinë',
    whatLabel: 'Ku investoj',
    whatTitle: 'Tri lloje biznesesh',
    categories: [
      {
        title: 'Shërbime B2B të standardizuara, që shiten si produkte',
        body: 'Një shërbim që shitet si produkt: fushë e përcaktuar, çmim i përcaktuar, i ofruar në të njëjtën mënyrë çdo herë. Testi është i thjeshtë: nëse klienti i dytë ju kushton dukshëm më pak për t’i shërbyer se i pari, jeni të produktizuar. Nëse çdo projekt nis nga faqja e bardhë, nuk jeni, dhe kjo është gjëja e parë që ia vlen të rregullohet.',
      },
      {
        title: 'Shërbime si softuer',
        body: 'Punë që dikur shitej me orë dhe që tani e ofron kryesisht softueri: AI bën punën, njerëzit mbajnë gjykimin. Klienti blen rezultatin, jo një ekip, dhe kostoja për t’i shërbyer klientit të radhës është afër zeros. Nëse jeni diku në mes të kësaj rruge, aty ia vlen të takohemi.',
      },
      {
        title: 'Produkte B2B me vlerë të lartë',
        body: 'Diçka që u shitet bizneseve të tjera me një çmim që justifikon një bisedë të vërtetë shitjeje, jo një buton blerjeje. Çmimi i lartë ka rëndësi sepse e kompenson tregun e vogël. Nuk ju duhen një milion përdorues në një vend me tre milionë banorë; ju duhen disa qindra klientë që janë vërtet më mirë falë jush.',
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
        Një kompani që shet vetëm brenda vendit kufizohet nga një ekonomi me disa milionë banorë. Klientët që
        paguajnë tashmë jashtë vendit peshojnë shumë në favorin tuaj, sepse klienti i parë në Berlin apo Çikago
        është hapi më i vështirë. Por nuk është kusht. Nëse jeni në fillim dhe plani është i besueshëm, ia vlen
        një bisedë, dhe ta bëjmë këtë të përsëritshëm është pikërisht aty ku jam i dobishëm.
      </>,
      <>
        Shumë njerëz të talentuar largohen nga Shqipëria. Gjithçka që kam ndërtuar këtu synon t’u japë një arsye
        për të qëndruar, dhe investimi te themeluesit është një mënyrë më shumë.
      </>,
    ],
    whyLabel: 'Pse investoj',
    whyTitle: 'Mbështes njerëzit që ndërtojnë.',
    whyBody: [
      <>
        E di si është të nisësh pa shumë pas krahëve. Sot mund t’u jap themeluesve disa nga gjërat që m’u desh t’i
        zbuloja vetë: përvojë, njohje, zyrë dhe kapital.
      </>,
      <>Dua të punoj me njerëz ambiciozë, që u intereson çfarë ndërtojnë dhe si e ndërtojnë.</>,
    ],
    lookLabel: 'Çfarë kërkoj',
    lookTitle: 'Pesë gjëra që peshojnë në favorin tuaj',
    lookingFor: [
      'Të ardhura, sado të vogla, ose një blerës që ka thënë po. Faza e hershme është në rregull; ajo që vlen është prova se dikush do të paguajë, jo hamendja se mund të paguajë',
      'Një shërbim që ofrohet njësoj çdo herë, ose një plan i qartë për ta arritur këtë. E njëjta gjë e shitur dy herë është gjithmonë më mirë se një projekt me porosi i shitur një herë',
      'Një themelues që e thotë ku ka ngecur biznesi pa pasur nevojë ta përgatisë përgjigjen',
      'Një themelues që bën atë që thotë, dhe që i trajton drejt klientët dhe ekipin',
      'Një treg përtej Shqipërisë dhe Kosovës. Klientët që paguajnë tashmë në Evropë ose SHBA peshojnë shumë në favorin tuaj, por vlen edhe një plan i besueshëm për t’i arritur',
    ],
    lookCta: 'Ky është biznesi im. Apliko',
    lookNote: `Asnjë prej tyre nuk është kusht i detyrueshëm. Tetë pyetje, shumica me një rresht. Raundi i parë mbyllet më ${FIRST_BATCH_DEADLINE_SQ}.`,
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
        body: 'Një vend pune në zyrën tonë, me infrastrukturën përreth, që ekipi të ketë ku të ndërtojë që ditën e parë, jo nëpër kuzhina e kafene.',
      },
      {
        title: 'Klientë dhe rrjeti përreth tyre',
        body: 'Njohje me kompanitë me të cilat punojmë tashmë përmes division5 dhe divisionAI, dhe me njerëzit përreth tyre. Njohje të ngrohta, me dikë që vendos vërtet, sepse vetëm të tillat ia vlejnë.',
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
        body: 'Kur ofrimi i punës bëhet i qëndrueshëm, mund të automatizohet, dhe këtë bën divisionAI: softuer poshtë operacionit, me AI brenda tij, jo të ngjitur anash. Pikërisht në këtë rend, sepse automatizimi i një procesi që askush nuk e ka rregulluar më parë thjesht e bën rrëmujën të ecë më shpejt.',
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
      'Agjenci që faturojnë vetëm me orë, pa plan për ta standardizuar punën. Jam më i dobishëm kur ofrimi i punës mund të bëhet i përsëritshëm',
      'Biznese pa plan për të shitur përtej Shqipërisë dhe Kosovës. Biznese të mira, por tavani është ekonomia vendase dhe unë nuk mund ta ngre për ju',
      'Themelues që kërkojnë vetëm kapital, pa një partner. Ndihma është pjesa më e vlefshme e asaj që sjell',
    ],
    applyLabel: 'Apliko',
    applyTitle: 'Tetë pyetje, shumica me një rresht',
    applyBody: [
      <>
        {strong(`Raundi i parë mbyllet më ${FIRST_BATCH_DEADLINE_SQ}.`)} Aplikimet që vijnë pas kësaj date lexohen
        gjithsesi dhe kalojnë në raundin e radhës.
      </>,
      <>
        I lexoj vetë. Nëse përshtatet, do t’ju shkruaj brenda një jave, dhe nëse jo, do t’jua them, në vend që t’ju
        lë në pritje.
      </>,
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
