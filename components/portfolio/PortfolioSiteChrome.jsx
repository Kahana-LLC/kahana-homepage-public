import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import KahanaIcon from '../KahanaIcon';

export const PORTFOLIO_NAV = [
  { id: 'home', label: 'Home', icon: 'zen' },
  { id: 'work', label: 'Work', icon: 'layers' },
  { id: 'writings', label: 'Writings', icon: 'pen' },
  { id: 'play', label: 'Play', icon: 'bolt' },
  { id: 'about', label: 'About', icon: 'feather' },
];

function CopyIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function ExternalIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 17L17 7M10 7h7v7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon({ open, className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      )}
    </svg>
  );
}

function PortfolioContactMenu({ portfolio, open, onClose, onCopyEmail, copied, rootRef }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const onPointer = (event) => {
      if (rootRef?.current && !rootRef.current.contains(event.target)) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointer);
    };
  }, [open, onClose, rootRef]);

  if (!open || !portfolio) return null;

  const rows = [
    portfolio.email
      ? {
          id: 'email',
          label: 'Email',
          value: portfolio.email,
          action: (
            <button
              type="button"
              onClick={onCopyEmail}
              className="portfolio-icon-btn rounded-md p-1.5 text-[#6B5C45] transition hover:bg-[#F7F3EA] hover:text-[#3B2F1A]"
              aria-label={copied ? 'Email copied' : 'Copy email'}
            >
              <CopyIcon />
            </button>
          ),
        }
      : null,
    portfolio.linkedin
      ? {
          id: 'linkedin',
          label: 'LinkedIn',
          value: portfolio.linkedin.label,
          action: (
            <a
              href={portfolio.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-1.5 text-[#6B5C45] transition hover:bg-[#F7F3EA] hover:text-[#3B2F1A]"
              aria-label="Open LinkedIn"
            >
              <ExternalIcon />
            </a>
          ),
        }
      : null,
    portfolio.resume
      ? {
          id: 'resume',
          label: 'Resume',
          value: portfolio.resume.label,
          action: (
            <a
              href={portfolio.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-1.5 text-[#6B5C45] transition hover:bg-[#F7F3EA] hover:text-[#3B2F1A]"
              aria-label="Open resume"
            >
              <ExternalIcon />
            </a>
          ),
        }
      : null,
  ].filter(Boolean);

  return (
    <div
      role="dialog"
      aria-label="Contact"
      className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(92vw,22rem)] rounded-2xl border border-[#E8DFC6] bg-white p-4 shadow-[0_18px_50px_rgba(59,47,26,0.16)]"
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-medium text-[#8A6622]">Contact</p>
        <button
          type="button"
          onClick={onClose}
          className="portfolio-icon-btn rounded-md px-1.5 py-0.5 text-sm text-[#6B5C45] transition hover:bg-[#F7F3EA] hover:text-[#3B2F1A]"
          aria-label="Close contact"
        >
          ×
        </button>
      </div>
      <ul className="space-y-3">
        {rows.map((row) => (
          <li key={row.id} className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-[#8A6622]">{row.label}</p>
              <p className="truncate text-sm font-semibold text-[#3B2F1A]">{row.value}</p>
            </div>
            {row.action}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Portfolio top bar. On the portfolio page, items scroll. On a case study, they link back.
 */
function navItemClass(isActive) {
  return `portfolio-chrome-btn inline-flex items-center gap-2 !rounded-none !border-0 !bg-transparent !px-0 !py-0 text-sm !font-medium transition ${
    isActive ? '!text-[#3B2F1A]' : '!text-[#6B5C45] hover:!text-[#3B2F1A]'
  }`;
}

function NavItemInner({ item, isActive, showLabel }) {
  return (
    <>
      <span className="flex h-6 w-6 items-center justify-center rounded-[5px] border border-[#3B2F1A] bg-white text-[#3B2F1A]">
        <KahanaIcon name={item.icon} className="h-3.5 w-3.5" />
      </span>
      {showLabel ? (
        <span className={isActive ? 'font-semibold' : 'font-medium'}>{item.label}</span>
      ) : null}
    </>
  );
}

export function PortfolioTopBar({
  activeId,
  onNavigate,
  portfolioBase = '/portfolio/adam-kershner',
  portfolio,
  copied = false,
  onCopyEmail,
}) {
  const [contactOpen, setContactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const contactRootRef = useRef(null);
  const menuRootRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onPointer = (event) => {
      if (menuRootRef.current && !menuRootRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointer);
    };
  }, [menuOpen]);

  const go = (id) => {
    setMenuOpen(false);
    if (onNavigate) onNavigate(id);
  };

  const menuItems = [
    ...PORTFOLIO_NAV,
    { id: 'contact', label: 'Contact', icon: 'mail' },
  ];

  return (
    <nav
      aria-label="Primary"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 border-b border-[#E8DFC6]/70 bg-[#F7F3EA]/88 backdrop-blur-md"
    >
      <div className="pointer-events-auto mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-5 lg:px-[84px]">
        <div className="relative sm:hidden" ref={menuRootRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="portfolio-menu-btn inline-flex h-9 w-9 items-center justify-center text-[#3B2F1A]"
          >
            <MenuIcon open={menuOpen} />
          </button>
          {menuOpen ? (
            <div
              role="menu"
              className="absolute left-0 top-[calc(100%+10px)] z-50 w-[min(78vw,16rem)] rounded-2xl border border-[#E8DFC6] bg-white p-2 shadow-[0_18px_50px_rgba(59,47,26,0.16)]"
            >
              {menuItems.map((item) => {
                const isActive = activeId === item.id;
                const className = `flex w-full items-center gap-2 rounded-xl px-2 py-2 text-sm ${
                  isActive ? 'bg-[#F7F3EA] text-[#3B2F1A]' : 'text-[#6B5C45]'
                }`;
                const inner = (
                  <>
                    <span className="flex h-6 w-6 items-center justify-center rounded-[5px] border border-[#3B2F1A] bg-white text-[#3B2F1A]">
                      {item.icon === 'mail' ? (
                        <MailIcon className="h-3.5 w-3.5" />
                      ) : (
                        <KahanaIcon name={item.icon} className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <span className={isActive ? 'font-semibold' : 'font-medium'}>{item.label}</span>
                  </>
                );
                if (onNavigate) {
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => go(item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`portfolio-menu-item ${className}`}
                    >
                      {inner}
                    </button>
                  );
                }
                return (
                  <Link
                    key={item.id}
                    role="menuitem"
                    href={`${portfolioBase}#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`portfolio-chrome-btn ${className}`}
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="hidden flex-wrap items-center gap-5 sm:flex">
          {PORTFOLIO_NAV.map((item) => {
            const isActive = activeId === item.id;
            const className = navItemClass(isActive);
            const inner = <NavItemInner item={item} isActive={isActive} showLabel />;
            if (onNavigate) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={className}
                >
                  {inner}
                </button>
              );
            }
            return (
              <Link
                key={item.id}
                href={`${portfolioBase}#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={className}
              >
                {inner}
              </Link>
            );
          })}
        </div>

        <div className="relative hidden sm:block" ref={contactRootRef}>
          <button
            type="button"
            onClick={() => setContactOpen((open) => !open)}
            aria-expanded={contactOpen}
            aria-haspopup="dialog"
            className="portfolio-chrome-btn inline-flex items-center gap-2 !rounded-none !border-0 !bg-transparent !px-0 !py-0 text-sm !font-medium !text-[#3B2F1A] transition hover:opacity-70"
          >
            <MailIcon className="h-4 w-4" />
            <span>Contact</span>
          </button>
          <PortfolioContactMenu
            portfolio={portfolio}
            open={contactOpen}
            onClose={() => setContactOpen(false)}
            onCopyEmail={onCopyEmail}
            copied={copied}
            rootRef={contactRootRef}
          />
        </div>
      </div>
    </nav>
  );
}

export function PortfolioContactFooter({ portfolio, copied = false, onCopyEmail }) {
  if (!portfolio) return null;
  const links = (portfolio.links || []).filter(
    (link) => link.label !== 'Kahana' && link.label !== 'Link tree',
  );
  return (
    <div className="mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 items-center">
      <div className="flex max-h-full min-h-0 w-full flex-col gap-6 overflow-y-auto rounded-3xl border border-[#E8DFC6] bg-white px-6 py-8 sm:flex-row sm:items-center sm:gap-8 sm:overflow-hidden sm:px-10">
        <div className="min-w-0 shrink-0 sm:min-w-0 sm:flex-1">
          <h2
            id="contact-heading"
            className="font-bricolage text-3xl font-semibold tracking-tight text-[#3B2F1A] sm:text-4xl"
          >
            Let’s cook up something with umami
            <span aria-hidden className="ml-1.5 inline-block align-[-0.05em]">🌶️</span>
          </h2>
          <p className="mt-3 max-w-xl text-base text-[#6B5C45]">
            Case studies, product questions, or a hello. Reach out anytime.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {portfolio.email ? (
              <button
                type="button"
                onClick={onCopyEmail}
                className="portfolio-cta portfolio-pill-cta inline-flex items-center gap-1 rounded-full bg-[#3B2F1A] px-2 py-1 text-xs font-semibold text-[#F7F3EA] transition hover:bg-[#5A4630] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
              >
                <MailIcon />
                <CopyIcon />
                {copied ? 'Copied' : `Copy ${portfolio.email}`}
              </button>
            ) : null}
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex rounded-full border border-[#E8DFC6] bg-[#F7F3EA] px-2 py-1 text-xs font-medium text-[#3B2F1A] transition hover:border-[#8A6622] sm:px-4 sm:py-2.5 sm:text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex min-h-0 w-full shrink-0 flex-col items-center gap-3 sm:w-auto sm:flex-1 sm:flex-row sm:items-end sm:justify-end">
          {portfolio.portrait?.src ? (
            <img
              src={portfolio.portrait.src}
              alt={portfolio.portrait.alt || portfolio.name || ''}
              className="h-32 w-24 shrink-0 rounded-3xl object-cover object-[center_18%] sm:h-[min(13rem,calc(100dvh-var(--portfolio-nav-h,4.75rem)-19rem))] sm:w-auto sm:max-w-[10.5rem]"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
