/**
 * Horizontal frame strip for design process and iteration stills.
 * Renders nothing until images are provided.
 */
export default function FrameStrip({ frames = [] }) {
  if (!frames.length) return null;

  return (
    <div className="-mx-1 flex gap-4 overflow-x-auto px-1 pb-2">
      {frames.map((frame) => (
        <figure key={frame.src} className="w-[min(78vw,280px)] shrink-0">
          <div className="overflow-hidden rounded-2xl border border-[#E8DFC6] bg-white">
            <img
              src={frame.src}
              alt={frame.alt || ''}
              className="h-64 w-full object-cover object-top"
            />
          </div>
          {frame.caption ? (
            <figcaption className="mt-2 text-sm leading-snug text-[#6B5C45]">
              {frame.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}
