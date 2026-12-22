function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#8A6622]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      {children}
    </svg>
  );
}

const ICONS = {
  download: (
    <Icon>
      <path d="M12 4v10M8 10l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 18h14" strokeLinecap="round" />
    </Icon>
  ),
  hub: (
    <Icon>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 9h8M8 13h5" strokeLinecap="round" />
    </Icon>
  ),
  text: (
    <Icon>
      <path d="M6 5h12v14H6z" />
      <path d="M9 9h6M9 13h4" strokeLinecap="round" />
    </Icon>
  ),
  price: (
    <Icon>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7v10M9.5 9.5c.6-1 4.4-1 4.4 1.2 0 2.2-4.4 1.4-4.4 3.6 0 2 3.6 2 4.4 1" strokeLinecap="round" />
    </Icon>
  ),
  readers: (
    <Icon>
      <circle cx="9" cy="9" r="2.5" />
      <circle cx="16" cy="10" r="2" />
      <path d="M4.5 18c.6-3 2.6-4.5 4.5-4.5S13 15 13.5 18M13 18c.4-2 1.6-3 3-3s2.4 1 2.8 3" strokeLinecap="round" />
    </Icon>
  ),
  network: (
    <Icon>
      <circle cx="6" cy="12" r="2" />
      <circle cx="18" cy="7" r="2" />
      <circle cx="18" cy="17" r="2" />
      <path d="M8 12h8M16.2 8.4l-6.4 2.6M16.2 15.6l-6.4-2.6" strokeLinecap="round" />
    </Icon>
  ),
  file: (
    <Icon>
      <path d="M7 4h7l4 4v12H7z" />
      <path d="M14 4v4h4" />
    </Icon>
  ),
  store: (
    <Icon>
      <path d="M4 10l1.5-5h13L20 10" />
      <path d="M5 10v9h14v-9" />
      <path d="M9 19v-5h6v5" />
    </Icon>
  ),
};

const VARIANTS = {
  tapas: {
    caption: 'What you actually do before Tapas closes',
    steps: [
      { icon: 'download', title: 'Download your files', detail: 'Episodes, images, or the manuscript you still have.' },
      { icon: 'hub', title: 'Create a hub', detail: 'Kahana does not import a Tapas account.' },
      { icon: 'text', title: 'Write the public description', detail: 'Search engines can show this. The files stay private.' },
      { icon: 'price', title: 'Stripe, or free', detail: 'Charge only if Stripe works in your country.' },
      { icon: 'readers', title: 'Tell your readers', detail: 'Tapas followers do not move with you.' },
    ],
  },
  wattpad: {
    caption: 'A reader network and a hub you control are different jobs',
    columns: [
      { icon: 'network', title: 'Wattpad', points: ['Readers are already on Wattpad', 'Serial fiction in their app', 'Their ranking and comments'] },
      { icon: 'hub', title: 'A Kahana hub', points: ['Readers you send yourself', 'Free, or a price you set', 'No Wattpad audience included'] },
    ],
  },
  free: {
    caption: 'Free to put online is not the same as free print',
    columns: [
      { icon: 'file', title: 'Free on Kahana', points: ['Upload a file you can publish', 'Share a link', 'Charge later with Stripe, if you want'] },
      { icon: 'store', title: 'Not this, and usually not free', points: ['An ISBN', 'A printed book', 'A bookstore or Amazon listing'] },
    ],
  },
  kdp: {
    caption: 'Where Kahana fits on a KDP-alternative list',
    columns: [
      { icon: 'store', title: 'Leave Kahana off', points: ['Kindle store placement', 'Print and wide distribution', 'Kindle Unlimited'] },
      { icon: 'hub', title: 'Kahana fits this row', points: ['You host the file', 'You set the price', 'You decide who can read it'] },
    ],
  },
};

export default function AuthorFlowDiagram({ variant = 'tapas' }) {
  const data = VARIANTS[variant] || VARIANTS.tapas;

  if (data.steps) {
    return (
      <figure className="not-prose my-8">
        <figcaption className="mb-3 text-sm text-[#5C4520]">{data.caption}</figcaption>
        <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-5">
          {data.steps.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-[#E4D9C4] bg-white px-3 py-3 text-[#1f1a12]">
              <div className="flex items-center justify-between gap-2">
                <p className="m-0 text-xs font-semibold uppercase tracking-wide text-[#8A6622]">Step {index + 1}</p>
                {ICONS[step.icon]}
              </div>
              <p className="m-0 mt-1 font-bold">{step.title}</p>
              <p className="m-0 mt-1 text-sm text-[#5C4520]">{step.detail}</p>
            </li>
          ))}
        </ol>
      </figure>
    );
  }

  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-3 text-sm text-[#5C4520]">{data.caption}</figcaption>
      <div className="grid gap-3 md:grid-cols-2">
        {data.columns.map((column) => (
          <div key={column.title} className="rounded-xl border border-[#E4D9C4] bg-white px-4 py-3 text-[#1f1a12]">
            <div className="flex items-center gap-2">
              {ICONS[column.icon]}
              <p className="m-0 font-bold">{column.title}</p>
            </div>
            <ul className="mb-0 mt-2 list-disc pl-5 text-sm text-[#5C4520]">
              {column.points.map((point) => (
                <li key={point} className="mt-1">{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </figure>
  );
}
