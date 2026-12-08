function portrait(skin, hair, shirt) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72"><rect width="72" height="72" fill="${shirt}"/><circle cx="36" cy="30" r="14" fill="${skin}"/><path d="M16 66c4-14 12-20 20-20s16 6 20 20" fill="${skin}"/><path d="M22 28c2-12 8-18 14-18s12 6 14 18c-4-4-8-6-14-6s-10 2-14 6z" fill="${hair}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const phases = ['Listen', 'Plan', 'Review', 'Prototype', 'Build', 'Deploy', 'Test in staging environment', 'Ship'];

const people = [
  {
    title: 'Lead Product Designer',
    photo: portrait('#f1c27d', '#2c2416', '#d4a24c'),
    slots: ['30 min', '10 min', '15–30 min', null, null, null, '2–4 hr', '2–4 hr'],
  },
  {
    title: 'UX/UI Designer',
    photo: portrait('#e0ac69', '#3b2a1a', '#c9b6d6'),
    slots: [null, '30 min', null, '1–2 hr', null, null, null, null],
  },
  {
    title: 'Engineer',
    photo: portrait('#c68642', '#1a120c', '#9bb7d4'),
    slots: [null, '30–60 min', null, '1–2 hr, if applicable', '4–8 hr', '15–20 min', null, '15–20 min'],
  },
  {
    title: 'Security Engineer',
    photo: portrait('#8d5524', '#111111', '#b7c4b1'),
    slots: [null, '30–60 min', null, '1–2 hr, if applicable', null, null, '4–8 hr', null],
  },
];

export default function ContributorTime() {
  return (
    <figure className="not-prose my-8 rounded-2xl border border-[#E4D9C4] bg-white p-4 text-[#1f1a12]">
      <figcaption className="mb-4 text-sm text-[#5C4520]">
        The same 72-hour clock, by person. A filled block is time on the card. Free means that time is open for other work.
      </figcaption>
      <div className="grid grid-cols-[9.5rem_repeat(8,1fr)] gap-1.5">
        <span className="flex items-center gap-1 self-end text-[11px] font-semibold text-[#8A6622]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v6l4 2" strokeLinecap="round" />
          </svg>
          72 hours
        </span>
        <div className="col-span-8 mb-1 flex items-center">
          <span className="h-px flex-1 bg-[#8A6622]" />
          <span className="text-sm font-bold leading-none text-[#8A6622]" aria-hidden="true">→</span>
        </div>
        <div />
        {phases.map((phase) => (
          <p key={phase} className="m-0 text-center text-[10px] font-semibold uppercase leading-tight tracking-wide text-[#8A6622]">
            {phase}
          </p>
        ))}
        {people.map((person) => (
          <div key={person.title} className="contents">
            <span className="flex items-center gap-2 pr-1">
              <img src={person.photo} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover" />
              <span className="text-xs font-bold leading-tight">{person.title}</span>
            </span>
            {person.slots.map((slot, index) => (
              <div
                key={phases[index]}
                className={`flex min-h-[3.25rem] items-center justify-center rounded-lg px-1 text-center text-[10px] font-semibold leading-tight ${slot ? 'bg-[#8A6622] text-white' : 'bg-[#F7F3EA] text-[#C4B89A]'}`}
              >
                {slot || 'Free'}
              </div>
            ))}
          </div>
        ))}
      </div>
    </figure>
  );
}
