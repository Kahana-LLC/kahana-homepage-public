export default function HubSeatsDemo({ compact = false, hideCaption = false }) {
  return (
    <figure className={`not-prose ${compact ? 'my-0' : 'my-8'}`}>
      {hideCaption ? null : (
        <figcaption className={`text-sm text-[#5C4520] ${compact ? 'mb-2 px-4 pt-4 sm:px-5' : 'mb-3'}`}>
          The live seat flow, with sample numbers. Add seats on Billing, open the hub, then manage who has a seat, requests, and verified domains. Nothing here charges a card.
        </figcaption>
      )}
      <iframe
        title="Kahana hub seats"
        src="/prototypes/kahana-hub-seats/index.html"
        className={`w-full border-[#E4D9C4] bg-[#F7F3EA] ${
          compact
            ? 'h-[min(82vh,880px)] rounded-none border-x-0 border-b-0 border-t'
            : 'h-[760px] rounded-xl border'
        }`}
      />
      <p className={`mb-0 text-sm ${compact ? 'px-4 py-3 sm:px-5' : 'mt-3'}`}>
        <a href="https://app.kahana.io/billing" className="font-semibold text-[#8A6622]">
          Add seats for real on the billing page
        </a>
      </p>
    </figure>
  );
}
