export default function CreatorAnalyticsStudioDemo() {
  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-3 text-sm text-[#5C4520]">
        The creator analytics studio, with sample hubs and numbers. Switch from day one, to first views, to a hub that has sales. Nothing here is a real account.
      </figcaption>
      <iframe
        title="Kahana creator analytics"
        src="/prototypes/kahana-creator-analytics/index.html"
        className="h-[760px] w-full rounded-xl border border-[#E4D9C4] bg-[#F7F3EA]"
      />
      <p className="mt-3 mb-0 text-sm">
        <a href="https://kahana.io/analytics?tab=author" className="font-semibold text-[#8A6622]">
          Open creator analytics on Kahana
        </a>
      </p>
    </figure>
  );
}
