const { kahanaAiWorkflow } = require('./shared');

const PAGE = '/prototypes/kahana-reading-together/index.html?embed=1#page';
const COMMENTS = '/prototypes/kahana-reading-together/index.html?embed=1#comments';
const CLUB = '/prototypes/kahana-reading-together/index.html?embed=1#club';

module.exports = {
  slug: 'reading-together',
  blogSlug: 'case-study-reading-together',
  title: 'Book clubs built to last forever',
  tagline: 'A gasp on the page, and a club that can hold the people',
  seoTitle: 'Book clubs built to last forever | Adam Kershner | Kahana',
  seoDescription:
    'How a plot-twist gasp became page reactions, spoiler covers, pinned comments, and clubs people can start and run.',
  role: 'Lead Product Designer',
  years: 'September–December, 2026',
  yearsLabel: 'When',
  inProgress: true,
  scope: 'Strategy, design, community, 0→1',
  portfolioBackHref: '/portfolio/adam-kershner',
  liveHref: 'https://kahana.io/clubs',
  liveLabel: 'Open clubs on Kahana',
  leadImages: [
    {
      src: '/assets/blog/reading-together-window.jpg',
      alt: 'People reading near a window',
    },
  ],
  overviewLead:
    'A gasp at a plot twist used to vanish. I was reading a novel with our team in November 2026, the same way I used to mark a moment in a SoundCloud set, and I wanted that mark on the page, where the author and the people reading with me could see it.\n\nThe work grew in layers from September through December: a hub thread, comments on a passage, spoiler covers, emoji reactions, bookmarks, and clubs people can create and run. We are still shaping it with new clubs. We designed it around four plain questions a reader can ask.',
  overviewQuestions: [
    'Where do I leave this gasp?',
    'Who else felt this?',
    'Will this spoil it?',
    'Who am I reading with?',
  ],
  challenge:
    'Reading is private, and the reaction wants a room. In most tools the gasp disappears, the author never learns where a line landed, and friends reading the same book never hear it. Spoilers had to exist before reactions, because a mark on a twist reaches anyone who is still behind.',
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
    title: 'Reading before vs after',
    before: {
      label: 'Before',
      headline: 'The gasp had nowhere to go',
      bullets: [
        'The reaction vanished when the page turned',
        'Friends heard about the twist only after everyone had finished',
        'A remote club depended on a call, a chat window, and shipped books',
        'A mark on a twist reached people who were still behind',
      ],
    },
    after: {
      label: 'After',
      headline: 'A mark on the page, and a club around it',
      bullets: [
        'Emoji and GIF reactions stack on the passage',
        'Spoiler covers shipped before reactions',
        'Comments pin to a spot and group by chapter',
        'A club can start private, keep a list and a focus, and run a feed',
      ],
    },
  },
  usersIntro:
    'Two modes showed up in the reading itself: the person mid-chapter who needs a place for the gasp, and the person trying to hold a remote group together.',
  chartNote:
    'This started with one gasp. I was reading with the team book club, the way I used to drop a fire emoji on a SoundCloud set, and I wanted that reaction on the page itself.\n\nThe club shaped what came next. Teammates asked for spoiler covers, bookmarks, and comments grouped by chapter. Spoilers shipped first, so a gasp could wait for anyone still behind. Two other conversations made the membership layer clear: a friend who wanted to read more, and an engineer whose company book club depended on a budget, physical books, and a shared office. A remote group needs a place to find each other, and a mark on the page.\n\nThe notes on the board are what we kept hearing. The surfaces that came out of them are in Key experiences: a reaction and a spoiler on the page, a comment pinned to a passage, and a club with a focus, a list, and a feed.',
  impactStats: [
    { value: 7, label: 'Layers shipped from September to December', icon: 'layers' },
    { value: 1, label: 'Team club, in November, that shaped the next layers', icon: 'people-circle' },
    { value: '6,600+', label: 'Dormant readers in the next email, a test still ahead', icon: 'feather' },
  ],
  impactQuestionsTitle: 'The questions a shared reading has to answer',
  impactQuestions: [
    { icon: 'fire', question: 'Where do I leave this gasp?', detail: 'A reaction belongs on the passage, in the second it happens.' },
    { icon: 'people-circle', question: 'Who else felt this?', detail: 'The author and the people reading along can see the same mark.' },
    { icon: 'layers', question: 'Will this spoil it?', detail: 'A cover sits on the twist until the reader chooses to reveal it.' },
    { icon: 'user-network', question: 'Who am I reading with?', detail: 'A club holds the membership, the list, the focus, and the feed.' },
  ],
  impactNote:
    'Seven layers shipped while the team was already reading, from a hub thread in September to comments that load with the file in December. I do not have club or reaction counts yet. The next test is an email to 6,600+ dormant users. A new club is the signal that matters.',
  measuringNext: [
    'Clubs created after the dormant-reader email',
    'Page reactions on an active shared read',
    'Spoiler covers requested and revealed',
    'Whether a new club keeps a focus past the first week',
  ],
  userTypes: [
    {
      key: 'mid-chapter',
      title: 'Reader mid-chapter',
      eyebrow: 'User type 1',
      icon: 'feather',
      role: 'The gasp on the page',
      bullets: [
        { text: '“I wanted to react right there on the page.”', icon: 'fire' },
        { text: '“It’s sucking me in. It’s refreshing to read something different.”', icon: 'feather' },
        { text: '“I was surprised that it’s actually good, and I really want to keep reading.”', icon: 'document' },
        { text: 'A reaction takes a second and stays inside the story.', icon: 'chat-box' },
      ],
    },
    {
      key: 'remote-club',
      title: 'Remote club',
      eyebrow: 'User type 2',
      icon: 'people-circle',
      role: 'Holding the group together',
      bullets: [
        { text: '“It’s interesting to see what other people on the team are commenting and reacting to.”', icon: 'chat-box' },
        { text: 'A profile covers skills. A shared book starts the conversation.', icon: 'user-network' },
        { text: 'The company club depended on a budget, physical books, and a shared office.', icon: 'folder' },
        { text: 'The group needed a list, a current focus, and a feed.', icon: 'people-circle' },
      ],
    },
  ],
  featureMap: [
    {
      title: 'Page reactions',
      icon: 'fire',
      chips: [
        '“I wanted to react right there on the page.”',
        '“It’s interesting to see what other people are reacting to.”',
        '“A reaction takes a second.”',
        '“Emoji reactions on the page sounds chaotic, in a good way.”',
      ],
      frame: { src: PAGE, title: 'Page reactions and a spoiler cover' },
    },
    {
      title: 'Spoilers',
      icon: 'layers',
      chips: [
        '“A reaction to a twist spoils it for anyone behind.”',
        '“Cover it until I get there.”',
        '“Let me uncover it when I am ready.”',
        '“Ship the cover before the gasp.”',
      ],
      frame: { src: PAGE, title: 'Page reactions and a spoiler cover' },
    },
    {
      title: 'Comments',
      icon: 'pin',
      chips: [
        '“I wanted to leave comments in specific places.”',
        '“Group them by chapter as I scroll.”',
        '“A personal marker should stay mine.”',
        '“Let a guest start before they sign in.”',
      ],
      frame: { src: COMMENTS, title: 'A comment pinned to a passage' },
    },
    {
      title: 'Clubs',
      icon: 'people-circle',
      chips: [
        '“Who is reading this with me?”',
        '“It’s a good way to meet people.”',
        '“We need a current focus, not an empty room.”',
        '“Let us vote on what we read next.”',
      ],
      frame: { src: CLUB, title: 'A private club with a focus and a list' },
    },
  ],
  experiences: [
    {
      id: 'page',
      label: 'On the page',
      icon: 'fire',
      blurb:
        'A stacked reaction on the passage, and a spoiler cover on the twist, so the gasp can wait for anyone still behind.',
      frame: { src: PAGE, title: 'Page reactions and a spoiler cover' },
    },
    {
      id: 'comments',
      label: 'Pinned comments',
      icon: 'pin',
      blurb:
        'A comment stays on the sentence it belongs to, and the thread can be read by chapter.',
      frame: { src: COMMENTS, title: 'A comment pinned to a passage' },
    },
    {
      id: 'club',
      label: 'The club',
      icon: 'people-circle',
      blurb:
        'A private club with a current focus, a shared list, and a short feed, so the people have a room around the book.',
      frame: { src: CLUB, title: 'A private club with a focus and a list' },
    },
  ],
  aiWorkflow: kahanaAiWorkflow(
    'From a gasp in the team book club to shipped reading surfaces: a brief, AI-assisted prototypes, implementation in Grok Build, Firebase and Heroku, and Mixpanel for the events we are ready to measure.',
  ),
  tldr: {
    challenge:
      'A gasp at a plot twist vanished. Friends reading the same book never heard it, and a mark on the twist reached people who were still behind.',
    impact:
      'Seven layers shipped from September to December 2026, shaped by one team club in November. There are no club or reaction counts yet. The next test is an email to 6,600+ dormant readers.',
    bullets: [
      'Four reader questions: Where do I leave this gasp? Who else felt this? Will this spoil it? Who am I reading with?',
      'Spoilers shipped before reactions, so a gasp could wait.',
      'Comments pin to a passage and group by chapter. Clubs hold the people, the list, and the focus.',
      'Honest next: a new club after the dormant-reader email. Do not invent usage counts.',
    ],
  },
};
