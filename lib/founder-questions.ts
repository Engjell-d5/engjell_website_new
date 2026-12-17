/**
 * The founder questions (EN /founder-questions, SQ /sq/pyetje-per-themeluesit),
 * added 2026-12-09.
 *
 * Grew out of a questionnaire written for one founder who asked to work with
 * him after BNA 2026. He wanted the same questions on the site for anyone who
 * asks for consultancy or investment, with no company named.
 *
 * Tone rules he set, keep them when editing:
 * - The questions are FOR the founder first. They should be useful to answer
 *   even if nothing is ever sent, which is why every one is optional and the
 *   form offers a download of the answers.
 * - Nothing that reads like an audit or holding them to account: no tables of
 *   figures, no deadlines, no "send your balance sheet". Money is asked as
 *   ranges and a three-way profit question.
 * - Nothing that implies he will invest. Sending the answers commits neither
 *   side to anything, and the page says so.
 * - Concrete over abstract ("have you turned down a well-paying project?"
 *   rather than "what would you never do?"), and natural Albanian, never a
 *   word-for-word translation of the English.
 * - Questions that look similar stay: he said they answer different things.
 *
 * 2026-12-14: the English text around the questions was reworded in his plain
 * LinkedIn voice. The questions themselves, and all the Albanian, are unchanged.
 */

export const FOUNDER_QUESTIONS_PATHS = {
  en: '/founder-questions',
  sq: '/sq/pyetje-per-themeluesit',
} as const;

export type FqLocale = keyof typeof FOUNDER_QUESTIONS_PATHS;

/** What the founder wants. Decides which D5 source the answers are filed under. */
export type LookingFor = 'consultancy' | 'investment' | 'both' | 'unsure';

export type Question =
  | { id: string; kind: 'text'; q: string }
  | { id: string; kind: 'choice'; q: string; options: string[] };

export interface QuestionGroup {
  title: string;
  questions: Question[];
}

export interface FounderQuestionsCopy {
  label: string;
  titleBefore: string;
  titleMint: string;
  lede: string[];
  start: string;
  otherLanguage: string;
  partsLabel: string;
  formLabel: string;
  formTitle: string;
  formNote: string;
  select: string;
  groups: QuestionGroup[];
  aboutTitle: string;
  aboutNote: string;
  name: string;
  email: string;
  company: string;
  website: string;
  optional: string;
  lookingFor: string;
  lookingForOptions: { value: LookingFor; label: string }[];
  send: string;
  sending: string;
  download: string;
  answered: (n: number, total: number) => string;
  /** The workbook, one section at a time (design audit, 17 Dec 2026). */
  sectionOf: (n: number, total: number) => string;
  back: string;
  next: string;
  showAll: string;
  showSteps: string;
  saved: string;
  /** Clear the saved answers, with one inline confirmation (Edition 08). */
  clear: string;
  clearConfirm: string;
  clearYes: string;
  clearNo: string;
  sendStep: string;
  sentTitle: string;
  sentBody: string;
  errorGeneric: string;
  fileName: string;
  /** One line under the form intro pointing at angel investing. It named the
   * AI Integration Sprint too until that was taken off the site on 2026-12-15. */
  relatedBefore: string;
  investLink: string;
  relatedAfter: string;
  metaTitle: string;
  metaDescription: string;
}

export const FOUNDER_QUESTIONS_COPY: Record<FqLocale, FounderQuestionsCopy> = {
  en: {
    label: 'Before we work together',
    titleBefore: '23 questions for ',
    titleMint: 'founders',
    lede: [
      'These are the questions I ask every founder who comes to me for help, whether as a consultant or an investor. Answer them for yourself first. Often you find the answer while writing it down.',
      'Every question is optional. If you want my honest opinion, send me your answers. Sending them doesn’t commit either of us to anything.',
    ],
    start: 'Start',
    otherLanguage: 'Shqip',
    partsLabel: 'Six parts',
    formLabel: 'The questions',
    formTitle: 'Answer what helps, skip what doesn’t',
    formNote:
      'Answer the questions at your own pace. Download your answers to keep them, or send them to me if you want my opinion.',
    select: 'Select',
    groups: [
      {
        title: 'About the company',
        questions: [
          { id: 'started', kind: 'text', q: 'When did you start, and how many people work with you today, including freelancers?' },
          {
            id: 'revenue',
            kind: 'choice',
            q: 'Roughly what is your annual revenue?',
            options: ['Pre-revenue', 'Under €50k', '€50k to under €150k', '€150k to €500k', 'Over €500k'],
          },
          {
            id: 'year',
            kind: 'choice',
            q: 'How are you closing this year?',
            options: ['Profitable', 'Around break-even', 'At a loss', 'Too early to say'],
          },
        ],
      },
      {
        title: 'Why, and where you are going',
        questions: [
          { id: 'why', kind: 'text', q: 'Why did you start the company? What did you want to do differently from others?' },
          { id: 'three-years', kind: 'text', q: 'What would you like the company to look like in three years? What would your role be?' },
          {
            id: 'turned-down',
            kind: 'text',
            q: 'Have you ever turned down a well-paying project or client? What was it, and why? If not, what kind of work would you turn down?',
          },
        ],
      },
      {
        title: 'Focus',
        questions: [
          { id: 'keep-one', kind: 'text', q: 'If you could keep only one product or service, which would it be, and why?' },
          { id: 'joy-stress', kind: 'text', q: 'Which product or service gives you the most satisfaction and profit, and which causes the most stress?' },
          { id: 'ideal-customer', kind: 'text', q: 'How would you describe your ideal customer: what kind of business, how big, where, with what problem?' },
          { id: 'sell-twice', kind: 'text', q: 'Do you have a product, tool or process of your own that you could sell more than once?' },
        ],
      },
      {
        title: 'Customers and revenue',
        questions: [
          {
            id: 'recurring',
            kind: 'text',
            q: 'How much of your revenue comes from clients who pay monthly or come back, and how much from one-off work? How do you feel about that split?',
          },
          { id: 'biggest-customer', kind: 'text', q: 'If your biggest customer left tomorrow, what would change?' },
          { id: 'channels', kind: 'text', q: 'Where do new customers come from today? Which channel would keep bringing in work without you?' },
          { id: 'pricing', kind: 'text', q: 'How do you set your prices? Do you think you are too cheap, too expensive or about right?' },
        ],
      },
      {
        title: 'The team and your time',
        questions: [
          { id: 'week', kind: 'text', q: 'How do you divide your time during the week: sales, delivery, technical or design work, administration?' },
          { id: 'two-weeks', kind: 'text', q: 'What gets stuck if you are away for two weeks?' },
          { id: 'key-people', kind: 'text', q: 'Who are the key people on your team, and what keeps them with you?' },
          { id: 'repeats', kind: 'text', q: 'What work repeats every week that AI or a simpler process could handle?' },
        ],
      },
      {
        title: 'Growth',
        questions: [
          { id: 'obstacle', kind: 'text', q: 'What is the biggest obstacle to doubling your business in the next 12 months?' },
          { id: 'tried', kind: 'text', q: 'What have you tried in order to grow that did not work?' },
          { id: 'resources', kind: 'text', q: 'If you had more resources today — people, time or money — where would you use them first?' },
          { id: 'skill', kind: 'text', q: 'What skill do you lack the most as a founder right now?' },
          { id: 'help', kind: 'text', q: 'What would you like help, advice or backing with?' },
        ],
      },
    ],
    aboutTitle: 'Send them to me',
    aboutNote: 'Only if you want my opinion. I read every one myself.',
    name: 'Your name',
    email: 'Email',
    company: 'Company',
    website: 'Website',
    optional: '(optional)',
    lookingFor: 'What are you looking for?',
    lookingForOptions: [
      { value: 'consultancy', label: 'Consulting' },
      { value: 'investment', label: 'Investment' },
      { value: 'both', label: 'Both' },
      { value: 'unsure', label: 'Not sure yet' },
    ],
    send: 'Send answers',
    sending: 'Sending your answers…',
    download: 'Download answers',
    answered: (n, total) => `${n} of ${total} answered`,
    sectionOf: (n, total) => `Section ${n} of ${total}`,
    back: 'Back',
    next: 'Continue',
    showAll: 'Show all questions',
    showSteps: 'Show one section at a time',
    saved: 'All questions are optional. Your answers are saved on this device.',
    clear: 'Clear answers',
    clearConfirm: 'Clear all your answers on this device?',
    clearYes: 'Yes, clear them',
    clearNo: 'Keep them',
    sendStep: 'Keep or send your answers',
    // Shown only after /api/contact answers ok.
    sentTitle: 'Thank you.',
    sentBody: 'Your answers have been received.',
    errorGeneric: 'Your answers couldn’t be sent. Download them to keep a copy, or try again.',
    fileName: 'founder-questions.txt',
    relatedBefore: 'I also back founders through my ',
    investLink: 'investment programme',
    relatedAfter: '.',
    metaTitle: '23 questions for founders',
    metaDescription:
      'The questions Engjell Rraklli asks founders before working together. Answer them for yourself, download your answers or send them for his feedback.',
  },
  sq: {
    label: 'Para se të punojmë bashkë',
    titleBefore: '23 pyetje për ',
    titleMint: 'themeluesit',
    lede: [
      'Pyetjet që i bëj çdo themeluesi që kërkon ndihmën time, si konsulent ose si investitor. Përgjigjuni fillimisht për veten. Shpesh përgjigjen e gjeni pikërisht kur e shkruani.',
      'Çdo pyetje është opsionale. Ma dërgoni nëse doni mendimin tim të sinqertë. Dërgimi nuk e detyron asnjërin prej nesh për asgjë.',
    ],
    start: 'Fillo',
    otherLanguage: 'English',
    partsLabel: 'Gjashtë pjesë',
    formLabel: 'Pyetjet',
    formTitle: 'Përgjigjuni atyre që ju ndihmojnë',
    formNote:
      'Mund t’u përgjigjeni pyetjeve me ritmin tuaj dhe t’i shkarkoni përgjigjet për t’i mbajtur. Dërgimi tek unë është opsional.',
    select: 'Zgjidhni',
    groups: [
      {
        title: 'Pak për kompaninë',
        questions: [
          { id: 'started', kind: 'text', q: 'Që kur punoni dhe sa veta jeni sot, përfshirë freelancer-ët?' },
          {
            id: 'revenue',
            kind: 'choice',
            q: 'Rreth sa janë të ardhurat vjetore?',
            options: ['Ende pa të ardhura', 'Nën 50k €', '50k deri 150k €', '150k deri 500k €', 'Mbi 500k €'],
          },
          {
            id: 'year',
            kind: 'choice',
            q: 'Si po e mbyllni këtë vit?',
            options: ['Me fitim', 'Rreth zeros', 'Me humbje', 'Ende herët për ta thënë'],
          },
        ],
      },
      {
        title: 'Pse dhe ku po shkoni',
        questions: [
          { id: 'why', kind: 'text', q: 'Pse e nisët kompaninë? Çfarë donit të bënit ndryshe nga të tjerët?' },
          { id: 'three-years', kind: 'text', q: 'Si do donit të dukej kompania pas tre vitesh? Cili do të ishte roli juaj atëherë?' },
          {
            id: 'turned-down',
            kind: 'text',
            q: 'A keni refuzuar ndonjëherë një projekt ose klient që paguante mirë? Çfarë ishte dhe pse e refuzuat? Nëse jo, çfarë lloj pune do refuzonit?',
          },
        ],
      },
      {
        title: 'Fokusi',
        questions: [
          { id: 'keep-one', kind: 'text', q: 'Nëse do mbanit vetëm një produkt ose shërbim, cilin do mbanit dhe pse?' },
          { id: 'joy-stress', kind: 'text', q: 'Cili produkt ose shërbim ju jep më shumë kënaqësi dhe fitim, dhe cili më shumë stres?' },
          { id: 'ideal-customer', kind: 'text', q: 'Si do e përshkruanit klientin tuaj ideal: çfarë biznesi, sa i madh, ku, me çfarë problemi?' },
          { id: 'sell-twice', kind: 'text', q: 'A keni ndonjë produkt, mjet ose proces tuajin që mund ta shisni më shumë se një herë?' },
        ],
      },
      {
        title: 'Klientët dhe të ardhurat',
        questions: [
          {
            id: 'recurring',
            kind: 'text',
            q: 'Sa nga të ardhurat vijnë nga klientë që paguajnë çdo muaj ose kthehen, dhe sa nga punë një-herëshe? Si ndiheni me këtë ndarje?',
          },
          { id: 'biggest-customer', kind: 'text', q: 'Nëse klienti juaj më i madh do largohej nesër, çfarë do ndryshonte?' },
          { id: 'channels', kind: 'text', q: 'Nga vijnë klientët e rinj sot? Cili kanal do vazhdonte të sillte punë edhe pa ju?' },
          { id: 'pricing', kind: 'text', q: 'Si i vendosni çmimet? A ju duket se jeni shumë të lirë, shumë të shtrenjtë apo aty ku duhet?' },
        ],
      },
      {
        title: 'Ekipi dhe koha juaj',
        questions: [
          { id: 'week', kind: 'text', q: 'Si e ndani kohën gjatë javës: shitje, dorëzim i punës, punë teknike ose dizajn, administratë?' },
          { id: 'two-weeks', kind: 'text', q: 'Çfarë ngec nëse ju mungoni dy javë?' },
          { id: 'key-people', kind: 'text', q: 'Kush janë njerëzit kyç në ekip, dhe çfarë i mban me ju?' },
          { id: 'repeats', kind: 'text', q: 'Cila punë përsëritet çdo javë dhe mund ta bënte AI ose një proces më i thjeshtë?' },
        ],
      },
      {
        title: 'Rritja',
        questions: [
          { id: 'obstacle', kind: 'text', q: 'Cila është pengesa më e madhe që biznesi të dyfishohet në 12 muajt e ardhshëm?' },
          { id: 'tried', kind: 'text', q: "Çfarë keni provuar për t'u rritur që nuk funksionoi?" },
          { id: 'resources', kind: 'text', q: "Nëse do kishit burime shtesë sot (njerëz, kohë ose para), ku do t'i përdornit së pari?" },
          { id: 'skill', kind: 'text', q: 'Cila aftësi ju mungon më shumë tani si themelues?' },
          { id: 'help', kind: 'text', q: 'Për çfarë do donit ndihmë, konsulencë ose mbështetje?' },
        ],
      },
    ],
    aboutTitle: 'Ma dërgoni',
    aboutNote: 'Vetëm nëse doni mendimin tim. I lexoj vetë të gjitha.',
    name: 'Emri juaj',
    email: 'Email',
    company: 'Kompania',
    website: 'Faqja e internetit',
    optional: '(opsionale)',
    lookingFor: 'Çfarë kërkoni?',
    lookingForOptions: [
      { value: 'consultancy', label: 'Konsulencë' },
      { value: 'investment', label: 'Investim' },
      { value: 'both', label: 'Të dyja' },
      { value: 'unsure', label: 'Ende nuk e di' },
    ],
    send: 'Dërgo përgjigjet',
    sending: 'Përgjigjet po dërgohen…',
    download: 'Shkarko përgjigjet',
    answered: (n, total) => `${n} nga ${total} të përgjigjura`,
    sectionOf: (n, total) => `Pjesa ${n} nga ${total}`,
    back: 'Kthehu',
    next: 'Vazhdo',
    showAll: 'Shfaq të gjitha pyetjet',
    showSteps: 'Shfaq një pjesë në herë',
    saved: 'Të gjitha pyetjet janë opsionale. Përgjigjet ruhen në këtë pajisje.',
    clear: 'Fshi përgjigjet',
    clearConfirm: 'Të fshihen të gjitha përgjigjet në këtë pajisje?',
    clearYes: 'Po, fshiji',
    clearNo: 'Mbaji',
    sendStep: 'Ruajini ose dërgojini përgjigjet',
    sentTitle: 'Faleminderit.',
    sentBody: 'Përgjigjet tuaja janë marrë.',
    errorGeneric: 'Përgjigjet nuk u dërguan. Shkarkojini për t’i ruajtur ose provoni përsëri.',
    fileName: 'pyetje-per-themeluesit.txt',
    relatedBefore: 'Themeluesit i mbështes edhe përmes ',
    investLink: 'investimeve në sipërmarrje',
    relatedAfter: '.',
    metaTitle: '23 pyetje për themeluesit',
    metaDescription:
      'Pyetjet që Engjëll Rraklli i bën çdo themeluesi që kërkon ndihmën e tij si konsulent ose investitor. Përgjigjuni për veten, dhe dërgojini nëse doni mendimin e tij.',
  },
};

/**
 * Short English labels for the copy that reaches the D5 app, which caps a
 * message at 5,000 characters. The full questions would use 2,000 of them,
 * and he knows the questions; he needs the answers.
 */
export const SHORT_LABELS: Record<string, string> = {
  started: 'Started, team size',
  revenue: 'Annual revenue',
  year: 'This year',
  why: 'Why they started',
  'three-years': 'In three years, their role',
  'turned-down': 'Turned down',
  'keep-one': 'Keep only one',
  'joy-stress': 'Most satisfaction / most stress',
  'ideal-customer': 'Ideal customer',
  'sell-twice': 'Sellable more than once',
  recurring: 'Recurring vs one-off',
  'biggest-customer': 'If the biggest customer left',
  channels: 'Where customers come from',
  pricing: 'Pricing',
  week: 'Their week',
  'two-weeks': 'Stuck if away two weeks',
  'key-people': 'Key people',
  repeats: 'Weekly repeat work, AI',
  obstacle: 'Biggest obstacle to doubling',
  tried: 'Tried, did not work',
  resources: 'Extra resources go to',
  skill: 'Missing skill',
  help: 'Wants help with',
};

/** Total question count, so copy and checks never drift from the list. */
export const QUESTION_COUNT = FOUNDER_QUESTIONS_COPY.en.groups.reduce((n, g) => n + g.questions.length, 0);
