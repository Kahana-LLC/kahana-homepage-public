import { useEffect, useState } from 'react';
import { EyeIcon, HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';
import bases from '../../data/engagement-bases';

function formatCount(value) {
  return Number(value || 0).toLocaleString('en-US');
}

function seedFor(slug) {
  return bases[slug] || { likes: 0, views: 0 };
}

const viewRequests = new Map();

function postView(slug) {
  const now = Date.now();
  const current = viewRequests.get(slug);
  if (current && now - current.at < 1500) return current.promise;
  const promise = fetch('/api/engagement', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slug, action: 'view' }),
  })
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null);
  viewRequests.set(slug, { at: now, promise });
  return promise;
}

export default function EngagementPills({ slug, recordView = false }) {
  const [counts, setCounts] = useState(() => seedFor(slug));
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (!slug) return undefined;
    let cancel = false;
    const likedKey = `kahana-liked:${slug}`;
    setLiked(window.localStorage.getItem(likedKey) === '1');
    setCounts(seedFor(slug));

    (async () => {
      try {
        const data = recordView
          ? await postView(slug)
          : await fetch(`/api/engagement?slug=${encodeURIComponent(slug)}`).then((response) =>
              response.ok ? response.json() : null,
            );
        if (!cancel && data && typeof data.likes === 'number') setCounts(data);
      } catch {
        /* counts stay at the seeded numbers */
      }
    })();

    return () => {
      cancel = true;
    };
  }, [slug, recordView]);

  if (!slug) return null;

  const toggleLike = async () => {
    const next = !liked;
    const likedKey = `kahana-liked:${slug}`;
    setLiked(next);
    setCounts((current) => ({
      ...current,
      likes: Math.max(0, current.likes + (next ? 1 : -1)),
    }));
    window.localStorage.setItem(likedKey, next ? '1' : '0');
    try {
      const response = await fetch('/api/engagement', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, action: next ? 'like' : 'unlike' }),
      });
      if (!response.ok) return;
      const data = await response.json();
      if (typeof data.likes === 'number') setCounts(data);
    } catch {
      /* the optimistic count stays */
    }
  };

  return (
    <>
      <button
        type="button"
        className="portfolio-stat-btn inline-flex items-center gap-1 px-2 py-1 text-xs sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-sm"
        aria-pressed={liked}
        aria-label={liked ? 'Unlike this case study' : 'Like this case study'}
        onClick={toggleLike}
      >
        {liked ? (
          <HeartSolid className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        ) : (
          <HeartIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        )}
        <span>{formatCount(counts.likes)}</span>
      </button>
      <span className="inline-flex items-center gap-1 rounded-full border border-[#E8DFC6] bg-white/80 px-2 py-1 text-xs text-[#6B5C45] sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-sm">
        <EyeIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        <span>{formatCount(counts.views)}</span>
      </span>
    </>
  );
}
