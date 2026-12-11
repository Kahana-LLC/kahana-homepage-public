const { kahanaAiWorkflow } = require('./shared');

const PAYWALL = '/prototypes/kahana-hub-seats/index.html?embed=1#paywall';
const SEATS = '/prototypes/kahana-hub-seats/index.html?embed=1#seats';
const GATE = '/prototypes/kahana-hub-seats/index.html?embed=1#gate';

module.exports = {
  slug: 'selling-access',
  blogSlug: 'case-study-selling-access',
  title: 'Selling access securely',
  tagline: 'Paywalls without leaking the file',
  seoTitle: 'Selling access securely | Adam Kershner | Kahana',
  seoDescription:
    'How one publisher’s question about a leaked textbook became seat licenses, tested before a Wednesday release.',
  role: 'Lead Product Designer',
  years: '2025–2026',
  yearsLabel: 'When',
  inProgress: true,
  scope: 'Strategy, design, security, monetization',
  portfolioBackHref: '/portfolio/adam-kershner',
  liveHref: 'https://app.kahana.io/billing',
  liveLabel: 'Open hub seats',
  overviewLead:
    'A publisher of an annual textbook wrote on a Sunday. Before he asked about price, he asked whether a book can be downloaded “indirectly,” even when a direct download is blocked. For someone whose income depends on one title, a leaked file can undo a year of sales.\n\nWe went from that email to seats in production the following Wednesday. A college can still pay him the way it already does. Kahana sells the seat, not the file. Adoption is still ahead of his January intake. A sale has to answer a few plain questions.',
  overviewQuestions: [
    'Can this file leak?',
    'Who gets a seat?',
    'Does last year’s book unlock this year?',
    'Can a correction reach every reader?',
    'How does the college pay?',
  ],
  challenge:
    'Delivery means handing over the file. Textbooks, templates, and courses get resold or passed around, and the usual remedy is a slow takedown. Once the file leaves, a public notice barely reaches the groups where it travels. The alternative is to sell access and keep the file.',
  toc: [
    { id: 'overview', label: 'Overview' },
    { id: 'challenge', label: 'Challenge' },
    { id: 'impact', label: 'Impact' },
    { id: 'users', label: 'Users' },
    { id: 'feature-map', label: 'Feature Map' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'ai-workflow', label: 'AI Workflow' },
    { id: 'deep-read', label: 'Deep read' },
  ],
  beforeAfter: {
    title: 'Access before vs after',
    before: {
      label: 'Before',
      headline: 'Handing over the file',
      bullets: [
        'A buyer pays and walks away with a portable copy',
        'Resale and a leaked original are the easy path',
        'A correction stays trapped in the downloaded file',
        'A college has no way to assign access without sharing the file',
      ],
    },
    after: {
      label: 'After',
      headline: 'A seat that can expire',
      bullets: [
        'The author buys seats and assigns them',
        'Each student has their own account',
        'Last year’s seat does not unlock this year’s book',
        'A person without a seat cannot open the file',
      ],
    },
  },
  usersIntro:
    'Two sides of the same book: the publisher whose title is the business, and the college that buys for many students at once.',
  chartNote:
    'This started with one email. A publisher of an annual textbook asked whether a book could be downloaded indirectly, and whether a college could buy for a whole class without handing out the file.\n\nThe first model we already had was a paywall: one person pays, and that person can read. It did not fit a college, or an author who is paid by the institution and then needs to hand out access. What shipped is a seat the author assigns. Annual editions stay separate, and a correction is made once on the file the seat opens.\n\nThe notes on the board are what he raised. The surfaces that came out of them are in Key experiences: a paywall that keeps the file shut, seats a college can assign, and a gate that refuses anyone without a seat.',
  impactStats: [
    { value: 72, label: 'Hours from the Sunday email to Wednesday production', icon: 'bolt' },
    { value: 140, label: 'Security checks that held, across 7 runs', icon: 'fingerprint' },
    { value: 1, label: 'Publisher, with a January intake still ahead', icon: 'feather' },
  ],
  impactQuestionsTitle: 'The questions a sale has to answer',
  impactQuestions: [
    { icon: 'lock', question: 'Can this file leak?', detail: 'A buyer should not walk away with a portable copy to pass around.' },
    { icon: 'people-circle', question: 'Who gets a seat?', detail: 'The author assigns a seat to a student. Each student has their own account.' },
    { icon: 'layers', question: 'Does last year’s book unlock this year?', detail: 'Each edition is sold on its own. A past purchase does not open the next one.' },
    { icon: 'document', question: 'Can a correction reach every reader?', detail: 'A fix is made once, on the file the seat opens, so every reader sees it.' },
    { icon: 'money-hand', question: 'How does the college pay?', detail: 'The college pays the author the way it already does. Kahana charges for the seat.' },
  ],
  impactNote:
    'The feature reached production on Wednesday, November 18, after the email the previous Sunday. All 140 checks held, and a live test confirmed a private PDF could not be taken. There is no seat count yet. He plans to come back around a January student intake. What remains is whether seats get assigned, and whether this works for other authors.',
  measuringNext: [
    'Seats purchased after the January intake',
    'Whether a seat actually expires',
    'Paywall visits that do not receive the file',
    'Whether another author uses seats after this publisher',
  ],
  userTypes: [
    {
      key: 'author-publisher',
      title: 'Author / publisher',
      eyebrow: 'User type 1',
      icon: 'lock',
      role: 'The title is the business',
      bullets: [
        { text: 'He asked whether a book can be downloaded “indirectly.”', icon: 'lock' },
        { text: 'Students who can read offline sometimes extract the file and share it.', icon: 'document' },
        { text: 'Each year’s edition should be sold on its own.', icon: 'layers' },
        { text: 'A correction has to reach every reader, not a downloaded copy.', icon: 'pen' },
        { text: 'He needed to be paid in his own currency.', icon: 'money-hand' },
      ],
    },
    {
      key: 'college',
      title: 'College and students',
      eyebrow: 'User type 2',
      icon: 'people-circle',
      role: 'Many readers, one purchase',
      bullets: [
        { text: 'Institutions buy for many students at once.', icon: 'people-circle' },
        { text: 'Each student needs their own account, so a seat cannot be forwarded.', icon: 'lock' },
        { text: 'Students who cannot afford data still have the hard copy.', icon: 'document' },
        { text: 'A past purchase should not unlock the next edition.', icon: 'layers' },
      ],
    },
  ],
  featureMap: [
    {
      title: 'Paywall',
      icon: 'money-hand',
      chips: [
        '“Can a book be downloaded indirectly?”',
        '“One person pays, and that person can read.”',
        '“A preview is not the file.”',
        '“The file stays shut.”',
      ],
      frame: { src: PAYWALL, title: 'A locked hub. The file stays shut.' },
    },
    {
      title: 'Seats',
      icon: 'people-circle',
      chips: [
        '“A college buys for many students.”',
        '“Each student uses their own account.”',
        '“$1 a seat a month, or $10 a year.”',
        '“The college still pays the author outside Kahana.”',
      ],
      frame: { src: SEATS, title: 'Seats an author can assign' },
    },
    {
      title: 'Editions',
      icon: 'layers',
      chips: [
        '“Each year’s edition is sold on its own.”',
        '“Last year’s purchase does not unlock this year’s book.”',
        '“A correction is made once, on the file the seat opens.”',
        '“Offline stayed off for this publisher.”',
      ],
      frame: { src: SEATS, title: 'A seat for this edition' },
    },
    {
      title: 'The gate',
      icon: 'lock',
      chips: [
        '“Can someone enter without paying?”',
        '“140 checks held across 7 runs.”',
        '“A private PDF could not be taken.”',
        '“A seat is what opens the file.”',
      ],
      frame: { src: GATE, title: 'No seat, no file' },
    },
  ],
  experiences: [
    {
      id: 'paywall',
      label: 'The paywall',
      icon: 'money-hand',
      blurb:
        'A reader can see what the book is. The file stays shut until someone has a seat.',
      frame: { src: PAYWALL, title: 'A locked hub. The file stays shut.' },
    },
    {
      id: 'seats',
      label: 'Hub seats',
      icon: 'people-circle',
      blurb:
        'The author buys seats and assigns them. $1 a month or $10 a year. The college still pays the author outside Kahana.',
      frame: { src: SEATS, title: 'Seats an author can assign' },
    },
    {
      id: 'gate',
      label: 'The gate',
      icon: 'lock',
      blurb:
        'A person without a seat cannot open the file. In the live test, a private PDF could not be taken.',
      frame: { src: GATE, title: 'No seat, no file' },
    },
  ],
  aiWorkflow: kahanaAiWorkflow(
    'From a Sunday email to production on Wednesday: a business case, prototypes, a security pass on the access rules, then Firebase, Heroku, and Mixpanel for the seat and paywall events we are ready to measure.',
  ),
  tldr: {
    challenge:
      'Selling a digital product usually means handing over the file and losing control the moment it downloads.',
    impact:
      'Seats reached production in 72 hours, and 140 security checks held. One publisher is still ahead of a January intake. There is no seat count and no revenue result.',
    bullets: [
      'Five questions: Can this file leak? Who gets a seat? Does last year’s book unlock this year? Can a correction reach every reader? How does the college pay?',
      'A paywall for one reader did not fit a college. A seat the author assigns did.',
      'The college pays the author outside Kahana. Kahana charges $1 a seat a month or $10 a year.',
      'Honest next: whether seats get assigned after the January intake. Do not invent a sale.',
    ],
  },
};
