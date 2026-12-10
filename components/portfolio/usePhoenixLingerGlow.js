import { useEffect, useRef } from 'react';

/** Time to reach full flame while hovering. */
const LINGER_MS = 2800;
/** Time for the flame to collapse after leaving. */
const DECAY_MS = 900;
const IDLE_BREATH_MS = 2400;
const COLOR_CYCLE_IDLE_MS = 5600;
const COLOR_CYCLE_HOVER_MS = 1100;

const IDLE_COLORS = [
  [255, 176, 48],
  [255, 106, 16],
  [220, 48, 32],
  [190, 32, 28],
  [255, 140, 32],
];

const HOT_COLORS = [
  [255, 246, 200],
  [255, 176, 48],
  [255, 106, 16],
  [220, 40, 24],
  [255, 148, 32],
];

const BLUE_HOT_COLORS = [
  [255, 255, 255],
  [240, 248, 255],
  [170, 200, 255],
  [70, 110, 230],
  [40, 70, 200],
];

const STATIC_GLOW =
  'drop-shadow(0 -2px 10px rgba(255, 140, 32, 0.38)) drop-shadow(0 0 18px rgba(220, 48, 32, 0.22))';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

function mixRgb(a, b, t) {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

function colorAt(ms, period, palette) {
  const n = palette.length;
  const x = ((((ms % period) + period) % period) / period) * n;
  const i = Math.floor(x) % n;
  const f = x - Math.floor(x);
  return mixRgb(palette[i], palette[(i + 1) % n], f);
}

function rgba(c, a) {
  return `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;
}

/**
 * Phoenix-style linger glow (ember → white-hot → blue).
 * Mutates `el.style.filter` via rAF - no React re-renders.
 *
 * @param {HTMLElement|null} el
 * @param {boolean} active
 * @param {{ reduceMotion?: boolean }} [options]
 */
export default function usePhoenixLingerGlow(el, active, { reduceMotion = false } = {}) {
  const activeRef = useRef(active);
  const lingerRef = useRef(0);
  const lastNowRef = useRef(null);
  const elRef = useRef(el);

  activeRef.current = active;
  elRef.current = el;

  useEffect(() => {
    if (!el) return undefined;

    if (reduceMotion) {
      el.style.filter = active ? STATIC_GLOW : '';
      lingerRef.current = 0;
      lastNowRef.current = null;
      return () => {
        el.style.filter = '';
      };
    }

    if (!active && lingerRef.current <= 0) {
      el.style.filter = '';
      return undefined;
    }

    let rafId = 0;
    let stopped = false;
    const tick = (now) => {
      if (stopped) return;
      const node = elRef.current;
      if (!node) return;

      const last = lastNowRef.current ?? now;
      const dt = Math.min(64, now - last);
      lastNowRef.current = now;

      const hovering = activeRef.current;
      const rate = hovering ? 1 / LINGER_MS : -1 / DECAY_MS;
      lingerRef.current = Math.max(0, Math.min(1, lingerRef.current + rate * dt));
      const linger = easeOutCubic(lingerRef.current);

      if (linger <= 0.001 && !hovering) {
        node.style.filter = '';
        lingerRef.current = 0;
        lastNowRef.current = null;
        return;
      }

      const breath = 0.5 + 0.5 * Math.sin((now / IDLE_BREATH_MS) * Math.PI * 2);
      const breathMix = 1 - linger * 0.75;
      const size = linger + breath * 0.18 * breathMix;

      const core = 6 + size * 16 + linger * 10;
      const mid = 12 + size * 28 + linger * 12;
      const halo = 18 + size * 42 + linger * 14;
      const rise = 2 + linger * 22 + breath * 4 * breathMix;

      const idleA = colorAt(now, COLOR_CYCLE_IDLE_MS, IDLE_COLORS);
      const idleB = colorAt(now + COLOR_CYCLE_IDLE_MS * 0.35, COLOR_CYCLE_IDLE_MS, IDLE_COLORS);
      const hotA = colorAt(now, COLOR_CYCLE_HOVER_MS, HOT_COLORS);
      const hotB = colorAt(now + COLOR_CYCLE_HOVER_MS * 0.35, COLOR_CYCLE_HOVER_MS, HOT_COLORS);
      const blueA = colorAt(now, COLOR_CYCLE_HOVER_MS, BLUE_HOT_COLORS);
      const blueB = colorAt(now + COLOR_CYCLE_HOVER_MS * 0.35, COLOR_CYCLE_HOVER_MS, BLUE_HOT_COLORS);

      const toBlue = linger * linger * linger;
      const fireA = mixRgb(idleA, hotA, linger);
      const fireB = mixRgb(idleB, hotB, linger);
      const c1 = mixRgb(fireA, blueA, toBlue);
      const c2 = mixRgb(fireB, blueB, toBlue);
      const white = mixRgb([255, 246, 220], [255, 255, 255], toBlue);

      const aCore = 0.36 + linger * 0.42;
      const aMid = 0.22 + linger * 0.3;
      const aHalo = 0.12 + linger * 0.2;
      const aHot = linger * linger * 0.65;

      node.style.filter = [
        `drop-shadow(0 ${-rise * 1.1}px ${5 + linger * 10}px ${rgba(white, aHot)})`,
        `drop-shadow(0 ${-rise}px ${core}px ${rgba(c1, aCore)})`,
        `drop-shadow(0 ${-rise * 0.4}px ${mid}px ${rgba(c2, aMid)})`,
        `drop-shadow(0 3px ${halo}px ${rgba(c1, aHalo)})`,
      ].join(' ');

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      stopped = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [el, active, reduceMotion]);
}
