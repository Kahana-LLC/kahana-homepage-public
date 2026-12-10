const { kahanaAiWorkflow } = require('./shared');

module.exports = {
  slug: 'creator-analytics',
  blogSlug: 'case-study-creator-growth-analytics',
  title: 'Creator growth analytics',
  tagline: 'Insights that stay honest',
  seoTitle: 'Creator growth analytics | Adam Kershner | Kahana',
  seoDescription:
    'How Kahana designed creator dashboards and Ask Kahana for views, earnings, pricing, and getting off zero, without invented vanity metrics.',
  role: 'Lead Product Designer',
  years: '2025–2026',
  scope: 'Strategy, design, research, frontend',
  portfolioBackHref: '/portfolio/adam-kershner',
  liveHref: 'https://kahana.io/analytics?tab=author',
  liveLabel: 'Open creator analytics',
  heroDemo: 'CreatorAnalyticsStudioDemo',
  overviewLead:
    'Kahana already has 6,687 users, paid subscribers, and creators such as Amy Wang and Kelsey Vetter earning revenue on the platform. Creator analytics is not the adoption story by itself; it is how we ship our own sales and pricing data back so earners can accelerate and everyone else can follow those paths. We designed the suite around four plain questions, separate personal earnings from library-wide pricing, and Ask Kahana for follow-ups in language, not Mixpanel. Period charts ship in Highcharts on React. The same job on a streaming platform is turning plays, audience demographics, and monetization into clear next steps for artists.',
  challenge:
    'Marketplace creators stall when analytics assume they already know what to chart. Having a hub is not the same as earning from it. We needed surfaces that answer “is anyone seeing this?”, “is it earning?”, “what should I charge?”, and “what do I do next?”, without forcing a first-time creator into Mixpanel.',
  toc: [
    { id: 'overview', label: 'Overview' },
    { id: 'challenge', label: 'Challenge' },
    { id: 'before-after', label: 'Before / After' },
    { id: 'impact', label: 'Impact' },
    { id: 'users', label: 'Users' },
    { id: 'feature-map', label: 'Feature Map' },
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
        'Ask Kahana for plain-language follow-ups on the same analytics context',
      ],
    },
    craftNote:
      'Chart craft: creator analytics period views and earnings use Highcharts in the React product app. We do not claim D3 authorship on these surfaces.',
  },
  usersIntro:
    'Two creator modes show up again and again: people still finding signal, and people who already have signal and need cleaner next moves.',
  featureMapIntro:
    'Capabilities grouped the way creators ask, not the way databases are modeled.',
  impactStats: [
    { value: '6,687', label: 'Kahana users (platform adoption)' },
    { value: 4, label: 'Creator questions the suite answers' },
    { value: 3, label: 'Analytics surfaces shipped or in flight' },
    { value: '110+', label: 'Countries with Kahana creators' },
  ],
  impactNote:
    '6,687 users, paid subscribers, and creators earning on Kahana (including Amy Wang and Kelsey Vetter) are the adoption and monetization proof for the product. Analytics is framed as acceleration on top of that: ship sales/pricing data back so earners grow faster and others can copy what worked. Dashboard open-rate instrumentation is next; we do not invent chart-lift KPIs.',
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
    'Design and ship loop for this work: business case and prototypes with AI assistance, implementation in Cursor, Highcharts in the React analytics studio, backend on Firebase, product on Heroku, measurement in Mixpanel.',
  ),
  tldr: {
    challenge:
      'Creators get features and charts before they know what to measure. Most never move from zero to a first dollar or a clear audience signal.',
    impact:
      'Platform proof first: 6,687 users, paid subscribers, and creators earning on Kahana. Analytics then accelerates that revenue and helps others follow successful creators, with Highcharts views/earnings, library pricing, affiliates, and Ask Kahana.',
    bullets: [
      'Adoption and monetization precede the dashboard: people use Kahana and earn on it; analytics ships that signal back.',
      'Four creator questions: Is anyone seeing it? Is it earning? What should I charge? What do I do next?',
      'Separate personal earnings from library-wide price intelligence. New creators have no history to chart.',
      'Honest next: instrument how earners use the suite to grow further; do not invent chart-lift KPIs.',
    ],
  },
};
