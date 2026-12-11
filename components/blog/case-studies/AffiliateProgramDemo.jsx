export default function AffiliateProgramDemo({ hideCaption = false }) {
  return (
    <figure className="not-prose my-8">
      {hideCaption ? null : (
        <figcaption className="mb-3 text-sm text-[#5C4520]">
          The affiliate design. Follow the guide at the top, or switch between Amy the creator, Priya the affiliate, and Dana the buyer.
        </figcaption>
      )}
      <iframe
        title="Kahana affiliate program prototype"
        src="/prototypes/kahana-affiliate/Prototype.dc.html"
        className="h-[760px] w-full rounded-xl border border-[#E4D9C4] bg-[#F7F3EA]"
      />
    </figure>
  );
}
