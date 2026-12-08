export default function CreatorThresholdPie() {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const below = 0.879;
  const belowLength = circumference * below;

  return (
    <figure className="not-prose my-8 rounded-2xl border border-[#E4D9C4] bg-white p-5 text-[#1f1a12]">
      <figcaption className="mb-4 text-sm font-semibold">
        Channels below the line to be eligible to monetize
      </figcaption>
      <div className="flex flex-wrap items-center gap-6">
        <svg viewBox="0 0 120 120" className="h-36 w-36" role="img" aria-label="87.9 percent of channels were below 1,000 subscribers">
          <circle cx="60" cy="60" r={radius} fill="none" stroke="#E4D9C4" strokeWidth="18" />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="#8A6622"
            strokeWidth="18"
            strokeDasharray={`${belowLength} ${circumference - belowLength}`}
            transform="rotate(-90 60 60)"
          />
          <text x="60" y="58" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1f1a12">87.9%</text>
          <text x="60" y="74" textAnchor="middle" fontSize="8" fill="#5C4520">below 1,000</text>
        </svg>
        <ul className="m-0 list-none space-y-2 p-0 text-sm">
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm bg-[#8A6622]" aria-hidden="true" />
            87.9% below 1,000 subscribers
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm bg-[#E4D9C4]" aria-hidden="true" />
            12.1% at or above 1,000 subscribers
          </li>
        </ul>
      </div>
      <p className="mb-0 mt-4 text-xs leading-snug text-[#5C4520]">
        2020 analysis of 36.3 million YouTube channels, reported by Business Insider. 1,000 subscribers was the line for eligibility to monetize, not proof of earnings.
      </p>
    </figure>
  );
}
