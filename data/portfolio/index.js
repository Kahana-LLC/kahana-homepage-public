const adamKershner = require('./adam-kershner');

const PORTFOLIOS = [adamKershner];

function getPortfolio(slug) {
  return PORTFOLIOS.find((item) => item.slug === slug) || null;
}

function listPortfolioSlugs() {
  return PORTFOLIOS.map((item) => item.slug);
}

module.exports = {
  PORTFOLIOS,
  getPortfolio,
  listPortfolioSlugs,
};
