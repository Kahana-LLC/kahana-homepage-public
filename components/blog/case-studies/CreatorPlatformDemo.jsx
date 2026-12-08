import { useState } from 'react';

const VISIBILITY = [
  {
    id: 'private',
    label: 'Private',
    promise: 'Only you can open this hub. A new hub starts here.',
    filesLocked: true,
  },
  {
    id: 'invite',
    label: 'Invite',
    promise: 'People with the invite link can enter. It is not in the Library.',
    filesLocked: false,
  },
  {
    id: 'library',
    label: 'Library',
    promise: 'Readers can find the room, preview the first chapter, and walk in.',
    filesLocked: false,
  },
];

const FILES = [
  { title: 'Start here', kind: 'Note' },
  { title: 'Chapter 1 · The clearing', kind: 'PDF' },
  { title: 'Field sketches', kind: 'Images' },
];

export default function CreatorPlatformDemo() {
  const [visibility, setVisibility] = useState('private');
  const [confirmed, setConfirmed] = useState(false);
  const current = VISIBILITY.find((item) => item.id === visibility);

  return (
    <div className="not-prose my-8 grid gap-4 md:grid-cols-2">
      <div className="overflow-hidden rounded-2xl border border-[#E4D9C4] bg-white text-[#3B2F1A] shadow-sm">
        <div className="border-b border-[#E4D9C4] bg-[#F7F3EA] px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6622]">Hub</p>
          <p className="text-base font-semibold">Field notes on plants</p>
          <p className="text-sm text-[#6B5E49]">A room for the notes, not a feed post.</p>
        </div>
        <div className="flex gap-1 p-3">
          {VISIBILITY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setVisibility(item.id);
                setConfirmed(false);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                visibility === item.id ? 'bg-[#3C584A] text-white' : 'bg-[#F7F3EA] text-[#5C4520]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="px-4 text-sm text-[#5C4520]">{current.promise}</p>
        <ul className="m-4 divide-y divide-[#E4D9C4] overflow-hidden rounded-xl border border-[#E4D9C4]">
          {FILES.map((file, index) => (
            <li key={file.title} className="flex items-center justify-between bg-[#FFFDF8] px-3 py-2 text-sm">
              <span>
                <span className="mr-2 text-[#8A6622]">{index + 1}</span>
                {file.title}
              </span>
              <span className="text-xs text-[#6B5E49]">{file.kind}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="overflow-hidden rounded-2xl border border-[#E4D9C4] bg-[#FFFDF8] p-4 text-[#3B2F1A] shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6622]">Assistant</p>
        <p className="mt-2 text-sm">Draft a hub called Field notes on plants and list the first chapter.</p>
        <div className="mt-3 rounded-xl border border-[#E4D9C4] bg-white p-3 text-sm">
          <p className="font-semibold">Create hub</p>
          <p className="mt-1 text-[#5C4520]">Name: Field notes on plants</p>
          <p className="text-[#5C4520]">Visibility: {current.label}</p>
          <p className="mt-2 text-xs text-[#6B5E49]">Nothing is saved until you confirm.</p>
          <button
            type="button"
            onClick={() => setConfirmed(true)}
            className="mt-3 rounded-full bg-[#3C584A] px-3 py-1.5 text-xs font-semibold text-white"
          >
            {confirmed ? 'Saved' : 'Confirm'}
          </button>
        </div>
        {confirmed && (
          <p className="mt-3 text-sm text-[#3C584A]">The hub exists. Listing it in the Library is still a separate step.</p>
        )}
      </div>
    </div>
  );
}
