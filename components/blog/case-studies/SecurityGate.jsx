const groups = [
  {
    name: 'Outsiders cannot read',
    passed: 6,
    total: 6,
    note: 'Anonymous, unpaid, expired, and direct file pulls',
  },
  {
    name: 'Content stays intact',
    passed: 10,
    total: 10,
    note: 'Edits, overwrites, ownership, and self-granted seats',
  },
  {
    name: 'Payment stays on the server',
    passed: 4,
    total: 4,
    note: 'Amount, buyer, and replay checks',
  },
  {
    name: 'Real readers still get in',
    passed: 4,
    total: 4,
    note: 'Student, author, rename, and upload',
  },
];

export default function SecurityGate() {
  const passed = groups.reduce((sum, group) => sum + group.passed, 0);
  const total = groups.reduce((sum, group) => sum + group.total, 0);
  const percent = Math.round((passed / total) * 100);
  const ready = percent === 100;

  return (
    <figure className="not-prose my-8 rounded-2xl border border-[#E4D9C4] bg-white p-5 text-[#1f1a12]">
      <figcaption className="mb-4 text-sm text-[#5C4520]">
        Example from the textbook case study. Green means that check held. The loop moves on when every key check is green.
      </figcaption>
      <div className="flex flex-wrap items-center gap-4">
        <div className="grid h-24 w-24 place-items-center rounded-full border-8 border-[#2f7d3b] text-2xl font-bold">
          {percent}%
        </div>
        <div>
          <p className="m-0 text-lg font-bold">{passed} of {total} key checks passed</p>
          <p className={`m-0 mt-1 inline-block rounded-full px-3 py-1 text-sm font-semibold ${ready ? 'bg-[#e1ece6] text-[#24493f]' : 'bg-[#f8e6c8] text-[#7a4a32]'}`}>
            {ready ? 'Good to go' : 'Stay on this step'}
          </p>
          <p className="m-0 mt-2 text-sm text-[#5C4520]">The same battery, repeated 7 times, was 140 of 140.</p>
        </div>
      </div>
      <ul className="mt-5 list-none space-y-3 p-0">
        {groups.map((group) => (
          <li key={group.name} className="rounded-xl border border-[#E4D9C4] px-3 py-3">
            <div className="flex items-center justify-between gap-3">
              <strong>{group.name}</strong>
              <span className="text-sm font-semibold text-[#2f7d3b]">{group.passed}/{group.total}</span>
            </div>
            <p className="m-0 mt-1 text-sm text-[#5C4520]">{group.note}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {Array.from({ length: group.total }, (_, index) => (
                <span
                  key={index}
                  className={`h-3 w-3 rounded-full ${index < group.passed ? 'bg-[#2f7d3b]' : 'bg-[#c4503a]'}`}
                />
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-4 text-sm text-[#7a4a32]">
        Two follow-ups stay open and do not change this score: Office files should not keep a lasting download link, and paid downloads need a limit. Close those before a paying university. They are not an outside reader getting in.
      </p>
    </figure>
  );
}
