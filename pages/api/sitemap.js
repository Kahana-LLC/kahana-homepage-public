const {
  ABOUT_ORIGIN,
  NEWSROOM_ORIGIN,
  CAREERS_ORIGIN,
  HELP_ORIGIN,
  absoluteCorporateUrl,
} = require('../../config/site');
import { COMPARE_PLATFORMS } from '../../data/platform-compare';
import { blogIndex } from '../../data/blog-index';

export default function handler(req, res) {
  res.setHeader('Content-Type', 'text/xml');
  res.write(generateSiteMap());
  res.end();
}

function urlEntry(loc, changefreq, priority, lastmod) {
  const lastmodTag = lastmod ? `\n       <lastmod>${lastmod}</lastmod>` : '';
  return `     <url>
       <loc>${loc}</loc>${lastmodTag}
       <changefreq>${changefreq}</changefreq>
       <priority>${priority}</priority>
     </url>`;
}

function sitemapDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

function generateSiteMap() {
  const aboutPages = [
    ['/', 'daily', '1.0'],
    ['/about', 'weekly', '0.8'],
    ['/team', 'weekly', '0.7'],
    ['/manifesto', 'monthly', '0.7'],
    ['/climate-commitment', 'monthly', '0.7'],
    ['/ad-free-commitment', 'monthly', '0.7'],
    ['/app-waitlist', 'weekly', '0.7'],
    ['/contact', 'monthly', '0.8'],
    ['/security', 'monthly', '0.7'],
    ['/pricing', 'weekly', '0.8'],
    ['/help', 'weekly', '0.9'],
    ['/help/explore', 'weekly', '0.8'],
    ['/help/hubs', 'weekly', '0.8'],
    ['/help/communities', 'weekly', '0.8'],
    ['/help/for-you-and-taste', 'weekly', '0.7'],
    ['/help/adding-files-and-embeds', 'weekly', '0.7'],
    ['/help/profiles', 'weekly', '0.8'],
    ['/help/how-aura-works', 'weekly', '0.8'],
    ['/help/earning', 'weekly', '0.8'],
    ['/help/trust', 'weekly', '0.8'],
    ['/help/delete-my-account', 'weekly', '0.6'],
    ['/help/saving-and-collections', 'weekly', '0.7'],
    ['/help/import-from-internet-archive', 'weekly', '0.7'],
    ['/help/list-hub-on-explore', 'weekly', '0.7'],
    ['/help/collaborators-and-roles', 'weekly', '0.7'],
    ['/help/messages-and-privacy', 'weekly', '0.7'],
    ['/help/notifications', 'weekly', '0.7'],
    ['/help/profile-and-sharing', 'weekly', '0.7'],
    ['/help/buying-and-access', 'weekly', '0.7'],
    ['/help/when-to-upgrade', 'weekly', '0.7'],
    ['/help/content-rights', 'weekly', '0.7'],
    ['/help/adult-content-and-age-verification', 'weekly', '0.6'],
    ['/help/notes', 'weekly', '0.7'],
    ['/help/following', 'weekly', '0.7'],
    ['/help/cognition-streak', 'weekly', '0.7'],
    ['/help/learning-analytics', 'weekly', '0.7'],
    ['/help/community-feed-and-events', 'weekly', '0.7'],
    ['/aura', 'weekly', '0.7'],
    ['/one-place', 'weekly', '0.7'],
    ['/verifiable-credibility', 'weekly', '0.7'],
    ['/tailored-for-understanding', 'weekly', '0.7'],
    ['/gain-exposure', 'weekly', '0.7'],
    ['/help-others-learn', 'weekly', '0.7'],
    ['/earn-money', 'weekly', '0.7'],
    ['/hub-affiliates', 'weekly', '0.7'],
    ['/why-the-aura-library-matters', 'weekly', '0.8'],
    ['/philosophy', 'weekly', '0.8'],
    ['/value-exchange', 'weekly', '0.8'],
    ['/company-stats', 'weekly', '0.8'],
    ['/creator-benefits', 'weekly', '0.7'],
    ['/learner-benefits', 'weekly', '0.7'],
    ['/creator-safety', 'weekly', '0.7'],
    ['/ai-content-safety', 'weekly', '0.7'],
    ['/suggestion-engine', 'weekly', '0.7'],
    ['/do-well', 'weekly', '0.7'],
    ['/success-stories', 'weekly', '0.8'],
    ['/compare', 'weekly', '0.8'],
    ['/creators', 'weekly', '0.8'],
    ['/learners', 'weekly', '0.8'],
    ['/features', 'weekly', '0.9'],
    ['/roadmap', 'weekly', '0.8'],
    ['/features/explore', 'weekly', '0.8'],
    ['/features/hubs', 'weekly', '0.8'],
    ['/features/preview-reels', 'weekly', '0.8'],
    ['/features/communities', 'weekly', '0.8'],
    ['/features/discussions', 'weekly', '0.8'],
    ['/features/analytics', 'weekly', '0.8'],
    ['/features/earning', 'weekly', '0.8'],
    ['/features/aura', 'weekly', '0.7'],
    ['/features/aura-pathways', 'weekly', '0.8'],
    ['/features/aura-and-trust', 'weekly', '0.8'],
    ['/features/profiles', 'weekly', '0.7'],
    ['/features/trust', 'weekly', '0.7'],
    ['/features/for-you', 'weekly', '0.8'],
    ['/features/saved', 'weekly', '0.7'],
    ['/features/files', 'weekly', '0.8'],
    ['/features/archive-import', 'weekly', '0.7'],
    ['/features/collaborators', 'weekly', '0.7'],
    ['/features/messages', 'weekly', '0.7'],
    ['/features/notifications', 'weekly', '0.7'],
    ['/features/notes', 'weekly', '0.7'],
    ['/features/following', 'weekly', '0.7'],
    ['/features/cognition-streak', 'weekly', '0.7'],
    ['/for', 'weekly', '0.8'],
    ['/portfolio/adam-kershner', 'weekly', '0.7'],
    ['/work/reading-together', 'weekly', '0.7'],
    ['/work/creator-analytics', 'weekly', '0.7'],
    ['/work/end-to-end-design-system', 'weekly', '0.7'],
    ['/work/selling-access', 'weekly', '0.7'],
    ['/work/recommendation-engine', 'weekly', '0.7'],
    ['/for/learners', 'weekly', '0.7'],
    ['/for/buyers', 'weekly', '0.7'],
    ['/for/creators', 'weekly', '0.7'],
    ['/for/authors', 'weekly', '0.7'],
    ['/for/communities', 'weekly', '0.7'],
    ['/use-cases', 'weekly', '0.8'],
    ['/use-cases/book-clubs', 'weekly', '0.7'],
    ['/use-cases/hub-discussions', 'weekly', '0.7'],
    ['/use-cases/selling-digital-products', 'weekly', '0.7'],
    ['/use-cases/selling-ebooks', 'weekly', '0.7'],
    ['/use-cases/selling-courses', 'weekly', '0.7'],
    ['/use-cases/workshops', 'weekly', '0.7'],
    ['/use-cases/playbooks', 'weekly', '0.7'],
    ['/use-cases/journals', 'weekly', '0.7'],
    ['/use-cases/study-and-research', 'weekly', '0.7'],
    ['/use-cases/personal-library', 'weekly', '0.7'],
    ['/use-cases/video-companion', 'weekly', '0.7'],
    ['/use-cases/newsletter-companion', 'weekly', '0.7'],
    ['/use-cases/public-domain-ebooks', 'weekly', '0.7'],
    ['/use-cases/cohorts-and-communities', 'weekly', '0.7'],
    ['/use-cases/paid-memberships', 'weekly', '0.7'],
    ['/use-cases/get-discovered', 'weekly', '0.7'],
    ['/use-cases/collaborate-on-hubs', 'weekly', '0.7'],
    ['/use-cases/share-your-profile', 'weekly', '0.7'],
    ['/use-cases/finish-more-books', 'weekly', '0.7'],
    ['/use-cases/learn-a-skill', 'weekly', '0.7'],
    ['/use-cases/unlock-paid-hubs', 'weekly', '0.7'],
    ['/use-cases/meet-people', 'weekly', '0.7'],
    ['/use-cases/learn-in-depth', 'weekly', '0.7'],
    ['/help/preview-reels', 'weekly', '0.7'],
    ['/help/get-started-creators', 'weekly', '0.7'],
    ['/help/get-started-learners', 'weekly', '0.7'],
    ['/help/turn-on-paid-access', 'weekly', '0.7'],
    ['/help/creator-analytics', 'weekly', '0.7'],
    ['/press-kit', 'monthly', '0.6'],
    ['/privacy-policy', 'monthly', '0.5'],
    ['/terms-and-conditions', 'monthly', '0.5'],
  ].map(([path, freq, pri]) =>
    urlEntry(absoluteCorporateUrl(path), freq, pri)
  );

  const comparePages = COMPARE_PLATFORMS.map((platform) =>
    urlEntry(absoluteCorporateUrl(`/compare/${platform.id}`), 'weekly', '0.7')
  );

  const newsroomPages = [
    ['/blog', 'daily', '0.9'],
    ['/press', 'weekly', '0.8'],
    ['/events', 'weekly', '0.7'],
  ].map(([path, freq, pri]) =>
    urlEntry(absoluteCorporateUrl(path), freq, pri)
  );

  const blogPostPages = blogIndex
    .filter((post) => post.slug && !String(post.slug).startsWith('kahana-vs-'))
    .map((post) =>
      urlEntry(
        absoluteCorporateUrl(`/blog/${post.slug}`),
        'weekly',
        '0.8',
        sitemapDate(post.date)
      )
    );

  const careersPages = [['/careers', 'weekly', '0.8']].map(([path, freq, pri]) =>
    urlEntry(absoluteCorporateUrl(path), freq, pri)
  );

  const helpPages = [
    ['/help', 'weekly', '0.9'],
    ['/support', 'weekly', '0.8'],
    ['/community', 'weekly', '0.7'],
  ].map(([path, freq, pri]) =>
    urlEntry(absoluteCorporateUrl(path), freq, pri)
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <!-- about.kahana.io -->
${aboutPages.join('\n')}
${comparePages.join('\n')}

     <!-- newsroom.kahana.io -->
${newsroomPages.join('\n')}
${blogPostPages.join('\n')}

     <!-- careers.kahana.io -->
${careersPages.join('\n')}

     <!-- help.kahana.io -->
${helpPages.join('\n')}

     <!-- Hub loc origins (for crawlers discovering company hosts) -->
${urlEntry(`${ABOUT_ORIGIN}/`, 'daily', '1.0')}
${urlEntry(`${NEWSROOM_ORIGIN}/`, 'daily', '0.9')}
${urlEntry(`${CAREERS_ORIGIN}/`, 'weekly', '0.8')}
${urlEntry(`${HELP_ORIGIN}/`, 'weekly', '0.9')}
   </urlset>
 `;
}
