/** @typedef {{ title: string, href: string, blurb: string, category?: string, image?: string, tagline?: string, years?: string, role?: string, scope?: string, readMinutes?: number, anchor?: string, uiPreview?: string }} PortfolioCaseStudy */
/** @typedef {{ src: string, alt: string }} PortfolioPlayPhoto */
/** @typedef {{ title: string, blurb: string, href: string, ctaLabel: string, image?: string, imageAlt?: string }} PortfolioWritings */
/** @typedef {{ text: string, icon?: string, href?: string }} PortfolioShippedItem */
/** @typedef {{ period: string, items: PortfolioShippedItem[] }} PortfolioShippedPeriod */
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
  /** Open Graph / Twitter share card (1200×630) — portfolio branding, not a personal photo */
  seoImage: '/assets/portfolio/adam-kershner-og.png',
  email: 'adam@kahana.io',
  portrait: {
    src: '/images/portfolio/adam-portrait.jpg',
    alt: 'Adam Kershner',
  },
  linkedin: {
    label: '@adam-kershner',
    href: 'https://www.linkedin.com/in/adam-kershner/',
  },
  seoTitle: 'Adam Kershner | Portfolio | Kahana',
  seoDescription:
    'Adam Kershner’s portfolio: creator analytics, clubs, monetization, and recommendations case studies from Kahana.',
  headlineLead: "I'm ",
  headlineName: 'Adam Kershner',
  headlineTail: ', a product designer focused on creators',
  subhead: 'Building intelligent tools that help people turn their callings into careers',
  affiliations: [],
  storyImage: '/assets/headshots/adam_kershner_heart.png',
  storyImageAlt: 'Adam Kershner making a heart shape with his hands',
  storyHubHref: 'https://kahana.io/hub/SnDqIjz2rS2R37SIOjwE?resource=4ePMg6gWCVW6k4PRCFJv',
  bio: [
    'I’m a lead product designer and founder focused on the creator economy. I love helping people turn their callings into careers.',
  ],
  /** @type {PortfolioCaseStudy[]} */
  caseStudies: [
    {
      anchor: 'study-analytics',
      title: 'Creator growth analytics',
      tagline: 'Giving creators and artists the tools and insights to grow their careers',
      href: '/work/creator-analytics',
      category: 'Product',
      uiPreview: 'analytics',
      image: '/images/success-stories/amy-hub-cover.png',
      blurb:
        'Period charts, sources, and what creators ask next: dashboards built for zero-to-one, not analyst theater.',
      years: 'December, 2026',
      yearsLabel: 'When',
      role: 'Lead Product Designer',
      scope: 'Strategy, design, research, frontend',
      readMinutes: 14,
    },
    {
      anchor: 'study-design-system',
      title: 'End-to-end design system',
      tagline: 'From a customer ticket to production in 72 hours',
      href: '/work/end-to-end-design-system',
      category: 'Process',
      uiPreview: 'monetization',
      image: '/images/success-stories/tay-cover.jpg',
      blurb:
        'A Sunday support email became seats in production by Wednesday, through a design system and a loop the team can run again.',
      years: '2025–2026',
      yearsLabel: 'When',
      role: 'Lead Product Designer',
      scope: 'Strategy, design, process, execution',
      readMinutes: 12,
    },
    {
      anchor: 'study-clubs',
      hidden: true,
      title: 'Book clubs built to last forever',
      tagline: 'Reading together on the page',
      href: '/work/reading-together',
      category: 'Communities',
      uiPreview: 'clubs',
      image: '/images/success-stories/rashmi-cover.webp',
      blurb:
        'Page reactions, spoiler covers, and clubs people can start and run, from one reader’s gasp to a product surface.',
      years: 'September–December, 2026',
      yearsLabel: 'When',
      role: 'Lead Product Designer',
      scope: 'Strategy, design, community, 0→1',
      readMinutes: 12,
    },
    {
      anchor: 'study-monetization',
      hidden: true,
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
  picks: {
    title: 'Music',
    blurb: 'Listen with me while I create!',
    iframeTitle: 'Ty’s Soul on SoundCloud',
    playerSrc:
      'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%253Aplaylists%253A2343503673&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=false',
    credits: [
      { label: 'Adam Kershner', href: 'https://soundcloud.com/adam-kershner' },
      { label: 'Ty’s Soul', href: 'https://soundcloud.com/adam-kershner/sets/tys-soul-1' },
    ],
  },
  /** @type {PortfolioWritings} */
  writings: {
    title: 'Volunteer engineering in Rwanda',
    blurb:
      'I wrote Building Bridges after volunteering as an engineer in Rwanda. It’s about the footbridge, the communities on either side, and what stayed with me.',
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
        'Since 2019 I have taken Kahana from a blank hub to a place a creator can publish, see who showed up, and get paid. This is that story, one season at a time.',
      shipped: [
        {
          period: 'Dec 2026',
          items: [
            {
              icon: 'gift',
              href: 'https://app.kahana.io/billing',
              text: 'I turned Premium into something a creator can give: a checkout, a gift, and a pool that pays the people whose work people actually read.',
            },
            {
              icon: 'chat',
              text: 'A hub and a file could hold a real conversation, with a guest comment on a passage and a glimpse of the file before the paywall.',
            },
            {
              icon: 'profile',
              text: 'Public profiles found a voice: link blocks, a SoundCloud embed, and a bio line the creator writes themselves.',
            },
          ],
        },
        {
          period: 'Nov 2026',
          items: [
            {
              icon: 'seats',
              href: 'https://app.kahana.io/billing',
              text: 'A team could buy seats, keep a hub inside its own domain, and approve the request from the inbox.',
            },
            {
              icon: 'card',
              href: 'https://app.kahana.io/billing',
              text: 'Growth billing got plain: the card already on file, a cancel that holds, and a subscription you can read.',
            },
            {
              icon: 'spark',
              text: 'The page itself learned to react: a mark, a spoiler cover, a chapter filter, and a bookmark that stays private.',
            },
          ],
        },
        {
          period: 'Oct 2026',
          items: [
            {
              icon: 'graph',
              href: 'https://app.kahana.io/graph',
              text: 'The knowledge graph became a place you can search, filter, and pin a note to a connection you can name.',
            },
            {
              icon: 'compass',
              href: 'https://app.kahana.io/library?tab=for-you',
              text: 'For You opened its weights, with a tuner, a short tour, and an algorithm you can inspect.',
            },
            {
              icon: 'search',
              href: 'https://app.kahana.io/library',
              text: 'Library search settled into a dock, mixed results share one page, and Communities finally has its name.',
            },
          ],
        },
        {
          period: 'Sep 2026',
          items: [
            {
              icon: 'spark',
              text: 'Ask Kahana started doing the work: create a hub, upload a file, search the Library, and walk someone through setup.',
            },
            {
              icon: 'puzzle',
              href: 'https://app.kahana.io/setup',
              text: 'The daily puzzle, My setup, the inbox, and a quieter frame around hub discussion all landed together.',
            },
            {
              icon: 'card',
              href: 'https://app.kahana.io/earn',
              text: 'Growth got a price you can compare, an affiliate path, and a way to flag AI slop.',
            },
          ],
        },
        {
          period: 'Aug 2026',
          items: [
            {
              icon: 'shelf',
              href: 'https://app.kahana.io/library',
              text: 'The Library grew shelves, a gate that asks a guest to sign in before For You, and HTML a search engine can read.',
            },
            {
              icon: 'mail',
              href: 'https://app.kahana.io/messages',
              text: 'Messages learned a privacy setting and a draft, and a note in Blocks can carry a smart link.',
            },
            {
              icon: 'card',
              href: 'https://app.kahana.io/pricing',
              text: 'Free and Growth sit next to each other in the app, and the phone home became one panel of shelves.',
            },
          ],
        },
        {
          period: 'Jun–Jul 2026',
          items: [
            {
              icon: 'compass',
              href: 'https://app.kahana.io/library',
              text: 'Explore became a marketplace, with Saved collections, Following, and messages between readers.',
            },
            {
              icon: 'book',
              text: 'Reading got quieter: a theme, a PDF split into pages, and a mode that is just the page.',
            },
            {
              icon: 'lock',
              href: 'https://app.kahana.io/monetization',
              text: 'Hub settings became a studio, Stripe Connect turned monetization on, and the paywall got harder to slip past.',
            },
          ],
        },
        {
          period: '2019 – mid 2026',
          items: [
            {
              icon: 'shelf',
              href: 'https://app.kahana.io/library',
              text: 'It started with a hub, a file that stays secure, a Library you can wander, and a profile a creator can stand on.',
            },
            {
              icon: 'lock',
              href: 'https://app.kahana.io/monetization',
              text: 'Then the part that lets someone charge: paywalls, Aura, onboarding, and a design system that kept the tools from splintering.',
            },
            {
              icon: 'chart',
              href: 'https://app.kahana.io/analytics',
              text: 'Analytics began with the question every creator asks: who saw this, what it earned, and what to charge next.',
            },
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
    {
      name: 'Niharika Mylabathula',
      role: 'Creator · Data scientist',
      avatar: '/images/success-stories/niharika-avatar.jpg',
      href: 'https://kahana.io/hub/causally-curious?resource=a6wS5tBnV9dIVwkiAEev',
      quote:
        'I just wanted to thank you for improving the UI. My blogs look really good when a new user opens Kahana via my posts on LinkedIn.',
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
