const { DEFAULT_TOC, kahanaAiWorkflow } = require('./shared');

module.exports = {
  slug: 'selling-access',
  blogSlug: 'case-study-selling-access',
  title: 'Selling access securely',
  tagline: 'Paywalls without leaking the file',
  seoTitle: 'Selling access securely | Adam Kershner | Kahana',
  seoDescription:
    'From a publisher’s leak worry to seat licenses and Connect paywalls: access-based delivery tested before release.',
  role: 'Lead Product Designer',
  years: '2025–2026',
  scope: 'Strategy, design, security, monetization',
  portfolioBackHref: '/portfolio/adam-kershner',
  liveHref: 'https://kahana.io',
  liveLabel: 'Explore Kahana',
  heroDemo: 'HubSeatsDemo',
  overviewLead:
    'Creators who sell digital products usually hand over the file and lose control. We researched that leak problem with a publisher, then shipped access-based licensing, seats, and Connect paywalls, tested for security before a Wednesday release.',
  challenge:
    'Delivery means handing over the file. Templates, textbooks, and courses get resold or passed around, and the usual remedy is a slow takedown. For someone whose income depends on a title, one leak can undo a year of sales.',
  toc: DEFAULT_TOC,
  impactStats: [
    { value: 72, label: 'Hours from email to tested access feature', suffix: 'h' },
    { value: 5, label: 'Reader states we gate against' },
    { value: 2, label: 'Monetization paths: seats + Connect' },
    { value: 0, label: '“Download forever” as the default' },
  ],
  impactNote:
    'The 72-hour figure is the process story from the essay, not a claim about revenue lift. We do not invent conversion rates here.',
  measuringNext: [
    'Paid seat attachment rate',
    'Paywall conversion by hub category',
    'Security regression suite pass rate',
    'Refund / chargeback related to access confusion',
  ],
  usersIntro:
    'Two sides of the paywall: creators who need control after payment, and readers who still need a fair way in.',
  userTypes: [
    {
      key: 'author-publisher',
      title: 'Author / publisher',
      eyebrow: 'User type 1',
      icon: 'lock',
      bullets: [
        'Sells a title or pack that must not leak by default',
        'Needs seats, domains, or subscriptions, not a naked PDF',
        'Wants Connect payouts without building a storefront stack',
        'Cares that expired seats actually expire',
      ],
    },
    {
      key: 'buyer',
      title: 'Buyer / cohort',
      eyebrow: 'User type 2',
      icon: 'people',
      bullets: [
        'Pays for access for a clear window or seat',
        'Expects the content to open when entitled',
        'May join via invite, domain, or checkout',
        'Should never see a broken “file forever” promise',
      ],
    },
  ],
  featureMapIntro: 'Capabilities grouped around access control: who can read, for how long, and what cannot change.',
  featureMap: [
    {
      title: 'Paywall',
      icon: 'money-hand',
      chips: ['Price and trial', 'Connect checkout', 'Preview gallery', 'Honest locked state'],
    },
    {
      title: 'Seats',
      icon: 'people-circle',
      chips: ['Add / remove seats', 'Invites + domains', 'Manual or auto approval', 'Expiry enforced'],
    },
    {
      title: 'Access model',
      icon: 'lock',
      chips: ['No naked file handoff', 'Reader state matrix', 'Author always in', 'Collaborator roles'],
    },
    {
      title: 'Security',
      icon: 'fingerprint',
      chips: ['Pre-release tests', 'Direct URL denial', 'Forge-seat checks', 'Regression suite'],
    },
    {
      title: 'Trust',
      icon: 'shake-hands',
      chips: ['Refunds path', 'Clear entitlement copy', 'No fake scarcity', 'Audit-friendly states'],
    },
  ],
  experiences: [
    {
      id: 'seats',
      label: 'Hub seats',
      blurb: 'Billing seats, invites, requests, and domains. Sample numbers only.',
      demo: 'HubSeatsDemo',
    },
    {
      id: 'security',
      label: 'Access gate',
      blurb: 'Interactive matrix of who can read and what can change.',
      demo: 'MonetizationSecurityDemo',
    },
  ],
  aiWorkflow: kahanaAiWorkflow(
    'Publisher email → security-minded brief → AI-assisted design → Cursor implementation → Firebase access rules → Heroku product → Mixpanel for seat and paywall events.',
  ),
  tldr: {
    challenge:
      'Selling a digital product usually means handing over the file and losing control the moment it downloads.',
    impact:
      'We shipped access-based seats and Connect paywalls with a security pass before release. No invented revenue lift.',
    bullets: [
      'Seat licenses with real expiry and domain options.',
      'Paywalls that preview without leaking the asset.',
      'Reader-state matrix tested before launch.',
      'Process measured in hours-to-tested-feature, not vanity GMV.',
    ],
  },
};
