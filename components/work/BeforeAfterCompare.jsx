function StudioChrome({ children, title }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8DFC6] bg-[#FBF8F1] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
      <div className="flex items-center gap-2 border-b border-[#E8DFC6] bg-white/80 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#D4C4A8]" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-[#D4C4A8]" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-[#D4C4A8]" aria-hidden />
        <span className="ml-2 text-[10px] font-medium uppercase tracking-wide text-[#8A6622]">
          {title}
        </span>
      </div>
      <div className="p-3 sm:p-4">{children}</div>
    </div>
  );
}

function BeforeStudioVisual() {
  return (
    <StudioChrome title="Creator studio · before">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-3 w-24 rounded bg-[#E8DFC6]" />
          <div className="h-6 w-20 rounded-full border border-dashed border-[#C4B496]/70" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['Views', 'Earnings', 'Price'].map((label) => (
            <div
              key={label}
              className="rounded-xl border border-dashed border-[#E8DFC6] bg-white/50 px-2 py-3 text-center"
            >
              <p className="text-[10px] uppercase tracking-wide text-[#A8946E]">{label}</p>
              <p className="mt-1 font-bricolage text-lg text-[#C4B496]">—</p>
            </div>
          ))}
        </div>
        <div className="relative flex h-28 items-center justify-center rounded-xl border border-dashed border-[#E8DFC6] bg-white/40">
          <svg viewBox="0 0 240 80" className="absolute inset-x-4 top-4 h-16 w-auto opacity-40" aria-hidden>
            <path
              d="M0 60 H240"
              stroke="#C4B496"
              strokeWidth="1"
              strokeDasharray="4 4"
              fill="none"
            />
            <path
              d="M0 50 H240"
              stroke="#E8DFC6"
              strokeWidth="1"
              strokeDasharray="4 4"
              fill="none"
            />
          </svg>
          <p className="relative z-[1] max-w-[12rem] text-center text-xs leading-snug text-[#8A6622]">
            No performance surface. Creators published and guessed.
          </p>
        </div>
      </div>
    </StudioChrome>
  );
}

function AfterStudioVisual() {
  return (
    <StudioChrome title="Creator studio · after">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-wide text-[#8A6622]">Views · 30 days</p>
            <p className="font-bricolage text-xl font-semibold text-[#3B2F1A]">1,248</p>
          </div>
          <div className="rounded-full bg-[#3B2F1A] px-2.5 py-1 text-[10px] font-semibold text-[#F7F3EA]">
            Ask Kahana
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Views', value: '1.2k' },
            { label: 'Earnings', value: '$84' },
            { label: 'Median price', value: '$12' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-[#E8DFC6] bg-white px-2 py-3 text-center">
              <p className="text-[10px] uppercase tracking-wide text-[#8A6622]">{item.label}</p>
              <p className="mt-1 font-bricolage text-lg font-semibold text-[#3B2F1A]">{item.value}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-[#E8DFC6] bg-white px-2 pt-3 pb-2">
          <svg viewBox="0 0 240 80" className="h-20 w-full" role="img" aria-label="Sample views trend chart">
            <defs>
              <linearGradient id="afterFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8A6622" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#8A6622" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 62 L30 55 L60 58 L90 40 L120 44 L150 28 L180 32 L210 18 L240 22 V80 H0 Z"
              fill="url(#afterFill)"
            />
            <path
              d="M0 62 L30 55 L60 58 L90 40 L120 44 L150 28 L180 32 L210 18 L240 22"
              fill="none"
              stroke="#8A6622"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="px-1 pb-1 text-[10px] text-[#6B5C45]">Highcharts period chart · demo numbers</p>
        </div>
      </div>
    </StudioChrome>
  );
}

export default function BeforeAfterCompare({ title, before, after, craftNote }) {
  if (!before || !after) return null;

  return (
    <div>
      {title ? (
        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-[#8A6622]">{title}</p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          <BeforeStudioVisual />
          <div className="rounded-3xl border border-dashed border-[#E8DFC6] bg-[#F7F3EA]/70 p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8A6622]">{before.label}</p>
            <p className="mt-2 font-bricolage text-lg font-semibold tracking-tight text-[#3B2F1A]">
              {before.headline}
            </p>
            {before.bullets?.length ? (
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#3B2F1A]">
                {before.bullets.map((item) => (
                  <li key={item.slice(0, 48)} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A6622]" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="space-y-3">
          <AfterStudioVisual />
          <div className="rounded-3xl border border-[#C4B496] bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8A6622]">{after.label}</p>
            <p className="mt-2 font-bricolage text-lg font-semibold tracking-tight text-[#3B2F1A]">
              {after.headline}
            </p>
            {after.bullets?.length ? (
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#3B2F1A]">
                {after.bullets.map((item) => (
                  <li key={item.slice(0, 48)} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A6622]" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>

      {craftNote ? <p className="mt-4 text-sm text-[#6B5C45]">{craftNote}</p> : null}
    </div>
  );
}
