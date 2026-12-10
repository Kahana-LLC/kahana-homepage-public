import { useEffect, useState } from 'react';
import Link from 'next/link';

/**
 * Honig-style case study chrome: sticky left rail with Back, Full/TL;DR, TOC, copy link.
 */
export default function CaseStudyShell({
  backHref,
  backLabel = 'Back',
  toc = [],
  mode,
  onModeChange,
  children,
}) {
  const [activeId, setActiveId] = useState(toc[0]?.id || 'overview');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ids = toc.map((item) => item.id);
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -60% 0px', threshold: [0.1, 0.35, 0.55] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [toc, mode]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#3B2F1A]">
      {/* Full-bleed row: rail hugged to the left edge, content uses remaining width */}
      <div className="flex w-full gap-5 px-3 pb-24 pt-6 sm:gap-6 sm:px-4 lg:gap-8 lg:pl-4 lg:pr-8 lg:pt-8 xl:pl-5 xl:pr-10">
        <aside className="hidden w-40 flex-shrink-0 lg:block xl:w-44">
          <div className="sticky top-8 flex max-h-[calc(100vh-4rem)] flex-col gap-5 overflow-y-auto pr-1">
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#6B5C45] transition hover:text-[#3B2F1A]"
            >
              <span aria-hidden>←</span>
              {backLabel}
            </Link>

            <div
              className="inline-flex rounded-full border border-[#E8DFC6] bg-white p-1"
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
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${
                      selected
                        ? 'bg-[#3B2F1A] text-[#F7F3EA]'
                        : 'text-[#6B5C45] hover:text-[#3B2F1A]'
                    }`}
                  >
                    {value === 'full' ? 'Full' : 'TL;DR'}
                  </button>
                );
              })}
            </div>

            {mode === 'full' && toc.length ? (
              <nav aria-label="Case study sections" className="flex flex-col gap-1">
                {toc.map((item) => {
                  const active = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      aria-current={active ? 'true' : undefined}
                      className={`rounded-lg px-2.5 py-1.5 text-left text-sm transition ${
                        active
                          ? 'bg-white font-semibold text-[#3B2F1A] shadow-sm ring-1 ring-[#E8DFC6]'
                          : 'text-[#6B5C45] hover:bg-white/60 hover:text-[#3B2F1A]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            ) : null}

            <div className="mt-auto border-t border-[#E8DFC6] pt-4">
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-2 rounded-full border border-[#E8DFC6] bg-white px-3 py-1.5 text-sm font-medium text-[#3B2F1A] transition hover:border-[#8A6622]"
              >
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-6 flex flex-wrap items-center gap-3 lg:hidden">
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B5C45]"
            >
              <span aria-hidden>←</span>
              {backLabel}
            </Link>
            <div className="inline-flex rounded-full border border-[#E8DFC6] bg-white p-1">
              {['full', 'tldr'].map((value) => {
                const selected = mode === value;
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onModeChange(value)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
                      selected
                        ? 'bg-[#3B2F1A] text-[#F7F3EA]'
                        : 'text-[#6B5C45]'
                    }`}
                  >
                    {value === 'full' ? 'Full' : 'TL;DR'}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={copyLink}
              className="rounded-full border border-[#E8DFC6] bg-white px-3 py-1.5 text-sm font-medium text-[#3B2F1A]"
            >
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
