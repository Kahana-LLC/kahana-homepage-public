import { useEffect, useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { ADAM_CALENDLY, ADAM_EMAIL, ADAM_PROFILE, PORTFOLIO_STARTED, PORTFOLIO_STARTED_SHORT } from './portfolioHuman';

function NoteCard({ label, title, onClose, children }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="pointer-events-auto fixed inset-x-0 bottom-0 top-[4.25rem] z-[60]" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="absolute right-3 top-3 w-[min(92vw,22rem)] rounded-2xl border border-[#E8DFC6] bg-[#FBF8F1] p-4 shadow-2xl sm:right-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-2 flex items-start justify-between gap-3">
          <p className="font-bricolage text-base font-semibold text-[#3B2F1A]">{title}</p>
          <button type="button" className="portfolio-icon-btn" aria-label="Close" onClick={onClose}>
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function PortfolioInfoPanel({ open, onClose }) {
  if (!open) return null;
  return (
    <NoteCard label="About this portfolio" title="Info" onClose={onClose}>
      <div className="space-y-3 text-sm leading-relaxed text-[#3B2F1A]">
        <p>This is Adam Kershner’s portfolio of past and current projects, and what he learned from them.</p>
        <p>It started {PORTFOLIO_STARTED}.</p>
        <p>
          It is in progress. It changes as he learns, finishes work, and picks up new work. It may look different
          tomorrow than it does today.
        </p>
        <p>
          To follow the work and get notifications,{' '}
          <a className="portfolio-text-link" href={ADAM_PROFILE} target="_blank" rel="noopener noreferrer">
            follow Adam on Kahana
          </a>
          .
        </p>
      </div>
    </NoteCard>
  );
}

export function PortfolioBugPanel({ open, onClose }) {
  const [message, setMessage] = useState('');
  const [state, setState] = useState('form');

  useEffect(() => {
    if (!open) {
      setMessage('');
      setState('form');
    }
  }, [open]);

  if (!open) return null;

  const submit = async (event) => {
    event.preventDefault();
    const next = message.trim();
    if (next.length < 4) return;
    setState('saving');
    try {
      const response = await fetch('/api/portfolio-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: next }),
      });
      setState(response.ok ? 'saved' : 'error');
    } catch {
      setState('error');
    }
  };

  return (
    <NoteCard label="Report a bug" title="Report a bug" onClose={onClose}>
      <p className="text-sm leading-relaxed text-[#3B2F1A]">
        This portfolio went up on {PORTFOLIO_STARTED_SHORT}. If you notice a glitch, or you have feedback, log it
        here. It is much appreciated.
      </p>
      {state === 'saved' ? (
        <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#3B2F1A]">
          <p>Logged on this server. Thank you.</p>
          <p>
            If you want Adam to see it for sure, email{' '}
            <a className="portfolio-text-link" href={`mailto:${ADAM_EMAIL}`}>
              {ADAM_EMAIL}
            </a>{' '}
            or{' '}
            <a className="portfolio-text-link" href={ADAM_CALENDLY} target="_blank" rel="noopener noreferrer">
              set up time 🍵
            </a>
            .
          </p>
        </div>
      ) : (
        <form className="mt-3" onSubmit={submit}>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={4}
            required
            minLength={4}
            maxLength={2000}
            placeholder="What glitched?"
            aria-label="What glitched?"
            className="w-full resize-none rounded-xl border border-[#E8DFC6] bg-white px-3 py-2 text-sm text-[#3B2F1A] outline-none"
          />
          <button type="submit" className="portfolio-cta mt-2 text-sm" disabled={state === 'saving'}>
            {state === 'saving' ? 'Logging…' : 'Log it'}
          </button>
          {state === 'error' ? (
            <p className="mt-2 text-sm text-[#8A6622]">
              That did not save. Email {ADAM_EMAIL} and it will still reach him.
            </p>
          ) : null}
        </form>
      )}
    </NoteCard>
  );
}
