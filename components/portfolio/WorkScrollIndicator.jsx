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
      className="pointer-events-auto fixed bottom-3 left-1/2 z-30 flex -translate-x-1/2 flex-row items-center gap-3 sm:bottom-auto sm:left-auto sm:right-3 sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0 sm:flex-col sm:gap-6 xl:right-5"
      aria-label="Case study position"
    >
      <div className="flex flex-row items-center gap-2.5 sm:flex-col">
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
                  ? 'h-1.5 w-5 !bg-[#6B5C45] sm:h-7 sm:w-2'
                  : 'h-1.5 w-1.5 !bg-[#C4B496] hover:!bg-[#8A6622] sm:h-2 sm:w-2'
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
        className="portfolio-ghost-btn flex h-8 w-8 items-center justify-center rounded-full border border-[#3B2F1A]/30 bg-white text-[#3B2F1A] shadow-sm transition hover:border-[#3B2F1A] disabled:opacity-30 sm:h-9 sm:w-9"
      >
        <span aria-hidden className="text-sm leading-none">
          ↓
        </span>
      </button>
    </div>
  );
}
