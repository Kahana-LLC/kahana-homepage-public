import KahanaIcon from '../KahanaIcon';

/** Map legacy icon keys + kahana icon slugs */
const ICON_ALIAS = {
  seed: 'bonsai',
  chart: 'wave-graph',
  book: 'document',
  people: 'people-circle',
  lock: 'lock',
  compass: 'seo',
};

export default function UserTypeCards({ intro, types = [] }) {
  return (
    <div>
      {intro ? (
        <p className="mb-6 max-w-2xl text-base leading-relaxed text-[#3B2F1A]">{intro}</p>
      ) : null}
      <div className="grid gap-4 md:grid-cols-2">
        {types.map((type) => {
          const iconName = ICON_ALIAS[type.icon] || type.icon || 'star';
          return (
            <article
              key={type.key}
              className="overflow-hidden rounded-2xl border border-[#E8DFC6] bg-white shadow-sm"
            >
              <div className="bg-[#3B2F1A] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#F7F3EA]">
                {type.eyebrow}
              </div>
              <div className="px-5 py-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE8D8] text-[#3C584A]">
                    <KahanaIcon name={iconName} className="h-6 w-6" />
                  </span>
                  <h3 className="font-bricolage text-xl font-semibold text-[#3B2F1A]">
                    {type.title}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#3B2F1A]">
                  {type.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#8A6622]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
