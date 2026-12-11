import { useEffect, useRef, useState } from 'react';
import KahanaIcon from '../KahanaIcon';

function describeValue(value) {
  if (typeof value === 'number') {
    return { target: value, prefix: '', suffix: '', decimals: 0, grouped: false };
  }
  const match = String(value).match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const numeric = match[2].replace(/,/g, '');
  const target = Number(numeric);
  if (!Number.isFinite(target)) return null;
  return {
    target,
    prefix: match[1],
    suffix: match[3],
    decimals: (numeric.split('.')[1] || '').length,
    grouped: match[2].includes(','),
  };
}

function formatCounted(amount, spec) {
  const shown = spec.decimals
    ? amount.toFixed(spec.decimals)
    : spec.grouped
      ? Math.round(amount).toLocaleString('en-US')
      : String(Math.round(amount));
  return `${spec.prefix}${shown}${spec.suffix}`;
}

function useCountUp(target, enabled, durationMs = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!enabled) {
      setValue(0);
      return undefined;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - (1 - t) ** 3;
      setValue(target * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, enabled, durationMs]);

  return value;
}

function StatCell({ value, label, suffix, icon, growing, active, index }) {
  const spec = describeValue(value);
  const counted = useCountUp(spec ? spec.target : 0, active && Boolean(spec));
  const display = spec ? formatCounted(active ? counted : 0, spec) : value;
  return (
    <div
      className="work-rise px-1 py-2 sm:px-2 lg:px-6 lg:first:pl-0"
      style={{ animationDelay: active ? `${index * 90}ms` : undefined }}
      data-shown={active ? 'true' : 'false'}
    >
      {icon ? (
        <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#EFE8D8] text-[#1A1814]">
          <KahanaIcon name={icon} className="h-4 w-4" />
        </span>
      ) : null}
      <p className="font-bricolage text-4xl font-semibold tracking-tight text-[#1A1814] tabular-nums sm:text-5xl lg:text-6xl">
        {display}
        {suffix || ''}
      </p>
      {growing ? (
        <p className="mt-1 flex items-center gap-1 text-xs font-medium tracking-wide text-[#A89880]">
          <svg className="grow-arrow h-3.5 w-3.5 text-[#3F7A3A]" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M8 13V4M4.6 7.2 8 3.6l3.4 3.6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          and growing
        </p>
      ) : null}
      <p className="mt-2 max-w-[14rem] text-sm leading-snug text-[#6B5C45]">{label}</p>
    </div>
  );
}

export default function AnimatedStatGrid({ stats = [], note }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div className={`grid grid-cols-2 gap-x-4 gap-y-8 border-y border-[#E4DFD4] py-8 lg:gap-x-0 lg:divide-x lg:divide-[#E4DFD4] ${stats.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
        {stats.map((stat, index) => (
          <StatCell
            key={stat.label}
            value={stat.value}
            label={stat.label}
            suffix={stat.suffix}
            icon={stat.icon}
            growing={stat.growing}
            active={active}
            index={index}
          />
        ))}
      </div>
      {note ? <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#6B5C45]">{note}</p> : null}
    </div>
  );
}
