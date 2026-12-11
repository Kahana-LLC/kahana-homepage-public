import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import PortfolioUiPreview from './PortfolioUiPreview';
import PortfolioPrototypeLightbox, { demoNameForKind } from './PortfolioPrototypeLightbox';
import { surfacesForKind } from './portfolioUiSurfaces';

/**
 * Three named Kahana product-page wells (not Desktop / Mobile / Detail).
 * Photo-backed backgrounds + dense page mocks + soft focus auto-cycle.
 */
export default function CaseStudyBubbleStage({ kind = 'analytics', maxWells = 3 }) {
  const surfaces = surfacesForKind(kind);
  const reduceMotion = useReducedMotion();
  const [focused, setFocused] = useState(surfaces[0]?.pageId || 'a');
  const [userLocked, setUserLocked] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [wellCount, setWellCount] = useState(3);
  const rootRef = useRef(null);

  const shown = surfaces.slice(0, wellCount);
  const demoName = demoNameForKind(kind, focused);
  const focusedSurface = shown.find((s) => s.pageId === focused) || shown[0];

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const measure = () => {
      const width = el.clientWidth;
      const fitted = width >= 420 ? 3 : width >= 260 ? 2 : 1;
      const next = Math.min(maxWells, fitted);
      setWellCount((prev) => (prev === next ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [maxWells]);

  useEffect(() => {
    const ids = surfaces.slice(0, wellCount).map((s) => s.pageId);
    if (!ids.length || ids.includes(focused)) return;
    setFocused(ids[0]);
  }, [surfaces, wellCount, focused]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.35),
      { threshold: [0.35, 0.5] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const ids = surfaces.slice(0, wellCount).map((s) => s.pageId);
    if (reduceMotion || userLocked || hovering || !inView || ids.length < 2) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setFocused((prev) => {
        const i = ids.indexOf(prev);
        return ids[(i + 1) % ids.length];
      });
    }, 4000);
    return () => window.clearInterval(timer);
  }, [reduceMotion, userLocked, hovering, inView, surfaces, wellCount]);

  const onWellClick = useCallback((pageId) => {
    setUserLocked(true);
    setFocused(pageId);
  }, []);

  return (
    <div
      ref={rootRef}
      className={`relative grid h-full min-h-0 w-full gap-2 min-[480px]:gap-3 lg:gap-4 ${
        wellCount === 1
          ? 'grid-cols-1 grid-rows-1'
          : wellCount === 2
            ? 'grid-cols-[1.35fr_0.85fr] grid-rows-1'
            : 'grid-cols-[1.35fr_0.85fr] grid-rows-2'
      }`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {shown.map((surface, index) => {
        const isFocused = focused === surface.pageId;
        const isLead = index === 0;
        const spanRows = isLead && wellCount > 2;

        return (
          <div
            key={surface.pageId}
            role="button"
            tabIndex={0}
            onClick={() => onWellClick(surface.pageId)}
            onPointerDownCapture={() => setUserLocked(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onWellClick(surface.pageId);
              }
            }}
            aria-pressed={isFocused}
            aria-label={`${surface.label} preview`}
            data-accent={surface.accent}
            className={`portfolio-chrome-btn portfolio-ui-well group relative cursor-pointer overflow-hidden rounded-[1.35rem] text-left transition duration-300 !rounded-[1.35rem] !border !p-0 sm:rounded-[1.5rem] ${
              spanRows ? 'row-span-2 min-h-0' : 'min-h-0'
            } ${
              isFocused
                ? 'z-[2] !border-[#C4B496] shadow-[0_22px_48px_rgba(59,47,26,0.22)] ring-2 ring-[#3B2F1A]/15'
                : '!border-[#E8DFC6]/80 shadow-sm hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(59,47,26,0.14)]'
            }`}
          >
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-[1.03]"
              style={{ backgroundImage: `url(${surface.photo})` }}
              aria-hidden
            />
            <div
              className={`portfolio-ui-well-wash pointer-events-none absolute inset-0 ${
                isFocused ? 'opacity-100' : 'opacity-95'
              }`}
              data-accent={surface.accent}
              aria-hidden
            />

            <div
              className={`absolute left-[10px] right-[10px] top-[10px] overflow-hidden rounded-[1.05rem] border border-white/20 bg-[#F7F3EA]/92 shadow-[0_12px_36px_rgba(26,24,20,0.28)] backdrop-blur-[2px] sm:left-[12px] sm:right-[12px] sm:top-[12px] sm:rounded-[1.15rem] ${
                isLead ? 'sm:left-[14px] sm:right-[14px] sm:top-[14px]' : ''
              } ${isFocused ? 'bottom-7 sm:bottom-8' : 'bottom-[10px] sm:bottom-[12px]'}`}
            >
              <motion.div
                className="h-full w-full origin-center"
                animate={
                  reduceMotion
                    ? { opacity: 1, scale: 1 }
                    : isFocused
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0.94, scale: 0.99 }
                }
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <PortfolioUiPreview
                  kind={kind}
                  variant="page"
                  bubbleId={surface.pageId}
                  interactive
                  ambient={isFocused}
                />
              </motion.div>
            </div>

            {isFocused ? (
              <p className="pointer-events-none absolute bottom-1.5 left-3 right-3 z-[3] truncate text-center font-bricolage text-[9px] font-semibold tracking-wide text-[#F7F3EA]/92 sm:bottom-2 sm:text-[10px]">
                {surface.label}
              </p>
            ) : null}

            {isLead && demoName ? (
              <button
                type="button"
                className="absolute right-3 top-3 z-[4] rounded-full border border-white/35 bg-[#1A1814]/55 px-2.5 py-1 text-[9px] font-semibold text-[#F7F3EA] backdrop-blur-sm transition hover:bg-[#1A1814]/75 sm:right-4 sm:top-4 sm:text-[10px]"
                onClick={(e) => {
                  e.stopPropagation();
                  setUserLocked(true);
                  setLightboxOpen(true);
                }}
              >
                Try live
              </button>
            ) : null}
          </div>
        );
      })}

      <PortfolioPrototypeLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        demoName={demoName}
        title={focusedSurface?.label ? `${focusedSurface.label} · live` : 'Live prototype'}
      />
    </div>
  );
}
