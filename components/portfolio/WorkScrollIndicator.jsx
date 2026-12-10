/**
 * Fixed right-edge scroll dots for Work snap panels (Charles-style).
 * Active study becomes a tall pill; click jumps; wheel advances next.
 */
export default function WorkScrollIndicator({
  count,
  activeIndex,
  visible,
  onSelect,
  onNext,
}) {
  if (!visible || count < 1) return null;

  return (
    <div
      className="pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-6 lg:pointer-events-auto lg:flex xl:right-5"
      aria-label="Case study position"
    >
      <div className="flex flex-col items-center gap-2.5">
        {Array.from({ length: count }, (_, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={index}
              type="button"
              aria-label={`Go to case study ${index + 1}`}
              aria-current={active ? 'true' : undefined}
              onClick={() => onSelect(index)}
              className={`portfolio-chrome-btn transition-all duration-300 !rounded-full !border-0 !p-0 ${
                active
                  ? 'h-7 w-2 !bg-[#6B5C45]'
                  : 'h-2 w-2 !bg-[#C4B496] hover:!bg-[#8A6622]'
              }`}
            />
          );
        })}
      </div>

      <button
        type="button"
        aria-label="Next case study"
        onClick={onNext}
        disabled={activeIndex >= count - 1}
        className="portfolio-ghost-btn flex h-9 w-9 items-center justify-center rounded-full border border-[#3B2F1A]/30 bg-white text-[#3B2F1A] shadow-sm transition hover:border-[#3B2F1A] disabled:opacity-30"
      >
        <span aria-hidden className="text-sm leading-none">
          ↓
        </span>
      </button>
    </div>
  );
}
