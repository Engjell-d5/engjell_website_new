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
 */

const strong = (t: ReactNode) => <strong className="text-[var(--ink)]">{t}</strong>;
const mint = (t: ReactNode) => <span className="text-[var(--primary-mint)]">{t}</span>;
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
  sprint: ReactNode;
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
    heroLabel: 'Angel investing · Albania and Kosovo',
    // engjëll is the Albanian word for angel. The headline states it and
    // nothing after it comments on it; explaining the joke kills it.
    heroTitle: <>Engjëll means {mint('angel.')}</>,
    heroLede: [
      <>
        I back B2B productized digital services, high-ticket B2B products, and services turned into software,
        built in {strong('Albania and Kosovo')}.
      </>,
      <>
        I am not a fund and there is no committee. Investment comes from me directly or through my ventures,{' '}
        <Link href="/ventures" className="text-link">
          division5 and divisionAI
        </Link>
        , and which of those it is depends on what the business actually needs.
      </>,
      <>
        In 2027 division5 will back {strong('three companies')}. Early-stage founders are welcome: if the idea is
        promising, apply even if you do not tick every box below.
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
        body: 'A service sold like a product. Fixed scope, fixed price, delivered the same way every time. The test is simple: if your second client costs you materially less to serve than your first, you are productized. If every project starts from a blank page, you are not, and that is the first thing worth fixing.',
      },
      {
        title: 'Services as software',
        body: 'Work that used to be sold by the hour, now delivered mostly by software with AI doing the labour and people kept on the judgement. The customer buys the outcome rather than a team, and your cost of serving the next one is close to nothing. If you are partway along that road, that is a good place to find me.',
      },
      {
        title: 'High-ticket B2B products',
        body: 'Something sold to other businesses at a price that justifies a real sales conversation rather than a checkout button. High ticket matters because it forgives a small market. You do not need a million users in a country of three million people; you need a few hundred customers who are genuinely better off.',
      },
    ],
    categoriesNote:
      'These are where I am most useful, not a closed list. If your business is something else and you think it fits, apply anyway.',
    whereLabel: 'Where',
    whereTitle: <>Built here, {mint('sold abroad')}</>,
    whereImageAlt: 'Developers in the audience at the Albanian Developers Conference 2023',
    whereBody: [
      <>
        The company and the team are in Albania or Kosovo. The market is not. The businesses I want to back are
        built to sell to customers in {strong('Europe, the US and beyond')}, whether that has started yet or is
        still the plan.
      </>,
      <>
        A company selling only locally is capped by an economy of a few million people. Customers already paying
        abroad count strongly in your favour, because landing the first one in Berlin or Chicago is the hardest
        step. But it is not a condition. If you are early and the plan is credible, that is worth a conversation,
        and making it repeatable is exactly what I am useful for.
      </>,
      <>
        Albania exports its best people. Everything I have built here is a bet that it does not have to, and this
        is the same bet with a different instrument.
      </>,
    ],
    lookLabel: 'What I look for',
    lookTitle: 'Evidence, not a pitch',
    lookingFor: [
      'Revenue, however small, or a buyer who has said yes. Early stage is fine; what counts is evidence that somebody will pay, not a guess that they might',
      'Delivery that repeats, or a clear plan to make it repeat. The same thing sold twice beats a bespoke project sold once, every time',
      'A founder who can name what the business is stuck on without rehearsing it first',
      'A market beyond Albania and Kosovo. Customers already paying in Europe or the US count strongly in your favour, and a credible plan to reach them counts too',
    ],
    lookCta: 'That is my business. Apply',
    lookNote: `None of these is a hard requirement. Nine questions, most of them one line. First batch closes ${FIRST_BATCH_DEADLINE}.`,
    bringsLabel: 'What I bring besides money',
    bringsTitle: 'The decade comes with the cheque',
    bringsIntro: (
      <>
        I founded{' '}
        <Link href="/ventures" className="text-link">
          division5
        </Link>{' '}
        in 2015 and spent the decade since turning a service business into something that runs on process rather
        than on me remembering things. That decade is the asset.
      </>
    ),
    bringsImageAlt: 'Engjell Rraklli recording an episode of Scaling the Unscalable',
    // The non-cash half of the offer, listed rather than buried in prose: for
    // most founders reading this it is the more valuable half.
    brings: [
      {
        title: 'Office space and infrastructure',
        body: 'A place to work from in our office, with the infrastructure around it, so the team has somewhere real to build from on day one instead of kitchens and cafés.',
      },
      {
        title: 'Customers and the network around them',
        body: 'Introductions to the companies we already work with through division5 and divisionAI, and to the people around them. Warm, and to someone who can actually decide, which is the only kind of introduction worth making.',
      },
      {
        title: 'Marketing and sales',
        body: 'The hard part of a productized service is almost never building it. It is getting in front of buyers repeatably, without the founder personally closing every deal. That is the problem I have spent the longest on and the one most companies here are actually stuck on.',
      },
      {
        title: 'Mentoring on strategy and running the company',
        body: 'Time with me on the decisions that shape the business: what to sell, to whom, at what price, and how to run the company so it does not depend on you remembering everything.',
      },
      {
        title: 'Streamlining how you deliver',
        body: 'Turning work that is reinvented per client into something that runs the same way every time. It is what makes a service business worth owning rather than worth working at, and it is a prerequisite for everything below it.',
      },
      {
        title: 'Automating what is left',
        body: 'Once delivery is consistent it can be automated, and that is what divisionAI does: software underneath the operation, with AI inside it rather than bolted on the side. In that order, because automating a process nobody has straightened out first just makes the mess run faster.',
      },
    ],
    playbook: (
      <>
        If you want to see how I think before you apply, the{' '}
        <Link href="/playbook" className="text-link">
          playbook
        </Link>{' '}
        is free and it is the same material.
      </>
    ),
    notForLabel: 'Where I am least useful',
    notForTitle: 'A straight answer beats a polite maybe',
    notForIntro:
      'The call is open, so none of these rules you out. They are the cases where I am likely to help least, and I would rather say so now than after you have spent time on an application.',
    notFor: [
      'Consumer apps. I would be guessing, and you deserve better than my guess',
      'Agencies billing purely by the hour with nothing productized. That is a job, not a business you can sell',
      'Businesses with no plan to sell beyond Albania and Kosovo. Good businesses, but the ceiling is the local economy and I cannot lift it for you',
      'Anyone who wants a passive cheque. If money alone were enough, you would not need me specifically',
    ],
    sprint: (
      <>
        If one of those is you, the work itself is still worth doing.{' '}
        <Link href="/ai-sprint" className="text-link">
          The AI Integration Sprint
        </Link>{' '}
        is the same four sessions I would run with a company I had invested in, without the investment, and it is
        open to anyone anywhere.
      </>
    ),
    applyLabel: 'Apply',
    applyTitle: 'Nine questions, most of them one line',
    applyBody: [
      <>
        {strong(`The first batch closes on ${FIRST_BATCH_DEADLINE}.`)} Applications that arrive after that are still
        read, and go into the next batch.
      </>,
      <>
        I read these myself. If it is a fit you will hear from me within a week, and if it is not I will tell you
        rather than leave you wondering.
      </>,
      <>
        Want to go deeper first? The{' '}
        <Link href="/founder-questions" className="text-link">
          23 founder questions
        </Link>{' '}
        are the ones I ask every founder before we work together. Answer them for yourself, and send them if you
        want my read.
      </>,
    ],
  },

  sq: {
    metaTitle: 'Investim angel në Shqipëri dhe Kosovë',
    metaDescription:
      'Investim, zyrë dhe mentorim nga Engjëll Rraklli dhe division5 për kompani B2B të ndërtuara në Shqipëri ose Kosovë për tregjet e huaja. Tri në 2027.',
    crumbs: [
      { name: 'Home', url: '/' },
      { name: 'Shqip', url: '/sq' },
      { name: 'Investim', url: INVEST_PATHS.sq },
    ],
    heroLabel: 'Investim angel · Shqipëri dhe Kosovë',
    // The English pun does not survive translation ("Engjëll means angel"
    // is no news in Albanian), so the Albanian headline keeps the name and
    // lets the reader make the connection.
    heroTitle: <>Engjëll, {mint('edhe si investitor.')}</>,
    heroLede: [
      <>
        Investoj në shërbime dixhitale B2B të produktizuara, në produkte B2B me vlerë të lartë dhe në shërbime të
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
        title: 'Shërbime dixhitale B2B të produktizuara',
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
    whereTitle: <>Ndërtuar këtu, {mint('shitur jashtë')}</>,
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
        Shqipëria eksporton njerëzit e saj më të mirë. Gjithçka që kam ndërtuar këtu është një bast se nuk ka pse
        ta bëjë, dhe ky është i njëjti bast me një instrument tjetër.
      </>,
    ],
    lookLabel: 'Çfarë kërkoj',
    lookTitle: 'Fakte, jo prezantime',
    lookingFor: [
      'Të ardhura, sado të vogla, ose një blerës që ka thënë po. Faza e hershme është në rregull; ajo që vlen është prova se dikush do të paguajë, jo hamendja se mund të paguajë',
      'Një shërbim që ofrohet njësoj çdo herë, ose një plan i qartë për ta arritur këtë. E njëjta gjë e shitur dy herë është gjithmonë më mirë se një projekt me porosi i shitur një herë',
      'Një themelues që e thotë ku ka ngecur biznesi pa pasur nevojë ta përgatisë përgjigjen',
      'Një treg përtej Shqipërisë dhe Kosovës. Klientët që paguajnë tashmë në Evropë ose SHBA peshojnë shumë në favorin tuaj, por vlen edhe një plan i besueshëm për t’i arritur',
    ],
    lookCta: 'Ky është biznesi im. Apliko',
    lookNote: `Asnjë prej tyre nuk është kusht i detyrueshëm. Nëntë pyetje, shumica me një rresht. Raundi i parë mbyllet më ${FIRST_BATCH_DEADLINE_SQ}.`,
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
      'Agjenci që faturojnë vetëm me orë, pa asgjë të produktizuar. Kjo është një punë, jo një biznes që mund ta shisni',
      'Biznese pa plan për të shitur përtej Shqipërisë dhe Kosovës. Biznese të mira, por tavani është ekonomia vendase dhe unë nuk mund ta ngre për ju',
      'Kushdo që kërkon vetëm para, pa përfshirje. Nëse do të mjaftonin paratë, nuk do t’ju duhesha pikërisht unë',
    ],
    sprint: (
      <>
        Nëse e njihni veten në njërën prej tyre, puna vetë ia vlen gjithsesi.{' '}
        <Link href="/ai-sprint" className="text-link" hrefLang="en">
          AI Integration Sprint
        </Link>
        {enOnly} përbëhet nga të njëjtat katër seanca që do të zhvilloja me një kompani ku kam investuar, pa
        investimin, dhe është i hapur për këdo, kudo.
      </>
    ),
    applyLabel: 'Apliko',
    applyTitle: 'Nëntë pyetje, shumica me një rresht',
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
