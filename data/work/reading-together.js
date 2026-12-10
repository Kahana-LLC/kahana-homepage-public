const { DEFAULT_TOC, kahanaAiWorkflow } = require('./shared');

module.exports = {
  slug: 'reading-together',
  blogSlug: 'case-study-reading-together',
  title: 'Book clubs built to last forever',
  tagline: 'Reading together on the page',
  seoTitle: 'Book clubs built to last forever | Adam Kershner | Kahana',
  seoDescription:
    'Page reactions, spoiler covers, and clubs people can start and run, from one reader’s gasp to a product surface.',
  role: 'Lead Product Designer',
  years: '2025–2026',
  scope: 'Strategy, design, community, 0→1',
  portfolioBackHref: '/portfolio/adam-kershner',
  liveHref: 'https://kahana.io/clubs',
  liveLabel: 'Open clubs on Kahana',
  heroImage: '/assets/blog/reading-together-window.jpg',
  heroImageAlt: 'People reading near a window',
  heroCaption: 'Clubs grew from a wish to react on the page, not from a growth spreadsheet.',
  overviewLead:
    'A gasp at a plot twist vanished in most reading tools. We turned that moment into page reactions, spoiler covers, and clubs people can create, join, and run, still learning with early clubs rather than claiming scale we have not measured.',
  challenge:
    'Reading is private, but the reaction is not. Authors never learn where a line landed, and friends reading the same book never hear the gasp. Music solved a version of this years ago; serious reading still treats community as an afterthought.',
  toc: DEFAULT_TOC,
  impactStats: [
    { value: 1, label: 'Origin wish: react on the page' },
    { value: 3, label: 'Core surfaces: reactions, spoilers, clubs' },
    { value: 2, label: 'Club modes we design around' },
    { value: 0, label: 'Invented usage KPIs in this write-up' },
  ],
  impactNote:
    'We do not invent club or reaction counts here. The essay is honest about early clubs and what we still need to learn.',
  measuringNext: [
    'Clubs created and still active',
    'Page reactions per active reader',
    'Spoiler-cover use on shared reads',
    'Club retention week over week',
  ],
  usersIntro:
    'Two reader modes shaped the product: people who want a shared gasp with friends, and moderators who need a club they can actually run.',
  userTypes: [
    {
      key: 'shared-reader',
      title: 'Shared reader',
      eyebrow: 'User type 1',
      icon: 'book',
      bullets: [
        'Wants to react on the exact page, not in a separate chat',
        'Needs spoiler covers so pace can differ',
        'Reads with friends across time zones',
        'Cares that the author could one day see where it landed',
      ],
    },
    {
      key: 'club-runner',
      title: 'Club runner',
      eyebrow: 'User type 2',
      icon: 'people',
      bullets: [
        'Starts and moderates a lasting club',
        'Sets focus reading and invites members',
        'Needs join modes that match the group',
        'Wants lists and discussions without Discord sprawl',
      ],
    },
  ],
  featureMapIntro: 'Capabilities grouped around the shared read, not around chat widgets.',
  featureMap: [
    {
      title: 'Page reactions',
      icon: 'chat-box',
      chips: ['Anchored to the page', 'Gasp / laugh / reread', 'Visible to the club', 'Author insight later'],
    },
    {
      title: 'Spoilers',
      icon: 'layers',
      chips: ['Cover ahead sections', 'Different paces OK', 'Reveal on purpose', 'Respect the room'],
    },
    {
      title: 'Clubs',
      icon: 'people-circle',
      chips: ['Create and run', 'Join or request', 'Focus reading', 'Collaborative lists'],
    },
    {
      title: 'Discussion',
      icon: 'vote',
      chips: ['Hub and file threads', 'Watch toggles', 'Feed + events', 'Not a generic chat dump'],
    },
    {
      title: 'Trust',
      icon: 'lock',
      chips: ['Visibility controls', 'Adult flags', 'Moderation tools', 'Honest empty states'],
    },
  ],
  experiences: [
    {
      id: 'atmosphere',
      label: 'Shared reading',
      blurb: 'The feeling the product is built for: reading together without rushing.',
      image: '/assets/blog/reading-together-window.jpg',
      href: '/features/communities',
      hrefLabel: 'Explore communities on Kahana',
    },
    {
      id: 'discussions',
      label: 'Discussions',
      blurb: 'Threads that stay with the hub or file.',
      image: '/assets/blog/reading-together-window.jpg',
      href: '/features/discussions',
      hrefLabel: 'See discussions',
    },
    {
      id: 'product',
      label: 'Live clubs',
      blurb: 'Open clubs in the product when you are ready to start one.',
      image: '/assets/blog/reading-together-window.jpg',
      href: 'https://kahana.io/clubs',
      hrefLabel: 'Open clubs',
    },
  ],
  aiWorkflow: kahanaAiWorkflow(
    'From a personal reading frustration to shipped club surfaces: brief, AI-assisted design, Cursor implementation, Firebase + Heroku, Mixpanel for honest community events.',
  ),
  tldr: {
    challenge:
      'Reactions vanish off the page, and clubs rarely feel built for serious reading at different paces.',
    impact:
      'We shipped page-aware community surfaces and are still learning with early clubs, with no invented usage KPIs.',
    bullets: [
      'Page reactions and spoiler covers so friends can share a read without spoiling it.',
      'Clubs people can create, join, and run with focus reading and lists.',
      'Discussions that stay attached to hubs and files.',
      'Results stay honest until we have measured retention.',
    ],
  },
};
