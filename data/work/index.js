const creatorAnalytics = require('./creator-analytics');
const readingTogether = require('./reading-together');
const designSystem = require('./end-to-end-design-system');
const sellingAccess = require('./selling-access');
const recommendationEngine = require('./recommendation-engine');

const WORK_CASE_STUDIES = [
  readingTogether,
  creatorAnalytics,
  designSystem,
  sellingAccess,
  recommendationEngine,
];

function getWorkCaseStudy(slug) {
  return WORK_CASE_STUDIES.find((item) => item.slug === slug) || null;
}

function listWorkSlugs() {
  return WORK_CASE_STUDIES.map((item) => item.slug);
}

module.exports = {
  WORK_CASE_STUDIES,
  getWorkCaseStudy,
  listWorkSlugs,
};
