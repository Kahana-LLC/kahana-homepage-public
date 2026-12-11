import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import PortfolioPhoenix from './PortfolioPhoenix';
import { GRAPH_HUBS, HUB_LIST, HUBS } from './portfolioMockData';
import {
  useCyclingIndex,
  useEndlessTyping,
  useLivingStat,
} from './portfolioMockMotion';
import { surfaceFor } from './portfolioUiSurfaces';

const ASK_SCRIPT = [
  {
    role: 'user',
    text: `What’s driving views on ${HUBS.amy.hubTitle.split(' ')[0]}…?`,
  },
  {
    role: 'assistant',
    text: `${HUBS.amy.name}’s hub is at ${HUBS.amy.views} views. Library search and club shares lead, not ads.`,
  },
  {
    role: 'user',
    text: `How does ${HUBS.kelsey.name}’s pricing compare?`,
  },
  {
    role: 'assistant',
    text: `${HUBS.kelsey.name} lists at ${HUBS.kelsey.price} with ${HUBS.kelsey.subscribers} subs. Workshop unlock converts from Pinterest.`,
  },
  {
    role: 'user',
    text: `Any club lift for ${HUBS.rashmi.name}?`,
  },
  {
    role: 'assistant',
    text: `${HUBS.rashmi.name}’s Inward focus is picking up Aura in Kahana HQ. Shares beat paid reach this week.`,
  },
  {
    role: 'user',
    text: `Show me seats still open…`,
  },
  {
    role: 'assistant',
    text: `${HUBS.tay.name} has invite seats free. ${HUBS.olivia.name} and ${HUBS.kelsey.name} are already Active.`,
  },
];

const COMPOSER_SCRIPT = [{ role: 'user', text: 'Ask about views, pricing, seats…' }];
const REACTIONS = ['😮', '🔁', '💬', '❤️'];

/**
 * Dense Kahana page mocks for portfolio hero tiles + Work wells.
 * variant: page | tile | bubble | featured | mosaic
 * bubbleId / pageId: a (primary) | b | c
 * ambient: KPI/chart/Live/graph life (prefer focused wells + hero tiles)
 */
export default function PortfolioUiPreview({
  kind = 'analytics',
  variant = 'mosaic',
  bubbleId = 'a',
  interactive: interactiveProp,
  ambient: ambientProp,
}) {
  const reduceMotion = useReducedMotion();
  const pageId = bubbleId || 'a';
  const tile = variant === 'tile';
  const page = variant === 'page' || variant === 'bubble';
  const compact = tile || variant === 'mosaic';
  const interactive = interactiveProp ?? page;
  const ambient = (ambientProp ?? (page || tile)) && !reduceMotion;
  const surface = surfaceFor(kind, pageId);
  const shellRef = useRef(null);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const el = shellRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const measure = (width) => setNarrow(width > 0 && width < 280);
    measure(el.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => measure(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shell = tile
    ? 'relative flex h-full min-h-0 w-full items-stretch justify-stretch overflow-hidden bg-transparent p-0'
    : page
      ? 'relative flex h-full min-h-0 w-full items-stretch justify-stretch overflow-hidden bg-transparent'
      : variant === 'featured'
        ? 'relative h-full min-h-[220px] w-full overflow-hidden bg-[#EFE8D8] p-3 sm:p-4'
        : 'relative h-full w-full overflow-hidden bg-[#EFE8D8] p-2';

  return (
    <div ref={shellRef} className={shell} aria-hidden={!interactive}>
      <PageMock
        kind={kind}
        pageId={pageId}
        photo={surface.photo}
        accent={surface.accent}
        compact={compact || tile || narrow}
        dense={tile || narrow}
        interactive={interactive}
        ambient={ambient}
        reduceMotion={!!reduceMotion}
      />
    </div>
  );
}

function PageMock({ kind, pageId, photo, accent, compact, dense, interactive, ambient, reduceMotion }) {
  const shared = { pageId, photo, accent, compact, dense, interactive, ambient, reduceMotion };
  if (kind === 'clubs') return <ClubsPage {...shared} />;
  if (kind === 'monetization') return <MonetizationPage {...shared} />;
  if (kind === 'discovery') return <DiscoveryPage {...shared} />;
  return <AnalyticsPage {...shared} />;
}

function AppChrome({
  title,
  accent,
  photo,
  compact,
  dense,
  children,
  trailing = null,
  showPhoenix = false,
}) {
  const pad = dense ? 'p-1' : compact ? 'p-1.5' : 'p-2 sm:p-2.5';
  return (
    <div
      className={`portfolio-page-mock flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FBF8F1] ${pad}`}
      data-accent={accent}
    >
      <div
        className={`relative mb-1.5 flex shrink-0 items-center gap-1.5 overflow-hidden rounded-lg ${
          dense ? 'px-1.5 py-1' : 'px-2 py-1.5'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${photo})` }}
          aria-hidden
        />
        <div className="portfolio-page-chrome-wash pointer-events-none absolute inset-0" data-accent={accent} />
        <span
          className={`relative z-[1] rounded-md bg-[#3B2F1A] font-bricolage font-bold text-[#F7F3EA] ${
            dense ? 'px-1 py-0.5 text-[7px]' : 'px-1.5 py-0.5 text-[9px]'
          }`}
        >
          K
        </span>
        {showPhoenix ? (
          <PortfolioPhoenix size={dense ? 12 : 16} className="relative z-[1]" />
        ) : null}
        <span
          className={`relative z-[1] truncate font-semibold text-[#F7F3EA] ${
            dense ? 'text-[8px]' : 'text-[10px] sm:text-[11px]'
          }`}
        >
          {title}
        </span>
        <div className="relative z-[1] ml-auto flex items-center gap-1">{trailing}</div>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function AskChip({ dense, onClick, interactive, ambient }) {
  const inner = (
    <>
      <PortfolioPhoenix size={dense ? 11 : 14} />
      <span>Ask</span>
    </>
  );
  const cls = `inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#1A1814]/45 font-semibold text-[#F7F3EA] backdrop-blur-sm ${
    dense ? 'px-1.5 py-0.5 text-[7px]' : 'px-2 py-0.5 text-[9px]'
  } ${ambient ? 'portfolio-btn-glow' : ''}`;
  if (!interactive) {
    return <span className={cls}>{inner}</span>;
  }
  return (
    <span
      role="button"
      tabIndex={-1}
      className={`${cls} cursor-pointer transition hover:bg-[#1A1814]/65`}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
    >
      {inner}
    </span>
  );
}

function LiveBadge({ dense, ambient }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-[#3C584A] font-semibold text-[#F7F3EA] ${
        dense ? 'px-1.5 py-0.5 text-[7px]' : 'px-2 py-0.5 text-[9px]'
      }`}
    >
      <span
        className={`inline-block rounded-full bg-[#8BA500] ${dense ? 'h-1 w-1' : 'h-1.5 w-1.5'} ${
          ambient ? 'portfolio-live-pulse' : ''
        }`}
      />
      Live
    </span>
  );
}

function LivingPct({ value, active, reduceMotion }) {
  const display = useLivingStat(String(value), {
    active,
    reduceMotion,
    duration: 700,
    tickMs: 2800,
    jitter: 0.06,
  });
  return <>{display}%</>;
}

function LivingPctBare({ value, active, reduceMotion }) {
  return useLivingStat(String(value), {
    active,
    reduceMotion,
    duration: 800,
    tickMs: 2600,
    jitter: 0.04,
  });
}

function LivingSeatCount({ active, reduceMotion }) {
  return useLivingStat('8', { active, reduceMotion, duration: 600, tickMs: 3200, jitter: 0.12 });
}

const SEARCH_ASK_SCRIPT = [
  { role: 'user', text: 'Ask · internships, NFL, Pinterest…' },
  { role: 'user', text: 'Ask · manifestation hubs near me…' },
  { role: 'user', text: 'Ask · brand deals for creators…' },
];

function SearchAskComposer({ dense, ambient, reduceMotion }) {
  const typing = useEndlessTyping(SEARCH_ASK_SCRIPT, {
    active: ambient,
    reduceMotion,
    charMs: 32,
    pauseMs: 1600,
  });
  return (
    <div
      className={`flex items-center gap-1.5 rounded-full border border-[#E8DFC6] bg-white ${
        dense ? 'px-1.5 py-1 text-[7px]' : 'px-2.5 py-1.5 text-[10px]'
      } ${ambient ? 'portfolio-ambient-breathe' : ''}`}
    >
      <PortfolioPhoenix size={dense ? 12 : 16} />
      <span className="truncate text-[#6B5C45]">
        {typing.typingText || SEARCH_ASK_SCRIPT[0].text}
        {typing.isTyping ? <span className="portfolio-typing-caret" aria-hidden /> : null}
      </span>
    </div>
  );
}

function ChatBubble({ role, children, dense, phoenix }) {
  if (role === 'user') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className={`ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#3C584A] text-[#F7F3EA] ${
          dense ? 'px-1.5 py-1 text-[7px]' : 'px-2.5 py-2 text-[10px]'
        }`}
      >
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex max-w-[92%] items-start gap-1.5 rounded-2xl rounded-bl-md border border-[#E8DFC6] bg-white ${
        dense ? 'px-1.5 py-1 text-[7px]' : 'px-2.5 py-2 text-[10px]'
      }`}
    >
      {phoenix ? (
        <PortfolioPhoenix size={dense ? 14 : 18} className="mt-0.5 shrink-0 rounded-full bg-[#F7F3EA]" />
      ) : null}
      <p className="leading-snug text-[#3B2F1A]">{children}</p>
    </motion.div>
  );
}

function AskThread({ dense, ambient, reduceMotion }) {
  const { history, typingText, isTyping, role } = useEndlessTyping(ASK_SCRIPT, {
    active: ambient,
    reduceMotion,
    charMs: dense ? 18 : 26,
    pauseMs: dense ? 900 : 1300,
  });
  const composerHint = useEndlessTyping(COMPOSER_SCRIPT, {
    active: ambient,
    reduceMotion,
    charMs: 42,
    pauseMs: 2200,
  });

  return (
    <div className={`flex h-full flex-col ${dense ? 'gap-1' : 'gap-2'}`}>
      <div className={`min-h-0 flex-1 space-y-1.5 overflow-hidden ${dense ? 'space-y-1' : ''}`}>
        {history.map((r, i) => (
          <ChatBubble key={`${r.text}-${i}`} role={r.role} dense={dense} phoenix={r.role === 'assistant'}>
            {r.text}
          </ChatBubble>
        ))}
        {(typingText || isTyping) && (
          <ChatBubble role={role} dense={dense} phoenix={role === 'assistant'}>
            {typingText}
            {isTyping ? <span className="portfolio-typing-caret" aria-hidden /> : null}
          </ChatBubble>
        )}
      </div>
      <div
        className={`mt-auto flex items-center gap-1 rounded-full border border-[#E8DFC6] bg-white ${
          dense ? 'px-1.5 py-1 text-[7px]' : 'px-2 py-1.5 text-[9px]'
        } ${ambient ? 'portfolio-ambient-breathe' : ''}`}
      >
        <PortfolioPhoenix size={dense ? 11 : 14} />
        <span className="truncate text-[#6B5C45]">
          {composerHint.typingText || 'Ask a follow-up…'}
          {composerHint.isTyping ? <span className="portfolio-typing-caret" aria-hidden /> : null}
        </span>
      </div>
    </div>
  );
}

function ReactionRow({ reactions, dense, interactive, ambient, reduceMotion, className = '' }) {
  const [reaction, setReaction] = useState(null);
  const [locked, setLocked] = useState(false);
  const cycle = useCyclingIndex(reactions.length, {
    active: ambient && !locked,
    intervalMs: 1600,
    reduceMotion,
  });

  useEffect(() => {
    if (!ambient || locked || reduceMotion) return undefined;
    setReaction(reactions[cycle]);
    return undefined;
  }, [ambient, locked, reduceMotion, cycle, reactions]);

  return (
    <div className={`flex shrink-0 overflow-visible ${dense ? 'gap-1 py-0.5' : 'gap-1.5 py-1'} ${className}`}>
      {reactions.map((e, i) => {
        const on = reaction === e;
        const activeCycle = ambient && i === cycle && !locked;
        const cls = `flex flex-1 items-center justify-center overflow-visible rounded-xl bg-white/95 transition-[box-shadow,background-color] duration-300 ${
          dense ? 'h-7 text-sm' : 'h-10 text-base'
        } ${on ? 'bg-[#EFE8D8] shadow-[inset_0_0_0_2px_#8A6622] portfolio-btn-glow' : ''}`;
        const emoji = (
          <span
            className={`inline-block origin-center will-change-transform ${
              on || activeCycle ? 'portfolio-reaction-pulse' : ''
            }`}
          >
            {e}
          </span>
        );
        if (!interactive) {
          return (
            <span key={e} className={cls}>
              {emoji}
            </span>
          );
        }
        return (
          <button
            key={e}
            type="button"
            className={cls}
            onClick={(ev) => {
              ev.stopPropagation();
              setLocked(true);
              setReaction(on ? null : e);
            }}
          >
            {emoji}
          </button>
        );
      })}
    </div>
  );
}

/* --- Analytics --- */

const GROWTH_YEARS = 10;
const GROWTH_MONTHS = GROWTH_YEARS * 12;
const GROWTH_FINAL = 1_000_000;
const GROWTH_START = 14_000;
const SUBS_START = 105;
const SUBS_FINAL = 7500;
const AURA_START = 3;
const AURA_FINAL = 200;
const GROWTH_MS = 24000;
const SCALE_STEPS = [25000, 50000, 100000, 250000, 500000, 1000000];

function compound(start, end, t) {
  const clamped = Math.min(1, Math.max(0, t));
  return start * Math.pow(end / start, clamped);
}

function viewsAtMonth(month) {
  const t = Math.min(1, Math.max(0, month / (GROWTH_MONTHS - 1)));
  return compound(GROWTH_START, GROWTH_FINAL, t);
}

function scaleCeiling(value) {
  for (const step of SCALE_STEPS) {
    if (value <= step * 0.86) return step;
  }
  return GROWTH_FINAL;
}

function formatGrowingViews(n, dense) {
  if (n >= 999_500) return dense ? '1M' : '1,000,000';
  if (n >= 10000) return `${Math.round(n / 1000)}k`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(Math.round(n));
}

function growthFrame(progress) {
  const clamped = Math.min(1, Math.max(0, progress));
  const head = clamped * (GROWTH_MONTHS - 1);
  const values = Array.from({ length: 12 }, (_, i) => {
    const month = head - (11 - i);
    if (month < 0) return viewsAtMonth(0) * 0.42;
    return viewsAtMonth(month);
  });
  const latest = values[values.length - 1];
  const axis = scaleCeiling(Math.max(latest, ...values));
  const year = 2026 + Math.min(GROWTH_YEARS, Math.floor(head / (GROWTH_MONTHS / (GROWTH_YEARS + 1))));
  return {
    heights: values.map((value) => Math.max(8, (value / axis) * 100)),
    year,
    latest,
    subs: compound(SUBS_START, SUBS_FINAL, clamped),
    aura: compound(AURA_START, AURA_FINAL, clamped),
    done: clamped >= 1,
  };
}

function useForwardGrowthChart(active, reduceMotion) {
  const started = useRef(false);
  const startedAt = useRef(0);
  const [frame, setFrame] = useState(() => growthFrame(reduceMotion ? 1 : 0));

  useEffect(() => {
    if (reduceMotion) {
      setFrame(growthFrame(1));
      return undefined;
    }
    if (!active && !started.current) return undefined;
    if (!started.current) {
      started.current = true;
      startedAt.current = performance.now();
    }
    let raf = 0;
    const tick = (now) => {
      const progress = Math.min(1, (now - startedAt.current) / GROWTH_MS);
      setFrame(growthFrame(progress));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduceMotion]);

  return frame;
}

function AnalyticsPage({ pageId, photo, accent, compact, dense, interactive, ambient, reduceMotion }) {
  const [tab, setTab] = useState('overview');
  const [hoverBar, setHoverBar] = useState(-1);
  const [showAsk, setShowAsk] = useState(false);
  const growth = useForwardGrowthChart(ambient && !showAsk && pageId !== 'b' && pageId !== 'c', reduceMotion);

  if (pageId === 'b' || showAsk) {
    return (
      <AppChrome
        title="Ask · Analytics"
        accent={accent}
        photo={photo}
        compact={compact}
        dense={dense}
        showPhoenix
        trailing={
          showAsk && interactive ? (
            <span
              role="button"
              tabIndex={-1}
              className={`cursor-pointer rounded-full border border-white/30 bg-[#1A1814]/45 font-semibold text-[#F7F3EA] ${
                dense ? 'px-1.5 py-0.5 text-[7px]' : 'px-2 py-0.5 text-[9px]'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setShowAsk(false);
              }}
            >
              Back
            </span>
          ) : null
        }
      >
        <AskThread dense={dense} ambient={ambient} reduceMotion={reduceMotion} />
      </AppChrome>
    );
  }

  if (pageId === 'c') {
    return (
      <AppChrome title="Sources & pricing" accent={accent} photo={photo} compact={compact} dense={dense}>
        <div className={`grid h-full ${dense ? 'grid-cols-1 gap-1' : 'grid-cols-2 gap-2'}`}>
          <div className={`rounded-xl bg-white/90 ${dense ? 'p-1.5' : 'p-2.5'}`}>
            <p className={`font-semibold text-[#8A6622] ${dense ? 'text-[7px]' : 'text-[9px]'}`}>
              Traffic sources
            </p>
            {[
              ['Library search', 44],
              ['Club shares', 31],
              ['Direct', 18],
              ['Ads', 7],
            ].map(([label, pct], i) => (
              <div key={label} className={dense ? 'mt-1' : 'mt-2'}>
                <div className={`mb-0.5 flex justify-between text-[#3B2F1A] ${dense ? 'text-[7px]' : 'text-[9px]'}`}>
                  <span>{label}</span>
                  <span className="font-semibold tabular-nums">
                    <LivingPct value={pct} active={ambient} reduceMotion={reduceMotion} />
                  </span>
                </div>
                <div className={`overflow-hidden rounded-full bg-[#EFE8D8] ${dense ? 'h-1' : 'h-1.5'}`}>
                  <motion.div
                    className="h-full rounded-full bg-[#3C584A]"
                    initial={ambient ? { width: 0 } : false}
                    animate={
                      ambient
                        ? { width: [`${Math.max(8, pct - 12)}%`, `${pct}%`, `${Math.max(10, pct - 6)}%`, `${pct}%`] }
                        : { width: `${pct}%` }
                    }
                    transition={
                      ambient
                        ? { duration: 3.2 + i * 0.25, repeat: Infinity, ease: 'easeInOut', delay: i * 0.12 }
                        : { delay: 0.05 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                    }
                  />
                </div>
              </div>
            ))}
          </div>
          {!dense ? (
            <div className="flex flex-col rounded-xl bg-gradient-to-br from-[#3C584A] to-[#2A3F35] p-2.5 text-[#F7F3EA]">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-[#C4CE9A]">
                {HUBS.kelsey.name}
              </p>
              <p className="mt-2 font-bricolage text-2xl font-semibold">{HUBS.kelsey.price}</p>
              <p className="text-[10px] text-[#C4CE9A]">workshop unlock</p>
              <p className="mt-auto pt-3 text-[9px] leading-snug text-[#E0E6C8]">
                {HUBS.kelsey.hubTitle}
              </p>
            </div>
          ) : (
            <div className="rounded-lg bg-[#3C584A] px-1.5 py-1 text-[7px] text-[#F7F3EA]">
              List · {HUBS.kelsey.price}
            </div>
          )}
        </div>
      </AppChrome>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'earnings', label: 'Earnings' },
    { id: 'audience', label: 'Audience' },
  ];

  const kpis = [
    ['Views', formatGrowingViews(growth.latest, dense)],
    ['Subs', formatGrowingViews(growth.subs, dense)],
    ['Aura', formatGrowingViews(growth.aura, dense)],
  ];

  return (
    <AppChrome
      title="Creator analytics"
      accent={accent}
      photo={photo}
      compact={compact}
      dense={dense}
      trailing={
        <AskChip
          dense={dense}
          interactive={interactive}
          ambient={ambient}
          onClick={() => setShowAsk(true)}
        />
      }
    >
      <div className="flex h-full min-h-0 flex-col">
        <div className={`flex flex-wrap gap-1 ${dense ? 'mb-1' : 'mb-2'}`}>
          {tabs.map((t) => {
            const active = tab === t.id;
            const cls = `rounded-full font-semibold transition ${
              dense ? 'px-1.5 py-0.5 text-[7px]' : 'px-2.5 py-1 text-[9px]'
            } ${
              active
                ? `bg-[#3B2F1A] text-[#F7F3EA] ${ambient ? 'portfolio-btn-glow' : ''}`
                : 'bg-white/80 text-[#6B5C45]'
            }`;
            if (!interactive) {
              return (
                <span key={t.id} className={cls}>
                  {t.label}
                </span>
              );
            }
            return (
              <button
                key={t.id}
                type="button"
                className={cls}
                onClick={(e) => {
                  e.stopPropagation();
                  setTab(t.id);
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className={`grid grid-cols-3 ${dense ? 'mb-1.5 gap-1' : 'mb-3 gap-1.5'}`}>
          {kpis.map(([label, value]) => (
            <div
              key={label}
              className={`relative min-w-0 overflow-hidden rounded-xl bg-white/90 shadow-sm ${
                dense ? 'px-1 py-1' : 'px-2 py-2'
              } ${ambient ? 'portfolio-ambient-breathe' : ''}`}
            >
              <p className={`truncate uppercase tracking-wide text-[#8A6622] ${dense ? 'text-[6px]' : 'text-[8px]'}`}>
                {label}
              </p>
              <p
                className={`truncate font-bricolage font-semibold tabular-nums text-[#3B2F1A] ${
                  dense ? 'text-[10px]' : 'text-sm sm:text-base'
                }`}
              >
                {value}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`relative min-h-0 flex-1 overflow-hidden rounded-xl bg-gradient-to-b from-white/95 to-[#EFE8D8]/80 ${
            dense ? 'px-1 pb-1 pt-2' : 'px-2 pb-2 pt-3'
          }`}
        >
          <div className="flex h-full items-end gap-0.5 sm:gap-1">
            {growth.heights.map((h, i) => (
              <div
                key={i}
                className={`min-w-0 flex-1 origin-bottom rounded-sm transition-transform duration-200 ${
                  hoverBar === i ? 'bg-[#8A6622]' : 'bg-[#3C584A]/70'
                }`}
                style={{
                  height: `${h}%`,
                  transform: hoverBar === i ? 'translateY(-3px) scaleY(1.04)' : undefined,
                }}
                onMouseEnter={() => interactive && setHoverBar(i)}
                onMouseLeave={() => interactive && setHoverBar(-1)}
              />
            ))}
          </div>
          <p
            className={`pointer-events-none absolute left-2 top-1 font-medium tabular-nums text-[#6B5C45] ${
              dense ? 'text-[6px]' : 'top-1.5 text-[8px]'
            }`}
          >
            {growth.year} · {formatGrowingViews(growth.latest, dense)}
            {growth.done ? ' · 10 years' : ''}
          </p>
        </div>
      </div>
    </AppChrome>
  );
}

/* --- Clubs --- */

function ClubsPage({ pageId, photo, accent, compact, dense, interactive, ambient, reduceMotion }) {
  const [votes, setVotes] = useState(() =>
    [HUB_LIST[8], HUB_LIST[0], HUB_LIST[5]].map((h, i) => ({
      id: h.id,
      title: h.shortTitle,
      base: [25, 18, 12][i] + Math.min(8, Math.floor((h.auraCount || 0) / 50)),
      votes: [25, 18, 12][i] + Math.min(8, Math.floor((h.auraCount || 0) / 50)),
      photo: h.cover,
    }))
  );

  useEffect(() => {
    if (!ambient || reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setVotes((prev) =>
        prev.map((v, i) =>
          i === Math.floor(Math.random() * prev.length)
            ? { ...v, votes: v.votes + 1 }
            : v
        )
      );
    }, 2200);
    return () => window.clearInterval(timer);
  }, [ambient, reduceMotion]);

  if (pageId === 'b') {
    return (
      <AppChrome title="Club · Wishlist" accent={accent} photo={photo} compact={compact} dense={dense}>
        <div className={`flex h-full flex-col ${dense ? 'gap-1' : 'gap-1.5'}`}>
          {votes.slice(0, dense ? 2 : 3).map((item) => (
            <div
              key={item.id}
              className={`flex min-h-0 flex-1 items-center gap-2 overflow-hidden rounded-xl bg-white/90 ${
                dense ? 'p-1' : 'p-1.5'
              } ${ambient ? 'portfolio-ambient-breathe' : ''}`}
            >
              <div
                className={`shrink-0 rounded-lg bg-cover bg-center ${dense ? 'h-8 w-8' : 'h-12 w-12'}`}
                style={{ backgroundImage: `url(${item.photo})` }}
              />
              <div className="min-w-0 flex-1">
                <p className={`truncate font-semibold text-[#3B2F1A] ${dense ? 'text-[8px]' : 'text-[10px]'}`}>
                  {item.title}
                </p>
                <p className={`tabular-nums text-[#6B5C45] ${dense ? 'text-[7px]' : 'text-[9px]'}`}>
                  {item.votes} Aura
                </p>
              </div>
              {interactive ? (
                <button
                  type="button"
                  className={`shrink-0 rounded-full bg-[#3C584A]/12 font-semibold text-[#3C584A] transition hover:bg-[#3C584A]/25 active:scale-95 ${
                    dense ? 'px-1.5 py-0.5 text-[7px]' : 'px-2 py-1 text-[9px]'
                  } ${ambient ? 'portfolio-btn-glow' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setVotes((prev) =>
                      prev.map((v) => (v.id === item.id ? { ...v, votes: v.votes + 1 } : v))
                    );
                  }}
                >
                  ▲
                </button>
              ) : (
                <span
                  className={`shrink-0 rounded-full bg-[#3C584A]/12 font-semibold text-[#3C584A] ${
                    dense ? 'px-1.5 py-0.5 text-[7px]' : 'px-2 py-1 text-[9px]'
                  } ${ambient ? 'portfolio-btn-glow' : ''}`}
                >
                  ▲
                </span>
              )}
            </div>
          ))}
        </div>
      </AppChrome>
    );
  }

  if (pageId === 'c') {
    return (
      <AppChrome title="Inward" accent={accent} photo={photo} compact={compact} dense={dense}>
        <div className="flex h-full min-h-0 flex-col">
          <div
            className={`relative mb-1 min-h-0 flex-1 overflow-hidden rounded-xl bg-cover bg-center ${
              dense ? 'min-h-[40%]' : ''
            }`}
            style={{ backgroundImage: `url(${HUBS.rashmi.coverSrc})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1814]/85 via-[#1A1814]/20 to-transparent" />
            <p
              className={`absolute bottom-2 left-2 right-2 font-medium leading-snug text-[#F7F3EA] ${
                dense ? 'text-[8px]' : 'text-[11px]'
              }`}
            >
              {HUBS.rashmi.hubTitle}
            </p>
          </div>
          <ReactionRow
            reactions={REACTIONS}
            dense={dense}
            interactive={interactive}
            ambient={ambient}
            reduceMotion={reduceMotion}
            className="relative z-[1]"
          />
        </div>
      </AppChrome>
    );
  }

  const focusHub = HUBS.rashmi;
  const members = [HUBS.rashmi, HUBS.emilio, HUBS.amy, HUBS.olivia];
  return (
    <AppChrome
      title="Club · Kahana HQ"
      accent={accent}
      photo={photo}
      compact={compact}
      dense={dense}
      trailing={<LiveBadge dense={dense} ambient={ambient} />}
    >
      <div className={`flex h-full min-h-0 flex-col ${dense ? 'gap-1' : 'gap-2'}`}>
        <div
          className={`relative overflow-hidden rounded-xl bg-cover bg-center ${
            dense ? 'h-[38%] min-h-[52px]' : 'h-[42%] min-h-[88px]'
          }`}
          style={{ backgroundImage: `url(${focusHub.coverSrc})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1814]/75 to-transparent" />
          <div className="absolute bottom-2 left-2 right-2">
            <p className={`font-semibold text-[#F7F3EA] ${dense ? 'text-[8px]' : 'text-[11px]'}`}>
              Focus · {focusHub.hubTitle.split(':')[0]}
            </p>
            <p className={`text-[#E0E6C8] ${dense ? 'text-[7px]' : 'text-[9px]'}`}>
              {focusHub.name} · {focusHub.auraCount} Aura
            </p>
          </div>
        </div>
        <div className={`min-h-0 flex-1 space-y-1 overflow-hidden ${dense ? '' : 'space-y-1.5'}`}>
          {[
            {
              name: members[1].name,
              avatar: members[1].image,
              text: `${members[1].name} · opened ${members[1].hubTitle.split(' ')[0]}`,
            },
            {
              name: members[2].name,
              avatar: members[2].image,
              text: `${members[2].name} · ${members[2].views} views on hub`,
            },
            {
              name: members[3].name,
              avatar: members[3].image,
              text: `${members[3].name} · shared in club`,
            },
          ]
            .slice(0, dense ? 2 : 3)
            .map((row) => (
              <div
                key={row.text}
                className={`flex items-center gap-1.5 rounded-xl bg-white/90 ${
                  dense ? 'px-1.5 py-1' : 'px-2 py-1.5'
                }`}
              >
                <span
                  className={`shrink-0 overflow-hidden rounded-full bg-cover bg-center ${
                    dense ? 'h-5 w-5' : 'h-6 w-6'
                  }`}
                  style={{ backgroundImage: `url(${row.avatar})` }}
                  role="img"
                  aria-label={row.name}
                />
                <span className={`truncate text-[#3B2F1A] ${dense ? 'text-[8px]' : 'text-[10px]'}`}>
                  {row.text}
                </span>
              </div>
            ))}
        </div>
        {!dense ? (
          <ReactionRow
            reactions={REACTIONS}
            dense={false}
            interactive={interactive}
            ambient={ambient}
            reduceMotion={reduceMotion}
          />
        ) : null}
      </div>
    </AppChrome>
  );
}

/* --- Monetization --- */

function MonetizationPage({ pageId, photo, accent, compact, dense, interactive, ambient, reduceMotion }) {
  const [unlocked, setUnlocked] = useState(false);
  const [seats, setSeats] = useState([
    { name: HUBS.olivia.name, avatar: HUBS.olivia.image, status: 'Active' },
    { name: HUBS.kelsey.name, avatar: HUBS.kelsey.image, status: 'Active' },
    { name: HUBS.tay.name, avatar: HUBS.tay.image, status: 'Invite' },
  ]);

  if (pageId === 'b') {
    return (
      <AppChrome title="Seats & access" accent={accent} photo={photo} compact={compact} dense={dense}>
        <div className={`flex h-full flex-col ${dense ? 'gap-1' : 'gap-2'}`}>
          <div
            className={`rounded-xl bg-gradient-to-r from-[#8A6622] to-[#5A4630] text-[#F7F3EA] ${
              dense ? 'px-1.5 py-1.5' : 'px-3 py-2.5'
            }`}
          >
            <p className={`uppercase tracking-wide text-[#FCDD9F] ${dense ? 'text-[6px]' : 'text-[8px]'}`}>
              Paid seats
            </p>
            <p className={`font-bricolage font-semibold tabular-nums ${dense ? 'text-[12px]' : 'text-lg'}`}>
              <LivingSeatCount active={ambient} reduceMotion={reduceMotion} /> / 12 used
            </p>
          </div>
          {seats.slice(0, dense ? 2 : 3).map((s) => (
            <div
              key={s.name}
              className={`flex items-center justify-between gap-2 rounded-xl bg-white/90 ${
                dense ? 'px-1.5 py-1 text-[8px]' : 'px-2.5 py-2 text-[10px]'
              }`}
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <span
                  className={`shrink-0 overflow-hidden rounded-full bg-cover bg-center ${
                    dense ? 'h-5 w-5' : 'h-6 w-6'
                  }`}
                  style={{ backgroundImage: `url(${s.avatar})` }}
                  role="img"
                  aria-label={s.name}
                />
                <span className="truncate font-medium text-[#3B2F1A]">{s.name}</span>
              </span>
              {interactive ? (
                <button
                  type="button"
                  className={`rounded-full px-2 py-0.5 font-semibold transition ${
                    s.status === 'Active'
                      ? 'bg-[#3C584A]/12 text-[#3C584A] hover:bg-[#3C584A]/22'
                      : 'bg-[#8A6622]/12 text-[#8A6622] hover:bg-[#8A6622]/22'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSeats((prev) =>
                      prev.map((row) =>
                        row.name === s.name
                          ? { ...row, status: row.status === 'Active' ? 'Invite' : 'Active' }
                          : row
                      )
                    );
                  }}
                >
                  {s.status}
                </button>
              ) : (
                <span className={s.status === 'Active' ? 'text-[#3C584A]' : 'text-[#8A6622]'}>
                  {s.status}
                </span>
              )}
            </div>
          ))}
        </div>
      </AppChrome>
    );
  }

  if (pageId === 'c') {
    return (
      <AppChrome title="Connect & payouts" accent={accent} photo={photo} compact={compact} dense={dense}>
        <div
          className={`flex h-full flex-col rounded-xl bg-gradient-to-br from-[#3C584A] via-[#2F4A3F] to-[#1A1814] text-[#F7F3EA] ${
            dense ? 'p-2' : 'p-3'
          }`}
        >
          <p className={`font-semibold ${dense ? 'text-[9px]' : 'text-[11px]'}`}>Stripe Connect</p>
          <p className={`mt-1 text-[#C4CE9A] ${dense ? 'text-[7px]' : 'text-[9px]'}`}>
            Charges enabled · payouts on
          </p>
          <div
            className={`mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-[#F7F3EA]/15 ${
              dense ? 'px-1.5 py-0.5 text-[7px]' : 'px-2.5 py-1 text-[9px]'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full bg-[#8BA500] ${ambient ? 'portfolio-live-pulse' : ''}`} />
            Verified
          </div>
          <div className={`mt-auto grid grid-cols-2 ${dense ? 'gap-1 pt-2' : 'gap-2 pt-4'}`}>
            <div className={`rounded-lg bg-white/10 ${dense ? 'p-1' : 'p-2'} ${ambient ? 'portfolio-ambient-breathe' : ''}`}>
              <p className={`text-[#C4CE9A] ${dense ? 'text-[6px]' : 'text-[8px]'}`}>Last payout</p>
              <p className={`font-semibold tabular-nums ${dense ? 'text-[9px]' : 'text-[12px]'}`}>
                $<LivingPctBare value={446} active={ambient} reduceMotion={reduceMotion} />
              </p>
            </div>
            <div className={`rounded-lg bg-white/10 ${dense ? 'p-1' : 'p-2'} ${ambient ? 'portfolio-ambient-breathe' : ''}`}>
              <p className={`text-[#C4CE9A] ${dense ? 'text-[6px]' : 'text-[8px]'}`}>Pending</p>
              <p className={`font-semibold tabular-nums ${dense ? 'text-[9px]' : 'text-[12px]'}`}>
                $<LivingPctBare value={128} active={ambient} reduceMotion={reduceMotion} />
              </p>
            </div>
          </div>
        </div>
      </AppChrome>
    );
  }

  return (
    <AppChrome title="Hub paywall" accent={accent} photo={photo} compact={compact} dense={dense}>
      <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl">
        <div
          className={`relative bg-cover bg-center ${dense ? 'h-[48%] min-h-[56px]' : 'h-[55%] min-h-[100px]'}`}
          style={{ backgroundImage: `url(${HUBS.tay.coverSrc})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1814] via-[#1A1814]/35 to-transparent" />
          <div className="absolute bottom-2 left-2 right-2">
            <p className={`font-bricolage font-semibold text-[#F7F3EA] ${dense ? 'text-[9px]' : 'text-sm'}`}>
              {HUBS.tay.hubTitle.split(' Bundle')[0]}
            </p>
            <p className={`text-[#E0E6C8] ${dense ? 'text-[7px]' : 'text-[9px]'}`}>
              {HUBS.tay.name} · {HUBS.tay.persona.split(',')[0]}
            </p>
          </div>
        </div>
        <div
          className={`flex flex-1 flex-col bg-gradient-to-b from-[#FBF8F1] to-[#EFE8D8] ${
            dense ? 'gap-1 p-1.5' : 'gap-2 p-3'
          }`}
        >
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className={`text-[#8A6622] ${dense ? 'text-[7px]' : 'text-[9px]'}`}>Unlock</p>
              <p className={`font-bricolage font-semibold text-[#3B2F1A] ${dense ? 'text-[12px]' : 'text-xl'}`}>
                {HUBS.tay.price}
              </p>
            </div>
            <span className={`rounded-md bg-[#3C584A]/12 text-[#3C584A] ${dense ? 'px-1 text-[7px]' : 'px-2 py-1 text-[9px]'}`}>
              Secure file
            </span>
          </div>
          {interactive ? (
            <motion.button
              type="button"
              className={`portfolio-cta-shimmer relative mt-auto w-full overflow-hidden rounded-full font-semibold ${
                dense ? 'py-1 text-[8px]' : 'py-2 text-[11px]'
              } ${unlocked ? 'bg-[#3C584A] text-[#F7F3EA]' : 'bg-[#3B2F1A] text-[#F7F3EA]'} ${
                ambient ? 'portfolio-btn-glow' : ''
              }`}
              animate={
                unlocked
                  ? { scale: [1, 1.04, 1] }
                  : ambient
                    ? { scale: [1, 1.015, 1] }
                    : undefined
              }
              transition={
                unlocked
                  ? { duration: 0.45 }
                  : ambient
                    ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                    : undefined
              }
              onClick={(e) => {
                e.stopPropagation();
                setUnlocked(true);
              }}
            >
              {unlocked ? 'Access granted' : `Unlock · ${HUBS.tay.price}`}
            </motion.button>
          ) : (
            <span
              className={`portfolio-cta-shimmer relative mt-auto block w-full overflow-hidden rounded-full bg-[#3B2F1A] text-center font-semibold text-[#F7F3EA] ${
                dense ? 'py-1 text-[8px]' : 'py-2 text-[11px]'
              } ${ambient ? 'portfolio-btn-glow' : 'portfolio-cta-shimmer--off'}`}
            >
              Unlock · {HUBS.tay.price}
            </span>
          )}
        </div>
      </div>
    </AppChrome>
  );
}

/* --- Discovery --- */

function DiscoveryPage({ pageId, photo, accent, compact, dense, interactive, ambient, reduceMotion }) {
  const [taste, setTaste] = useState(null);
  const [hubOrder, setHubOrder] = useState(() => HUB_LIST.slice(0, 6).map((h) => h.id));
  const [graphTip, setGraphTip] = useState(null);
  const [askMode, setAskMode] = useState(false);

  const hubsById = useMemo(() => Object.fromEntries(HUB_LIST.map((h) => [h.id, h])), []);
  const orderedHubs = hubOrder.map((id) => hubsById[id]).filter(Boolean);

  if (pageId === 'b') {
    const nodes = GRAPH_HUBS.map((h, i) => ({
      ...h,
      x: [18, 48, 72, 38, 68][i],
      y: [28, 22, 40, 62, 68][i],
      r: dense ? [10, 8, 9, 8, 7][i] : [16, 12, 14, 12, 11][i],
    }));
    return (
      <AppChrome title="Knowledge graph" accent={accent} photo={photo} compact={compact} dense={dense}>
        <div
          className="relative h-full min-h-0 overflow-hidden rounded-xl"
          style={{
            backgroundImage: `linear-gradient(160deg, rgba(26,24,20,0.55), rgba(60,88,74,0.45)), url(${photo})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="18" y1="28" x2="48" y2="22" stroke="#FCDD9F" strokeWidth="0.4" opacity="0.7" />
            <line x1="48" y1="22" x2="72" y2="40" stroke="#FCDD9F" strokeWidth="0.4" opacity="0.7" />
            <line x1="18" y1="28" x2="38" y2="62" stroke="#E0E6C8" strokeWidth="0.35" opacity="0.55" />
            <line x1="72" y1="40" x2="68" y2="68" stroke="#E0E6C8" strokeWidth="0.35" opacity="0.55" />
            <line x1="38" y1="62" x2="68" y2="68" stroke="#E0E6C8" strokeWidth="0.3" opacity="0.45" />
          </svg>
          {nodes.map((n, i) => (
            <motion.div
              key={n.title}
              className={`absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center ${
                interactive ? 'cursor-pointer' : ''
              }`}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              animate={
                ambient
                  ? { scale: [1, 1.08, 1], opacity: [0.92, 1, 0.92] }
                  : { scale: 1, opacity: 1 }
              }
              transition={
                ambient
                  ? { duration: 2.8 + i * 0.25, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }
                  : undefined
              }
              onClick={(e) => {
                if (!interactive) return;
                e.stopPropagation();
                setGraphTip(graphTip === n.title ? null : n);
              }}
            >
              <span
                className="rounded-full border border-[#FCDD9F]/50 bg-[#F7F3EA]/95 shadow-md"
                style={{ width: n.r * 2, height: n.r * 2 }}
              />
              {!dense ? (
                <span className="mt-0.5 max-w-[72px] truncate rounded bg-[#1A1814]/55 px-1 text-[7px] font-medium text-[#F7F3EA]">
                  {n.title}
                </span>
              ) : null}
            </motion.div>
          ))}
          {graphTip && !dense ? (
            <div className="absolute bottom-2 left-2 right-2 flex items-center gap-2 rounded-xl border border-[#FCDD9F]/40 bg-[#1A1814]/85 p-2 shadow-lg backdrop-blur-sm">
              <div
                className="h-10 w-10 shrink-0 rounded-lg bg-cover bg-center"
                style={{ backgroundImage: `url(${graphTip.cover})` }}
              />
              <div className="min-w-0">
                <p className="truncate text-[10px] font-semibold text-[#F7F3EA]">{graphTip.title}</p>
                <p className="truncate text-[8px] text-[#E0E6C8]">{graphTip.full}</p>
              </div>
            </div>
          ) : null}
        </div>
      </AppChrome>
    );
  }

  if (pageId === 'c' || askMode) {
    const results = [HUB_LIST[0], HUB_LIST[1], HUB_LIST[4]].map((h) => ({
      title: h.shortTitle,
      meta: `${h.name} · ${h.price}`,
      photo: h.cover,
    }));
    return (
      <AppChrome
        title="Library search"
        accent={accent}
        photo={photo}
        compact={compact}
        dense={dense}
        showPhoenix
        trailing={
          askMode && interactive && pageId === 'a' ? (
            <span
              role="button"
              tabIndex={-1}
              className={`cursor-pointer rounded-full border border-white/30 bg-[#1A1814]/45 font-semibold text-[#F7F3EA] ${
                dense ? 'px-1.5 py-0.5 text-[7px]' : 'px-2 py-0.5 text-[9px]'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setAskMode(false);
              }}
            >
              Back
            </span>
          ) : (
            <AskChip
              dense={dense}
              interactive={interactive}
              ambient={ambient}
              onClick={() => setAskMode(true)}
            />
          )
        }
      >
        <div className={`flex h-full flex-col ${dense ? 'gap-1' : 'gap-1.5'}`}>
          <SearchAskComposer dense={dense} ambient={ambient} reduceMotion={reduceMotion} />
          {results.slice(0, dense ? 2 : 3).map((r) => (
            <div
              key={r.title}
              className={`flex items-center gap-2 rounded-xl bg-white/90 ${dense ? 'p-1' : 'p-1.5'}`}
            >
              <div
                className={`shrink-0 rounded-lg bg-cover bg-center ${dense ? 'h-7 w-7' : 'h-10 w-10'}`}
                style={{ backgroundImage: `url(${r.photo})` }}
              />
              <div className="min-w-0">
                <p className={`truncate font-semibold text-[#3B2F1A] ${dense ? 'text-[8px]' : 'text-[10px]'}`}>
                  {r.title}
                </p>
                <p className={`text-[#6B5C45] ${dense ? 'text-[7px]' : 'text-[9px]'}`}>{r.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </AppChrome>
    );
  }

  return (
    <AppChrome
      title="Library · For You"
      accent={accent}
      photo={photo}
      compact={compact}
      dense={dense}
      trailing={
        <AskChip
          dense={dense}
          interactive={interactive}
          ambient={ambient}
          onClick={() => setAskMode(true)}
        />
      }
    >
      <div className="flex h-full min-h-0 flex-col">
        <div className={`mb-1.5 flex gap-1 ${dense ? 'mb-1' : 'mb-2'}`}>
          {['For you', 'Not for you'].map((label) => {
            const on = taste === label;
            const cls = `rounded-full font-semibold transition ${
              dense ? 'px-1.5 py-0.5 text-[7px]' : 'px-2.5 py-1 text-[9px]'
            } ${
              on
                ? `bg-[#3C584A] text-[#F7F3EA] ${ambient ? 'portfolio-btn-glow' : ''}`
                : 'bg-white/85 text-[#3B2F1A]'
            }`;
            if (!interactive) {
              return (
                <span key={label} className={cls}>
                  {label}
                </span>
              );
            }
            return (
              <button
                key={label}
                type="button"
                className={cls}
                onClick={(e) => {
                  e.stopPropagation();
                  const next = on ? null : label;
                  setTaste(next);
                  setHubOrder((prev) => {
                    const copy = [...prev];
                    if (next === 'For you') {
                      return copy.reverse();
                    }
                    if (next === 'Not for you') {
                      const mid = Math.floor(copy.length / 2);
                      return [...copy.slice(mid), ...copy.slice(0, mid)];
                    }
                    return HUB_LIST.slice(0, 6).map((h) => h.id);
                  });
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
        <div className={`grid min-h-0 flex-1 grid-cols-3 ${dense ? 'gap-1' : 'gap-1.5'}`}>
          {orderedHubs.slice(0, dense ? 3 : 6).map((h) => (
            <motion.div
              key={h.id}
              layout
              className="relative min-h-0 overflow-hidden rounded-lg bg-cover bg-center shadow-sm"
              style={{ backgroundImage: `url(${h.cover})` }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1814]/80 to-transparent" />
              <p
                className={`absolute bottom-1 left-1 right-1 truncate font-semibold text-[#F7F3EA] ${
                  dense ? 'text-[6px]' : 'text-[8px]'
                }`}
              >
                {h.shortTitle}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </AppChrome>
  );
}
