function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      {children}
    </svg>
  );
}

const steps = [
  {
    id: 'local',
    title: 'Local',
    detail: 'Build and click the path on your machine.',
    icon: (
      <Icon>
        <rect x="4" y="4" width="16" height="11" rx="1.5" />
        <path d="M8 19h8M12 15v4" strokeLinecap="round" />
      </Icon>
    ),
  },
  {
    id: 'staging',
    title: 'Dev / Staging',
    detail: 'Not your laptop. Staging data that reflects production. Security tests and beta tests run here.',
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <path d="M7 7h.01M7 17h.01" strokeLinecap="round" />
      </Icon>
    ),
  },
  {
    id: 'prod',
    title: 'Production beta',
    detail: 'Ship only after the core path and the security gate pass on staging.',
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16M12 4c2.2 2.4 3.3 5.2 3.3 8S14.2 17.6 12 20c-2.2-2.4-3.3-5.2-3.3-8S9.8 6.4 12 4z" />
      </Icon>
    ),
  },
];

export default function StageFlow() {
  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-3 text-sm text-[#5C4520]">
        Where this step sits. You are on Dev / Staging.
      </figcaption>
      <ol className="m-0 flex list-none flex-col items-stretch gap-2 p-0 md:flex-row">
        {steps.map((step, index) => {
          const here = step.id === 'staging';
          return (
            <li key={step.id} className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-stretch">
              <div className={`flex-1 rounded-xl border px-4 py-3 ${here ? 'border-[#8A6622] bg-[#8A6622] text-white' : 'border-[#E4D9C4] bg-white text-[#1f1a12]'}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className={`m-0 text-xs font-semibold uppercase tracking-wide ${here ? 'text-[#F7F3EA]' : 'text-[#8A6622]'}`}>
                    {here ? 'You are here' : `Step ${index + 1}`}
                  </p>
                  {step.icon}
                </div>
                <p className="m-0 mt-1 font-bold">{step.title}</p>
                <p className={`m-0 mt-1 text-sm ${here ? 'text-[#F7F3EA]' : 'text-[#5C4520]'}`}>{step.detail}</p>
              </div>
              {index < steps.length - 1 ? (
                <>
                  <span className="self-center text-lg text-[#8A6622] md:hidden" aria-hidden="true">↓</span>
                  <span className="hidden self-center text-lg text-[#8A6622] md:inline" aria-hidden="true">→</span>
                </>
              ) : null}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
