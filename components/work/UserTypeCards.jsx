import { SiTiktok, SiYoutube } from 'react-icons/si';
import KahanaIcon from '../KahanaIcon';
import useReveal from './useReveal';
import { PeekStrip } from './PhoneStillCarousel';

const SOCIAL_ICONS = {
  tiktok: SiTiktok,
  youtube: SiYoutube,
};

const ICON_ALIAS = {
  seed: 'bonsai',
  chart: 'wave-graph',
  book: 'document',
  people: 'people-circle',
  lock: 'lock',
  compass: 'seo',
};

function iconName(name) {
  if (!name) return '';
  return ICON_ALIAS[name] || name;
}

function bulletParts(bullet) {
  if (typeof bullet === 'string') return { text: bullet, icon: '' };
  return { text: bullet.text, icon: iconName(bullet.icon) };
}

function SocialLink({ person, social }) {
  const Icon = SOCIAL_ICONS[social.platform];
  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      className="portfolio-text-link mt-1 inline-flex items-center gap-1.5 text-xs text-[#6B5C45]"
      aria-label={`${person} on ${social.platform}, ${social.handle}`}
    >
      {Icon ? <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
      <span>{social.handle}</span>
    </a>
  );
}

function PersonaCard({ type, index, shown }) {
  const titleIcon = iconName(type.icon);
  return (
    <article
      className="work-rise overflow-hidden rounded-2xl border border-[#E8DFC6] bg-white"
      style={{ animationDelay: shown ? `${index * 140}ms` : undefined }}
      data-shown={shown ? 'true' : 'false'}
    >
      <div className="flex items-center gap-3 bg-[#EFE8D8] px-5 py-3">
        {type.portrait?.src ? (
          <img
            src={type.portrait.src}
            alt={type.portrait.alt || ''}
            className="h-12 w-12 shrink-0 rounded-full object-cover"
          />
        ) : null}
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B5C45]">
            {type.eyebrow}
          </p>
          {type.person ? (
            <p className="truncate text-sm font-semibold text-[#1A1814]">{type.person}</p>
          ) : null}
          {type.role ? (
            <p className="truncate text-xs text-[#6B5C45]">{type.role}</p>
          ) : null}
          {type.social?.href ? <SocialLink person={type.person} social={type.social} /> : null}
        </div>
      </div>
      <div className="px-5 py-5">
        <div className="flex items-center gap-3">
          {titleIcon ? (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE8D8] text-[#3B2F1A]">
              <KahanaIcon name={titleIcon} className="h-5 w-5" />
            </span>
          ) : null}
          <h3 className="font-bricolage text-xl font-semibold text-[#1A1814]">{type.title}</h3>
        </div>
        <ul className="mt-4 divide-y divide-[#EFE8D8] border-t border-[#EFE8D8]">
          {type.bullets.map((bullet) => {
            const { text, icon } = bulletParts(bullet);
            return (
              <li key={text} className="flex items-center gap-3 py-2.5 text-sm leading-relaxed text-[#3B2F1A]">
                {icon ? (
                  <KahanaIcon name={icon} className="h-4 w-4 shrink-0 text-[#6B5C45]" />
                ) : null}
                <span>{text}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}

export default function UserTypeCards({ intro, types = [] }) {
  const [ref, shown] = useReveal(0.2);
  return (
    <div ref={ref}>
      {intro ? (
        <p className="mb-6 max-w-2xl text-base leading-relaxed text-[#3B2F1A]">{intro}</p>
      ) : null}
      <div className="sm:hidden">
        <PeekStrip label="Who I designed for">
          {types.map((type, index) => (
            <div key={type.key} data-slide className="w-[88%] shrink-0 snap-start">
              <PersonaCard type={type} index={index} shown={shown} />
            </div>
          ))}
        </PeekStrip>
      </div>
      <div className="hidden gap-4 sm:grid sm:grid-cols-2">
        {types.map((type, index) => (
          <PersonaCard key={type.key} type={type} index={index} shown={shown} />
        ))}
      </div>
    </div>
  );
}
