import { withAppLanguageParam } from './contentLanguage';

/** Canonical product host after Phase 3. Never send new CTAs to app.kahana.io. */
export const PRODUCT_ORIGIN = 'https://kahana.io';

/**
 * Stamp Mixpanel-friendly UTMs on product deep links.
 * Does not overwrite params already on the URL.
 */
export function withProductUtm(
  url,
  { source = 'marketing', medium = 'website', campaign = 'site' } = {},
) {
  if (!url || typeof url !== 'string') return url;
  try {
    const parsed = new URL(url, PRODUCT_ORIGIN);
    if (!parsed.searchParams.has('utm_source')) parsed.searchParams.set('utm_source', source);
    if (!parsed.searchParams.has('utm_medium')) parsed.searchParams.set('utm_medium', medium);
    if (!parsed.searchParams.has('utm_campaign')) parsed.searchParams.set('utm_campaign', campaign);
    return parsed.toString();
  } catch {
    return url;
  }
}

function isLibraryPath(url) {
  try {
    const { pathname } = new URL(url, PRODUCT_ORIGIN);
    return pathname === '/library' || pathname.startsWith('/library/');
  } catch {
    return false;
  }
}

export const APP_URL = PRODUCT_ORIGIN;
export const APP_HOME_HREF = withProductUtm(PRODUCT_ORIGIN, { campaign: 'home' });
/** Library catalog. `/explore` still 301s in kahana-web; new links use `/library`. */
export const EXPLORE_URL = withProductUtm(`${PRODUCT_ORIGIN}/library`, { campaign: 'library' });
export const APP_CREATE_URL = withProductUtm(PRODUCT_ORIGIN, { campaign: 'create' });
export const APP_CLUBS_URL = withProductUtm(`${PRODUCT_ORIGIN}/clubs`, { campaign: 'clubs' });
export const APP_ANALYTICS_URL = withProductUtm(`${PRODUCT_ORIGIN}/analytics`, { campaign: 'analytics' });
export const APP_BILLING_URL = withProductUtm(`${PRODUCT_ORIGIN}/billing`, { campaign: 'billing' });
export const APP_EARN_URL = withProductUtm(`${PRODUCT_ORIGIN}/earn`, { campaign: 'earn' });
export const APP_SAVED_URL = withProductUtm(`${PRODUCT_ORIGIN}/saved`, { campaign: 'saved' });
export const APP_NOTES_URL = withProductUtm(`${PRODUCT_ORIGIN}/notes`, { campaign: 'notes' });
export const APP_MESSAGES_URL = withProductUtm(`${PRODUCT_ORIGIN}/messages`, { campaign: 'messages' });
export const APP_FOLLOWING_URL = withProductUtm(`${PRODUCT_ORIGIN}/following`, { campaign: 'following' });
export const APP_ACTIVITY_URL = withProductUtm(`${PRODUCT_ORIGIN}/activity`, { campaign: 'activity' });
export const APP_FOR_YOU_URL = withProductUtm(`${PRODUCT_ORIGIN}/library?tab=for-you`, { campaign: 'for_you' });
/** Unstamped contact path for composing query strings before UTM stamping. */
export const CONTACT_BASE = `${PRODUCT_ORIGIN}/contact`;
export const CONTACT_URL = withProductUtm(CONTACT_BASE, { campaign: 'contact' });
export const APP_CONTACT_URL = CONTACT_URL;
export const APP_SUPPORT_URL = withProductUtm(`${PRODUCT_ORIGIN}/support`, { campaign: 'support' });
export const CONTENT_RIGHTS_URL = withProductUtm(`${PRODUCT_ORIGIN}/legal/content-rights`, {
  campaign: 'footer_content_rights',
});

export function storyHubHref(url, campaign = 'home_stories') {
  return withProductUtm(url, { campaign });
}

export function productHref(pathOrUrl, campaign, preference) {
  const raw =
    pathOrUrl.startsWith('http') ? pathOrUrl : `${PRODUCT_ORIGIN}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
  const stamped = withProductUtm(raw, { campaign: campaign || (isLibraryPath(raw) ? 'library' : 'site') });
  return withAppLanguageParam(stamped, preference);
}
