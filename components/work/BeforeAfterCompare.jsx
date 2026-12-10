export default function BeforeAfterCompare({ title, before, after, craftNote }) {
  if (!before || !after) return null;

  return (
    <div>
      {title ? (
        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-[#8A6622]">{title}</p>
      ) : null}
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { side: before, key: 'before', tone: 'muted' },
          { side: after, key: 'after', tone: 'strong' },
        ].map(({ side, key, tone }) => (
          <div
            key={key}
            className={
              tone === 'strong'
                ? 'rounded-3xl border border-[#C4B496] bg-white p-5 sm:p-6'
                : 'rounded-3xl border border-dashed border-[#E8DFC6] bg-[#F7F3EA]/70 p-5 sm:p-6'
            }
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8A6622]">
              {side.label}
            </p>
            <p className="mt-2 font-bricolage text-lg font-semibold tracking-tight text-[#3B2F1A]">
              {side.headline}
            </p>
            {side.bullets?.length ? (
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#3B2F1A]">
                {side.bullets.map((item) => (
                  <li key={item.slice(0, 48)} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A6622]" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
      {craftNote ? <p className="mt-4 text-sm text-[#6B5C45]">{craftNote}</p> : null}
    </div>
  );
}
