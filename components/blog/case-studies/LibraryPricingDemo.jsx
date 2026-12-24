export default function LibraryPricingDemo({ hideCaption = false }) {
  return (
    <figure className="not-prose my-8">
      {hideCaption ? null : (
        <figcaption className="mb-3 text-sm text-[#5C4520]">
          The live Library pricing screen, with a sample snapshot. Switch a category or hover a price. These figures are not the live totals.
        </figcaption>
      )}
      <iframe
        title="Kahana library pricing"
        src="/prototypes/kahana-library-pricing/index.html"
        className="h-[760px] w-full rounded-xl border border-[#E4D9C4] bg-[#F7F3EA]"
      />
      <p className="mt-3 mb-0 text-sm">
        <a href="https://kahana.io/analytics/pricing?utm_source=newsroom&utm_medium=article&utm_campaign=library_pricing" className="font-semibold text-[#8A6622]">
          Open Library pricing on Kahana
        </a>
      </p>
    </figure>
  );
}
