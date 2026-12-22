export default function AuthorFlowCallout({ text }) {
  if (!text) return null;
  return (
    <aside className="not-prose my-6 rounded-xl border border-[#E4D9C4] bg-[#F7F3EA] px-4 py-3 text-[#1f1a12]">
      <p className="m-0 text-sm leading-6">{text}</p>
    </aside>
  );
}
