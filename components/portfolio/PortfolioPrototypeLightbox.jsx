import { useEffect } from 'react';
import { demoSupportsCompact, resolveDemo } from '../work/demoRegistry';

/** kind + pageId → demoRegistry component name */
export function demoNameForKind(kind, pageId = 'a') {
  if (kind === 'analytics') return 'CreatorAnalyticsStudioDemo';
  if (kind === 'monetization') return 'HubSeatsDemo';
  if (kind === 'discovery') {
    return pageId === 'b' ? 'KnowledgeGraphDemo' : 'ForYouDemo';
  }
  return null;
}

/**
 * Lazy full-screen prototype viewer (iframe via existing demos).
 * Mount only when open so heavy HTML loads on demand.
 */
export default function PortfolioPrototypeLightbox({
  open,
  onClose,
  demoName,
  title = 'Live prototype',
}) {
  const Demo = demoName ? resolveDemo(demoName) : null;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open || !Demo) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1A1814]/72 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[min(92vh,900px)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#E8DFC6] bg-[#F7F3EA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E8DFC6] px-4 py-3">
          <p className="font-bricolage text-sm font-semibold text-[#3B2F1A]">{title}</p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#E8DFC6] bg-white px-3 py-1 text-xs font-semibold text-[#3B2F1A] transition hover:border-[#8A6622]"
          >
            Close
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          <Demo {...(demoSupportsCompact(demoName) ? { compact: true } : {})} />
        </div>
      </div>
    </div>
  );
}
