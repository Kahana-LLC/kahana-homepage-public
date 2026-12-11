const { kahanaAiWorkflow } = require('./shared');

const TICKET = '/prototypes/kahana-design-cycle/index.html?embed=1#ticket';
const SEATS = '/prototypes/kahana-hub-seats/index.html?embed=1#seats';
const CLOSE = '/prototypes/kahana-design-cycle/index.html?embed=1#close';

module.exports = {
  slug: 'end-to-end-design-system',
  blogSlug: 'design-process-cycle',
  title: 'End-to-end design system',
  tagline: 'From a customer ticket to production in 72 hours',
  seoTitle: 'End-to-end design system | Adam Kershner | Kahana',
  seoDescription:
    'How a Sunday support email became seat licenses in production by Wednesday, through a design system and a loop the team can run again.',
  role: 'Lead Product Designer',
  years: '2025–2026',
  yearsLabel: 'When',
  inProgress: true,
  scope: 'Strategy, design, process, execution',
  portfolioBackHref: '/portfolio/adam-kershner',
  liveHref: 'https://app.kahana.io/billing',
  liveLabel: 'Open hub seats',
  related: {
    href: '/work/selling-access',
    label: 'Read the seats study',
  },
  overviewLead:
    'A publisher emailed support on a Sunday. He asked whether a textbook could be read without handing the student a file. By Wednesday the feature was in production: seat licenses, two billing plans, multi-user access, a security review, and a demo in his inbox.\n\nThe speed came from a cycle the team can run again, not from a heroic week. A lead product designer, a UX/UI designer, an engineer, and a security engineer each take one handoff. The board is in Linear. One card, one request. A card has to answer a few things before anyone builds.',
  overviewQuestions: [
    'What is the problem, not the feature?',
    'Who has the card?',
    'How does this tie to cost and revenue?',
    'What is the core path to test?',
    'What has to stay shut?',
  ],
  challenge:
    'A support ticket dies when it is treated as a feature request. “Add download protection” is a feature. “A publisher’s year of sales can disappear if one student walks away with the file, and colleges buy in bulk” is the problem. The suite of features falls out of the second sentence. Done is not a prototype and not a merged pull request. Done is a real request, a tested answer, and an agreed line from that work to cost and revenue.',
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
    title: 'A ticket before vs after',
    before: {
      label: 'Before',
      headline: 'A ticket that waits',
      bullets: [
        'The request lives in someone’s inbox',
        'The team debates a feature name before the problem is written',
        'A prototype and a merged pull request can both be called done',
        'The person who asked hears about it later, if at all',
      ],
    },
    after: {
      label: 'After',
      headline: 'A card that walks the loop',
      bullets: [
        'One card holds the problem, the users, and the case',
        'Engineering builds from the HTML, not from a description of a screen',
        'Security stays on the step until the key checks are green',
        'The person who asked gets the demo and books the following week. Nobody has paid yet',
      ],
    },
  },
  usersIntro:
    'Two sides of the same card: the publisher who wrote on Sunday, and the team that walked the card from backlog to his inbox.',
  chartNote:
    'This started as one support email. A publisher asked whether a textbook could be read without handing the student the file. The card wrote that as a problem, not as “add download protection.”\n\nThe design system was already loaded, so the prototype looked like the product. Engineering built from that HTML. On staging, the path was the one he asked for: an author can buy seats and assign them, and a student who was not assigned cannot open the book. Security held 140 of 140 checks across 7 runs. Two follow-ups stayed open. They did not reopen the gate.\n\nThe notes on the board are the handoffs. Key experiences follow them: the card, the note that went back, and the seats screen the demo walked through. In that note the university still pays him, Kahana sells the seat, and the 200-copy figures are an example. He booked a 15-minute walkthrough for the following week. The full write-up of the seats themselves is the selling-access study.',
  impactStats: [
    { value: 72, label: 'Hours from the Sunday email to Wednesday production', icon: 'bolt' },
    { value: 140, label: 'Security checks that held, across 7 runs', icon: 'fingerprint' },
    { value: 1, label: 'Walkthrough booked for the following week', icon: 'feather' },
  ],
  impactQuestionsTitle: 'What a card has to answer',
  impactQuestions: [
    { icon: 'pen', question: 'What is the problem?', detail: 'The card starts with the publisher’s constraint, not with a feature name.' },
    { icon: 'people-circle', question: 'Who has the card?', detail: 'The column says who has it. A bug sends the card back and starts a new cycle.' },
    { icon: 'layers', question: 'Does the prototype match the product?', detail: 'The design system is loaded once, so a new prototype looks like Kahana.' },
    { icon: 'fingerprint', question: 'Did the checks hold?', detail: '20 scenarios, across 7 randomized runs. 140 of 140 stayed green. A private PDF could not be taken.' },
    { icon: 'chat-box', question: 'Did the person who asked get the demo?', detail: 'The note explained seats, the security result, and that the university still pays him. A recording went with it.' },
    { icon: 'phone', question: 'Can students read offline?', detail: 'The publisher decides. The apps are still in development, and a saved copy stays inside the app.' },
    { icon: 'money-hand', question: 'Did anyone pay?', detail: 'He booked a 15-minute walkthrough for the following week. Nobody has paid.' },
  ],
  impactNote:
    'Seats reached production on Wednesday, and the demo was in his inbox. He booked a 15-minute walkthrough for the following week. Nobody has paid. Two follow-ups stayed open and did not reopen the gate. After a beta, the order is adoption, then activation, then usage, and only then revenue.',
  measuringNext: [
    'Whether he assigns seats after the January intake',
    'Whether another author walks the same loop',
    'Adoption before any revenue claim',
    'The two follow-ups that stayed open',
  ],
  userTypes: [
    {
      key: 'publisher',
      title: 'The publisher',
      eyebrow: 'User type 1',
      icon: 'lock',
      role: 'The ticket',
      bullets: [
        { text: 'He asked whether a textbook could be read without handing the student the file.', icon: 'lock' },
        { text: 'A year of sales can disappear if one student walks away with the file.', icon: 'document' },
        { text: 'Colleges buy for many students at once.', icon: 'people-circle' },
        { text: 'By Wednesday he had seats in production and a demo in his inbox.', icon: 'feather' },
        { text: 'The university can keep paying him. Kahana does not take a cut of that payment.', icon: 'money-hand' },
        { text: 'He booked a 15-minute walkthrough for the following week. It was not a sale.', icon: 'chat-box' },
      ],
    },
    {
      key: 'team',
      title: 'The team',
      eyebrow: 'User type 2',
      icon: 'user-network',
      role: 'Design, build, security, demo',
      bullets: [
        { text: 'One card, one handoff. The column says who has it.', icon: 'layers' },
        { text: 'The design system is loaded once, so a new prototype looks like the product.', icon: 'pen' },
        { text: 'Engineering builds from the HTML, not from a slide deck.', icon: 'document' },
        { text: 'Security stays on the step until the key checks are green.', icon: 'fingerprint' },
        { text: 'After launch, thank the people on the handoffs, then watch adoption before revenue.', icon: 'shake-hands' },
      ],
    },
  ],
  featureMap: [
    {
      title: 'The card',
      icon: 'pen',
      chips: [
        '“A publisher emailed on Sunday.”',
        '“A year of sales can disappear if one student walks away with the file.”',
        '“Add download protection is a feature. The problem is the file.”',
        '“Six sections, one card.”',
      ],
      frame: { src: TICKET, title: 'One card for the Sunday email' },
    },
    {
      title: 'The system',
      icon: 'layers',
      chips: [
        '“The design system is loaded once.”',
        '“A new prototype looks like the product.”',
        '“A Loom is enough. The transcript is the handoff.”',
        '“Several cards can move at once.”',
      ],
      frame: { src: TICKET, title: 'One card for the Sunday email' },
    },
    {
      title: 'The handoff',
      icon: 'document',
      chips: [
        '“Engineering builds from the HTML.”',
        '“Not a slide deck, and not the video.”',
        '“An author can buy seats and assign them.”',
        '“A student who was not assigned cannot open the book.”',
      ],
      frame: { src: SEATS, title: 'The HTML engineering built from' },
    },
    {
      title: 'The close',
      icon: 'fingerprint',
      chips: [
        '“The university still pays him. Kahana does not take a cut of that.”',
        '“$1 a seat a month, or $10 a year.”',
        '“200 copies at R350 is an example, not a receipt.”',
        '“20 scenarios, 140 checks. A private PDF could not be taken.”',
        '“Offline stays his choice. The apps are not out yet.”',
      ],
      frame: { src: CLOSE, title: 'The note that went back' },
    },
  ],
  experiences: [
    {
      id: 'ticket',
      label: 'The card',
      icon: 'pen',
      blurb:
        'One sample card. The Sunday problem, written so the team can see it, with the six sections every case uses.',
      frame: { src: TICKET, title: 'One card for the Sunday email' },
    },
    {
      id: 'close',
      label: 'The note',
      icon: 'chat-box',
      blurb:
        'The university still pays him. The 200-copy figures are the example in the note. He booked a walkthrough for the following week.',
      frame: { src: CLOSE, title: 'The note that went back' },
    },
    {
      id: 'seats',
      label: 'Seats',
      icon: 'people-circle',
      blurb:
        'What the demo walked through. Buy seats, assign them, and the file stays shut. This demo does not charge a card.',
      frame: { src: SEATS, title: 'Seats the demo walked through' },
    },
  ],
  aiWorkflow: kahanaAiWorkflow(
    'From a Sunday email to production on Wednesday: a business case on one card, a prototype from the design system, a build against that HTML, staging, a security pass, then the demo back to the person who asked.',
  ),
  tldr: {
    challenge:
      'A support ticket dies when the team treats it as a feature name instead of a problem.',
    impact:
      'Seats reached production in 72 hours, 140 security checks held, and he booked a walkthrough for the following week. Nobody has paid.',
    bullets: [
      'Five questions before anyone builds: What is the problem? Who has the card? How does it tie to cost and revenue? What is the core path? What has to stay shut?',
      'The design system is loaded once. Engineering builds from the HTML.',
      'Security stays on the step until the key checks are green. Two follow-ups stayed open and did not reopen the gate.',
      'The 200-copy figures are the example in the note, not a receipt. Adoption, then activation, then usage, and only then revenue.',
    ],
  },
};
