import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import SEO from '../../components/SEO';
import KahanaIcon from '../../components/KahanaIcon';
import CaseStudyBubbleStage from '../../components/portfolio/CaseStudyBubbleStage';
import HeroUiPlayground from '../../components/portfolio/HeroUiPlayground';
import WorkScrollIndicator from '../../components/portfolio/WorkScrollIndicator';
import { ABOUT_ORIGIN } from '../../config/site';
import { getPortfolio, listPortfolioSlugs } from '../../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'zen' },
  { id: 'work', label: 'Work', icon: 'layers' },
  { id: 'writings', label: 'Writings', icon: 'pen' },
  { id: 'play', label: 'Play', icon: 'bolt' },
  { id: 'about', label: 'About', icon: 'feather' },
];

function CopyIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function ExternalIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 17L17 7M10 7h7v7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PersonIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M5.5 19.5c1.4-3 3.7-4.5 6.5-4.5s5.1 1.5 6.5 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PortfolioContactMenu({ portfolio, open, onClose, onCopyEmail, copied, rootRef }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const onPointer = (event) => {
      if (rootRef?.current && !rootRef.current.contains(event.target)) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointer);
    };
  }, [open, onClose, rootRef]);

  if (!open) return null;

  const rows = [
    portfolio.email
      ? {
          id: 'email',
          label: 'Email',
          value: portfolio.email,
          action: (
            <button
              type="button"
              onClick={onCopyEmail}
              className="portfolio-icon-btn rounded-md p-1.5 text-[#6B5C45] transition hover:bg-[#F7F3EA] hover:text-[#3B2F1A]"
              aria-label={copied ? 'Email copied' : 'Copy email'}
            >
              <CopyIcon />
            </button>
          ),
        }
      : null,
    portfolio.linkedin
      ? {
          id: 'linkedin',
          label: 'LinkedIn',
          value: portfolio.linkedin.label,
          action: (
            <a
              href={portfolio.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-1.5 text-[#6B5C45] transition hover:bg-[#F7F3EA] hover:text-[#3B2F1A]"
              aria-label="Open LinkedIn"
            >
              <ExternalIcon />
            </a>
          ),
        }
      : null,
    portfolio.resume
      ? {
          id: 'resume',
          label: 'Resume',
          value: portfolio.resume.label,
          action: (
            <a
              href={portfolio.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-1.5 text-[#6B5C45] transition hover:bg-[#F7F3EA] hover:text-[#3B2F1A]"
              aria-label="Open resume"
            >
              <ExternalIcon />
            </a>
          ),
        }
      : null,
  ].filter(Boolean);

  return (
    <div
      role="dialog"
      aria-label="Contact"
      className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(92vw,22rem)] rounded-2xl border border-[#E8DFC6] bg-white p-4 shadow-[0_18px_50px_rgba(59,47,26,0.16)]"
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-medium text-[#8A6622]">Contact</p>
        <button
          type="button"
          onClick={onClose}
          className="portfolio-icon-btn rounded-md px-1.5 py-0.5 text-sm text-[#6B5C45] transition hover:bg-[#F7F3EA] hover:text-[#3B2F1A]"
          aria-label="Close contact"
        >
          ×
        </button>
      </div>
      <ul className="space-y-3">
        {rows.map((row) => (
          <li key={row.id} className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-[#8A6622]">{row.label}</p>
              <p className="truncate text-sm font-semibold text-[#3B2F1A]">{row.value}</p>
            </div>
            {row.action}
          </li>
        ))}
      </ul>
    </div>
  );
}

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
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <h2
            id="play-heading"
            className="font-bricolage text-2xl font-semibold tracking-tight text-[#3B2F1A]"
          >
            Play
          </h2>
          {intro ? (
            <p className="mt-2 text-base leading-relaxed text-[#6B5C45]">{intro}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-2 self-end sm:self-start sm:pt-1">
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
          className="mt-8 flex w-full items-stretch overflow-hidden"
          style={{ height: `min(70vw, ${PLAY_CARD_HEIGHT}px)`, gap: PLAY_GAP_PX }}
          role="list"
          aria-label="Play photos"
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
                      isActive ? '(max-width: 640px) 55vw, 40vw' : '(max-width: 640px) 20vw, 12vw'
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
    </>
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
function FlightRoute({ from, to, note }) {
  if (!from || !to) return null;
  return (
    <div
      className="flex w-full max-w-[240px] flex-col gap-1 text-[#6B5C45] lg:items-end"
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
  const [activeSection, setActiveSection] = useState('home');
  const [clock, setClock] = useState('');
  const [copied, setCopied] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeStudyIndex, setActiveStudyIndex] = useState(0);
  const [workSnapVisible, setWorkSnapVisible] = useState(false);
  const [kahanaTimelineOpen, setKahanaTimelineOpen] = useState(false);
  const contactRootRef = useRef(null);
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
    return () => root.classList.remove('portfolio-doc-snap');
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'work', 'writings', 'play', 'about', 'contact'];
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!nodes.length) return undefined;

    const snapRoot = getPortfolioSnapRoot();
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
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
        root: desktop && snapRoot ? snapRoot : null,
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [slug]);

  useEffect(() => {
    const workEl = document.getElementById('work');
    if (!workEl) return undefined;
    const snapRoot = getPortfolioSnapRoot();
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => setWorkSnapVisible(Boolean(entry?.isIntersecting)),
      {
        root: desktop && snapRoot ? snapRoot : null,
        threshold: 0.15,
      },
    );
    visibilityObserver.observe(workEl);
    return () => visibilityObserver.disconnect();
  }, [slug]);

  useEffect(() => {
    const studies = portfolio?.caseStudies || [];
    if (!studies.length) return undefined;

    const panels = studies
      .map((study) => document.getElementById(study.anchor))
      .filter(Boolean);
    if (!panels.length) return undefined;

    const snapRoot = getPortfolioSnapRoot();
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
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
        root: desktop && snapRoot ? snapRoot : null,
        rootMargin: '-20% 0px -20% 0px',
        threshold: [0.35, 0.55, 0.75],
      },
    );

    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, [slug, portfolio]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const hash = window.location.hash.replace('#', '');
    if (!hash || !portfolio?.caseStudies?.length) return undefined;
    const index = portfolio.caseStudies.findIndex((study) => study.anchor === hash);
    if (index < 0) return undefined;
    const timer = window.setTimeout(() => {
      const panel = document.getElementById(hash);
      panel?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveStudyIndex(index);
      setActiveSection('work');
    }, 80);
    return () => window.clearTimeout(timer);
  }, [slug, portfolio]);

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
        <nav
          aria-label="Primary"
          className="pointer-events-none fixed inset-x-0 top-0 z-50 border-b border-[#E8DFC6]/70 bg-[#F7F3EA]/88 backdrop-blur-md"
        >
          <div className="pointer-events-auto mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-4 sm:py-5 lg:px-[84px]">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToId(item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`portfolio-chrome-btn inline-flex items-center gap-2 !rounded-none !border-0 !bg-transparent !px-0 !py-0 text-sm !font-medium transition ${
                      isActive ? '!text-[#3B2F1A]' : '!text-[#6B5C45] hover:!text-[#3B2F1A]'
                    }`}
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-[5px] border border-[#3B2F1A] bg-white text-[#3B2F1A]">
                      <KahanaIcon name={item.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span className={`hidden sm:inline ${isActive ? 'font-semibold' : 'font-medium'}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative" ref={contactRootRef}>
              <button
                type="button"
                onClick={() => setContactOpen((open) => !open)}
                aria-expanded={contactOpen}
                aria-haspopup="dialog"
                className="portfolio-chrome-btn inline-flex items-center gap-2 !rounded-none !border-0 !bg-transparent !px-0 !py-0 text-sm !font-medium !text-[#3B2F1A] transition hover:opacity-70"
              >
                <PersonIcon className="h-4 w-4" />
                <span>Contact</span>
              </button>
              <PortfolioContactMenu
                portfolio={portfolio}
                open={contactOpen}
                onClose={() => setContactOpen(false)}
                onCopyEmail={copyEmail}
                copied={copied}
                rootRef={contactRootRef}
              />
            </div>
          </div>
        </nav>

        <div id="home" className="portfolio-snap-panel flex flex-col overflow-visible pt-[4.25rem] sm:pt-[4.75rem]">
          <section className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-6 pb-8 pt-[clamp(2.75rem,9vh,7rem)] lg:px-[84px] lg:pb-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
              <div className="max-w-3xl lg:max-w-[46rem]">
                <h1 className="font-bricolage text-[1.85rem] font-medium leading-[1.25] tracking-tight text-[#3B2F1A] sm:text-[2.15rem] lg:text-[2.5rem] lg:leading-[1.2]">
                  {portfolio.headlineLead}
                  <span className="font-bold">{portfolio.headlineName}</span>
                  {portfolio.headlineTail}
                </h1>
                {portfolio.subhead ? (
                  <p className="mt-3 max-w-2xl text-xl leading-snug text-[#7A6B55] sm:text-2xl lg:text-[1.65rem]">
                    {portfolio.subhead}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-[#6B5C45] lg:flex-col lg:items-end lg:gap-2.5">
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
                {portfolio.flight ? (
                  <FlightRoute
                    from={portfolio.flight.from}
                    to={portfolio.flight.to}
                    note={portfolio.flight.note}
                  />
                ) : null}
              </div>
            </div>

            <div className="mt-auto min-h-0 overflow-visible pt-10 lg:pt-14">
              <HeroUiPlayground />
            </div>
          </section>
        </div>

        <section id="work" className="relative" aria-labelledby="work-heading">
          <h2 id="work-heading" className="sr-only">
            Work
          </h2>

          {portfolio.caseStudies.map((study) => (
            <article
              key={study.href}
              id={study.anchor}
              className="portfolio-snap-panel-work flex min-h-0 flex-col justify-center px-6 pb-10 pt-16 lg:px-[84px] lg:pb-8 lg:pt-[4.75rem]"
            >
              <div className="mx-auto grid h-full max-h-full w-full max-w-[1440px] gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-12">
                <div className="max-w-xl">
                  {study.category ? (
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#8A6622]">
                      {study.category}
                    </p>
                  ) : null}
                  <h3 className="mt-2 font-bricolage text-3xl font-semibold tracking-tight text-[#3B2F1A] sm:text-4xl lg:text-[2.55rem] lg:leading-tight">
                    {study.title}
                  </h3>
                  {study.tagline ? (
                    <p className="mt-3 text-lg text-[#6B5C45]">{study.tagline}</p>
                  ) : null}
                  <p className="mt-4 text-base leading-relaxed text-[#3B2F1A] sm:text-lg">
                    {study.blurb}
                  </p>

                  <dl className="mt-8 flex flex-col gap-3.5 text-sm">
                    {study.years ? (
                      <div className="flex gap-4">
                        <dt className="w-[72px] shrink-0 font-semibold text-[#8A6622]">Years</dt>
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

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href={study.href}
                      className="portfolio-cta inline-flex items-center gap-2 rounded-full bg-[#3B2F1A] px-4 py-2.5 text-sm font-semibold text-[#F7F3EA] transition hover:bg-[#5A4630]"
                    >
                      View case study
                      <span aria-hidden>↗</span>
                    </Link>
                    {study.readMinutes ? (
                      <span className="inline-flex rounded-full border border-[#E8DFC6] bg-white/70 px-3 py-1.5 text-sm text-[#6B5C45]">
                        {study.readMinutes} min read
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="min-h-[300px] lg:h-[min(68vh,580px)] lg:max-h-full lg:min-h-[380px]">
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
            </article>
          ))}

          <WorkScrollIndicator
            count={portfolio.caseStudies.length}
            activeIndex={activeStudyIndex}
            visible={workSnapVisible}
            onSelect={(index) => {
              const study = portfolio.caseStudies[index];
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
                portfolio.caseStudies.length - 1,
              );
              const study = portfolio.caseStudies[next];
              if (!study?.anchor) return;
              document.getElementById(study.anchor)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
              setActiveStudyIndex(next);
            }}
          />
        </section>

        {portfolio.writings ? (
          <section
            id="writings"
            className="portfolio-snap-panel portfolio-writings-panel scroll-mt-24 flex w-full flex-col items-center justify-center px-6 py-16 lg:box-border lg:h-[calc(100dvh-4.75rem)] lg:max-h-[calc(100dvh-4.75rem)] lg:overflow-hidden lg:px-[84px] lg:py-0"
            aria-labelledby="writings-heading"
          >
            <div className="mx-auto w-full max-w-[1180px]">
              <h2
                id="writings-heading"
                className="font-bricolage text-3xl font-semibold tracking-tight text-[#3B2F1A] sm:text-4xl"
              >
                Writings
              </h2>
              <div className="mt-8 grid w-full overflow-hidden rounded-[1.75rem] border border-[#E8DFC6] bg-white shadow-[0_18px_50px_rgba(59,47,26,0.08)] lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
                <div className="flex flex-col justify-center px-8 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
                  <h3 className="font-bricolage text-2xl font-semibold tracking-tight text-[#3B2F1A] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
                    {portfolio.writings.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-[#6B5C45] sm:text-lg">
                    {portfolio.writings.blurb}
                  </p>
                  <a
                    href={portfolio.writings.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-cta mt-8 inline-flex w-fit rounded-full bg-[#3B2F1A] px-5 py-3 text-sm font-semibold text-[#F7F3EA] transition hover:bg-[#5A4630]"
                  >
                    {portfolio.writings.ctaLabel}
                  </a>
                </div>
                {portfolio.writings.image ? (
                  <div className="relative min-h-[280px] bg-[#EFE8D8] sm:min-h-[340px] lg:min-h-[min(48vh,480px)]">
                    <Image
                      src={portfolio.writings.image}
                      alt={portfolio.writings.imageAlt || ''}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 560px"
                      priority
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        <section
          id="play"
          className="portfolio-snap-panel scroll-mt-24 px-6 py-16 lg:flex lg:flex-col lg:justify-center lg:px-[84px] lg:py-10"
          aria-labelledby="play-heading"
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <PlayGalleryCarousel photos={portfolio.playGallery} intro={portfolio.playIntro} />
          </div>
        </section>

        <section
          id="about"
          className="portfolio-snap-panel portfolio-about-panel scroll-mt-24 flex flex-col px-6 pb-8 pt-[4.75rem] lg:h-[100dvh] lg:max-h-[100dvh] lg:overflow-hidden lg:px-[84px] lg:pb-6 lg:pt-[4.75rem]"
          aria-labelledby="about-heading"
        >
          <div className="mx-auto flex h-full min-h-0 w-full max-w-[1440px] flex-col justify-start gap-6 lg:gap-5">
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
                      className="portfolio-cta inline-flex w-fit text-sm font-semibold text-[#8A6622] underline decoration-[#8A6622]/35 underline-offset-4 transition hover:text-[#5A4630] hover:decoration-[#5A4630]"
                    >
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
                      <div key={item.name} className="flex min-w-0 flex-col gap-2">
                        <div className="flex items-center gap-3">
                          {item.avatar ? (
                            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#E4DFD4]">
                              <Image
                                src={item.avatar}
                                alt=""
                                fill
                                className="object-cover"
                                sizes="36px"
                              />
                            </div>
                          ) : null}
                          <div className="flex min-w-0 flex-col gap-0.5">
                            <p className="font-semibold text-[#3B2F1A]">{item.name}</p>
                            <p className="text-sm text-[#6B5C45]">{item.role}</p>
                          </div>
                        </div>
                        <p className="text-[0.8125rem] leading-snug text-[#3B2F1A]">
                          “{item.quote}”
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>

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
                      <ul className="mt-1.5 space-y-1.5">
                        {lane.items.map((item) => (
                          <li key={item} className="text-[0.95rem] leading-snug text-[#3B2F1A]">
                            {item}
                          </li>
                        ))}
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
          className="portfolio-snap-panel scroll-mt-24 px-6 py-16 pb-24 lg:flex lg:flex-col lg:justify-center lg:px-[84px] lg:py-10"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <div className="rounded-3xl border border-[#E8DFC6] bg-white px-6 py-10 sm:px-10">
              <h2
                id="contact-heading"
                className="font-bricolage text-3xl font-semibold tracking-tight text-[#3B2F1A] sm:text-4xl"
              >
                Let’s build something worth reading together.
              </h2>
              <p className="mt-3 max-w-xl text-base text-[#6B5C45]">
                Case studies, product questions, or a hello. Reach out anytime.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {portfolio.email ? (
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="portfolio-cta inline-flex rounded-full bg-[#3B2F1A] px-4 py-2.5 text-sm font-semibold text-[#F7F3EA] transition hover:bg-[#5A4630]"
                  >
                    {copied ? 'Copied' : `Copy ${portfolio.email}`}
                  </button>
                ) : null}
                {portfolio.links?.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex rounded-full border border-[#E8DFC6] bg-[#F7F3EA] px-4 py-2.5 text-sm font-medium text-[#3B2F1A] transition hover:border-[#8A6622]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
