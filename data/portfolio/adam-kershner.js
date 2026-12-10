/** @typedef {{ title: string, href: string, blurb: string, category?: string, image?: string, tagline?: string, years?: string, role?: string, scope?: string, readMinutes?: number, anchor?: string, uiPreview?: string }} PortfolioCaseStudy */
/** @typedef {{ src: string, alt: string }} PortfolioPlayPhoto */
/** @typedef {{ title: string, blurb: string, href: string, ctaLabel: string, image?: string, imageAlt?: string }} PortfolioWritings */
/** @typedef {{ period: string, items: string[] }} PortfolioShippedPeriod */
/** @typedef {{ org: string, title: string, years: string, location?: string, summary?: string, shipped?: PortfolioShippedPeriod[] }} PortfolioExperience */
/** @typedef {{ name: string, role: string, quote: string, avatar?: string }} PortfolioTestimonial */
/** @typedef {{ label: string, href: string }} PortfolioLink */

module.exports = {
  slug: 'adam-kershner',
  name: 'Adam Kershner',
  role: 'Lead Product Designer & Founder, Kahana',
  location: 'New York, NY',
  timezone: 'America/New_York',
  /** Origin → destination shown beside the local clock */
  flight: {
    from: 'St. Louis, MO',
    to: 'New York, NY',
    note: 'Currently moving to NYC',
  },
  /** Used for SEO / Open Graph - not shown in the hero */
  avatar: '/assets/headshots/adam_kershner_pool.jpg',
  email: 'adam@kahana.io',
  linkedin: {
    label: '@adam-kershner',
    href: 'https://www.linkedin.com/in/adam-kershner/',
  },
  resume: {
    label: 'Adam_Kershner_Resume.pdf',
    href: '/assets/portfolio/Adam_Kershner_Resume.pdf',
  },
  seoTitle: 'Adam Kershner | Portfolio | Kahana',
  seoDescription:
    'Founder of Kahana. Case studies on clubs, creator analytics, monetization, and recommendations, plus how to reach Adam.',
  headlineLead: "I'm ",
  headlineName: 'Adam Kershner',
  headlineTail: ', a lead product designer focused on creator analytics and tools',
  subhead: 'Building dashboards and workflows that help creators and artists grow their careers',
  affiliations: [],
  storyImage: '/assets/headshots/adam_kershner_heart.png',
  storyImageAlt: 'Adam Kershner making a heart shape with his hands',
  storyHubHref: 'https://kahana.io/hub/SnDqIjz2rS2R37SIOjwE?resource=4ePMg6gWCVW6k4PRCFJv',
  bio: [
    'I’m a lead product designer and founder focused on the creator economy. I turn dense creator data into clear analytics, pricing, and monetization tools for writers, artists, and serious readers. Kahana grew from the same habit: ship carefully, stay close to the work, and design for people who care about what they make.',
  ],
  /** @type {PortfolioCaseStudy[]} */
  caseStudies: [
    {
      anchor: 'study-analytics',
      title: 'Creator growth analytics',
      tagline: 'Insights that stay honest',
      href: '/work/creator-analytics',
      category: 'Product',
      uiPreview: 'analytics',
      image: '/images/success-stories/amy-hub-cover.png',
      blurb:
        'Period charts, sources, and what creators ask next: dashboards built for zero-to-one, not analyst theater.',
      years: '2025–2026',
      role: 'Lead Product Designer',
      scope: 'Strategy, design, research, frontend',
      readMinutes: 14,
    },
    {
      anchor: 'study-clubs',
      title: 'Book clubs built to last forever',
      tagline: 'Reading together on the page',
      href: '/work/reading-together',
      category: 'Communities',
      uiPreview: 'clubs',
      image: '/images/success-stories/rashmi-cover.webp',
      blurb:
        'Page reactions, spoiler covers, and clubs people can start and run, from one reader’s gasp to a product surface.',
      years: '2025–2026',
      role: 'Lead Product Designer',
      scope: 'Strategy, design, community, 0→1',
      readMinutes: 12,
    },
    {
      anchor: 'study-monetization',
      title: 'Selling access securely',
      tagline: 'Paywalls without leaking the file',
      href: '/work/selling-access',
      category: 'Monetization',
      uiPreview: 'monetization',
      image: '/images/success-stories/tay-cover.jpg',
      blurb:
        'Connect, seat licenses, and the trust layer around paid hubs, from a publisher’s leak worry to shipping fast.',
      years: '2025–2026',
      role: 'Lead Product Designer',
      scope: 'Strategy, design, security, monetization',
      readMinutes: 12,
    },
    {
      anchor: 'study-discovery',
      title: 'Recommendation engine',
      tagline: 'A feed you can read and change',
      href: '/work/recommendation-engine',
      category: 'Discovery',
      uiPreview: 'discovery',
      image: '/images/success-stories/kelsey-hub-cover.png',
      blurb:
        'How For You and Library discovery evolved from real reader taste: ranking you can inspect, not a black box.',
      years: '2025–2026',
      role: 'Lead Product Designer',
      scope: 'Strategy, design, discovery, research',
      readMinutes: 14,
    },
  ],
  playIntro:
    'Away from the product, I’m usually somewhere with a ticket stub or a passport stamp: travel, concerts and festivals, shuffling on a dance floor, and writing it down afterward.',
  /** @type {PortfolioPlayPhoto[]} */
  playGallery: [
    { src: '/assets/portfolio/play/01-red-phone-booth.jpg', alt: 'Red phone booth' },
    { src: '/assets/portfolio/play/02-red-orange-stage.jpg', alt: 'Concert stage lights' },
    { src: '/assets/portfolio/play/03-orange-sunset.jpg', alt: 'Sunset travel view' },
    { src: '/assets/portfolio/play/04-orange-city.jpg', alt: 'City at dusk' },
    { src: '/assets/portfolio/play/05-warm-harbor.jpg', alt: 'Harbor travel scene' },
    { src: '/assets/portfolio/play/06-gold-temples.jpg', alt: 'Temple roofs' },
    { src: '/assets/portfolio/play/07-pale-street.jpg', alt: 'Stone street travel' },
    { src: '/assets/portfolio/play/08-festival-stilts.jpg', alt: 'Music festival performer on stilts' },
    { src: '/assets/portfolio/play/09-green-field.jpg', alt: 'Green field' },
    { src: '/assets/portfolio/play/10-bonsai-green.jpg', alt: 'Bonsai garden' },
    { src: '/assets/portfolio/play/11-coast-stairs.jpg', alt: 'Coast stairs' },
    { src: '/assets/portfolio/play/12-blue-sea-arch.jpg', alt: 'Sea arch' },
    { src: '/assets/portfolio/play/13-sailboat.jpg', alt: 'Sailboat' },
    { src: '/assets/portfolio/play/14-temple-boat.jpg', alt: 'Temple boat' },
    { src: '/assets/portfolio/play/15-blue-tent.jpg', alt: 'Blue tent' },
    { src: '/assets/portfolio/play/16-blue-fountain.jpg', alt: 'Blue fountain' },
    { src: '/assets/portfolio/play/17-blue-purple-creature.jpg', alt: 'Night parade float' },
    { src: '/assets/portfolio/play/18-purple-graffiti.jpg', alt: 'Purple street art' },
    { src: '/assets/portfolio/play/19-purple-balloon.jpg', alt: 'Purple balloon night' },
  ],
  /** @type {PortfolioWritings} */
  writings: {
    title: 'Volunteer engineering in Rwanda',
    blurb:
      'Building Bridges: a memoir from volunteering as an engineer in Rwanda: the footbridge, the communities on either side, and what stayed with me.',
    href: 'https://kahana.io/hub/JTYnTMk3TNrs1KotZGsA',
    ctaLabel: 'Read the memoir',
    image: '/assets/portfolio/writings/rwanda-bridge.png',
    imageAlt: 'Community members crossing the new footbridge in Rwanda',
  },
  /** @type {PortfolioExperience[]} */
  experience: [
    {
      org: 'Kahana',
      title: 'Founder & Lead Product Designer',
      years: '2019 – Present',
      location: 'New York City',
      summary:
        'End-to-end product for creators: strategy, design, research, and frontend. Creator analytics (Highcharts), Ask Kahana / in-product AI agents, For You recommendations, Advantage security for paid hubs, and a scalable design system; customer tickets through to production.',
      shipped: [
        {
          period: 'Dec 2026',
          items: [
            'Kahana Premium checkout, gifts, and creator pool payouts',
            'Hub + file discussions, guest spot comments, and paywall file glimpses',
            'Richer public profiles: link blocks, SoundCloud, editable bio line',
          ],
        },
        {
          period: 'Nov 2026',
          items: [
            'Hub seats, domain restrictions, and inbox seat approvals',
            'Growth billing: saved-card checkout, cancels, and subscription clarity',
            'Page reactions, spoiler covers, chapter discussion filters, private bookmarks',
          ],
        },
        {
          period: 'Oct 2026',
          items: [
            'Knowledge Graph V3: search, filters, notes, labelled connections',
            'For You tuner, tour, and inspectable algorithm weights',
            'Library search dock, mixed /search, Communities rename',
          ],
        },
        {
          period: 'Sep 2026',
          items: [
            'In-app Kahana assistant: hub create, upload, Library search, setup coach',
            'Rekog daily puzzle, My setup, Inbox, and hub discussion chrome',
            'Growth pricing cards, affiliate program, and AI-slop report reason',
          ],
        },
        {
          period: 'Aug 2026',
          items: [
            'Library Shelves, guest For You gate, and crawlable SEO Library HTML',
            'Messages prefs + drafts, Blocks notes with smart links',
            'In-app Free vs Growth pricing; mobile Home one-panel shelves',
          ],
        },
        {
          period: 'Jun–Jul 2026',
          items: [
            'Explore marketplace, Saved collections, Following, and DMs',
            'Appearance themes, PDF split-into-pages, Reading Mode',
            'Hub Settings studio, Stripe Connect monetization, paywall hardening',
          ],
        },
        {
          period: '2019 – mid 2026',
          items: [
            'Core hubs, secure files, Library discovery, and public creator profiles',
            'Paywalls, Aura, onboarding, and the Figma design system that scaled the tools',
            'Creator analytics foundations: views, earnings, and pricing intelligence',
          ],
        },
      ],
    },
    {
      org: 'Clarkston Consulting',
      title: 'Associate Consultant',
      years: 'Jul 2018 – Aug 2020',
      location: 'Raleigh-Durham',
      summary:
        'Project management, trade promotion, and SAP implementations for life sciences and consumer products, turning program data into decisions for senior stakeholders.',
    },
  ],
  /**
   * Real creator / client lines (also used on use-case stories).
   * @type {PortfolioTestimonial[]}
   */
  testimonials: [
    {
      name: 'Olivia Mancuso',
      role: 'Creator · Manifestation coach',
      avatar: '/images/success-stories/olivia-avatar.png',
      quote:
        'I can honestly say that I’ve never worked with a team that was as helpful and dedicated as the team at Kahana.',
    },
    {
      name: 'Tay Ladd',
      role: 'Creator · Brand deals educator',
      avatar: '/images/success-stories/tay-avatar.png',
      quote:
        'You took my brain and turned it into a phenomenal asset. I could not do this at all without Kahana.',
    },
    {
      name: 'Kelsey Vetter',
      role: 'Creator · Pinterest marketing',
      avatar: '/images/success-stories/kelsey-avatar.png',
      quote:
        'Kahana has the most user-friendly interface I’ve come across in a platform of its kind. It’s allowed me to monetize my knowledge and add a passive revenue stream.',
    },
  ],
  /** @type {PortfolioLink[]} */
  links: [
    { label: 'Kahana', href: 'https://kahana.io' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adam-kershner/' },
    { label: 'X', href: 'https://twitter.com/adam_kershner' },
    { label: 'Link tree', href: 'https://kahana.io/adam-kershner' },
  ],
};
