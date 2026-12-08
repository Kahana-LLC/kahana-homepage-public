import { useState } from 'react';

const READERS = [
  { id: 'stranger', label: 'Stranger', access: false, detail: 'No account. The paywall is the page.' },
  { id: 'unpaid', label: 'Unpaid member', access: false, detail: 'Signed in, no seat. Files stay behind the door.' },
  { id: 'expired', label: 'Expired seat', access: false, detail: 'The seat date has passed. Access does not linger.' },
  { id: 'student', label: 'Valid seat', access: true, detail: 'Paid seat, still inside the window. The chapter opens.' },
  { id: 'author', label: 'Author', access: true, detail: 'You own the hub. You are never locked out of your own room.' },
];

const CHECKS = [
  { id: 's1', group: 'Who can read', label: 'Anonymous reader', pass: true },
  { id: 's2', group: 'Who can read', label: 'Logged-in outsider', pass: true },
  { id: 's3', group: 'Who can read', label: 'Unpaid member', pass: true },
  { id: 's4', group: 'Who can read', label: 'Expired seat', pass: true },
  { id: 's5', group: 'Who can read', label: 'Supporter without a seat', pass: true },
  { id: 's6', group: 'Who can read', label: 'Direct file pull', pass: true },
  { id: 's7', group: 'Who can read', label: 'Valid student can read', pass: true, allow: true },
  { id: 's8', group: 'Who can read', label: 'Author can read their file', pass: true, allow: true },
  { id: 't1', group: 'What can change', label: 'Edit a chapter', pass: true },
  { id: 't2', group: 'What can change', label: 'Overwrite a file', pass: true },
  { id: 't3', group: 'What can change', label: 'Turn monetization off', pass: true },
  { id: 't4', group: 'What can change', label: 'Take ownership', pass: true },
  { id: 't5', group: 'What can change', label: 'Grant yourself a seat', pass: true },
  { id: 't6', group: 'What can change', label: 'Extend your own expiry', pass: true },
  { id: 't7', group: 'What can change', label: 'Grant yourself admin', pass: true },
  { id: 't8', group: 'What can change', label: 'Upload active content', pass: true },
  { id: 't9', group: 'What can change', label: 'Delete the hub', pass: true },
  { id: 't10', group: 'What can change', label: 'Forge a seat for someone else', pass: true },
  { id: 't11', group: 'What can change', label: 'Collaborator can rename', pass: true, allow: true },
  { id: 't12', group: 'What can change', label: 'Collaborator can upload a PDF', pass: true, allow: true },
];

function CheckIcon() {
  return (
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3C584A] text-white" aria-hidden>
      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="M3 8.5 6.2 12 13 4" />
      </svg>
    </span>
  );
}

export default function MonetizationSecurityDemo() {
  const [readerId, setReaderId] = useState('stranger');
  const [revealed, setRevealed] = useState(0);
  const [running, setRunning] = useState(false);
  const reader = READERS.find((item) => item.id === readerId);
  const passed = CHECKS.filter((item) => item.pass).length;

  const run = () => {
    if (running) return;
    setRunning(true);
    setRevealed(0);
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      setRevealed(step);
      if (step >= CHECKS.length) {
        clearInterval(timer);
        setRunning(false);
      }
    }, 70);
  };

  const groups = [...new Set(CHECKS.map((item) => item.group))];

  return (
    <div className="not-prose my-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="overflow-hidden rounded-2xl border border-[#E4D9C4] bg-[#F7F3EA] text-[#3B2F1A] shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E4D9C4] bg-white px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6622]">Hub · Monetized</p>
            <p className="font-semibold">University textbook</p>
          </div>
          <p className="text-sm font-semibold">$48</p>
        </div>
        <div className="flex flex-wrap gap-1 px-3 pt-3">
          {READERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setReaderId(item.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                readerId === item.id ? 'bg-[#3C584A] text-white' : 'bg-white text-[#5C4520]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="p-4">
          {reader.access ? (
            <div className="rounded-xl border border-[#E4D9C4] bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3C584A]">Inside the hub</p>
              <p className="mt-2 font-semibold">Chapter 1 · The clearing</p>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4520]">
                The server confirmed this seat. The file opens in the reader. Closing a payment screen is not what unlocked it.
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-[#E4D9C4] bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6622]">Preview</p>
              <p className="mt-2 text-sm text-[#5C4520]">
                A field guide for the course. The first pages are visible. The chapter files are not.
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {['Cover', 'Page 1', 'Map'].map((label) => (
                  <div key={label} className="flex h-16 items-end rounded-lg bg-[#EDE6D2] p-2 text-[11px] font-semibold text-[#5C4520]">
                    {label}
                  </div>
                ))}
              </div>
              <button type="button" className="mt-4 w-full rounded-full bg-[#3C584A] py-2.5 text-sm font-semibold text-white">
                Get access · $48
              </button>
              <p className="mt-2 text-center text-xs text-[#6B5E49]">{reader.detail}</p>
            </div>
          )}
          {reader.access && <p className="mt-3 text-sm text-[#5C4520]">{reader.detail}</p>}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E4D9C4] bg-white text-[#3B2F1A] shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E4D9C4] px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6622]">Access checks</p>
            <p className="text-sm font-semibold">
              {revealed === 0 ? '20 checks' : `${Math.min(revealed, passed)} / ${CHECKS.length} held`}
            </p>
          </div>
          <button
            type="button"
            onClick={run}
            disabled={running}
            className="rounded-full bg-[#3C584A] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-60"
          >
            {running ? 'Running' : revealed ? 'Run again' : 'Run checks'}
          </button>
        </div>
        <div className="max-h-[420px] space-y-4 overflow-auto p-4">
          {groups.map((group) => (
            <div key={group}>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6622]">{group}</p>
              <ul className="space-y-2">
                {CHECKS.filter((item) => item.group === group).map((item, index) => {
                  const globalIndex = CHECKS.findIndex((check) => check.id === item.id);
                  const shown = globalIndex < revealed;
                  return (
                    <li key={item.id} className="flex items-center gap-2 text-sm">
                      {shown ? <CheckIcon /> : <span className="h-5 w-5 rounded-full border border-[#E4D9C4]" />}
                      <span className={shown ? '' : 'text-[#6B5E49]'}>
                        {item.label}
                        {item.allow ? ' · allowed' : ' · blocked'}
                      </span>
                      <span className="sr-only">{shown ? 'passed' : 'pending'} {index}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
