export default function CreatorAnalyticsStudioDemo({ compact = false, hideCaption = false }) {
  return (
    <figure className={`not-prose ${compact ? 'my-0' : 'my-8'}`}>
      {hideCaption ? null : (
        <figcaption className={`text-sm text-[#5C4520] ${compact ? 'mb-2 px-4 pt-4 sm:px-5' : 'mb-3'}`}>
          The creator analytics studio, with sample hubs and numbers. Switch from day one, to first views, to a hub that has sales. Nothing here is a real account.
        </figcaption>
      )}
      <iframe
        title="Kahana creator analytics"
        src="/prototypes/kahana-creator-analytics/index.html"
        className={`w-full border-[#E4D9C4] bg-[#F7F3EA] ${
          compact
            ? 'h-[min(82vh,880px)] rounded-none border-x-0 border-b-0 border-t'
            : 'h-[760px] rounded-xl border'
        }`}
      />
      <p className={`mb-0 text-sm ${compact ? 'px-4 py-3 sm:px-5' : 'mt-3'}`}>
        <a href="https://kahana.io/analytics?tab=author&utm_source=newsroom&utm_medium=article&utm_campaign=creator_analytics" className="font-semibold text-[#8A6622]">
          Open creator analytics on Kahana
        </a>
      </p>
    </figure>
  );
}
