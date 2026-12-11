import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpOnSquareIcon } from '@heroicons/react/24/outline';
import CaseShareModal from './CaseShareModal';

/**
 * Case-study rail: back, Full/TL;DR, and a text table of contents.
 * The page scrolls. The rail stays fixed under the portfolio bar.
 */
export default function CaseStudyShell({
  backHref,
  backLabel = 'Back',
  toc = [],
  mode,
  onModeChange,
  shareTitle = '',
  shareText = '',
  children,
}) {
  const [activeId, setActiveId] = useState(toc[0]?.id || 'overview');
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    const ids = toc.map((item) => item.id);
    if (!ids.length || mode !== 'full') return undefined;

    const root = document.querySelector('main.work-snap-root');
    const scroller = root && getComputedStyle(root).position === 'fixed' ? root : null;

    const update = () => {
      const line = (scroller ? scroller.getBoundingClientRect().top : 0) + 160;
      let best = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) best = id;
      });
      if (best) setActiveId(best);
    };

    update();
    const target = scroller || window;
    target.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      target.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [toc, mode]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const modeToggle = (
    <div
      className="inline-flex rounded-full border border-[#E4DFD4] bg-transparent p-0.5"
      role="group"
      aria-label="Reading mode"
    >
      {['full', 'tldr'].map((value) => {
        const selected = mode === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={selected}
            onClick={() => onModeChange(value)}
            className="portfolio-mode-btn text-xs uppercase tracking-wide"
          >
            {value === 'full' ? 'Full' : 'TL;DR'}
          </button>
        );
      })}
    </div>
  );

  const tocNav = mode === 'full' && toc.length ? (
    <nav aria-label="Case study sections" className="flex flex-col">
      {toc.map((item) => {
        const active = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollTo(item.id)}
            aria-current={active ? 'true' : undefined}
            className="portfolio-toc-btn text-sm"
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  ) : null;

  return (
    <div className="text-[#3B2F1A]">
      <aside className="fixed left-4 top-[4.75rem] z-40 hidden h-[calc(100dvh-4.75rem)] w-40 flex-col gap-5 overflow-y-auto py-6 xl:left-6 xl:w-44 lg:flex">
        <Link
          href={backHref}
          className="portfolio-text-link inline-flex items-center gap-2 text-sm"
        >
          <span aria-hidden>←</span>
          {backLabel}
        </Link>
        {modeToggle}
        {tocNav}
        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className="portfolio-chrome-btn inline-flex items-center gap-1.5 text-sm font-medium !text-[#6B5C45] hover:!text-[#1A1814]"
          >
            <ArrowUpOnSquareIcon className="h-4 w-4" aria-hidden="true" />
            Share
          </button>
        </div>
      </aside>

      <div className="flex flex-nowrap items-center gap-2 overflow-x-auto px-5 pb-2 pt-4 lg:hidden">
        <Link
          href={backHref}
          className="portfolio-text-link inline-flex items-center gap-1.5 text-sm"
        >
          <span aria-hidden>←</span>
          {backLabel}
        </Link>
        {modeToggle}
        <button
          type="button"
          onClick={() => setShareOpen(true)}
          className="portfolio-chrome-btn inline-flex items-center gap-1.5 text-sm font-medium !text-[#3B2F1A]"
        >
          <ArrowUpOnSquareIcon className="h-4 w-4" aria-hidden="true" />
          Share
        </button>
      </div>

      {mode === 'full' && toc.length ? (
        <div className="px-5 pb-3 lg:hidden">
          <label htmlFor="case-section" className="sr-only">
            Section
          </label>
          <select
            id="case-section"
            value={activeId}
            onChange={(event) => scrollTo(event.target.value)}
            className="w-full rounded-xl border border-[#E8DFC6] bg-white px-3 py-2 text-sm text-[#3B2F1A]"
          >
            {toc.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      {children}
      <CaseShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        title={shareTitle}
        description={shareText}
      />
    </div>
  );
}
