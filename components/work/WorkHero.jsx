import Image from 'next/image';
import { resolveDemo } from './demoRegistry';

export default function WorkHero({ work }) {
  if (work.heroDemo) {
    const Demo = resolveDemo(work.heroDemo);
    if (Demo) {
      return (
        <div className="overflow-hidden rounded-3xl border border-[#E8DFC6] bg-white">
          <Demo compact />
        </div>
      );
    }
  }

  if (work.heroImage) {
    return (
      <div className="overflow-hidden rounded-3xl border border-[#E8DFC6] bg-white">
        <div className="relative aspect-[16/9] max-h-[30vh] w-full bg-[#EFE8D8] sm:aspect-[21/9]">
          <Image
            src={work.heroImage}
            alt={work.heroImageAlt || ''}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
        {work.heroCaption ? (
          <p className="px-4 py-3 text-sm text-[#6B5C45] sm:px-5">{work.heroCaption}</p>
        ) : null}
      </div>
    );
  }

  return null;
}
