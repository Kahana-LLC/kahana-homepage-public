import { useEffect, useRef, useState } from 'react';

function useCountUp(target, enabled, durationMs = 900) {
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
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, enabled, durationMs]);

  return value;
}

function StatCell({ value, label, suffix, active }) {
  const isNumeric = typeof value === 'number';
  const counted = useCountUp(isNumeric ? value : 0, active && isNumeric);
  const display = isNumeric ? counted : value;
  return (
    <div className="rounded-2xl border border-[#E8DFC6] bg-white/80 px-4 py-5 sm:px-5">
      <p className="font-bricolage text-4xl font-semibold tracking-tight text-[#3B2F1A] tabular-nums sm:text-5xl">
        {display}
        {suffix || ''}
      </p>
      <p className="mt-2 text-sm leading-snug text-[#6B5C45]">{label}</p>
    </div>
  );
}

export default function AnimatedStatGrid({ stats = [], note }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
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
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCell
            key={stat.label}
            value={stat.value}
            label={stat.label}
            suffix={stat.suffix}
            active={active}
          />
        ))}
      </div>
      {note ? <p className="mt-4 text-sm text-[#8A6622]">{note}</p> : null}
    </div>
  );
}
