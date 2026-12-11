function DateRangeFrame() {
  return (
    <div className="w-full max-w-[240px] rounded-xl border border-[#E4D9C4] bg-[#F7F3EA] p-4">
      <p className="text-xs text-[#6B5C45]">Date range</p>
      <div className="mt-3 flex rounded-lg bg-[#EFE5D0] p-0.5 text-sm">
        <span className="px-2.5 py-1.5 text-[#5C4520]">7 days</span>
        <span className="rounded-md bg-white px-2.5 py-1.5 font-semibold text-[#1A1814] shadow-sm">
          28 days
        </span>
        <span className="px-2.5 py-1.5 text-[#5C4520]">90 days</span>
      </div>
    </div>
  );
}

function AskFrame() {
  return (
    <div className="w-full max-w-[240px] overflow-hidden rounded-xl border border-[#E4D9C4] bg-[#FBF8F1]">
      <div className="flex items-center gap-2 border-b border-[#E4D9C4] px-3 py-2.5">
        <span className="text-sm font-semibold text-[#1A1814]">Ask Kahana</span>
      </div>
      <div className="space-y-2 px-3 py-3">
        <p className="ml-6 rounded-2xl rounded-br-md bg-[#EFE5D0] px-3 py-2 text-xs leading-snug text-[#1A1814]">
          Is my hub earning more than last month?
        </p>
        <p className="mr-4 rounded-2xl rounded-bl-md bg-white px-3 py-2 text-xs leading-snug text-[#3B2F1A] shadow-sm">
          Direct sales and the Premium Network are under the earnings chart. I can compare this period with the one before it.
        </p>
      </div>
    </div>
  );
}

function PriceFrame() {
  const rows = [
    { price: '$8', width: '28%' },
    { price: '$12', width: '46%' },
    { price: '$25', width: '72%', yours: true },
    { price: '$30', width: '38%' },
    { price: '$40', width: '18%' },
  ];
  return (
    <div className="w-full max-w-[240px] rounded-xl border border-[#E4D9C4] bg-white p-4">
      <p className="text-xs text-[#6B5C45]">Purchases by price</p>
      <ul className="mt-3 space-y-1.5">
        {rows.map((row) => (
          <li key={row.price} className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-2">
            <span className={`text-xs ${row.yours ? 'font-semibold text-[#1A1814]' : 'text-[#6B5C45]'}`}>
              {row.price}
            </span>
            <span className="h-2 overflow-hidden rounded-full bg-[#EFE5D0]">
              <span
                className={`block h-full rounded-full ${row.yours ? 'bg-[#1A1814]' : 'bg-[#C4B496]'}`}
                style={{ width: row.width }}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] leading-snug text-[#6B5C45]">This hub is at $25, inside the band similar hubs sold in.</p>
    </div>
  );
}

const VISUALS = {
  range: DateRangeFrame,
  ask: AskFrame,
  price: PriceFrame,
};

export default function InteractionRow({ items = [] }) {
  if (!items.length) return null;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => {
        const Visual = VISUALS[item.id];
        return (
          <figure key={item.id || item.title}>
            <div className="flex h-56 items-center justify-center overflow-hidden rounded-2xl border border-[#E8DFC6] bg-[#FBF8F1] px-4">
              {item.image ? (
                <img src={item.image} alt={item.alt || ''} className="h-full w-full object-cover object-top" />
              ) : Visual ? (
                <Visual />
              ) : null}
            </div>
            <figcaption className="mt-3">
              <p className="text-sm font-semibold text-[#1A1814]">{item.title}</p>
              {item.caption ? (
                <p className="mt-1 text-sm leading-snug text-[#6B5C45]">{item.caption}</p>
              ) : null}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
