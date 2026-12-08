import { useState } from 'react';

const LINKS = [
  { id: 'fusion', name: 'Fusion Recipes And Get It', price: 100, rate: 20, hue: '#C4B89A' },
  { id: 'indian', name: 'indian recipes', price: 100, rate: 50, hue: '#D7C4A3' },
  { id: 'writings-a', name: 'Writings', price: 20, rate: 50, hue: '#B7C4B0' },
  { id: 'writings-b', name: 'Writings', price: 100, rate: 50, hue: '#E4D3B4' },
  { id: 'recipes', name: 'Recipes', price: 50, rate: 60, hue: '#C9B89A' },
];

function afterFees(price) {
  return Math.round(price * 0.918 * 100) / 100;
}

function money(value) {
  return `$${value.toFixed(2)}`;
}

export default function AffiliateStudioDemo() {
  const [picked, setPicked] = useState(null);
  const [period, setPeriod] = useState('all');
  const [metric, setMetric] = useState('earnings');
  const [openId, setOpenId] = useState(null);
  const [drafts, setDrafts] = useState(LINKS);

  const selected = picked == null ? drafts : drafts.filter((link) => picked.includes(link.id));
  const open = drafts.find((link) => link.id === openId);

  const updateOpen = (patch) => {
    setDrafts((current) => current.map((link) => (link.id === openId ? { ...link, ...patch } : link)));
  };

  const toggle = (id) => {
    setPicked((current) => {
      const base = current == null ? drafts.map((link) => link.id) : current;
      const next = base.includes(id) ? base.filter((item) => item !== id) : [...base, id];
      if (next.length === 0 || next.length === drafts.length) return null;
      return next;
    });
  };

  const net = open ? afterFees(open.price) : 0;
  const affiliateEarns = open ? (net * open.rate) / 100 : 0;
  const creatorKeeps = net - affiliateEarns;

  return (
    <div className="not-prose my-8 space-y-4 rounded-2xl bg-[#F6F1E7] p-3 text-[#3B2F1A] sm:p-4">
      <section className="rounded-2xl bg-[#F6F1E7] px-2 py-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A6622]">Campaign results</p>
        <p className="mt-2 max-w-2xl text-sm text-[#5C4520]">
          See every link, one link, or a mix. Today and this month update as sales are recorded. All time is everything so far.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setPicked(null)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              picked == null ? 'bg-[#6B5424] text-white' : 'bg-white text-[#3B2F1A]'
            }`}
          >
            All links
          </button>
          {drafts.map((link) => {
            const on = picked != null && picked.includes(link.id);
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => toggle(link.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  on ? 'bg-[#6B5424] text-white' : 'bg-white text-[#3B2F1A]'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex rounded-full bg-[#EFE6D4] p-1 text-xs font-semibold">
            {[
              ['day', 'Today'],
              ['month', 'This month'],
              ['all', 'All time'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setPeriod(id)}
                className={`rounded-full px-3 py-1.5 ${period === id ? 'bg-white text-[#3B2F1A]' : 'text-[#8A6622]'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex rounded-full bg-[#EFE6D4] p-1 text-xs font-semibold">
            {[
              ['earnings', 'Earnings'],
              ['views', 'Views'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMetric(id)}
                className={`rounded-full px-3 py-1.5 ${metric === id ? 'bg-white text-[#3B2F1A]' : 'text-[#8A6622]'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 rounded-2xl bg-white px-4 py-4 shadow-sm">
          <div className="flex items-start justify-between">
            <p className="text-sm text-[#6B5E49]">Earnings over time</p>
            <p className="text-2xl font-semibold">{metric === 'earnings' ? '$0.00' : '0'}</p>
          </div>
          <svg viewBox="0 0 640 150" className="mt-2 h-32 w-full" aria-hidden>
            {[40, 75, 110].map((y) => (
              <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#F0EBE3" />
            ))}
            <path d="M0 120 C 160 118, 280 90, 400 62 C 500 42, 580 36, 640 34 L 640 120 Z" fill="#F3F1EE" />
            <path d="M0 120 C 160 118, 280 90, 400 62 C 500 42, 580 36, 640 34" fill="none" stroke="#C5C1BA" strokeWidth="3" />
          </svg>
          <p className="text-center text-xs text-[#8A8072]">
            {selected.length} {selected.length === 1 ? 'link' : 'links'} in this view. The line fills in as they are used.
          </p>
        </div>
      </section>

      <section className="rounded-2xl bg-[#F6F1E7] px-2 pb-2">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">My affiliates</h3>
            <p className="mt-1 text-sm text-[#5C4520]">Create a link for a hub, then set its price, visibility, and affiliate share.</p>
          </div>
          <button type="button" className="rounded-full bg-[#6B5424] px-3 py-2 text-xs font-semibold text-white">
            + Add link
          </button>
        </div>
        <div className="mt-4 flex gap-6 border-b border-[#E4D9C4] text-sm font-semibold">
          <span className="border-b-2 border-[#3B2F1A] pb-2">Drafts ({drafts.length})</span>
          <span className="pb-2 text-[#8A8072]">Active (0)</span>
        </div>
        <ul className="mt-3 space-y-2">
          {drafts.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => setOpenId(link.id)}
                className="flex w-full items-center gap-3 rounded-2xl bg-white px-3 py-3 text-left shadow-sm"
              >
                <span className="h-10 w-10 shrink-0 rounded-lg" style={{ backgroundColor: link.hue }} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{link.name}</span>
                  <span className="mt-1 inline-flex rounded-full bg-[#F6F1E7] px-2 py-0.5 text-[11px] text-[#5C4520]">
                    Draft · You · 0 views · $0.00 · 0 affiliates
                  </span>
                </span>
                <span className="text-right text-sm">
                  <span className="block font-semibold">{money(link.price)}</span>
                  <span className="text-[#6B5E49]">{link.rate}% affiliate</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-auto bg-black/40 p-4" role="dialog" aria-modal="true" aria-label={`Affiliate link ${open.name}`}>
          <div className="my-8 w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between">
              <p className="text-sm text-[#6B5E49]">Affiliate link · {open.name}</p>
              <button type="button" onClick={() => setOpenId(null)} className="text-xl leading-none text-[#6B5E49]" aria-label="Close">
                ×
              </button>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="h-12 w-12 rounded-lg" style={{ backgroundColor: open.hue }} />
              <span>
                <span className="block text-xs text-[#8A8072]">Updating affiliate link</span>
                <span className="text-lg font-semibold">{open.name}</span>
              </span>
            </div>
            <label className="mt-4 block text-sm font-semibold">
              Price
              <input
                value={open.price.toFixed(2)}
                onChange={(event) => updateOpen({ price: Math.max(0, Number(event.target.value) || 0) })}
                className="mt-1 w-full rounded-xl border border-[#E7D7BC] px-3 py-2 font-normal"
              />
            </label>
            <label className="mt-3 block text-sm font-semibold">
              Affiliate percentage
              <input
                type="number"
                min="10"
                max="80"
                value={open.rate}
                onChange={(event) => updateOpen({ rate: Math.min(80, Math.max(10, Number(event.target.value) || 10)) })}
                className="mt-1 w-full rounded-xl border border-[#E7D7BC] px-3 py-2 font-normal"
              />
            </label>
            <p className="mt-1 text-xs text-[#8A8072]">10% to 80% of what you earn on a sale, after fees.</p>
            <div className="mt-3 grid grid-cols-2 gap-3 rounded-xl border border-[#E7D7BC] px-4 py-3 text-sm">
              <div>
                <p className="text-[#6B5E49]">On each sale at this price</p>
                <p className="mt-2 text-[#6B5E49]">You keep</p>
                <p className="text-xl font-semibold">{money(creatorKeeps)}</p>
              </div>
              <div className="text-right">
                <p className="mt-7 text-[#6B5E49]">Affiliates earn</p>
                <p className="text-xl font-semibold">{money(affiliateEarns)}</p>
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold">Affiliate link</p>
            <div className="mt-1 grid grid-cols-2 rounded-full bg-[#F6F1E7] p-1 text-sm font-semibold">
              <span className="rounded-full bg-white py-2 text-center">Off</span>
              <span className="py-2 text-center text-[#8A8072]">On</span>
            </div>
            <p className="mt-4 text-sm font-semibold">Who can use this link</p>
            <div className="mt-1 grid grid-cols-2 rounded-full bg-[#F6F1E7] p-1 text-sm font-semibold">
              <span className="rounded-full bg-white py-2 text-center">Approval required</span>
              <span className="py-2 text-center text-[#8A8072]">Anyone can use</span>
            </div>
            <button type="button" onClick={() => setOpenId(null)} className="mt-4 rounded-full bg-[#6B5424] px-4 py-2 text-sm font-semibold text-white">
              Save draft
            </button>
            <p className="mt-4 font-semibold">Affiliates on this link</p>
            <p className="mt-2 text-sm text-[#6B5E49]">No one is using this link yet.</p>
          </div>
        </div>
      )}
    </div>
  );
}
