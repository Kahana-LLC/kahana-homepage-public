function Frame({ label, children }) {
  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-3 text-sm text-[#5C4520]">{label}</figcaption>
      <div className="max-w-md rounded-2xl border border-[#E4D9C4] bg-[#F7F3EA] p-4 text-[#1f1a12] shadow-sm">
        {children}
      </div>
    </figure>
  );
}

function Field({ label, value, hint }) {
  return (
    <label className="mb-3 block">
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#8A6622]">{label}</span>
      <span className="block rounded-lg border border-[#E4D9C4] bg-white px-3 py-2 text-sm">{value}</span>
      {hint ? <span className="mt-1 block text-xs text-[#5C4520]">{hint}</span> : null}
    </label>
  );
}

export default function AuthorFlowScreen({ variant = 'create' }) {
  if (variant === 'price') {
    return (
      <Frame label="What the reader pays, if you charge">
        <p className="m-0 text-sm font-bold">Access</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-[#E4D9C4] bg-white px-3 py-2 text-sm">Free</div>
          <div className="rounded-lg border border-[#8A6622] bg-[#8A6622] px-3 py-2 text-sm text-white">$8 with Stripe</div>
        </div>
        <p className="mb-0 mt-3 text-xs text-[#5C4520]">Stripe has to be available in your country. Kahana does not move Wattpad readers onto this hub.</p>
      </Frame>
    );
  }

  if (variant === 'upload') {
    return (
      <Frame label="The file and the public text are different">
        <Field label="Public description" value="A short novel about a city that forgets its maps." hint="This is what a search result can show." />
        <div className="rounded-lg border border-dashed border-[#8A6622] bg-white px-3 py-4 text-sm">
          manuscript.pdf
          <span className="mt-1 block text-xs text-[#5C4520]">Uploaded into the hub. Readers open it only if you let them in.</span>
        </div>
      </Frame>
    );
  }

  if (variant === 'library') {
    return (
      <Frame label="Library listing waits on a real description">
        <Field label="Public description" value="Direct sales of a fantasy novel. Not a Kindle listing." />
        <div className="flex items-center justify-between rounded-lg border border-[#E4D9C4] bg-white px-3 py-2 text-sm">
          <span>List on the Library</span>
          <span className="rounded-full bg-[#8A6622] px-2 py-0.5 text-xs text-white">On</span>
        </div>
        <p className="mb-0 mt-3 text-xs text-[#5C4520]">This is not Amazon, an ISBN, or print. It is your hub on Kahana.</p>
      </Frame>
    );
  }

  return (
    <Frame label="The hub you create, with no Tapas import">
      <Field label="Title" value="The map city" />
      <Field label="Public description" value="A comic I published on Tapas. New chapters will be posted here." hint="Required before the hub can be listed. The episode files stay behind access." />
      <Field label="Hub type" value="Book" />
    </Frame>
  );
}
