import { USE_CASE_STORIES } from '../../data/use-case-stories';

/** Branded photography from Desktop → public/assets/portfolio/branded */
export const BRANDED = {
  adamCover: '/assets/portfolio/branded/adam-profile-cover.jpg',
  pool: '/assets/headshots/adam_kershner_pool.jpg',
  a: '/assets/portfolio/branded/1.jpg',
  b: '/assets/portfolio/branded/12.jpg',
  c: '/assets/portfolio/branded/24.jpg',
  d: '/assets/portfolio/branded/36.jpg',
  e: '/assets/portfolio/branded/48.jpg',
  f: '/assets/portfolio/branded/60.jpg',
  g: '/assets/portfolio/branded/72.jpg',
  h: '/assets/portfolio/branded/84.jpg',
  i: '/assets/portfolio/branded/96.jpg',
  j: '/assets/portfolio/branded/5.jpg',
  k: '/assets/portfolio/branded/20.jpg',
  l: '/assets/portfolio/branded/44.jpg',
};

const byId = Object.fromEntries(USE_CASE_STORIES.map((s) => [s.id, s]));

/** Real Library creators + hubs (public listings). */
export const HUBS = {
  amy: byId.amy,
  kelsey: byId.kelsey,
  emilio: byId.emilio,
  olivia: byId.olivia,
  benjamin: byId.benjamin,
  alex: byId.alex,
  dhruthi: byId.dhruthi,
  tay: byId.tay,
  rashmi: byId.rashmi,
};

export const HUB_LIST = USE_CASE_STORIES.map((s) => ({
  id: s.id,
  name: s.name,
  initials: s.initials,
  persona: s.persona,
  hubTitle: s.hubTitle,
  shortTitle: shortHubTitle(s.hubTitle),
  price: s.price,
  views: s.views || null,
  subscribers: s.subscribers || null,
  auraCount: s.auraCount ?? 0,
  cover: s.coverSrc,
  avatar: s.image,
  categories: s.categories || [],
}));

/** Real hub titles also used in the Knowledge Graph demo. */
export const GRAPH_HUBS = [
  { title: 'Inward', full: HUBS.rashmi.hubTitle, cover: HUBS.rashmi.coverSrc },
  { title: 'Kahana HQ', full: 'Kahana HQ', cover: BRANDED.adamCover },
  { title: 'Founders keepers', full: 'Founders keepers', cover: BRANDED.d },
  { title: 'Summer Body', full: HUBS.alex.hubTitle, cover: HUBS.alex.coverSrc },
  { title: 'Dance & Comedy', full: HUBS.dhruthi.hubTitle, cover: HUBS.dhruthi.coverSrc },
];

function shortHubTitle(title) {
  if (!title) return '';
  const cut = title.split('|')[0].trim();
  if (cut.length <= 28) return cut;
  return `${cut.slice(0, 26)}…`;
}

export function hubByIndex(i) {
  return HUB_LIST[i % HUB_LIST.length];
}
