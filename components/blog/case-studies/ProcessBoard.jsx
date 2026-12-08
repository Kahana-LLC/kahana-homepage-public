const columns = [
  {
    name: 'Backlog',
    count: 'The card waits here',
    cards: [
      {
        id: 'KAH-1',
        title: 'Problem statement and case study',
        owner: 'Lead Product Designer',
        here: true,
      },
    ],
  },
  {
    name: 'In progress',
    count: 'Handed to the designer',
    cards: [
      {
        id: 'KAH-1',
        title: 'Prototype the answer',
        owner: 'UX/UI Designer',
        here: false,
      },
    ],
  },
];

export default function ProcessBoard() {
  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-3 text-sm text-[#5C4520]">
        One card. It sits in the backlog until the problem statement and case study are ready, then it moves to In progress when it is handed to the designer.
      </figcaption>
      <div className="flex items-stretch gap-3 overflow-x-auto">
        {columns.map((column, index) => (
          <div key={column.name} className="flex min-w-0 flex-1 items-stretch gap-3">
            <div className="flex min-w-[200px] flex-1 flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <strong>{column.name}</strong>
                <span className="text-[#5C4520]">{column.count}</span>
              </div>
              {column.cards.map((card) => (
                <div key={card.title} className={`rounded-xl border bg-white p-3 ${card.here ? 'border-[#8A6622]' : 'border-[#E4D9C4]'}`}>
                  <p className="m-0 text-xs font-semibold text-[#8A6622]">{card.id}</p>
                  <p className="m-0 mt-1 font-semibold">{card.title}</p>
                  <p className="m-0 mt-2 text-sm text-[#5C4520]">{card.owner}</p>
                </div>
              ))}
            </div>
            {index === 0 ? (
              <span className="self-center text-lg font-semibold text-[#8A6622]" aria-hidden="true">→</span>
            ) : null}
          </div>
        ))}
      </div>
    </figure>
  );
}
