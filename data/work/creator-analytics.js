const { kahanaAiWorkflow } = require('./shared');

module.exports = {
  slug: 'creator-analytics',
  blogSlug: 'case-study-creator-growth-analytics',
  title: 'Creator growth analytics',
  tagline: 'Giving creators and artists the tools and insights to grow their careers',
  seoTitle: 'Creator growth analytics | Adam Kershner | Kahana',
  seoDescription:
    'How Kahana designed creator dashboards and an AI Agent for views, earnings, pricing, and getting off zero, without invented vanity metrics.',
  role: 'Lead Product Designer',
  years: 'December, 2026',
  yearsLabel: 'When',
  inProgress: true,
  scope: 'Strategy, design, research, frontend',
  portfolioBackHref: '/portfolio/adam-kershner',
  liveHref: 'https://kahana.io/analytics?tab=author',
  liveLabel: 'Open creator analytics',
  leadImages: [
    {
      src: '/images/work/drawing-on-the-floor.png',
      alt: 'A child lying on the floor, drawing on a sheet of paper',
    },
  ],
  leadHover: {
    src: '/images/work/adam-writing.jpg',
    alt: 'Adam Kershner writing in a notebook on a red couch',
  },
  overviewLead:
    'Most people who upload to a creator platform never get from zero to a first dollar or a real audience. Kahana already has 6,687 users and paid subscribers, and creators have already kept $30,783 from hub sales after our 5% fee. That money came in before these analytics and affiliate tools existed.\n\nThe new suite is being built so the people who are already earning can see what is working and grow it, and so the much larger group who have not earned yet can follow the same path. We designed it around four plain questions a creator can ask.',
  overviewQuestions: [
    'Is anyone engaging with this?',
    'Is it earning?',
    'What should I charge?',
    'What do I do next?',
  ],
  challenge:
    'Marketplace creators stall when analytics assume they already know what to chart. Creating and uploading content is not the same as earning from it.',
  challengeChart: 'threshold',
  toc: [
    { id: 'overview', label: 'Overview' },
    { id: 'impact', label: 'Impact' },
    { id: 'users', label: 'Users' },
    { id: 'feature-map', label: 'Feature Map' },
    { id: 'process', label: 'Process' },
    { id: 'iterations', label: 'Iterations' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'ai-workflow', label: 'AI Workflow' },
    { id: 'deep-read', label: 'Deep read' },
  ],
  beforeAfter: {
    title: 'Studio before vs after',
    before: {
      label: 'Before',
      headline: 'No performance surface',
      bullets: [
        'Creators could publish a hub and still not see whether anyone opened it',
        'Earnings lived in Stripe emails, not a trend a creator could read',
        'New creators with zero personal history had no honest way to pick a first price',
        'Follow-up questions meant opening Mixpanel or guessing',
      ],
    },
    after: {
      label: 'After',
      headline: 'Four questions, one studio',
      bullets: [
        'Views over time in a familiar studio layout (Highcharts period charts)',
        'Earnings trends kept separate from library-wide pricing intelligence',
        'Category price ranges for creators who have never sold yet',
        'An AI Agent for plain-language follow-ups on the same analytics context',
      ],
    },
    craftNote:
      'Chart craft: creator analytics period views and earnings use Highcharts in the React product app. We do not claim D3 authorship on these surfaces.',
  },
  usersIntro:
    'Two creator modes show up again and again: people still finding signal, and people who already have signal and need cleaner next moves.',
  chartNote:
    'We started by listening. Surveys, NPS, in-person interviews, social listening, and the messages that come in through support kept returning to the same stuck moment: the work is in the world, and the creator still cannot tell if anyone is engaging with it, if it is earning, what to charge, or what to do next.\n\nWe clustered what we heard into the columns on the board, in the words that kept showing up. Views and earnings became their own charts, a public price range covers creators who have never sold, affiliates let other people carry the work, and an AI Agent sits on the same screen for the follow-up in ordinary language. Those surfaces are in Key experiences. The period charts are Highcharts on React.',
  impactStats: [
    { value: '6,687', label: 'Users and paid subscribers already on Kahana', icon: 'confirm', growing: true },
    { value: '$30.8k', label: 'Earned by creators before leveraging the new tools below', icon: 'confirm', growing: true },
    { value: 211, label: 'Hub purchases behind that $30.8k', icon: 'confirm', growing: true },
  ],
  impactQuestions: [
    { icon: 'monitor', question: 'Is anyone engaging with this?', detail: 'A hub can be live and still have no sign that a person opened it.' },
    { icon: 'money-hand', question: 'Is it earning?', detail: 'Money arrives as a receipt, not a trend a creator can read.' },
    { icon: 'dollar', question: 'What should I charge?', detail: 'With no sales history, the first price is a guess.' },
    { icon: 'chat-box', question: 'What do I do next?', detail: 'The chart ends, and the move off zero is still unclear.' },
  ],
  impactNote:
    'Creators kept $30,783 from 211 hub purchases after the 5% fee, before analytics and affiliates existed (purchases under $3 excluded; no creators named). The new tools are meant to amplify that revenue and help the creators who have not earned yet follow it. Dashboard open-rate instrumentation is next; we do not invent chart-lift KPIs.',
  measuringNext: [
    'Dashboard open rate after launch',
    'AI Agent use alongside charts',
    'First view → first sale activation',
    'Resurrection return after dormant outreach',
  ],
  userTypes: [
    {
      key: 'zero-to-one',
      title: 'Zero-to-one creator',
      eyebrow: 'User type 1',
      icon: 'bonsai',
      person: 'Tay Ladd',
      role: 'Brand-deal bundle · 665 views',
      social: {
        platform: 'tiktok',
        handle: '@thecorporatedogmom',
        href: 'https://www.tiktok.com/@thecorporatedogmom',
      },
      portrait: {
        src: '/images/success-stories/tay-avatar.png',
        alt: 'Tay Ladd',
      },
      bullets: [
        { text: 'Uploading hubs but unsure if anyone is watching', icon: 'monitor' },
        { text: 'Needs plain answers, not a chart builder', icon: 'chat-box' },
        { text: 'Stuck on what to charge with no personal history', icon: 'money-hand' },
        { text: 'Wants a next step off zero (affiliates, pricing, paywall)', icon: 'bonsai' },
      ],
    },
    {
      key: 'scaling',
      title: 'Scaling creator',
      eyebrow: 'User type 2',
      icon: 'wave-graph',
      person: 'Amy Wang',
      role: 'Internship guide · 28k views',
      social: {
        platform: 'youtube',
        handle: '@wamyy5',
        href: 'https://www.youtube.com/@wamyy5',
      },
      portrait: {
        src: '/images/success-stories/amy-avatar.png',
        alt: 'Amy Wang',
      },
      bullets: [
        { text: 'Already has views or sales and needs trend lines', icon: 'wave-graph' },
        { text: 'Compares hubs, earnings, and affiliate performance', icon: 'layers' },
        { text: 'Cares who recommends their work (open vs approval)', icon: 'shake-hands' },
        { text: 'Asks follow-ups in the AI Agent instead of exporting CSVs', icon: 'chat-box' },
      ],
    },
  ],
  featureMap: [
    {
      title: 'Views',
      icon: 'monitor',
      chips: ['“Did anyone open this?”', '“Show me the last few weeks”', '“Where did the views come from?”', '“Put it where I already look”'],
      frame: {
        src: '/prototypes/kahana-creator-analytics/index.html?embed=1&chat=1#analytics',
        title: 'Creator analytics studio',
      },
    },
    {
      title: 'Earnings',
      icon: 'money-hand',
      chips: ['“Did those opens turn into money?”', '“I only see sales when Stripe emails me”', '“Break earnings out by hub”', '“Count direct sales and Premium”'],
      frame: {
        src: '/prototypes/kahana-creator-analytics/index.html?embed=1&chat=1#analytics',
        title: 'Creator analytics studio',
      },
    },
    {
      title: 'Library pricing',
      icon: 'seo',
      chips: ['“I have never sold. What do people charge?”', '“Show me hubs in my category”', '“Give me a range I can sit inside”', '“Use public prices”'],
      frame: {
        src: '/prototypes/kahana-creator-analytics/index.html?embed=1&chat=1#pricing',
        title: 'Library pricing',
      },
    },
    {
      title: 'Affiliates',
      icon: 'shake-hands',
      chips: ['“Other people could recommend this for me”', '“I want to approve who earns a cut”', '“Show the split before I turn it on”', '“Let me pause it”'],
      frame: {
        src: '/prototypes/kahana-affiliate/Prototype.dc.html?embed=1',
        title: 'Affiliate program',
      },
    },
    {
      title: 'AI Agent',
      icon: 'chat-box',
      chips: ['“Let me ask in ordinary language”', '“Explain this dip from my own numbers”', '“What should I do next?”', '“Keep the answer next to the charts”'],
      frame: {
        src: '/prototypes/kahana-creator-analytics/index.html?embed=1&chat=1#analytics',
        title: 'AI Agent beside the charts',
      },
    },
  ],
  experiences: [
    {
      id: 'views',
      label: 'Views and earnings',
      icon: 'wave-graph',
      blurb:
        'Period charts for hub views and earnings, so a creator can see whether anyone is watching and whether it is paying.',
      frame: {
        src: '/prototypes/kahana-creator-analytics/index.html?embed=1&chat=1#analytics',
        title: 'Creator analytics, views and earnings',
      },
    },
    {
      id: 'pricing',
      label: 'Library pricing',
      icon: 'seo',
      blurb:
        'Category price ranges from public hubs, so a creator with no sales history can still see what similar work has sold for.',
      frame: {
        src: '/prototypes/kahana-creator-analytics/index.html?embed=1&chat=1#pricing',
        title: 'Library pricing',
      },
    },
    {
      id: 'field',
      label: 'Hub price',
      icon: 'pen',
      blurb:
        'The price sits on the hub itself, with the market range beside it, before a reader ever hits the paywall.',
      frame: {
        src: '/prototypes/kahana-creator-analytics/index.html?embed=1&chat=1#field',
        title: 'Hub price field',
      },
    },
    {
      id: 'affiliates',
      label: 'Affiliates',
      icon: 'shake-hands',
      blurb:
        'Creators choose an open or approval program and a visible commission split, so other people can recommend the hub and earn a cut.',
      frame: {
        src: '/prototypes/kahana-affiliate/Prototype.dc.html?embed=1',
        title: 'Affiliate program',
      },
    },
  ],
  aiWorkflow: kahanaAiWorkflow(
    'Design and ship loop for this work: business case and prototypes with AI assistance, implementation in Cursor, Highcharts in the React analytics studio, backend on Firebase, product on Heroku, measurement in Mixpanel.',
  ),
  tldr: {
    challenge:
      'Creators get features and charts before they know what to measure. Most never move from zero to a first dollar or a clear audience signal.',
    impact:
      'Kahana already has 6,687 users and paid subscribers, and creators have already kept $30,783 from hub sales. That happened before these analytics and affiliate tools. The suite is being built so earners can grow that revenue and so most creators, who have not earned yet, can follow the same path.',
    bullets: [
      'The $30,783 was earned before analytics and affiliates. The new tools exist to grow it, and to help creators who have not earned yet follow it.',
      'Four creator questions: Is anyone engaging with this? Is it earning? What should I charge? What do I do next?',
      'Separate personal earnings from library-wide price intelligence. New creators have no history to chart.',
      'Honest next: instrument how earners use the suite to grow further; do not invent chart-lift KPIs.',
    ],
  },
};
