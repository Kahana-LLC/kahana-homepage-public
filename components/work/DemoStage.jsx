import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { XMarkIcon } from '@heroicons/react/24/outline';

export function withoutChat(src) {
  if (!src) return src;
  try {
    const url = new URL(src, 'http://local');
    url.searchParams.delete('chat');
    const search = url.searchParams.toString();
    return `${url.pathname}${search ? `?${search}` : ''}${url.hash}`;
  } catch {
    return src.replace(/&chat=1/g, '');
  }
}

export function PrototypeDrawer({ open, title, src, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const previousBody = document.body.style.overflow;
    const previousHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousBody;
      document.documentElement.style.overflow = previousHtml;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-end bg-[#1A1814]/45"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Try it'}
        className="flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-[#F7F3EA] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E8DFC6] px-4 py-3">
          <p className="min-w-0 truncate font-bricolage text-sm font-semibold text-[#3B2F1A]">
            {title || 'Try it'}
          </p>
          <button type="button" className="portfolio-icon-btn" aria-label="Close" onClick={onClose}>
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>
        <iframe title={title} src={src} className="min-h-0 w-full flex-1 border-0 bg-[#F7F3EA]" />
      </div>
    </div>,
    document.body
  );
}

function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 639px)');
    const sync = () => setPhone(query.matches);
    sync();
    query.addEventListener?.('change', sync);
    return () => query.removeEventListener?.('change', sync);
  }, []);
  return phone;
}

export default function DemoStage({ title, src, className = '' }) {
  const phone = usePhone();
  const [live, setLive] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    if (phone) return undefined;
    setDrawer(false);
    return undefined;
  }, [phone]);

  return (
    <div className={`flex h-full min-h-0 flex-col ${className}`}>
      <div className="relative min-h-0 flex-1">
        <iframe
          title={title}
          src={src}
          tabIndex={live ? 0 : -1}
          className="h-full w-full border-0 bg-[#F7F3EA]"
          style={{ pointerEvents: live ? 'auto' : 'none' }}
        />
        {live ? (
          <button
            type="button"
            className="portfolio-cta absolute right-3 top-3 text-xs"
            onClick={() => setLive(false)}
          >
            Done
          </button>
        ) : null}
      </div>
      {live ? null : (
        <div className="flex shrink-0 justify-center border-t border-[#E8DFC6] bg-[#F7F3EA] py-2">
          <button
            type="button"
            className="portfolio-cta text-sm"
            onClick={() => (phone ? setDrawer(true) : setLive(true))}
          >
            Try it
          </button>
        </div>
      )}
      <PrototypeDrawer open={drawer} title={title} src={src} onClose={() => setDrawer(false)} />
    </div>
  );
}
