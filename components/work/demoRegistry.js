import CreatorAnalyticsStudioDemo from '../blog/case-studies/CreatorAnalyticsStudioDemo';
import LibraryPricingDemo from '../blog/case-studies/LibraryPricingDemo';
import AffiliateProgramDemo from '../blog/case-studies/AffiliateProgramDemo';
import CreatorThresholdPie from '../blog/case-studies/CreatorThresholdPie';
import HubSeatsDemo from '../blog/case-studies/HubSeatsDemo';
import ForYouDemo from '../blog/case-studies/ForYouDemo';
import MonetizationSecurityDemo from '../blog/case-studies/MonetizationSecurityDemo';
import KnowledgeGraphDemo from '../blog/case-studies/KnowledgeGraphDemo';

export const DEMO_MAP = {
  CreatorAnalyticsStudioDemo,
  LibraryPricingDemo,
  AffiliateProgramDemo,
  CreatorThresholdPie,
  HubSeatsDemo,
  ForYouDemo,
  MonetizationSecurityDemo,
  KnowledgeGraphDemo,
};

const COMPACT_DEMOS = new Set([
  'CreatorAnalyticsStudioDemo',
  'HubSeatsDemo',
  'ForYouDemo',
  'KnowledgeGraphDemo',
]);

export function resolveDemo(name) {
  return DEMO_MAP[name] || null;
}

export function demoSupportsCompact(name) {
  return COMPACT_DEMOS.has(name);
}
