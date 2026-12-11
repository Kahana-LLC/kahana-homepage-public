import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import SEO from '../../components/SEO';
import CaseStudyBubbleStage from '../../components/portfolio/CaseStudyBubbleStage';
import HeroUiPlayground from '../../components/portfolio/HeroUiPlayground';
import PortfolioUiPreview from '../../components/portfolio/PortfolioUiPreview';
import { surfacesForKind } from '../../components/portfolio/portfolioUiSurfaces';
import WorkScrollIndicator from '../../components/portfolio/WorkScrollIndicator';
import {
  PortfolioContactFooter,
  PortfolioTopBar,
} from '../../components/portfolio/PortfolioSiteChrome';
import { ABOUT_ORIGIN } from '../../config/site';
import { getPortfolio, listPortfolioSlugs } from '../../data/portfolio';
import EngagementPills from '../../components/work/EngagementPills';
import KahanaIcon from '../../components/KahanaIcon';

/** Play strip: focus photo sizes to its natural aspect; neighbors fill leftover width. */
const PLAY_CARD_HEIGHT = 420;
const PLAY_GAP_PX = 12;
const PLAY_MIN_CONDENSED = 72;
const PLAY_DEFAULT_ASPECT = 0.72;

function playWindowIndices(activeIndex, total, windowSize) {
  if (total <= 0) return [];
  const size = Math.min(windowSize, total);
  const half = Math.floor(size / 2);
  return Array.from({ length: size }, (_, slot) => {
    return (activeIndex - half + slot + total * 10) % total;
  });
}

function PlayGalleryCarousel({ photos, intro }) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [aspects, setAspects] = useState({});
  const [stripSize, setStripSize] = useState({ width: 0, height: PLAY_CARD_HEIGHT });
  const stripRef = useRef(null);
  const total = photos?.length || 0;

  useEffect(() => {
    if (!total) return;
    setActiveIndex((current) => ((current % total) + total) % total);
  }, [total]);

  useEffect(() => {
    const el = stripRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const measure = () => {
      setStripSize({ width: el.clientWidth, height: el.clientHeight || PLAY_CARD_HEIGHT });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (!photos?.length) return null;

  const step = (delta) => {
    setActiveIndex((current) => (current + delta + total) % total);
  };

  const rememberAspect = (index, img) => {
    if (!img?.naturalWidth || !img?.naturalHeight) return;
    const next = img.naturalWidth / img.naturalHeight;
    setAspects((prev) => (prev[index] === next ? prev : { ...prev, [index]: next }));
  };

  const stripWidth = stripSize.width;
  const stripHeight = stripSize.height || PLAY_CARD_HEIGHT;
  const activeAspect = aspects[activeIndex] || PLAY_DEFAULT_ASPECT;
  const idealActiveWidth = stripHeight * activeAspect;

  let condensedCount = Math.min(4, Math.max(2, total - 1));
  let activeWidth = idealActiveWidth;
  let condensedWidth = PLAY_MIN_CONDENSED;

  if (stripWidth > 0) {
    const gapsFor = (count) => Math.max(0, count) * PLAY_GAP_PX;
    let placed = false;
    // Prefer natural focus width; pull in as many neighbors as leftover allows.
    for (let n = Math.min(total - 1, 8); n >= 2; n -= 1) {
      const gaps = gapsFor(n);
      const leftover = stripWidth - idealActiveWidth - gaps;
      if (leftover >= n * PLAY_MIN_CONDENSED) {
        condensedCount = n;
        activeWidth = idealActiveWidth;
        condensedWidth = leftover / n;
        placed = true;
        break;
      }
    }
    if (!placed) {
      condensedCount = Math.min(total - 1, 2);
      const gaps = gapsFor(condensedCount);
      activeWidth = Math.max(
        stripHeight * 0.5,
        stripWidth - condensedCount * PLAY_MIN_CONDENSED - gaps,
      );
      condensedWidth =
        condensedCount > 0
          ? Math.max(PLAY_MIN_CONDENSED, (stripWidth - activeWidth - gaps) / condensedCount)
          : PLAY_MIN_CONDENSED;
    }
  }

  const windowSize = Math.min(total, condensedCount + 1);
  const windowIndices = playWindowIndices(activeIndex, total, windowSize);

  const shiftTransition = reduceMotion
    ? { duration: 0 }
    : {
        layout: { type: 'spring', stiffness: 240, damping: 30, mass: 0.85 },
        width: { type: 'spring', stiffness: 240, damping: 30, mass: 0.85 },
        opacity: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
        scale: { type: 'spring', stiffness: 260, damping: 28 },
      };

  return (
    <div className="flex h-full min-h-0 w-full flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-8 lg:items-center">
      <div className="flex w-full shrink-0 flex-col justify-center sm:w-[clamp(8.5rem,28%,20rem)]">
        <h2
          id="photos-heading"
          className="font-bricolage text-2xl font-semibold tracking-tight text-[#3B2F1A] sm:text-3xl"
        >
          Photos
        </h2>
        {intro ? (
          <p className="mt-2 text-sm leading-snug text-[#6B5C45] sm:mt-3 sm:text-base sm:leading-relaxed">
            {intro}
          </p>
        ) : null}
        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => step(-1)}
            className="portfolio-ghost-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B2F1A]/25 text-[#3B2F1A] transition hover:border-[#3B2F1A] hover:bg-white"
          >
            <span aria-hidden className="text-lg leading-none">
              ←
            </span>
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => step(1)}
            className="portfolio-ghost-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B2F1A]/25 text-[#3B2F1A] transition hover:border-[#3B2F1A] hover:bg-white"
          >
            <span aria-hidden className="text-lg leading-none">
              →
            </span>
          </button>
        </div>
      </div>

      <LayoutGroup id="portfolio-play-strip">
        <motion.div
          ref={stripRef}
          layout
          className="flex h-full min-h-0 min-w-0 flex-1 items-stretch self-stretch overflow-hidden lg:h-1/2 lg:max-h-[50%] lg:self-center"
          style={{ gap: PLAY_GAP_PX }}
          role="list"
          aria-label="Photos"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {windowIndices.map((photoIndex) => {
              const photo = photos[photoIndex];
              const isActive = photoIndex === activeIndex;
              const width = Math.max(
                PLAY_MIN_CONDENSED,
                (isActive ? activeWidth : condensedWidth) || PLAY_MIN_CONDENSED,
              );
              return (
                <motion.button
                  key={photoIndex}
                  type="button"
                  role="listitem"
                  layout
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    width,
                    boxShadow: isActive
                      ? '0 18px 44px rgba(59,47,26,0.14)'
                      : '0 1px 2px rgba(59,47,26,0.04)',
                  }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
                  transition={shiftTransition}
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={
                    isActive
                      ? photo.alt || `Photo ${photoIndex + 1}`
                      : `Show ${photo.alt || `photo ${photoIndex + 1}`}`
                  }
                  onClick={() => setActiveIndex(photoIndex)}
                  className="group relative h-full shrink-0 overflow-hidden rounded-[1.35rem] border border-[#E8DFC6] bg-[#E4DFD4] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6622]"
                  whileHover={
                    reduceMotion || isActive
                      ? undefined
                      : { y: -2, boxShadow: '0 14px 32px rgba(59,47,26,0.12)' }
                  }
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt || ''}
                    fill
                    className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                    sizes={
                      isActive
                        ? '(max-width: 640px) 55vw, (min-width: 1024px) 50vw, 40vw'
                        : '(max-width: 640px) 20vw, 12vw'
                    }
                    priority={isActive}
                    onLoadingComplete={(img) => rememberAspect(photoIndex, img)}
                  />
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </div>
  );
}

export async function getStaticPaths() {
  return {
    paths: listPortfolioSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const portfolio = getPortfolio(params.slug);
  if (!portfolio) {
    return { notFound: true };
  }
  return { props: { slug: portfolio.slug } };
}

function formatLocalTime(timezone) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: timezone || undefined,
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
    }).format(new Date());
  }
}

function PlaneIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5L21 16z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Minimal STL → NYC arc with a plane drifting along the path. */
function TimelineGlyph({ name }) {
  const paths = {
    chart: (
      <>
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <path d="M8 15.5 11.2 12l2.6 2.2L19 8" />
      </>
    ),
    gift: (
      <>
        <rect x="4" y="11" width="16" height="8" rx="1.4" />
        <path d="M4 11h16V8.2H4z" />
        <path d="M12 19V8.2" />
        <path d="M12 8.2C10.2 5 7.2 5.2 7.2 7.4c1.6 0 3.2.8 4.8.8 1.6 0 3.2-.8 4.8-.8 0-2.2-3-2.4-4.8.8z" />
      </>
    ),
    chat: (
      <>
        <path d="M6 16.5 4.8 19.2c-.2.5.3.9.8.7L8.2 18.6A7 7 0 1 0 6 16.5z" />
      </>
    ),
    profile: (
      <>
        <circle cx="12" cy="9" r="3" />
        <path d="M6.5 18.5c1.2-2.2 3.1-3.3 5.5-3.3s4.3 1.1 5.5 3.3" />
      </>
    ),
    seats: (
      <>
        <circle cx="8" cy="9" r="2.2" />
        <circle cx="15.5" cy="9.5" r="1.8" />
        <path d="M4.8 17.5c.8-2 2.2-3 4.2-3s3.4 1 4.2 3" />
        <path d="M13 17.2c.5-1.4 1.5-2.1 3-2.1 1.2 0 2.2.5 2.8 1.6" />
      </>
    ),
    card: (
      <>
        <rect x="3.5" y="6" width="17" height="12" rx="2" />
        <path d="M3.5 10h17" />
      </>
    ),
    spark: (
      <>
        <path d="M12 3.5 13.4 9 19 10.2 13.4 11.6 12 17l-1.4-5.4L5 10.2 10.6 9z" />
      </>
    ),
    graph: (
      <>
        <circle cx="6" cy="7" r="2" />
        <circle cx="17" cy="6.5" r="2" />
        <circle cx="12" cy="17" r="2" />
        <path d="M8 8.2 15.2 7.2M7.4 8.6l3.4 6.6M15.4 8.4 13.2 15" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="7.5" />
        <path d="m14.8 9.2-1.2 4.4-4.4 1.2 1.2-4.4z" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="5.5" />
        <path d="m15.2 15.2 4 4" />
      </>
    ),
    puzzle: (
      <>
        <path d="M8 4h3.2a1.6 1.6 0 0 1 0 3.2H14V11a1.6 1.6 0 0 1 3.2 0V14H14v3.2a1.6 1.6 0 0 1-3.2 0H8V14H4.8A1.6 1.6 0 0 1 4.8 11H8V7.2A1.6 1.6 0 0 1 8 4z" />
      </>
    ),
    mail: (
      <>
        <rect x="3.5" y="6" width="17" height="12" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    shelf: (
      <>
        <path d="M5 5.5h14M5 12h14M5 18.5h14" />
        <path d="M8 5.5V12M15 12v6.5" />
      </>
    ),
    book: (
      <>
        <path d="M5 5.5h6.2A2.8 2.8 0 0 1 14 8.3V19a2.4 2.4 0 0 0-2.4-2.2H5z" />
        <path d="M19 5.5h-6.2A2.8 2.8 0 0 0 10 8.3V19a2.4 2.4 0 0 1 2.4-2.2H19z" />
      </>
    ),
    lock: (
      <>
        <rect x="6" y="11" width="12" height="8" rx="1.6" />
        <path d="M8.5 11V8.5a3.5 3.5 0 0 1 7 0V11" />
      </>
    ),
  };
  return (
    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F3EBDA] text-[#8A6622]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="h-3.5 w-3.5"
      >
        {paths[name] || paths.spark}
      </svg>
    </span>
  );
}

function FlightRoute({ from, to, note }) {
  if (!from || !to) return null;
  return (
    <div
      className="flex w-full max-w-[240px] flex-col items-start gap-1 text-[#6B5C45]"
      aria-label={note || `Moving from ${from} to ${to}`}
    >
      <div className="flex w-full items-center gap-2 text-[11px] leading-none sm:text-xs">
        <span className="shrink-0 font-medium text-[#3B2F1A]">STL</span>
        <span className="relative h-5 min-w-0 flex-1">
          <svg
            className="absolute inset-0 h-full w-full overflow-visible"
            viewBox="0 0 120 20"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M4 14 C 36 2, 84 2, 116 14"
              fill="none"
              stroke="#C4B496"
              strokeWidth="1.25"
              strokeDasharray="3.5 3"
              strokeLinecap="round"
            />
          </svg>
          <span className="portfolio-flight-plane absolute top-0 text-[#8A6622]">
            <PlaneIcon className="h-3 w-3 rotate-[16deg]" />
          </span>
        </span>
        <span className="shrink-0 font-medium text-[#3B2F1A]">NYC</span>
      </div>
      {note ? (
        <p className="text-[11px] leading-snug text-[#8A6622] sm:text-xs">{note}</p>
      ) : null}
    </div>
  );
}

function StudyPhoneCarousel({ kind }) {
  const surfaces = surfacesForKind(kind);
  if (!surfaces.length) return null;
  return (
    <div className="flex h-full min-h-0 w-full items-end [container-type:size]">
      <div
        className="flex h-full w-full snap-x snap-mandatory items-end gap-3 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Product surfaces"
      >
        {surfaces.map((surface) => (
          <div
            key={surface.pageId}
            className="h-[min(100cqh,100cqw)] w-[min(100cqh,100cqw)] shrink-0 snap-center overflow-hidden rounded-[1.35rem] border border-[#E8DFC6] bg-[#FBF8F1]"
            aria-label={surface.label}
          >
            <div className="pointer-events-none h-full w-full">
              <PortfolioUiPreview
                kind={kind}
                variant="page"
                bubbleId={surface.pageId}
                interactive={false}
                ambient
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StudyPreviewSheet({ study, onClose }) {
  useEffect(() => {
    if (!study) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [study, onClose]);

  if (!study?.uiPreview) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#1A1814]/72 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${study.title} preview`}
        className="flex max-h-[min(92dvh,760px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#E8DFC6] bg-[#F7F3EA] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E8DFC6] px-4 py-3">
          <p className="min-w-0 truncate font-bricolage text-sm font-semibold text-[#3B2F1A]">
            {study.title}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="portfolio-ghost-btn portfolio-ghost-label shrink-0 rounded-full border border-[#E8DFC6] bg-white text-xs font-semibold text-[#3B2F1A]"
          >
            Close
          </button>
        </div>
        <div className="h-[min(78dvh,640px)] min-h-0 p-3">
          <CaseStudyBubbleStage kind={study.uiPreview} maxWells={1} />
        </div>
      </div>
    </div>
  );
}

function getPortfolioSnapRoot() {
  return document.querySelector('.portfolio-snap-root');
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function PortfolioPage({ slug }) {
  const portfolio = getPortfolio(slug);
  const caseStudies = useMemo(
    () => (portfolio?.caseStudies || []).filter((study) => !study.hidden),
    [portfolio],
  );
  const [activeSection, setActiveSection] = useState('home');
  const [clock, setClock] = useState('');
  const [copied, setCopied] = useState(false);
  const [activeStudyIndex, setActiveStudyIndex] = useState(0);
  const [workSnapVisible, setWorkSnapVisible] = useState(false);
  const [snapEpoch, setSnapEpoch] = useState(0);
  const [kahanaTimelineOpen, setKahanaTimelineOpen] = useState(false);
  const [previewStudy, setPreviewStudy] = useState(null);
  const kahanaJob = portfolio?.experience?.find(
    (job) => job.org === 'Kahana' && Array.isArray(job.shipped) && job.shipped.length > 0
  );
  const storyPhoto = portfolio?.storyImage
    ? { src: portfolio.storyImage, alt: portfolio.storyImageAlt || '' }
    : null;

  useEffect(() => {
    if (!kahanaTimelineOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setKahanaTimelineOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [kahanaTimelineOpen]);

  useEffect(() => {
    if (!portfolio) return undefined;
    const tick = () => setClock(formatLocalTime(portfolio.timezone));
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, [portfolio]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('portfolio-doc-snap');
    const nav = document.querySelector('nav[aria-label="Primary"]');
    const syncNav = () => {
      if (!nav) return;
      root.style.setProperty('--portfolio-nav-h', `${Math.round(nav.getBoundingClientRect().height)}px`);
    };
    syncNav();
    const observer = nav ? new ResizeObserver(syncNav) : null;
    if (nav) observer.observe(nav);
    return () => {
      root.classList.remove('portfolio-doc-snap');
      root.style.removeProperty('--portfolio-nav-h');
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setSnapEpoch((n) => n + 1));
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'work', 'music', 'writings', 'photos', 'about', 'contact'];
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!nodes.length) return undefined;

    const snapRoot = getPortfolioSnapRoot();
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        root: snapRoot || null,
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [slug, snapEpoch]);

  useEffect(() => {
    const workEl = document.getElementById('work');
    if (!workEl) return undefined;
    const snapRoot = getPortfolioSnapRoot();
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => setWorkSnapVisible(Boolean(entry?.isIntersecting)),
      {
        root: snapRoot || null,
        threshold: 0.15,
      },
    );
    visibilityObserver.observe(workEl);
    return () => visibilityObserver.disconnect();
  }, [slug, snapEpoch]);

  useEffect(() => {
    const studies = caseStudies;
    if (!studies.length) return undefined;

    const panels = studies
      .map((study) => document.getElementById(study.anchor))
      .filter(Boolean);
    if (!panels.length) return undefined;

    const snapRoot = getPortfolioSnapRoot();
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target?.id;
        if (!id) return;
        const index = studies.findIndex((study) => study.anchor === id);
        if (index >= 0) setActiveStudyIndex(index);
      },
      {
        root: snapRoot || null,
        rootMargin: '-20% 0px -20% 0px',
        threshold: [0.35, 0.55, 0.75],
      },
    );

    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, [slug, caseStudies, snapEpoch]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const hash = window.location.hash.replace('#', '');
    if (!hash || !caseStudies.length) return undefined;
    const index = caseStudies.findIndex((study) => study.anchor === hash);
    if (index < 0) return undefined;
    const timer = window.setTimeout(() => {
      const panel = document.getElementById(hash);
      panel?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveStudyIndex(index);
      setActiveSection('work');
    }, 80);
    return () => window.clearTimeout(timer);
  }, [slug, caseStudies]);

  if (!portfolio) return null;

  const canonical = `${ABOUT_ORIGIN}/portfolio/${portfolio.slug}`;

  const copyEmail = async () => {
    if (!portfolio.email) return;
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SEO
        title={portfolio.seoTitle || `${portfolio.name} | Portfolio`}
        description={portfolio.seoDescription}
        url={canonical}
        image={
          portfolio.seoImage
            ? `${ABOUT_ORIGIN}${portfolio.seoImage}`
            : undefined
        }
        imageWidth={1200}
        imageHeight={630}
      />
      <main className="portfolio-snap-root min-h-screen scroll-pt-[4.75rem] bg-[#F7F3EA] text-[#3B2F1A]">
        <PortfolioTopBar
          activeId={activeSection}
          onNavigate={scrollToId}
          portfolioBase={`/portfolio/${portfolio.slug}`}
          portfolio={portfolio}
          copied={copied}
          onCopyEmail={copyEmail}
        />

        <div id="home" className="portfolio-snap-panel flex min-h-0 flex-col pt-[var(--portfolio-nav-h,4.75rem)]">
          <section className="mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col gap-3 overflow-hidden px-4 py-3 sm:flex-row sm:items-center sm:gap-6 sm:overflow-visible sm:px-6 lg:flex-col lg:items-stretch lg:gap-6 lg:px-[84px] lg:py-6">
            <div className="flex min-h-0 w-full flex-col justify-center sm:w-[clamp(9rem,34%,22rem)] sm:shrink-0 lg:w-full lg:max-w-[46rem]">
              <h1 className="shrink-0 font-bricolage text-xl font-medium leading-tight tracking-tight text-[#3B2F1A] sm:text-[clamp(1.35rem,2.2vw,2.5rem)] sm:leading-[1.2] md:text-[2.15rem] lg:text-[2.5rem]">
                {portfolio.headlineLead}<span className="font-bold">{portfolio.headlineName}</span>{portfolio.headlineTail}
              </h1>
              {portfolio.subhead ? (
                <p className="mt-2 line-clamp-2 shrink-0 text-sm leading-snug text-[#7A6B55] sm:mt-4 sm:line-clamp-4 sm:text-[clamp(0.95rem,1.6vw,1.35rem)] md:mt-5 md:text-[1.25rem] lg:line-clamp-none lg:text-[1.65rem]">
                  {portfolio.subhead}
                </p>
              ) : null}
              <div className="mt-3 flex shrink-0 flex-col items-start text-xs text-[#6B5C45] sm:mt-6 sm:text-sm md:mt-8">
                <div className="flex flex-col gap-1 sm:gap-2">
                  {portfolio.location ? (
                    <span className="inline-flex items-center gap-1.5 text-[#6B5C45]">
                      <span aria-hidden>⌖</span>
                      {portfolio.location}
                    </span>
                  ) : null}
                  {clock ? (
                    <span className="inline-flex items-center gap-1.5 tabular-nums text-[#6B5C45]">
                      <span aria-hidden>◷</span>
                      {clock}
                    </span>
                  ) : null}
                </div>
                {portfolio.flight ? (
                  <div className="mt-3 sm:mt-5">
                    <FlightRoute
                      from={portfolio.flight.from}
                      to={portfolio.flight.to}
                      note={portfolio.flight.note}
                    />
                  </div>
                ) : null}
              </div>
            </div>

            <div className="flex min-h-0 min-w-0 flex-1 self-stretch overflow-hidden sm:overflow-visible">
              <HeroUiPlayground />
            </div>
          </section>
        </div>

        <section id="work" className="relative" aria-labelledby="work-heading">
          <h2 id="work-heading" className="sr-only">
            Work
          </h2>

          {caseStudies.map((study) => (
            <article
              key={study.href}
              id={study.anchor}
              className="portfolio-study-panel scroll-mt-24 px-4 pb-3 pt-[calc(var(--portfolio-nav-h,4.75rem)+0.5rem)] sm:px-6 lg:px-[84px] lg:pb-6 lg:pt-[calc(var(--portfolio-nav-h,4.75rem)+1.5rem)]"
            >
              <div className="mx-auto grid h-full min-h-0 w-full max-w-[1440px] grid-cols-1 grid-rows-[auto_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[minmax(8.5rem,0.82fr)_minmax(0,1.18fr)] sm:grid-rows-1 sm:items-center sm:gap-6 lg:gap-12">
                <div className="min-h-0 max-w-xl self-start sm:self-center">
                  {study.category ? (
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-[#8A6622] sm:text-xs">
                      {study.category}
                    </p>
                  ) : null}
                  <h3 className="mt-1 font-bricolage text-xl font-semibold leading-tight tracking-tight text-[#3B2F1A] sm:mt-2 sm:text-2xl lg:text-[2.55rem] lg:leading-tight">
                    {study.title}
                  </h3>
                  {study.tagline ? (
                    <p className="mt-1 text-sm text-[#6B5C45] sm:mt-3 sm:text-lg">{study.tagline}</p>
                  ) : null}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {study.readMinutes ? (
                      <span className="inline-flex rounded-full border border-[#E8DFC6] bg-white/70 px-2 py-1 text-xs text-[#6B5C45] sm:px-3 sm:py-1.5 sm:text-sm">
                        {study.readMinutes} min read
                      </span>
                    ) : null}
                    <EngagementPills slug={(study.href || '').split('/').filter(Boolean).pop()} />
                  </div>
                  <p className="mt-2 truncate text-xs leading-snug text-[#3B2F1A] sm:mt-3 sm:overflow-visible sm:whitespace-normal sm:text-sm">
                    {study.blurb}
                  </p>

                  <dl className="mt-3 flex flex-col gap-1 text-xs sm:mt-5 sm:gap-1.5 sm:text-sm lg:gap-3.5">
                    {study.years ? (
                      <div className="flex gap-4">
                        <dt className="w-[72px] shrink-0 font-semibold text-[#8A6622]">{study.yearsLabel || 'Years'}</dt>
                        <dd className="text-[#3B2F1A]">{study.years}</dd>
                      </div>
                    ) : null}
                    {study.role ? (
                      <div className="flex gap-4">
                        <dt className="w-[72px] shrink-0 font-semibold text-[#8A6622]">Role</dt>
                        <dd className="text-[#3B2F1A]">{study.role}</dd>
                      </div>
                    ) : null}
                    {study.scope ? (
                      <div className="flex gap-4">
                        <dt className="w-[72px] shrink-0 font-semibold text-[#8A6622]">Scope</dt>
                        <dd className="text-[#3B2F1A]">{study.scope}</dd>
                      </div>
                    ) : null}
                  </dl>

                  <div className="mt-4 flex flex-wrap gap-2 lg:mt-10">
                    <Link
                      href={study.href}
                      className="portfolio-cta portfolio-pill-cta inline-flex items-center gap-1 rounded-full bg-[#3B2F1A] px-2 py-1 text-xs font-semibold text-[#F7F3EA] transition hover:bg-[#5A4630] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
                    >
                      <KahanaIcon name="layers" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      View case study
                    </Link>
                    {study.uiPreview ? (
                      <button
                        type="button"
                        onClick={() => setPreviewStudy(study)}
                        className="portfolio-ghost-btn portfolio-ghost-label portfolio-pill-cta inline-flex items-center gap-1 rounded-full border border-[#3B2F1A]/25 bg-white text-xs font-semibold text-[#3B2F1A] sm:hidden"
                      >
                        <KahanaIcon name="maximize" className="h-3.5 w-3.5" />
                        Preview
                      </button>
                    ) : null}
                  </div>
                </div>

                {study.uiPreview ? (
                  <div className="h-full min-h-0 sm:hidden">
                    <StudyPhoneCarousel kind={study.uiPreview} />
                  </div>
                ) : null}

                <div className="hidden h-full min-h-0 w-full items-center self-stretch sm:flex">
                  <div className="h-full max-h-full min-h-0 w-full lg:h-[min(56vh,500px)] lg:max-h-[min(56vh,500px)]">
                  {study.uiPreview ? (
                    <CaseStudyBubbleStage kind={study.uiPreview} />
                  ) : study.image ? (
                    <div className="relative h-full min-h-[280px] overflow-hidden rounded-[1.75rem] border border-[#E8DFC6] bg-[#EFE8D8]">
                      <Image
                        src={study.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}

          <WorkScrollIndicator
            count={caseStudies.length}
            activeIndex={activeStudyIndex}
            visible={workSnapVisible}
            onSelect={(index) => {
              const study = caseStudies[index];
              if (!study?.anchor) return;
              document.getElementById(study.anchor)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
              setActiveStudyIndex(index);
            }}
            onNext={() => {
              const next = Math.min(
                activeStudyIndex + 1,
                caseStudies.length - 1,
              );
              const study = caseStudies[next];
              if (!study?.anchor) return;
              document.getElementById(study.anchor)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
              setActiveStudyIndex(next);
            }}
          />
        </section>

        {portfolio.picks ? (
          <section
            id="music"
            className="portfolio-snap-panel-fit scroll-mt-24 min-h-0 px-4 pb-6 pt-[calc(var(--portfolio-nav-h,4.75rem)+0.75rem)] sm:px-6 lg:px-[84px] lg:pb-8"
            aria-labelledby="music-heading"
          >
            <div className="mx-auto flex w-full max-w-[720px] flex-col">
              <h2
                id="music-heading"
                className="font-bricolage text-2xl font-semibold tracking-tight text-[#3B2F1A] sm:text-3xl"
              >
                {portfolio.picks.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5C45] sm:text-base">
                {portfolio.picks.blurb}
              </p>
              <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-[#E8DFC6] bg-white shadow-[0_18px_50px_rgba(59,47,26,0.08)]">
                <iframe
                  title={portfolio.picks.iframeTitle}
                  width="100%"
                  height="450"
                  scrolling="no"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  src={portfolio.picks.playerSrc}
                  className="block w-full"
                />
              </div>
              {portfolio.picks.credits?.length ? (
                <p className="mt-3 text-xs text-[#8A7560]">
                  {portfolio.picks.credits.map((credit, index) => (
                    <span key={credit.href}>
                      {index > 0 ? ' · ' : null}
                      <a
                        href={credit.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-text-link"
                      >
                        {credit.label}
                      </a>
                    </span>
                  ))}
                </p>
              ) : null}
            </div>
          </section>
        ) : null}

        {portfolio.writings ? (
          <section
            id="writings"
            className="portfolio-snap-panel-fit scroll-mt-24 min-h-0 w-full px-4 pb-4 pt-[calc(var(--portfolio-nav-h,4.75rem)+0.75rem)] sm:px-6 lg:px-[84px] lg:pb-6"
            aria-labelledby="writings-heading"
          >
            <div className="mx-auto flex h-full min-h-0 w-full max-w-[1180px] flex-1 flex-col">
              <h2
                id="writings-heading"
                className="shrink-0 font-bricolage text-2xl font-semibold tracking-tight text-[#3B2F1A] sm:text-3xl"
              >
                Writings
              </h2>
              <div className="mt-4 grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-[1.75rem] border border-[#E8DFC6] bg-white shadow-[0_18px_50px_rgba(59,47,26,0.08)] sm:grid-cols-[1.05fr_0.95fr] sm:grid-rows-1">
                <div className="flex min-h-0 flex-col justify-center px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
                  <h3 className="font-bricolage text-xl font-semibold tracking-tight text-[#3B2F1A] sm:text-2xl lg:text-[2.15rem] lg:leading-tight">
                    {portfolio.writings.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-snug text-[#6B5C45] sm:text-base lg:text-lg lg:leading-relaxed">
                    {portfolio.writings.blurb}
                  </p>
                  <a
                    href={portfolio.writings.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-cta mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#3B2F1A] px-5 py-3 text-sm font-semibold text-[#F7F3EA] transition hover:bg-[#5A4630]"
                  >
                    <KahanaIcon name="document" className="h-4 w-4" />
                    {portfolio.writings.ctaLabel}
                  </a>
                </div>
                {portfolio.writings.image ? (
                  <div className="relative min-h-0 bg-[#EFE8D8]">
                    <Image
                      src={portfolio.writings.image}
                      alt={portfolio.writings.imageAlt || ''}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 560px"
                      priority
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        <section
          id="photos"
          className="portfolio-snap-panel-fit scroll-mt-24 min-h-0 px-4 pb-4 pt-[calc(var(--portfolio-nav-h,4.75rem)+0.75rem)] sm:px-6 lg:px-[84px] lg:pb-6"
          aria-labelledby="photos-heading"
        >
          <div className="mx-auto flex h-full min-h-0 w-full max-w-[1440px] flex-1">
            <PlayGalleryCarousel photos={portfolio.playGallery} intro={portfolio.playIntro} />
          </div>
        </section>

        <section
          id="about"
          className="portfolio-snap-panel portfolio-about-panel scroll-mt-24 flex flex-col px-4 pt-[var(--portfolio-nav-h,4.75rem)] sm:px-6 lg:px-[84px]"
          aria-labelledby="about-heading"
        >
          <div className="mx-auto flex min-h-0 w-full max-w-[1440px] flex-col gap-6 lg:gap-5">
            {/* Story - label | copy + horizontal portrait */}
            <div className="flex shrink-0 flex-col gap-6 lg:flex-row lg:items-start lg:gap-0">
              <h2
                id="about-heading"
                className="shrink-0 font-bricolage text-xl font-semibold tracking-tight text-[#3B2F1A] lg:w-[286px] lg:text-[1.35rem]"
              >
                Story
              </h2>
              <div className="flex min-w-0 flex-1 flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-10 lg:gap-12">
                <div className="flex max-w-xl flex-col gap-3 text-[0.98rem] leading-relaxed text-[#3B2F1A] sm:text-[1.05rem] sm:leading-[1.6] lg:max-w-[420px]">
                  {portfolio.bio.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                  {portfolio.storyHubHref ? (
                    <a
                      href={portfolio.storyHubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portfolio-text-link inline-flex w-fit items-center gap-2 text-sm font-semibold"
                    >
                      <KahanaIcon name="feather" className="h-4 w-4" />
                      Read more of my story
                    </a>
                  ) : null}
                </div>
                {storyPhoto ? (
                  <div className="relative aspect-[16/10] w-full max-w-[360px] shrink-0 overflow-hidden rounded-[14px] bg-[#E4DFD4] sm:max-w-[400px] lg:h-[180px] lg:w-[320px] lg:max-w-none lg:aspect-auto">
                    <Image
                      src={storyPhoto.src}
                      alt={storyPhoto.alt}
                      fill
                      className="object-cover object-[center_30%]"
                      sizes="400px"
                      priority
                    />
                  </div>
                ) : null}
              </div>
            </div>

            {portfolio.experience?.length ? (
              <div className="shrink-0">
                <div className="h-px w-full bg-[#E4DFD4]" />
                <div className="mt-5 flex flex-col gap-6 lg:mt-5 lg:flex-row lg:items-start lg:gap-0">
                  <h3 className="shrink-0 font-bricolage text-xl font-semibold tracking-tight text-[#3B2F1A] lg:w-[286px] lg:text-[1.35rem]">
                    Experience
                  </h3>
                  <div className="grid min-w-0 flex-1 grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-2xl lg:gap-16">
                    {portfolio.experience.map((job) => {
                      const isKahanaTimeline =
                        job.org === 'Kahana' && Array.isArray(job.shipped) && job.shipped.length > 0;

                      if (isKahanaTimeline) {
                        return (
                          <button
                            key={`${job.org}-${job.title}`}
                            type="button"
                            aria-haspopup="dialog"
                            aria-expanded={kahanaTimelineOpen}
                            onClick={() => setKahanaTimelineOpen(true)}
                            className="portfolio-chrome-btn flex min-w-0 flex-col gap-1 !rounded-none !border-0 !bg-transparent !px-0 !py-0 text-left transition hover:opacity-80"
                          >
                            <p className="font-semibold text-[#3B2F1A]">{job.org}</p>
                            <p className="text-[#6B5C45]">{job.title}</p>
                            <p className="mt-2 text-[#3B2F1A]">({job.years})</p>
                            <p className="mt-1 text-xs font-semibold text-[#8A6622]">
                              Shipping timeline ↗
                            </p>
                          </button>
                        );
                      }

                      return (
                        <div key={`${job.org}-${job.title}`} className="flex min-w-0 flex-col gap-1">
                          <p className="font-semibold text-[#3B2F1A]">{job.org}</p>
                          <p className="text-[#6B5C45]">{job.title}</p>
                          <p className="mt-2 text-[#3B2F1A]">({job.years})</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : null}

            {portfolio.testimonials?.length ? (
              <div className="min-h-0 shrink-0">
                <div className="h-px w-full bg-[#E4DFD4]" />
                <div className="mt-5 flex flex-col gap-6 lg:mt-5 lg:flex-row lg:items-start lg:gap-0">
                  <h3 className="shrink-0 font-bricolage text-xl font-semibold tracking-tight text-[#3B2F1A] lg:w-[286px] lg:text-[1.35rem]">
                    Testimonials
                  </h3>
                  <div className="grid min-w-0 flex-1 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                    {portfolio.testimonials.map((item) => (
                      <div key={item.name} className="flex min-w-0 items-start gap-2.5">
                        {item.avatar ? (
                          <div className="relative mt-0.5 h-8 w-8 shrink-0 overflow-hidden rounded-full bg-[#E4DFD4] sm:h-9 sm:w-9">
                            <Image
                              src={item.avatar}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="36px"
                            />
                          </div>
                        ) : null}
                        <div className="min-w-0 flex-1">
                          {item.href ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="portfolio-text-link portfolio-name-link text-sm font-semibold text-[#3B2F1A]"
                            >
                              {item.name}
                            </a>
                          ) : (
                            <p className="text-sm font-semibold text-[#3B2F1A]">{item.name}</p>
                          )}
                          <p className="text-xs text-[#6B5C45]">{item.role}</p>
                          <div className="relative mt-1.5 rounded-2xl rounded-tl-md bg-white px-3 py-2 text-xs leading-snug text-[#3B2F1A] shadow-[0_8px_24px_rgba(59,47,26,0.06)] sm:px-3.5 sm:py-2.5 sm:text-[0.8125rem]">
                            <span
                              aria-hidden
                              className="absolute -left-1 top-3 h-2.5 w-2.5 rotate-45 bg-white"
                            />
                            “{item.quote}”
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        <StudyPreviewSheet study={previewStudy} onClose={() => setPreviewStudy(null)} />

        {kahanaTimelineOpen && kahanaJob ? (
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1A1814]/55 p-4 backdrop-blur-sm sm:p-6"
            role="presentation"
            onClick={() => setKahanaTimelineOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="kahana-timeline-title"
              className="relative flex max-h-[min(88vh,820px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E8DFC6] bg-[#FBF8F1] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E8DFC6] px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p
                    id="kahana-timeline-title"
                    className="font-bricolage text-lg font-semibold text-[#3B2F1A]"
                  >
                    {kahanaJob.org} · shipping timeline
                  </p>
                  <p className="mt-0.5 text-sm text-[#6B5C45]">
                    {kahanaJob.title}
                    {kahanaJob.location ? ` · ${kahanaJob.location}` : ''}
                    {' · '}
                    {kahanaJob.years}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setKahanaTimelineOpen(false)}
                  className="portfolio-chrome-btn shrink-0 rounded-full !border-[#E8DFC6] !bg-white !px-3 !py-1.5 text-xs font-semibold !text-[#3B2F1A]"
                >
                  Close
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
                {kahanaJob.summary ? (
                  <p className="mb-6 text-[0.95rem] leading-relaxed text-[#3B2F1A]/90">
                    {kahanaJob.summary}
                  </p>
                ) : null}
                <ol className="relative ml-1 space-y-5 border-l border-[#E4DFD4] pl-5 sm:ml-2 sm:pl-6">
                  {kahanaJob.shipped.map((lane) => (
                    <li key={lane.period} className="relative">
                      <span
                        className="absolute -left-[1.41rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#8A6622] bg-[#FBF8F1] sm:-left-[1.66rem]"
                        aria-hidden
                      />
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#8A6622]">
                        {lane.period}
                      </p>
                      <ul className="mt-2 space-y-2.5">
                        {lane.items.map((item) => {
                          const text = item.text || item;
                          return (
                            <li key={text} className="flex items-start gap-2.5">
                              <TimelineGlyph name={item.icon} />
                              <p className="text-sm leading-snug text-[#3B2F1A]">
                                {text}
                                {item.href ? (
                                  <>
                                    {' '}
                                    <a
                                      href={item.href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="portfolio-text-link font-semibold text-[#8A6622]"
                                    >
                                      Open
                                    </a>
                                  </>
                                ) : null}
                              </p>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        ) : null}

        <section
          id="contact"
          className="portfolio-snap-panel-fit scroll-mt-24 flex px-4 pb-4 pt-[calc(var(--portfolio-nav-h,4.75rem)+0.75rem)] sm:px-6 lg:px-[84px]"
          aria-labelledby="contact-heading"
        >
          <PortfolioContactFooter
            portfolio={portfolio}
            copied={copied}
            onCopyEmail={copyEmail}
          />
        </section>
      </main>
    </>
  );
}
