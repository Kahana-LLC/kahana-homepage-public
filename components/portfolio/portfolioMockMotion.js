import { useEffect, useState } from 'react';

/** Parse display stats like "28k", "3.5k", "210" into a number for count-up. */
export function parseStatNumber(value) {
  if (value == null) return 0;
  if (typeof value === 'number') return value;
  const raw = String(value).trim().toLowerCase().replace(/,/g, '');
  const m = raw.match(/^([\d.]+)\s*([kmb])?$/);
  if (!m) return Number.parseInt(raw, 10) || 0;
  const n = Number.parseFloat(m[1]);
  const unit = m[2];
  if (unit === 'k') return Math.round(n * 1000);
  if (unit === 'm') return Math.round(n * 1e6);
  if (unit === 'b') return Math.round(n * 1e9);
  return Math.round(n);
}

export function formatStatNumber(n, template) {
  const t = String(template ?? n);
  if (/k/i.test(t) && n >= 1000) {
    const k = n / 1000;
    return Number.isInteger(k) ? `${k}k` : `${k.toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(Math.round(n));
}

/**
 * Animate a numeric display from 0 → target when `active`.
 * Returns the formatted display string.
 */
export function useCountUp(targetDisplay, { active = true, reduceMotion = false, duration = 900 } = {}) {
  const target = parseStatNumber(targetDisplay);
  const [value, setValue] = useState(reduceMotion || !active ? target : 0);

  useEffect(() => {
    if (reduceMotion || !active) {
      setValue(target);
      return undefined;
    }
    setValue(0);
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, reduceMotion, duration]);

  return formatStatNumber(value, targetDisplay);
}

/**
 * Count-up, then keep the number softly alive with small ticks forever.
 */
export function useLivingStat(
  targetDisplay,
  { active = true, reduceMotion = false, duration = 900, tickMs = 2400, jitter = 0.035 } = {}
) {
  const target = parseStatNumber(targetDisplay);
  const [value, setValue] = useState(reduceMotion || !active ? target : 0);

  useEffect(() => {
    if (reduceMotion || !active) {
      setValue(target);
      return undefined;
    }

    let raf = 0;
    let timer = 0;
    let cancelled = false;
    const start = performance.now();

    const count = (now) => {
      if (cancelled) return;
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setValue(Math.round(target * eased));
      if (t < 1) {
        raf = requestAnimationFrame(count);
        return;
      }

      const pulse = () => {
        if (cancelled) return;
        const delta = Math.max(1, Math.round(target * jitter));
        const next = target + Math.round((Math.random() * 2 - 1) * delta);
        setValue(Math.max(0, next));
        timer = window.setTimeout(() => {
          if (cancelled) return;
          setValue(target);
          timer = window.setTimeout(pulse, tickMs + Math.random() * 800);
        }, 420);
      };
      timer = window.setTimeout(pulse, tickMs);
    };

    raf = requestAnimationFrame(count);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [target, active, reduceMotion, duration, tickMs, jitter]);

  return formatStatNumber(value, targetDisplay);
}

/** Ease-out cubic - climbs fast early, settles into the peak. */
function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

/**
 * Monotonic rise toward a peak, hold a “you win” beat, then loop.
 * Returns { display, won }.
 */
export function useRisingWinStat(
  targetDisplay,
  {
    active = true,
    reduceMotion = false,
    riseMs = 4800,
    holdMs = 1700,
    gapMs = 700,
    delayMs = 0,
    peakMult = 1,
  } = {}
) {
  const target = Math.max(1, Math.round(parseStatNumber(targetDisplay) * peakMult));
  const [value, setValue] = useState(reduceMotion || !active ? target : 0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    if (reduceMotion || !active) {
      setValue(target);
      setWon(false);
      return undefined;
    }

    let raf = 0;
    let timer = 0;
    let cancelled = false;

    const runRise = () => {
      if (cancelled) return;
      setWon(false);
      setValue(0);
      const start = performance.now();

      const tick = (now) => {
        if (cancelled) return;
        const t = Math.min(1, (now - start) / riseMs);
        // Soft step feel: ease toward peak, always rising.
        const eased = easeOutCubic(t);
        setValue(Math.round(target * eased));
        if (t < 1) {
          raf = requestAnimationFrame(tick);
          return;
        }
        setValue(target);
        setWon(true);
        timer = window.setTimeout(() => {
          if (cancelled) return;
          setWon(false);
          timer = window.setTimeout(runRise, gapMs);
        }, holdMs);
      };

      raf = requestAnimationFrame(tick);
    };

    timer = window.setTimeout(runRise, delayMs);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [target, active, reduceMotion, riseMs, holdMs, gapMs, delayMs]);

  return {
    display: formatStatNumber(value, targetDisplay),
    won,
  };
}

/**
 * Cycle through an array forever while `active`.
 */
export function useCyclingIndex(length, { active = true, intervalMs = 1800, reduceMotion = false } = {}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!active || reduceMotion || length < 2) {
      setIndex(0);
      return undefined;
    }
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [active, reduceMotion, length, intervalMs]);

  return index;
}

/**
 * Endless typewriter chat: cycles script lines with typing that never ends.
 * Returns { bubbles, typingText, isTyping, role }.
 */
export function useEndlessTyping(script, { active = true, reduceMotion = false, charMs = 28, pauseMs = 1400 } = {}) {
  const [scriptIndex, setScriptIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!script?.length) return undefined;

    if (reduceMotion || !active) {
      const last = script[script.length - 1];
      setHistory(script.slice(0, -1).slice(-3));
      setTyped(last?.text || '');
      setDone(true);
      return undefined;
    }

    let cancelled = false;
    let charTimer = 0;
    let pauseTimer = 0;
    let i = 0;
    setHistory([]);
    setTyped('');
    setDone(false);
    setScriptIndex(0);

    const runLine = (lineIndex) => {
      if (cancelled) return;
      const line = script[lineIndex % script.length];
      setScriptIndex(lineIndex % script.length);
      setTyped('');
      setDone(false);
      let char = 0;

      const typeNext = () => {
        if (cancelled) return;
        char += 1;
        setTyped(line.text.slice(0, char));
        if (char < line.text.length) {
          charTimer = window.setTimeout(typeNext, charMs + Math.random() * 18);
          return;
        }
        setDone(true);
        pauseTimer = window.setTimeout(() => {
          if (cancelled) return;
          setHistory((prev) => [...prev.slice(-3), { role: line.role, text: line.text }]);
          setTyped('');
          setDone(false);
          runLine(lineIndex + 1);
        }, pauseMs);
      };

      charTimer = window.setTimeout(typeNext, 180);
    };

    runLine(0);

    return () => {
      cancelled = true;
      window.clearTimeout(charTimer);
      window.clearTimeout(pauseTimer);
    };
  }, [script, active, reduceMotion, charMs, pauseMs]);

  const current = script?.[scriptIndex % (script?.length || 1)];
  return {
    history,
    typingText: typed,
    isTyping: active && !reduceMotion && !done,
    role: current?.role || 'assistant',
  };
}
