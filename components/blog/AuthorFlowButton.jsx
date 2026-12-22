export default function AuthorFlowButton({ href, label }) {
  if (!href || !label) return null;
  return (
    <p className="not-prose my-6">
      <a
        href={href}
        className="inline-flex items-center rounded-full bg-[#8A6622] px-5 py-2.5 text-sm font-semibold text-white no-underline hover:bg-[#5C4520]"
      >
        {label}
      </a>
    </p>
  );
}
