const { kahanaAiWorkflow } = require('./shared');

const OVERVIEW = '/prototypes/kahana-for-you/index.html?embed=1#overview';
const TOPICS = '/prototypes/kahana-for-you/index.html?embed=1#topics';
const LESS = '/prototypes/kahana-for-you/index.html?embed=1#less';

module.exports = {
  slug: 'recommendation-engine',
  blogSlug: 'case-study-recommendation-engine',
  title: 'Recommendation engine',
  tagline: 'A feed you can read and change',
  seoTitle: 'Recommendation engine | Adam Kershner | Kahana',
  seoDescription:
    'For You is a ranking you can read and change. A development test showed where it falls short, and the redesign has not shipped.',
  role: 'Lead Product Designer',
  years: '2025–2026',
  yearsLabel: 'When',
  inProgress: true,
  scope: 'Strategy, design, discovery, research',
  portfolioBackHref: '/portfolio/adam-kershner',
  liveHref: 'https://kahana.io/library?tab=for-you',
  liveLabel: 'Open For You',
  leadImages: [
    {
      src: '/assets/blog/librarian-cover.jpg',
      alt: 'Library card catalog drawers with a few cards pulled forward',
    },
  ],
  overviewLead:
    'People want a feed that knows them. Most platforms deliver one that knows what is popular. Kahana is a library, and a good library does not hand everyone the same shelf of bestsellers.\n\nFor You is the ranking that is live today: a weighted sum a signed-in reader can see and change. We measured where it falls short. The redesign that would make the first visit personal, and keep a new hub visible, has not shipped.\n\nA survey of beta testers is why this feature was chosen. Of 23 people asked what they wanted next, 7 asked for personalized recommendations, better discovery, or an explanation. The revenue case is why it was worth building: a relevant paid hub, then Kahana’s existing 5% of the sale. More premium work from creators comes with that, and Growth at $29.99 a month only after they see a return. More time from free users is not the goal.',
  overviewQuestions: [
    'A feed that is personal from the first visit',
    'Something relevant, not just popular',
    'A feed that never runs dry',
    'A say in what I see',
    'To know why I am seeing something',
  ],
  challenge:
    'A new reader sees a popularity list, because a hub with no history scores as its total Aura. The eight weight sliders do not do what their labels say: saves were ignored after a data change, and tag matches were counted three times. Turning one signal off emptied the feed. Of 149 candidate hubs in the development environment, 52 were hidden for having no cover, and 37 to 41 scored zero for having no Aura, so a new hub rarely appeared.',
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
    title: 'A shelf before vs after',
    before: {
      label: 'Before',
      headline: 'A shelf of what is popular',
      bullets: [
        'A new reader sees hubs ranked by Aura',
        'Eight sliders do not match their labels',
        'Turning one signal off can empty the feed',
        'A new hub with no cover or no Aura rarely appears',
      ],
    },
    after: {
      label: 'After',
      headline: 'A ranking you can read',
      bullets: [
        'Eight signals, with the weights in the open',
        'Taste marks for more like this and less like this',
        'A chart of how those weights mix',
        'The lighter controls, the empty-feed fallback, and slots for new creators are still a proposal',
      ],
    },
  },
  usersIntro:
    'Two sides of the same shelf: a reader who should not get the bestsellers, and a creator whose new hub still needs a first audience.',
  chartNote:
    'The reader and the creator above were describing the same shelf. A new visit is popularity. The live answer is eight signals you can read, topics from My setup, and more like this and less like this.\n\nHe asked the engineers how this becomes revenue. They answered in the order it connects to money: a relevant paid hub and the existing 5%, then more premium work from creators, then Growth at $29.99 a month after a return. The ranking alone does not bring the creators or the premium work. Caching, reused embeddings, and precomputed recommendations are how they proposed to hold the reads down. The next phase is measured against backend cost before any deeper personalization. More time from free users is not the goal. None of that revenue has been measured.\n\nKey experiences are those three screens. The lighter controls, a fallback so the feed is never empty, and reserved slots for new creators are proposed and not in this prototype. The 149-hub test was development, not production. No lift is claimed.',
  impactStats: [
    { value: 8, label: 'Signals a reader can see and turn', icon: 'star' },
    { value: 7, label: 'Of 23 beta testers asked for recommendations', icon: 'chat-box' },
    { value: 52, label: 'Of 149 development hubs hidden for having no cover', icon: 'lock' },
  ],
  impactQuestionsTitle: 'What the test showed',
  impactQuestions: [
    { icon: 'star', question: 'What does a first visit see?', detail: 'New users saw popularity only. With no history, every hub scored as its total Aura.' },
    { icon: 'layers', question: 'Do the sliders match their labels?', detail: 'Saves were ignored after a data change. Tag matches were counted three times.' },
    { icon: 'wave-graph', question: 'Can one hub stay on top?', detail: 'One high-Aura hub stayed first after the tester engaged with other topics.' },
    { icon: 'bolt', question: 'What if a signal is turned off?', detail: 'Turning one signal off produced an empty feed. There is no trending fallback yet.' },
    { icon: 'chat-box', question: 'Why am I seeing this?', detail: 'No explanation exists today. An early user asked for one.' },
    { icon: 'money-hand', question: 'Why this feature, and not more time on the site?', detail: 'A relevant paid hub, then the existing 5% of the sale. More premium work comes with that. Growth at $29.99 a month is later, after a return. Extra visits from free users cost database reads.' },
  ],
  impactNote:
    'These test figures are from the development environment, not production. The survey is why the feature was chosen, and the revenue case is why it was worth building. That money has not arrived. The redesign has not shipped, and no lift is claimed.',
  measuringNext: [
    'Feed impression and click events before any live test',
    'The 6,600+ people on the list, once the simpler controls ship',
    'An NPS survey after that email',
    'No numeric target until there is a baseline',
  ],
  userTypes: [
    {
      key: 'reader',
      title: 'The reader',
      eyebrow: 'User type 1',
      icon: 'star',
      role: 'A shelf that fits',
      bullets: [
        { text: 'A first visit should not be a generic list of what is popular.', icon: 'star' },
        { text: 'Opens, saves, and Aura should change what comes next.', icon: 'layers' },
        { text: 'The feed should not go empty when one signal is turned off.', icon: 'bolt' },
        { text: 'They want a say, in plain words, and a reason on the card.', icon: 'chat-box' },
      ],
    },
    {
      key: 'creator',
      title: 'The creator',
      eyebrow: 'User type 2',
      icon: 'people-circle',
      role: 'A first audience',
      bullets: [
        { text: 'Of 149 candidate hubs in development, 52 were hidden for having no cover.', icon: 'lock' },
        { text: '37 to 41 scored zero for having no Aura, so a new hub rarely appeared.', icon: 'document' },
        { text: 'A fair shot should come from the system, not from a favor.', icon: 'people-circle' },
        { text: 'A relevant audience is the case for publishing premium work. The $29.99 plan comes after a return.', icon: 'money-hand' },
        { text: 'Reserved slots for new creators are proposed. They have not shipped.', icon: 'pen' },
      ],
    },
  ],
  featureMap: [
    {
      title: 'The feed',
      icon: 'star',
      chips: [
        '“A new reader sees popularity only.”',
        '“With no history, the score is total Aura.”',
        '“The server scores up to 220 public hubs.”',
        '“A page returns 24. Hubs without a cover are left out.”',
      ],
      frame: { src: OVERVIEW, title: 'The eight weights a reader can read' },
    },
    {
      title: 'The signals',
      icon: 'layers',
      chips: [
        '“Less like this starts at 100. More like this at 90.”',
        '“Aura you gave is 80. Topics are 75.”',
        '“Aura received is 60. Opens and saves are 50.”',
        '“Followed creators start at 40.”',
      ],
      frame: { src: OVERVIEW, title: 'The eight weights a reader can read' },
    },
    {
      title: 'Taste',
      icon: 'pen',
      chips: [
        '“More like this and less like this are live.”',
        '“Topics come from the same list as My setup.”',
        '“The sliders do not always do what their labels say.”',
        '“Turning one signal off emptied the feed in testing.”',
      ],
      frame: { src: LESS, title: 'Less like this' },
    },
    {
      title: 'Proposed',
      icon: 'chat-box',
      chips: [
        '“Ask once at sign-up. That has not shipped.”',
        '“Why am I seeing this is not on the card yet.”',
        '“A trending fallback would keep the feed from going empty.”',
        '“Reserved slots for new creators are still a proposal.”',
      ],
      frame: { src: OVERVIEW, title: 'What is live today. The lighter controls are not in this prototype.' },
    },
    {
      title: 'The case',
      icon: 'money-hand',
      chips: [
        '“Beta testers asked for this in the survey.”',
        '“A relevant paid hub, then the existing 5%.”',
        '“A reason for a creator to publish premium work.”',
        '“Extra reads are not the goal. Free users staying longer costs them.”',
      ],
      frame: { src: OVERVIEW, title: 'The case for the ranking that is live. This is not a billing page.' },
    },
  ],
  experiences: [
    {
      id: 'ranking',
      label: 'The ranking',
      icon: 'star',
      blurb:
        'Eight signals, with the weights in the open. Less like this starts at 100. Followed creators start at 40. This sample does not save to an account.',
      frame: { src: OVERVIEW, title: 'The eight weights a reader can read' },
    },
    {
      id: 'topics',
      label: 'Topics',
      icon: 'layers',
      blurb:
        'Topics that interest you, the same list as My setup. A new reader still has no history until they choose.',
      frame: { src: TOPICS, title: 'Topics that interest you' },
    },
    {
      id: 'less',
      label: 'Less like this',
      icon: 'pen',
      blurb:
        'The control for what to see less of. In testing, turning a signal off could empty the feed. This sample does not.',
      frame: { src: LESS, title: 'Less like this' },
    },
  ],
  aiWorkflow: kahanaAiWorkflow(
    'I stayed off the build. Two engineers measured the baseline in development and are executing the proposal. I asked how this becomes revenue. They answered with a relevant paid hub and the existing 5%, then more premium work, then Growth at $29.99 a month after a return. The next phase is measured against backend cost before any deeper personalization. A designer is prototyping sign-up and settings. I review the plan, then merge and deploy to staging.',
  ),
  tldr: {
    challenge:
      'A new reader gets a popularity list, the eight sliders do not match their labels, and a new hub with no cover or no Aura rarely appears.',
    impact:
      'For You is live as 8 signals you can read. 7 of 23 beta testers asked for recommendations. In development, 52 of 149 hubs were hidden for having no cover. The feature was chosen from that survey and the revenue case. The money has not arrived, and no lift is claimed.',
    bullets: [
      'Five reader questions: personal from the first visit, relevant rather than popular, never empty, a say in what you see, and why this showed up.',
      'The live tuner is eight weights, topics from My setup, and more like this and less like this.',
      'The 149-hub test was development, not production. Saves were ignored, tag matches were counted three times, and one signal could empty the feed.',
      'Chosen from the beta-tester survey and the revenue case: the 5% on a relevant paid hub, then more premium work, then $29.99 after a return. None of that has been earned.',
    ],
  },
};
