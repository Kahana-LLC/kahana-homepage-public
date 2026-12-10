export default function AiWorkflowMap({ intro, nodes = [], edges = [] }) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <div>
      {intro ? (
        <p className="mb-6 max-w-2xl text-base leading-relaxed text-[#3B2F1A]">{intro}</p>
      ) : null}

      <div className="rounded-3xl border border-[#E8DFC6] bg-[#EFE8D8]/40 p-4 sm:p-6">
        <div className="flex flex-wrap items-stretch justify-center gap-3 sm:gap-4">
          {nodes.map((node, index) => (
            <div key={node.id} className="flex items-center gap-2 sm:gap-3">
              <div className="w-32 rounded-2xl border border-[#E8DFC6] bg-white px-3 py-4 text-center shadow-sm sm:w-36">
                <p className="text-sm font-semibold text-[#3B2F1A]">{node.label}</p>
                {node.sublabel ? (
                  <p className="mt-1 text-[11px] uppercase tracking-wide text-[#8A6622]">
                    {node.sublabel}
                  </p>
                ) : null}
              </div>
              {index < nodes.length - 1 ? (
                <span className="hidden text-[#C4B496] sm:inline" aria-hidden>
                  →
                </span>
              ) : null}
            </div>
          ))}
        </div>

        {edges.length ? (
          <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {edges.map((edge) => {
              const from = byId[edge.from]?.label || edge.from;
              const to = byId[edge.to]?.label || edge.to;
              return (
                <li
                  key={`${edge.from}-${edge.to}-${edge.label}`}
                  className="rounded-xl border border-dashed border-[#C4B496] bg-white/70 px-3 py-2 text-sm text-[#3B2F1A]"
                >
                  <span className="font-medium">{from}</span>
                  <span className="mx-1.5 text-[#8A6622]">→</span>
                  <span className="font-medium">{to}</span>
                  {edge.label ? (
                    <span className="mt-0.5 block text-xs text-[#6B5C45]">{edge.label}</span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
