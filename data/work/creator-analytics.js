const { DEFAULT_TOC, kahanaAiWorkflow } = require('./shared');

module.exports = {
  slug: 'creator-analytics',
  blogSlug: 'case-study-creator-growth-analytics',
  title: 'Creator growth analytics',
  tagline: 'Insights that stay honest',
  seoTitle: 'Creator growth analytics | Adam Kershner | Kahana',
  seoDescription:
    'How Kahana designed creator dashboards and Ask Kahana for views, earnings, pricing, and getting off zero, without invented vanity metrics.',
  role: 'Founder',
  years: '2026',
  scope: 'Strategy, product, research',
  portfolioBackHref: '/portfolio/adam-kershner',
  liveHref: 'https://kahana.io/analytics?tab=author',
  liveLabel: 'Open creator analytics',
  heroDemo: 'CreatorAnalyticsStudioDemo',
  overviewLead:
    'Creators get features and charts before they know what to measure, and most never move from zero to a first dollar. We designed Kahana analytics around four plain questions, separate personal earnings from library-wide pricing, and wired Ask Kahana so creators can ask in language, not dashboards.',
  challenge:
    'Marketplace creators stall when analytics assume they already know what to chart. Having a hub is not the same as earning from it. We needed surfaces that answer “is anyone seeing this?”, “is it earning?”, “what should I charge?”, and “what do I do next?”, without forcing a first-time creator into Mixpanel.',
  toc: DEFAULT_TOC,
  usersIntro:
    'Two creator modes show up again and again: people still finding signal, and people who already have signal and need cleaner next moves.',
  featureMapIntro:
    'Capabilities grouped the way creators ask, not the way databases are modeled.',
  impactStats: [
    { value: 4, label: 'Creator questions we design around' },
    { value: 3, label: 'Analytics surfaces shipped or in flight' },
    { value: 2, label: 'Revenue views kept separate' },
    { value: 1, label: 'Ask Kahana path on analytics' },
  ],
  impactNote:
    'These are product-structure counts, not vanity lift. We do not invent user or revenue outcomes we have not measured.',
  measuringNext: [
    'Dashboard open rate after launch',
    'Ask Kahana use alongside charts',
    'First view → first sale activation',
    'Resurrection return after dormant outreach',
  ],
  userTypes: [
    {
      key: 'zero-to-one',
      title: 'Zero-to-one creator',
      eyebrow: 'User type 1',
      icon: 'seed',
      bullets: [
        'Uploading hubs but unsure if anyone is watching',
        'Needs plain answers, not a chart builder',
        'Stuck on what to charge with no personal history',
        'Wants a next step off zero (affiliates, pricing, paywall)',
      ],
    },
    {
      key: 'scaling',
      title: 'Scaling creator',
      eyebrow: 'User type 2',
      icon: 'chart',
      bullets: [
        'Already has views or sales and needs trend lines',
        'Compares hubs, earnings, and affiliate performance',
        'Cares who recommends their work (open vs approval)',
        'Asks follow-ups in Ask Kahana instead of exporting CSVs',
      ],
    },
  ],
  featureMap: [
    {
      title: 'Views',
      icon: 'monitor',
      chips: ['Hub opens over time', 'Period charts', 'Sources when Growth', 'Familiar studio placement'],
    },
    {
      title: 'Earnings',
      icon: 'money-hand',
      chips: ['Direct sales', 'Premium Network', 'Trend, not one email', 'Per-hub breakdown'],
    },
    {
      title: 'Library pricing',
      icon: 'seo',
      chips: ['Category medians', 'Purchase-weighted ranges', 'No personal history required', 'Aggregate only'],
    },
    {
      title: 'Affiliates',
      icon: 'shake-hands',
      chips: ['Open or approval', 'Commission split bar', 'Pause / remove', 'Find Hubs marketplace'],
    },
    {
      title: 'Ask Kahana',
      icon: 'chat-box',
      chips: ['Plain-language Q&A', 'Analytics context', 'Pricing + creator fuse', 'No analyst degree'],
    },
  ],
  experiences: [
    {
      id: 'studio',
      label: 'Creator studio',
      blurb: 'Sample hubs from day one to first sales, labeled as demo data.',
      demo: 'CreatorAnalyticsStudioDemo',
    },
    {
      id: 'pricing',
      label: 'Library pricing',
      blurb: 'Cross-library price intelligence for categories.',
      demo: 'LibraryPricingDemo',
    },
    {
      id: 'affiliates',
      label: 'Affiliates',
      blurb: 'Open vs approval programs and transparent splits.',
      demo: 'AffiliateProgramDemo',
    },
    {
      id: 'threshold',
      label: 'Marketplace shape',
      blurb: 'Why most channels never clear monetization thresholds.',
      demo: 'CreatorThresholdPie',
    },
  ],
  aiWorkflow: kahanaAiWorkflow(
    'Design and ship loop for this work: business case and prototypes with AI assistance, implementation in Cursor, backend on Firebase, product on Heroku, measurement in Mixpanel.',
  ),
  tldr: {
    challenge:
      'Creators get features and charts before they know what to measure. Most never move from zero to a first dollar or a clear audience signal.',
    impact:
      'We do not invent lift numbers. Dashboards and Ask Kahana are shipping so returning creators can see views, earnings, pricing context, and a next step, then we measure open rates and activation after launch.',
    bullets: [
      'Four creator questions: Is anyone seeing it? Is it earning? What should I charge? What do I do next?',
      'Separate personal earnings from library-wide price intelligence. New creators have no history to chart.',
      'Affiliate program with open vs approval modes and transparent commission splits.',
      'Honest results: planned metrics and resurrection sequencing, not fake KPIs.',
    ],
  },
};
