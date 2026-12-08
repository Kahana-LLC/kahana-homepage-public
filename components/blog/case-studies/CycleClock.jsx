function portrait(skin, hair, shirt) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72"><rect width="72" height="72" fill="${shirt}"/><circle cx="36" cy="30" r="14" fill="${skin}"/><path d="M16 66c4-14 12-20 20-20s16 6 20 20" fill="${skin}"/><path d="M22 28c2-12 8-18 14-18s12 6 14 18c-4-4-8-6-14-6s-10 2-14 6z" fill="${hair}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const people = {
  pm: { title: 'Lead Product Designer', photo: portrait('#f1c27d', '#2c2416', '#d4a24c') },
  designer: { title: 'UX/UI Designer', photo: portrait('#e0ac69', '#3b2a1a', '#c9b6d6') },
  engineer: { title: 'Engineer', photo: portrait('#c68642', '#1a120c', '#9bb7d4') },
  security: { title: 'Security Engineer', photo: portrait('#8d5524', '#111111', '#b7c4b1') },
};

function Card({ name, time, who }) {
  const person = people[who];
  return (
    <div className="flex h-full flex-col rounded-xl border border-[#E4D9C4] bg-[#F7F3EA] p-2.5">
      <span className="mb-1.5 inline-flex items-center gap-1 self-end text-[11px] font-semibold text-[#8A6622]">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v6l4 2" strokeLinecap="round" />
        </svg>
        {time}
      </span>
      <span className="block text-sm font-bold leading-tight">{name}</span>
      <span className="mt-1.5 flex items-center gap-1.5">
        <img src={person.photo} alt="" className="h-6 w-6 shrink-0 rounded-full object-cover" />
        <span className="text-[10px] font-semibold uppercase tracking-wide text-[#8A6622]">{person.title}</span>
      </span>
    </div>
  );
}

function Quiet() {
  return (
    <p className="m-0 flex h-full items-center rounded-xl border border-dashed border-[#E4D9C4] px-2.5 py-2 text-xs font-semibold text-[#8A6622]">
      Free
    </p>
  );
}

const rows = [
  {
    mark: 'Listen',
    cells: [
      <Card key="a" name="Receive the request, write the business case" time="30 min" who="pm" />,
      <Quiet key="b">Waiting for the statement.</Quiet>,
      <Quiet key="c">Waiting for the statement.</Quiet>,
      <Quiet key="d">Waiting for the statement.</Quiet>,
    ],
  },
  {
    mark: 'Plan',
    cells: [
      <Card key="a" name="Share business case" time="10 min" who="pm" />,
      <Card key="b" name="Read the business case and plan the prototype UI" time="30 min" who="designer" />,
      <Card key="c" name="Read the business case and plan the core functionality" time="30–60 min" who="engineer" />,
      <Card key="d" name="Read the business case and plan the tests" time="30–60 min" who="security" />,
    ],
  },
  {
    mark: 'Review',
    cells: [
      <Card key="a" name="Review the three plans before anyone proceeds" time="15–30 min" who="pm" />,
      <Quiet key="b">Plan submitted. Waiting for the review.</Quiet>,
      <Quiet key="c">Plan submitted. Waiting for the review.</Quiet>,
      <Quiet key="d">Plan submitted. Waiting for the review.</Quiet>,
    ],
  },
  {
    mark: 'Prototype',
    cells: [
      <Quiet key="a">Still free until staging.</Quiet>,
      <Card key="b" name="Fidelity UI" time="1–2 hr" who="designer" />,
      <Card key="c" name="Basic functional prototype" time="1–2 hr, if applicable" who="engineer" />,
      <Card key="d" name="Preliminary tests" time="1–2 hr, if applicable" who="security" />,
    ],
  },
  {
    mark: 'Build',
    cells: [
      <Quiet key="a">Still waiting on staging.</Quiet>,
      <Quiet key="b">Free after the handoff, unless staging needs another pass.</Quiet>,
      <Card key="c" name="Local build" time="4–8 hr" who="engineer" />,
      <Quiet key="d">Waiting for the staging link.</Quiet>,
    ],
  },
  {
    mark: 'Deploy',
    cells: [
      <Quiet key="a">Waiting for the staging link.</Quiet>,
      <Quiet key="b">Waiting for the staging link.</Quiet>,
      <Card key="c" name="Deploy to staging" time="15–20 min" who="engineer" />,
      <Quiet key="d">Waiting for the staging link.</Quiet>,
    ],
  },
  {
    mark: 'Test in staging environment',
    cells: [
      <Card key="a" name="Smoke, unit, and path tests" time="2–4 hr" who="pm" />,
      <Quiet key="b">Joins only if the prototype needs another pass.</Quiet>,
      <Quiet key="c">Staging link is with the lead product designer and security.</Quiet>,
      <Card key="d" name="Security test" time="4–8 hr" who="security" />,
    ],
  },
  {
    mark: 'Ship',
    cells: [
      <Card key="a" name="Demo, thank the team, reply" time="2–4 hr" who="pm" />,
      <Quiet key="b">Done for this card.</Quiet>,
      <Card key="c" name="Ship to prod" time="15–20 min" who="engineer" />,
      <Quiet key="d">Done once the tests pass.</Quiet>,
    ],
  },
];

export default function CycleClock() {
  return (
    <figure className="not-prose my-8 rounded-2xl border border-[#E4D9C4] bg-white p-4 text-[#1f1a12]">
      <figcaption className="sr-only">72 hours, top to bottom. Four people work the same card across the row.</figcaption>
      <div className="flex gap-2">
        <div className="flex w-6 shrink-0 flex-col items-center" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-[#8A6622]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v6l4 2" strokeLinecap="round" />
          </svg>
          <span className="mt-1 w-px flex-1 bg-[#8A6622]" />
          <span className="text-sm font-bold leading-none text-[#8A6622]">↓</span>
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-[7.5rem_1fr_1fr_1fr_1fr] gap-2">
        <div />
        {['Lead product designer', 'UX/UI', 'Engineering', 'Security'].map((title) => (
          <p key={title} className="m-0 text-center text-[11px] font-semibold uppercase tracking-wide text-[#8A6622]">{title}</p>
        ))}
        {rows.map((row) => (
          <div key={row.mark} className="contents">
            <p className="m-0 flex items-center text-[11px] font-semibold leading-tight text-[#8A6622]">{row.mark}</p>
            {row.cells}
          </div>
        ))}
        </div>
      </div>
      <p className="m-0 mt-4 flex items-start gap-3 rounded-xl border border-[#8A6622] bg-[#F7F3EA] px-4 py-3 text-sm font-semibold leading-snug text-[#1f1a12]">
        <span className="text-xl leading-none text-[#8A6622]" aria-hidden="true">↺</span>
        <span>This repeats. The customer’s reply is a new card, back at the start of the clock.</span>
      </p>
    </figure>
  );
}
