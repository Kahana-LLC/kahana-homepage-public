import { useState } from 'react';
import Image from 'next/image';
import { demoSupportsCompact, resolveDemo } from './demoRegistry';

export default function ExperienceTabs({ experiences = [], activeId: controlledId, onChange }) {
  const [internalId, setInternalId] = useState(experiences[0]?.id || '');
  const activeId = controlledId ?? internalId;
  const setActiveId = onChange || setInternalId;
  const active = experiences.find((item) => item.id === activeId) || experiences[0];
  const Demo = active?.demo ? resolveDemo(active.demo) : null;

  if (!experiences.length) return null;

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap" role="tablist" aria-label="Experiences">
        {experiences.map((item) => {
          const selected = item.id === active?.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(item.id)}
              className={`rounded-2xl border px-4 py-3 text-left transition sm:max-w-xs ${
                selected
                  ? 'border-[#C4B496] bg-white shadow-sm'
                  : 'border-transparent bg-white/50 hover:border-[#E8DFC6] hover:bg-white/80'
              }`}
            >
              <span className="block text-sm font-semibold text-[#3B2F1A]">{item.label}</span>
              {item.blurb ? (
                <span className="mt-0.5 block text-xs text-[#6B5C45]">{item.blurb}</span>
              ) : null}
            </button>
          );
        })}
      </div>
      <div className="mt-5 overflow-hidden rounded-3xl border border-[#E8DFC6] bg-white">
        {Demo ? (
          demoSupportsCompact(active.demo) ? <Demo compact /> : <Demo />
        ) : active?.image ? (
          <div>
            <div className="relative aspect-[16/10] w-full bg-[#EFE8D8]">
              <Image
                src={active.image}
                alt=""
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            {active.href ? (
              <p className="px-4 py-3 text-sm sm:px-5">
                <a
                  href={active.href}
                  className="font-semibold text-[#8A6622] hover:underline"
                  target={active.href.startsWith('http') ? '_blank' : undefined}
                  rel={active.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {active.hrefLabel || 'Open related surface'}
                </a>
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
