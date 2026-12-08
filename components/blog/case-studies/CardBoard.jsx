const columns = [
  {
    name: 'Backlog',
    cards: [
      { title: 'Request', owner: 'Lead Product Designer' },
      { title: 'Request', owner: 'Lead Product Designer' },
      { title: 'Request', owner: 'Lead Product Designer' },
    ],
  },
  {
    name: 'In progress',
    cards: [
      { title: 'Prototype', owner: 'UX/UI Designer' },
      { title: 'Prototype', owner: 'UX/UI Designer' },
      { title: 'Local build', owner: 'Engineer' },
    ],
  },
  {
    name: 'Staging',
    cards: [
      { title: 'Test the path', owner: 'Lead Product Designer' },
      { title: 'Security test', owner: 'Security Engineer' },
    ],
  },
  {
    name: 'Review',
    cards: [
      { title: 'Ship', owner: 'Engineer' },
      { title: 'Demo', owner: 'Lead Product Designer' },
    ],
  },
];

export default function CardBoard() {
  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-3 text-sm text-[#5C4520]">
        The same loop, on many cards at once. Each card is one request. A team with a lead product designer, a UX/UI designer, an engineer, and a security engineer can move several cards in parallel.
      </figcaption>
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#E4D9C4] bg-[#F7F3EA] p-3 sm:grid-cols-4">
        {columns.map((column) => (
          <div key={column.name} className="min-w-0">
            <p className="m-0 mb-2 text-xs font-semibold uppercase tracking-wide text-[#8A6622]">
              {column.name}
              <span className="ml-1 text-[#5C4520]">{column.cards.length}</span>
            </p>
            <div className="flex flex-col gap-2">
              {column.cards.map((card, index) => (
                <div key={`${card.title}-${index}`} className="rounded-lg border border-[#E4D9C4] bg-white/80 px-2 py-2">
                  <span className="block h-2 w-10 rounded-full bg-[#E4D9C4]" aria-hidden="true" />
                  <span className="mt-2 block text-xs font-semibold leading-tight">{card.title}</span>
                  <span className="mt-1 block text-[11px] text-[#5C4520]">{card.owner}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
