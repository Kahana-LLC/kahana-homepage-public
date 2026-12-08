export default function ForYouDemo() {
  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-3 text-sm text-[#5C4520]">
        The live For You tuner, with sample weights. Adjust a signal, pick topics, or walk the tour. Nothing here is saved to an account.
      </figcaption>
      <iframe
        title="Kahana For You algorithm"
        src="/prototypes/kahana-for-you/index.html"
        className="h-[760px] w-full rounded-xl border border-[#E4D9C4] bg-[#F7F3EA]"
      />
      <p className="mt-3 mb-0 text-sm">
        <a href="https://kahana.io/library?tab=for-you" className="font-semibold text-[#8A6622]">
          Open For You on Kahana
        </a>
      </p>
    </figure>
  );
}
