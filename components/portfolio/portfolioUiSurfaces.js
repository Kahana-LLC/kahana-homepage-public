import { BRANDED, HUBS } from './portfolioMockData';

/**
 * Product surfaces for portfolio Work wells + hero tiles.
 * Atmosphere photos: Desktop branded assets only (no stock).
 * pageId a = primary (large), b = secondary, c = tertiary.
 */

export const KIND_SURFACES = {
  analytics: [
    {
      pageId: 'a',
      label: 'Creator analytics',
      icon: 'wave-graph',
      photo: BRANDED.c,
      accent: 'analytics',
    },
    {
      pageId: 'b',
      label: 'Ask',
      icon: 'chat-box',
      photo: BRANDED.e,
      accent: 'analytics',
    },
    {
      pageId: 'c',
      label: 'Sources & pricing',
      icon: 'money-hand',
      photo: BRANDED.k,
      accent: 'analytics',
    },
  ],
  clubs: [
    {
      pageId: 'a',
      label: 'Club room',
      icon: 'people-circle',
      photo: HUBS.rashmi.coverSrc,
      accent: 'clubs',
    },
    {
      pageId: 'b',
      label: 'Club wishlist',
      icon: 'vote',
      photo: BRANDED.b,
      accent: 'clubs',
    },
    {
      pageId: 'c',
      label: 'Reading page',
      icon: 'document',
      photo: HUBS.emilio.coverSrc,
      accent: 'clubs',
    },
  ],
  monetization: [
    {
      pageId: 'a',
      label: 'Hub paywall',
      icon: 'lock',
      photo: HUBS.tay.coverSrc,
      accent: 'monetization',
    },
    {
      pageId: 'b',
      label: 'Seats & access',
      icon: 'cloud-users',
      photo: BRANDED.d,
      accent: 'monetization',
    },
    {
      pageId: 'c',
      label: 'Connect & payouts',
      icon: 'transfer',
      photo: BRANDED.g,
      accent: 'monetization',
    },
  ],
  discovery: [
    {
      pageId: 'a',
      label: 'Library · For You',
      icon: 'globe-heart',
      photo: HUBS.amy.coverSrc,
      accent: 'discovery',
    },
    {
      pageId: 'b',
      label: 'Knowledge graph',
      icon: 'user-network',
      photo: BRANDED.h,
      accent: 'discovery',
    },
    {
      pageId: 'c',
      label: 'Search · Ask',
      icon: 'chat-box',
      photo: BRANDED.i,
      accent: 'discovery',
    },
  ],
};

export function surfacesForKind(kind) {
  return KIND_SURFACES[kind] || KIND_SURFACES.analytics;
}

export function surfaceFor(kind, pageId = 'a') {
  const list = surfacesForKind(kind);
  return list.find((s) => s.pageId === pageId) || list[0];
}
