import { useEffect, useRef, useState } from 'react';

const SHIRT = '#ED7152';
const REST = '#E4D9C4';
const SHARE = 0.879;

function wedge(cx, cy, radius, startDeg, endDeg) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const x1 = cx + radius * Math.cos(toRad(startDeg));
  const y1 = cy + radius * Math.sin(toRad(startDeg));
  const x2 = cx + radius * Math.cos(toRad(endDeg));
  const y2 = cy + radius * Math.sin(toRad(endDeg));
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2} Z`;
}

export default function CreatorThresholdPie({ hideCaption = false }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    let frame = 0;
    const run = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setProgress(1);
        return;
      }
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1100);
        setProgress(1 - (1 - t) ** 3);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const sweep = 360 * SHARE * progress;
  const start = -90;
  const shown = (SHARE * 100 * progress).toFixed(1);

  return (
    <figure ref={ref} className="not-prose my-8 rounded-2xl border border-[#E4D9C4] bg-white p-6 text-[#1f1a12] sm:p-8">
      {hideCaption ? null : (
        <figcaption className="mb-6 max-w-4xl font-bricolage text-4xl font-semibold leading-tight tracking-tight text-[#1A1814] sm:text-5xl lg:text-6xl">
          Most creators never reach the line where the work can pay
        </figcaption>
      )}
      <div className="flex flex-wrap items-center gap-8 sm:gap-12">
        <svg
          viewBox="0 0 200 200"
          className="h-64 w-64 shrink-0"
          role="img"
          aria-label="87.9 percent of channels were below 1,000 subscribers"
        >
          <circle cx="100" cy="100" r="92" fill={REST} />
          {sweep > 0.4 ? (
            <path d={wedge(100, 100, 92, start, start + sweep)} fill={SHIRT} />
          ) : null}
        </svg>
        <div>
          <p className="font-bricolage text-5xl font-semibold tracking-tight sm:text-6xl" style={{ color: SHIRT }}>
            {progress >= 1 ? '87.9' : shown}%
          </p>
          <p className="mt-2 max-w-[16rem] text-base leading-snug text-[#5C4520]">
            of channels were below 1,000 subscribers
          </p>
          <ul className="m-0 mt-5 list-none space-y-2 p-0 text-sm">
            <li className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: SHIRT }} aria-hidden="true" />
              87.9% below 1,000 subscribers
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: REST }} aria-hidden="true" />
              12.1% at or above 1,000 subscribers
            </li>
          </ul>
        </div>
      </div>
      <p className="mb-0 mt-6 max-w-xl text-xs leading-snug text-[#5C4520]">
        2020 analysis of 36.3 million YouTube channels, reported by Business Insider. 1,000 subscribers was the line for eligibility to monetize, not proof of earnings.
      </p>
    </figure>
  );
}
