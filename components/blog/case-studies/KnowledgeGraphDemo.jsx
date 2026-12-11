export default function KnowledgeGraphDemo({ compact = false, hideCaption = false }) {
  return (
    <figure className={`not-prose ${compact ? 'my-0' : 'my-8'}`}>
      {compact || hideCaption ? null : (
        <figcaption className="mb-3 text-sm text-[#5C4520]">
          An example of an interactive prototype: the knowledge graph. Click through it here. A case
          study on this feature is coming later.
        </figcaption>
      )}
      <iframe
        title="Kahana knowledge graph prototype"
        src="/prototypes/kahana-knowledge-graph/index.html"
        className={`${
          compact ? 'h-[min(70vh,640px)]' : 'h-[760px]'
        } w-full rounded-xl border border-[#E4D9C4] bg-[#F7F3EA]`}
      />
    </figure>
  );
}
