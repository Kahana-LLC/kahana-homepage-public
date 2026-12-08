import { useState } from 'react';
import { PRICING_BY_CATEGORY, LIBRARY_NUMBERS_AS_OF, formatMoney } from '../../../data/libraryInNumbers';

const SURFACES = [
  { id: 'paywall', label: 'Paywall' },
  { id: 'profile', label: 'Profile' },
  { id: 'affiliates', label: 'Affiliate links' },
  { id: 'earnings', label: 'Earnings' },
  { id: 'pricing', label: 'Library pricing' },
];

const HUBS = [
  { name: 'Field notes on plants', kept: 864, sales: 18 },
  { name: 'Studio workbook', kept: 420, sales: 7 },
  { name: 'Chapter readings', kept: 192, sales: 8 },
];

const LINKS = [
  { name: 'Maya · Field notes', rate: '20%', kept: 148, sales: 4 },
  { name: 'Jordan · Studio workbook', rate: '15%', kept: 63, sales: 2 },
  { name: 'Newsletter · Chapter readings', rate: '25%', kept: 48, sales: 2 },
];

function money(dollars) {
  return `$${dollars.toLocaleString('en-US')}`;
}

export default function CreatorAnalyticsDemo() {
  const [surface, setSurface] = useState('paywall');
  const [price, setPrice] = useState('48');
  const [subtext, setSubtext] = useState('A field guide for the course. The first pages are free to preview.');
  const [showPreview, setShowPreview] = useState(true);
  const [bio, setBio] = useState('Notes, workbooks, and priced hubs.');
  const [rate, setRate] = useState(20);

  return (
    <div className="not-prose my-8 overflow-hidden rounded-2xl border border-[#E4D9C4] bg-[#FFFDF8] text-[#3B2F1A] shadow-sm">
      <div className="flex flex-wrap gap-1 border-b border-[#E4D9C4] bg-white px-3 py-3">
        {SURFACES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSurface(item.id)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              surface === item.id ? 'bg-[#3C584A] text-white' : 'bg-[#F7F3EA] text-[#5C4520]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {surface === 'paywall' && (
        <div className="grid gap-4 p-4 md:grid-cols-2">
          <div className="space-y-3 text-sm">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8A6622]">Price</span>
              <input
                value={price}
                onChange={(event) => setPrice(event.target.value.replace(/[^\d.]/g, '').slice(0, 6))}
                className="mt-1 w-full rounded-lg border border-[#E4D9C4] bg-white px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8A6622]">Paywall text</span>
              <textarea
                value={subtext}
                onChange={(event) => setSubtext(event.target.value.slice(0, 160))}
                rows={3}
                className="mt-1 w-full rounded-lg border border-[#E4D9C4] bg-white px-3 py-2"
              />
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={showPreview} onChange={(event) => setShowPreview(event.target.checked)} />
              Show a preview on the door
            </label>
          </div>
          <div className="rounded-xl border border-[#E4D9C4] bg-white p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6622]">Hub · Monetized</p>
            <p className="mt-1 font-semibold">Field notes on plants</p>
            <p className="mt-2 text-sm text-[#5C4520]">{subtext}</p>
            {showPreview && (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {['Cover', 'Page 1', 'Map'].map((label) => (
                  <div key={label} className="flex h-14 items-end rounded-lg bg-[#EDE6D2] p-2 text-[11px] font-semibold text-[#5C4520]">
                    {label}
                  </div>
                ))}
              </div>
            )}
            <button type="button" className="mt-4 w-full rounded-full bg-[#3C584A] py-2.5 text-sm font-semibold text-white">
              Get access · ${price || '0'}
            </button>
          </div>
        </div>
      )}

      {surface === 'profile' && (
        <div className="grid gap-4 p-4 md:grid-cols-2">
          <label className="block text-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8A6622]">Profile line</span>
            <textarea
              value={bio}
              onChange={(event) => setBio(event.target.value.slice(0, 120))}
              rows={3}
              className="mt-1 w-full rounded-lg border border-[#E4D9C4] bg-white px-3 py-2"
            />
          </label>
          <div className="overflow-hidden rounded-xl border border-[#E4D9C4] bg-white">
            <div className="h-16 bg-gradient-to-br from-[#EDE6D2] to-[#C4B89A]" />
            <div className="px-4 pb-4">
              <div className="-mt-6 h-12 w-12 rounded-full border-2 border-white bg-[#3C584A]" />
              <p className="mt-2 font-semibold">A. Kershner</p>
              <p className="text-sm text-[#5C4520]">{bio}</p>
              <ul className="mt-3 space-y-1 text-sm">
                <li>Field notes on plants · ${price || '0'}</li>
                <li>Studio workbook · $24</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {surface === 'affiliates' && (
        <div className="grid gap-4 p-4 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6622]">Share of what you keep</p>
            <input
              type="range"
              min="5"
              max="50"
              value={rate}
              onChange={(event) => setRate(Number(event.target.value))}
              className="mt-3 w-full accent-[#3C584A]"
            />
            <p className="mt-2 text-2xl font-semibold">{rate}%</p>
            <p className="mt-1 text-sm text-[#5C4520]">
              Someone who shares Field notes earns {rate}% of what you keep after fees. The link is live once the hub can take payment.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4D9C4] bg-white p-4 text-sm">
            <p className="font-semibold">kahana.io/hub/field-notes?ref=maya</p>
            <p className="mt-2 text-[#5C4520]">Reader still sees the hub. The sharer is paid from your side of the sale.</p>
          </div>
        </div>
      )}

      {surface === 'earnings' && (
        <div className="grid gap-4 p-4 lg:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6622]">Example · kept from hubs</p>
            <p className="text-3xl font-semibold">{money(HUBS.reduce((sum, hub) => sum + hub.kept, 0))}</p>
            <ul className="mt-3 divide-y divide-[#E4D9C4] overflow-hidden rounded-xl border border-[#E4D9C4] bg-white">
              {HUBS.map((hub) => (
                <li key={hub.name} className="flex items-center justify-between px-3 py-2 text-sm">
                  <span>{hub.name}</span>
                  <span className="font-semibold">{money(hub.kept)} · {hub.sales} sales</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6622]">Example · kept from affiliate links</p>
            <p className="text-3xl font-semibold">{money(LINKS.reduce((sum, link) => sum + link.kept, 0))}</p>
            <ul className="mt-3 divide-y divide-[#E4D9C4] overflow-hidden rounded-xl border border-[#E4D9C4] bg-white">
              {LINKS.map((link) => (
                <li key={link.name} className="flex items-center justify-between px-3 py-2 text-sm">
                  <span>{link.name} · {link.rate}</span>
                  <span className="font-semibold">{money(link.kept)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {surface === 'pricing' && (
        <div className="p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6622]">
            Library pricing · {LIBRARY_NUMBERS_AS_OF}
          </p>
          <p className="mt-1 text-sm text-[#5C4520]">
            What other priced hubs charged, and how many purchases landed in each category. No buyer or creator is named.
          </p>
          <ul className="mt-3 divide-y divide-[#E4D9C4] overflow-hidden rounded-xl border border-[#E4D9C4] bg-white">
            {PRICING_BY_CATEGORY.map((row) => (
              <li key={row.label} className="grid grid-cols-2 gap-2 px-3 py-3 text-sm sm:grid-cols-4">
                <span className="font-semibold">{row.label}</span>
                <span>Median {money(row.oneTimeMedian)}</span>
                <span>{row.purchases} purchases</span>
                <span>{formatMoney(row.earnings)} kept</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
