const { DEFAULT_TOC, kahanaAiWorkflow } = require('./shared');

module.exports = {
  slug: 'recommendation-engine',
  blogSlug: 'case-study-recommendation-engine',
  title: 'Recommendation engine',
  tagline: 'A feed you can read and change',
  seoTitle: 'Recommendation engine | Adam Kershner | Kahana',
  seoDescription:
    'For You is a ranking you can inspect and tune. We measured where it falls short, and say clearly what has not shipped yet.',
  role: 'Lead Product Designer',
  years: '2025–2026',
  scope: 'Strategy, design, discovery, research',
  portfolioBackHref: '/portfolio/adam-kershner',
  liveHref: 'https://kahana.io/library?tab=for-you',
  liveLabel: 'Open For You on Kahana',
  heroDemo: 'ForYouDemo',
  overviewLead:
    'People want a feed that knows them. Most platforms deliver one that knows what is popular. For You on Kahana is a ranking you can read and change, with honest notes on what we measured and what redesign is still proposed.',
  challenge:
    'Content is abundant; attention is not. Browse-first discovery frustrates people, and black-box recommenders hide why something showed up. A library should not hand everyone the same shelf of bestsellers.',
  toc: DEFAULT_TOC,
  impactStats: [
    { value: 1, label: 'Live For You ranking you can inspect' },
    { value: 1, label: 'In-product algorithm tuner' },
    { value: 0, label: 'Claimed Netflix-scale coverage lift' },
    { value: 1, label: 'Redesign documented as not yet shipped' },
  ],
  impactNote:
    'Industry figures in the essay are cited context, not Kahana outcomes. We do not invent click-through lifts for For You.',
  measuringNext: [
    'For You open and dwell',
    'Tuner save rate',
    'Taste set / cleared events',
    'Zero-result recovery after filters',
  ],
  usersIntro:
    'Two discovery modes: learners who want a shelf that fits, and creators who need fair discovery without gaming a black box.',
  userTypes: [
    {
      key: 'learner',
      title: 'Learner / browser',
      eyebrow: 'User type 1',
      icon: 'compass',
      bullets: [
        'Tired of the same popular shelf everywhere',
        'Wants to see and change why items rank',
        'Marks For you / Not for you as taste',
        'Needs filters that do not dead-end the feed',
      ],
    },
    {
      key: 'creator',
      title: 'Library creator',
      eyebrow: 'User type 2',
      icon: 'chart',
      bullets: [
        'Needs discovery that is not pure popularity',
        'Cares about categories and preview quality',
        'Wants transparency over opaque boosts',
        'Benefits when taste signals stay honest',
      ],
    },
  ],
  featureMapIntro: 'Capabilities grouped around inspectable ranking: signals, taste, and what stays proposed.',
  featureMap: [
    {
      title: 'For You',
      icon: 'star',
      chips: ['Live ranking', 'Readable weights', 'Sample tuner', 'Library tab'],
    },
    {
      title: 'Taste',
      icon: 'vote',
      chips: ['For you / Not for you', 'Entity-level feedback', 'Clears remembered', 'No silent dark patterns'],
    },
    {
      title: 'Signals',
      icon: 'wave-graph',
      chips: ['Enabled signal set', 'Topic affinity', 'Recency / quality', 'Creator can inspect'],
    },
    {
      title: 'Browse',
      icon: 'seo',
      chips: ['Search attribution', 'Filters + tags', 'Preview reels', 'Zero-result honesty'],
    },
    {
      title: 'Proposed',
      icon: 'pen',
      chips: ['Redesign documented', 'Not claimed as live', 'Measured gaps first', 'Ship when ready'],
    },
  ],
  experiences: [
    {
      id: 'for-you',
      label: 'For You tuner',
      blurb: 'Adjust sample weights and walk the tour. Nothing saves to an account.',
      demo: 'ForYouDemo',
    },
    {
      id: 'graph',
      label: 'Knowledge graph',
      blurb: 'How hubs, files, and authors connect in the library.',
      demo: 'KnowledgeGraphDemo',
    },
  ],
  aiWorkflow: kahanaAiWorkflow(
    'Discovery brief → AI-assisted ranking UX → Cursor for For You surfaces → Firebase signals → Heroku Library tab → Mixpanel for taste and feed events.',
  ),
  tldr: {
    challenge:
      'Most feeds optimize for popularity and hide the ranking. A library needs a shelf you can understand and change.',
    impact:
      'For You is live with an inspectable tuner. The deeper redesign is documented and not pretended as shipped. No fake lift numbers.',
    bullets: [
      'Readable ranking and in-product algorithm controls.',
      'Taste signals (For you / Not for you) as first-class feedback.',
      'Honest separation of live vs proposed work.',
      'Measurement plan before claiming discovery success.',
    ],
  },
};
