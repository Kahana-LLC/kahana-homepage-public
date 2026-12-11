import { useState } from 'react';

const PHASES = ['Listen', 'Plan', 'Review', 'Prototype', 'Build', 'Deploy', 'Test', 'Ship'];

const PEOPLE = [
  {
    title: 'Lead Product Designer',
    short: 'Lead',
    color: '#d4a24c',
    slots: ['30 min', '10 min', '15–30 min', null, null, null, '2–4 hr', '2–4 hr'],
  },
  {
    title: 'UX/UI Designer',
    short: 'UX',
    color: '#c9b6d6',
    slots: [null, '30 min', null, '1–2 hr', null, null, null, null],
  },
  {
    title: 'Engineer',
    short: 'Eng',
    color: '#9bb7d4',
    slots: [null, '30–60 min', null, '1–2 hr', '4–8 hr', '15–20 min', null, '15–20 min'],
  },
  {
    title: 'Security Engineer',
    short: 'Sec',
    color: '#b7c4b1',
    slots: [null, '30–60 min', null, '1–2 hr', null, null, '4–8 hr', null],
  },
];

export default function TeamCyclePeek({ full = false }) {
  const [focus, setFocus] = useState(null);
  const person = focus ? PEOPLE[focus.row] : null;
  const phase = focus ? PHASES[focus.col] : null;
  const slot = focus ? person.slots[focus.col] : null;

  return (
    <div
      className="cycle-board"
      onMouseLeave={() => setFocus(null)}
    >
      <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-[#8A6622]">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v6l4 2" strokeLinecap="round" />
        </svg>
        72 hours, across the team
      </p>
      <div className="overflow-x-auto">
      <div
        className={`grid min-w-[36rem] grid-cols-[2.75rem_repeat(8,minmax(2.4rem,1fr))] gap-1 sm:min-w-0 ${
          full ? 'sm:grid-cols-[minmax(7.5rem,10.5rem)_repeat(8,minmax(0,1fr))]' : ''
        }`}
        role="grid"
        aria-label="Team time on one card across 72 hours"
      >
        <span />
        {PHASES.map((name) => (
          <span key={name} className={`text-center font-semibold uppercase tracking-wide text-[#8A6622] ${full ? 'text-[11px] leading-tight' : 'truncate text-[9px]'}`}>
            {name}
          </span>
        ))}
        {PEOPLE.map((member, row) => (
          <div key={member.title} className="contents">
            <span className="flex items-center gap-1.5 pr-1">
              <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: member.color }} aria-hidden />
              <span className="text-[10px] font-semibold leading-none text-[#1A1814] sm:hidden">
                {member.short}
              </span>
              <span className={`hidden font-semibold leading-tight text-[#1A1814] sm:inline ${full ? 'text-xs' : 'text-[10px] leading-none'}`}>
                {full ? member.title : member.short}
              </span>
            </span>
            {member.slots.map((time, col) => {
              const on = focus && focus.row === row && focus.col === col;
              const dim = focus && !on && focus.row !== row && focus.col !== col;
              return (
                <button
                  key={PHASES[col]}
                  type="button"
                  role="gridcell"
                  aria-label={`${member.title}, ${PHASES[col]}, ${time || 'free'}`}
                  className="portfolio-cycle-cell relative h-7 overflow-hidden"
                  style={{ opacity: dim ? 0.35 : 1 }}
                  onMouseEnter={() => setFocus({ row, col })}
                  onFocus={() => setFocus({ row, col })}
                >
                  <span
                    className={`absolute inset-0 ${time ? 'cycle-busy' : 'bg-[#F7F3EA]'}`}
                    style={{ '--col': col }}
                  />
                </button>
              );
            })}
          </div>
        ))}
      </div>
      </div>
      <p className="mt-2 min-h-[1.25rem] text-xs text-[#5C4520]" aria-live="polite">
        {focus
          ? `${person.title} · ${phase} · ${slot || 'Free for other work'}`
          : 'A filled block is time on the card. Hover a block.'}
      </p>
    </div>
  );
}
