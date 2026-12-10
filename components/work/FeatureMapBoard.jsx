import KahanaIcon from '../KahanaIcon';

export default function FeatureMapBoard({ intro, columns = [] }) {
  return (
    <div>
      {intro ? (
        <p className="mb-6 max-w-2xl text-base leading-relaxed text-[#3B2F1A]">{intro}</p>
      ) : null}
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-[720px] gap-3 lg:min-w-0 lg:grid lg:grid-cols-5">
          {columns.map((col) => (
            <div
              key={col.title}
              className="flex w-44 flex-shrink-0 flex-col gap-2 rounded-2xl border border-[#E8DFC6] bg-[#EFE8D8]/50 p-3 lg:w-auto"
            >
              <p className="flex items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-[#8A6622]">
                {col.icon ? (
                  <KahanaIcon name={col.icon} className="h-3.5 w-3.5 text-[#3C584A]" />
                ) : null}
                {col.title}
              </p>
              {col.chips.map((chip) => (
                <div
                  key={chip}
                  className="rounded-xl border border-[#E8DFC6] bg-white px-3 py-2.5 text-sm leading-snug text-[#3B2F1A] shadow-sm"
                >
                  {chip}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
