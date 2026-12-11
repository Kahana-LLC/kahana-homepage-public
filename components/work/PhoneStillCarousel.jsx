import { useRef, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { PrototypeDrawer, withChat, withoutChat } from './DemoStage';

export function PeekStrip({ label, children }) {
  const scroller = useRef(null);
  const move = (direction) => {
    const el = scroller.current;
    if (!el) return;
    const slide = el.querySelector('[data-slide]');
    const width = slide ? slide.getBoundingClientRect().width + 12 : el.clientWidth;
    el.scrollBy({ left: direction * width, behavior: 'smooth' });
  };

  return (
    <div>
      <div
        ref={scroller}
        className="flex snap-x snap-mandatory touch-pan-y gap-3 overflow-x-auto overflow-y-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label={label}
      >
        {children}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => move(-1)}
          className="portfolio-ghost-btn inline-flex h-10 w-10 items-center justify-center rounded-full"
        >
          <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => move(1)}
          className="portfolio-ghost-btn inline-flex h-10 w-10 items-center justify-center rounded-full"
        >
          <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function PhoneStillCarousel({ slides = [] }) {
  const [open, setOpen] = useState(null);
  const pages = slides.filter((slide) => slide?.src);
  if (!pages.length) return null;

  return (
    <div className="sm:hidden">
      <PeekStrip label="Product pages">
        {pages.map((slide) => (
          <article key={`${slide.src}-${slide.title}`} data-slide className="w-[88%] shrink-0 snap-start">
            <div className="rounded-2xl bg-[#EFE8D8] p-3">
              <div className="relative mx-auto h-[26rem] w-full max-w-[16rem] overflow-hidden rounded-[1.25rem] border border-white bg-white">
                <iframe
                  title={slide.title}
                  src={withoutChat(slide.src)}
                  tabIndex={-1}
                  className="pointer-events-none h-[1400px] w-full border-0 bg-[#F7F3EA]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#F7F3EA]/55">
                  <button
                    type="button"
                    className="portfolio-cta portfolio-pill-cta text-xs"
                    onClick={() => setOpen(slide)}
                  >
                    Try it
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-3 px-1">
              <p className="font-bricolage text-sm font-semibold text-[#1A1814]">{slide.title}</p>
              {slide.blurb ? (
                <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#6B5C45]">{slide.blurb}</p>
              ) : null}
            </div>
          </article>
        ))}
      </PeekStrip>
      <PrototypeDrawer
        open={Boolean(open)}
        title={open?.title}
        src={open ? withChat(open.src) : ''}
        onClose={() => setOpen(null)}
      />
    </div>
  );
}
