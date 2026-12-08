export default function KnowledgeGraphDemo() {
  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-3 text-sm text-[#5C4520]">
        An example of an interactive prototype: the knowledge graph. Click through it here. A case study on this feature is coming later.
      </figcaption>
      <iframe
        title="Kahana knowledge graph prototype"
        src="/prototypes/kahana-knowledge-graph/index.html"
        className="h-[760px] w-full rounded-xl border border-[#E4D9C4] bg-[#F7F3EA]"
      />
    </figure>
  );
}
