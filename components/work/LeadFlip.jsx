import { useState } from 'react';

export default function LeadFlip({ front, back }) {
  const [pinned, setPinned] = useState(false);
  if (!front?.src) return null;

  const showBack = Boolean(back?.src);

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E8DFC6] lg:w-[min(42%,26rem)] lg:self-stretch [perspective:1200px]">
      <div
        className={`relative h-80 w-full lg:h-full ${showBack ? 'cursor-pointer' : ''}`}
        style={{ minHeight: '20rem' }}
        onClick={showBack ? () => setPinned((value) => !value) : undefined}
        onKeyDown={
          showBack
            ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setPinned((value) => !value);
                }
              }
            : undefined
        }
        role={showBack ? 'button' : undefined}
        tabIndex={showBack ? 0 : undefined}
        aria-pressed={showBack ? pinned : undefined}
        aria-label={showBack ? (pinned ? 'Show the drawing' : 'Show Adam writing') : undefined}
      >
        <div
          className={`lead-flip-inner h-full w-full ${pinned ? 'is-flipped' : ''} ${showBack ? 'lead-flip-hover' : ''}`}
        >
          <img
            src={front.src}
            alt={front.alt || ''}
            className="lead-flip-face h-full w-full object-cover object-center"
          />
          {showBack ? (
            <img
              src={back.src}
              alt=""
              className="lead-flip-face lead-flip-back h-full w-full object-cover object-[center_42%]"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
