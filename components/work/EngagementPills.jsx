import { useEffect, useState } from 'react';
import { EyeIcon, HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';

function formatCount(value) {
  return Number(value || 0).toLocaleString('en-US');
}

export default function EngagementPills({ slug, recordView = false }) {
  const [counts, setCounts] = useState({ likes: 0, views: 0 });
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (!slug) return undefined;
    let cancel = false;
    const likedKey = `kahana-liked:${slug}`;
    const viewedKey = `kahana-viewed:${slug}`;
    setLiked(window.localStorage.getItem(likedKey) === '1');

    (async () => {
      try {
        const shouldCount = recordView && window.sessionStorage.getItem(viewedKey) !== '1';
        if (shouldCount) window.sessionStorage.setItem(viewedKey, '1');
        const response = await fetch(
          shouldCount ? '/api/engagement' : `/api/engagement?slug=${encodeURIComponent(slug)}`,
          shouldCount
            ? {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ slug, action: 'view' }),
              }
            : undefined,
        );
        if (!response.ok) return;
        const data = await response.json();
        if (!cancel && data && typeof data.likes === 'number') setCounts(data);
      } catch {
        /* counts stay at the last known numbers */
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
