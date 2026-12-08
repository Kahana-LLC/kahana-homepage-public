export default function HubSeatsDemo() {
  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-3 text-sm text-[#5C4520]">
        The live seat flow, with sample numbers. Add seats on Billing, open the hub, then manage who has a seat, requests, and verified domains. Nothing here charges a card.
      </figcaption>
      <iframe
        title="Kahana hub seats"
        src="/prototypes/kahana-hub-seats/index.html"
        className="h-[760px] w-full rounded-xl border border-[#E4D9C4] bg-[#F7F3EA]"
      />
      <p className="mt-3 mb-0 text-sm">
        <a href="https://app.kahana.io/billing" className="font-semibold text-[#8A6622]">
          Add seats for real on the billing page
        </a>
      </p>
    </figure>
  );
}
