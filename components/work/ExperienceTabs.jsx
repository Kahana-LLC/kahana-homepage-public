import { useEffect, useState } from 'react';
import Image from 'next/image';
import KahanaIcon from '../KahanaIcon';
import DemoStage, { withoutChat } from './DemoStage';
import PhoneStillCarousel from './PhoneStillCarousel';
import { demoSupportsCompact, resolveDemo } from './demoRegistry';

function useMinWidth(px) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const query = window.matchMedia(`(min-width: ${px}px)`);
    const sync = () => setMatches(query.matches);
    sync();
    query.addEventListener?.('change', sync);
    return () => query.removeEventListener?.('change', sync);
  }, [px]);
  return matches;
}

function ExperienceFrame({ experience, keepChat }) {
  if (experience?.frame?.src) {
    return (
      <DemoStage
        title={experience.frame.title || experience.label}
        src={keepChat ? experience.frame.src : withoutChat(experience.frame.src)}
        className="h-full w-full"
      />
    );
  }

  const Demo = experience?.demo ? resolveDemo(experience.demo) : null;
  if (Demo) {
    return demoSupportsCompact(experience.demo) ? <Demo compact hideCaption /> : <Demo hideCaption />;
  }

  if (experience?.image) {
    return (
      <div className="relative h-full w-full bg-[#EFE8D8]">
        <Image
          src={experience.image}
          alt=""
          fill
          className="object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
      </div>
    );
  }

  return null;
}

export default function ExperienceTabs({ experiences = [] }) {
  const [activeId, setActiveId] = useState(experiences[0]?.id || '');
  const desktop = useMinWidth(1024);
  const active = experiences.find((item) => item.id === activeId) || experiences[0];
  if (!experiences.length || !active) return null;

  const stills = experiences
    .filter((item) => item.frame?.src)
    .map((item) => ({
      title: item.label,
      blurb: item.blurb,
      src: item.frame.src,
    }));

  return (
    <>
      <PhoneStillCarousel slides={stills} />
      <div className="hidden items-start gap-6 sm:grid lg:grid-cols-[minmax(15rem,22rem)_minmax(0,1fr)] lg:gap-8">
      <div className="flex flex-col" role="tablist" aria-label="Key experiences">
        {experiences.map((item) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-current={selected ? 'true' : undefined}
              onClick={() => setActiveId(item.id)}
              className="portfolio-toc-btn"
            >
              <span className="flex items-center gap-2">
                {item.icon ? <KahanaIcon name={item.icon} className="h-4 w-4 shrink-0" /> : null}
                <span className="text-sm">{item.label}</span>
              </span>
              {item.blurb ? (
                <span className="mt-1 block text-sm font-normal leading-snug text-[#6B5C45]">
                  {item.blurb}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      <div className="experience-stage mx-auto h-[70dvh] w-full max-w-[22rem] overflow-hidden rounded-3xl border border-[#E8DFC6] bg-white sm:mx-0 sm:h-[32rem] sm:max-w-none lg:h-[36rem]">
        <ExperienceFrame experience={active} keepChat={desktop} />
      </div>
    </div>
    </>
  );
}
