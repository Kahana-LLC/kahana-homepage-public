import { useEffect, useState } from 'react';

const SECTIONS = [
  ['the-problem', 'The problem'],
  ['users', 'The users and their needs'],
  ['role', 'What we did'],
  ['concepts', 'Early concepts and design iterations'],
  ['decisions', 'Final UI and interaction decisions'],
  ['engineering', 'Collaboration with engineering'],
  ['results', 'Results and business impact'],
];

function TocList({ activeId, onNavigate }) {
  return (
    <ol className="m-0 list-decimal space-y-1.5 pl-5 text-sm leading-snug">
      {SECTIONS.map(([id, label]) => {
        const active = activeId === id;
        return (
          <li key={id} className={active ? 'text-[#3C584A]' : 'text-[#5C6B62]'}>
            <a
              href={`#${id}`}
              onClick={onNavigate}
              className={`no-underline hover:underline ${active ? 'font-semibold text-[#3C584A]' : 'text-[#3C584A]'}`}
            >
              {label}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

const RAIL_WIDTH = 208;
const RAIL_GAP = 28;

export default function CaseStudyToc() {
  const [activeId, setActiveId] = useState(SECTIONS[0][0]);
  const [railLeft, setRailLeft] = useState(null);

  useEffect(() => {
    const headingNodes = SECTIONS
      .map(([id]) => document.getElementById(id))
      .filter(Boolean);
    if (!headingNodes.length) return undefined;

    const onScroll = () => {
      const marker = document.getElementById('case-study-toc');
      const pastToc = marker ? marker.getBoundingClientRect().bottom < 96 : window.scrollY > 480;
      const column = document.querySelector('article.prose') || document.querySelector('main.max-w-4xl');
      const articleLeft = column ? column.getBoundingClientRect().left : 0;
      const left = articleLeft - RAIL_WIDTH - RAIL_GAP;
      setRailLeft(pastToc && left >= 12 ? left : null);

      const line = 120;
      let current = headingNodes[0].id;
      for (const node of headingNodes) {
        if (node.getBoundingClientRect().top <= line) current = node.id;
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <style>{'h2[id]{scroll-margin-top:6rem}'}</style>
      <nav id="case-study-toc" aria-label="Table of contents" className="not-prose my-8">
        <p className="m-0 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6622]">Table of contents</p>
        <TocList activeId={activeId} />
      </nav>
      {railLeft != null ? (
        <nav
          aria-label="Table of contents"
          className="not-prose fixed z-30"
          style={{ top: '6.5rem', left: railLeft, width: RAIL_WIDTH }}
        >
          <p className="m-0 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6622]">Table of contents</p>
          <TocList activeId={activeId} />
        </nav>
      ) : null}
    </>
  );
}
