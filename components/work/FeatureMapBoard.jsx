import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { XMarkIcon } from '@heroicons/react/24/outline';
import KahanaIcon from '../KahanaIcon';

const NOTE_COLORS = ['#F8E7A0', '#F6D5C4', '#E5EFD4', '#F3E2C0'];

function PostIt({ text, index }) {
  return (
    <div
      className="rounded-sm px-3 py-2.5 text-sm leading-snug text-[#1A1814] shadow-[2px_3px_0_rgba(59,47,26,0.08)]"
      style={{ backgroundColor: NOTE_COLORS[index % NOTE_COLORS.length] }}
    >
      {text}
    </div>
  );
}

function NoteBoard({ columns }) {
  let noteOffset = 0;
  return (
    <div className="flex w-max items-start gap-5 p-6">
      {columns.map((column) => {
        const start = noteOffset;
        noteOffset += column.chips.length;
        return (
          <div key={column.title} className="flex w-52 shrink-0 flex-col gap-3">
            <p className="rounded-md bg-[#F8E7A0] px-3 py-2 text-center text-xs font-semibold uppercase tracking-[0.12em] text-[#3B2F1A]">
              {column.title}
            </p>
            {column.chips.map((chip, index) => (
              <PostIt key={`${column.title}-${index}`} text={chip} index={start + index} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function useFitScale() {
  const frame = useRef(null);
  const board = useRef(null);
  const [fit, setFit] = useState({ scale: 0, x: 0, y: 0 });

  useEffect(() => {
    const frameEl = frame.current;
    const boardEl = board.current;
    if (!frameEl || !boardEl) return undefined;
    const measure = () => {
      const boardW = boardEl.offsetWidth;
      const boardH = boardEl.offsetHeight;
      const availableW = frameEl.clientWidth;
      const availableH = frameEl.clientHeight;
      if (!boardW || !boardH || !availableW || !availableH) return;
      const scale = Math.min(1, availableW / boardW, availableH / boardH);
      setFit({
        scale,
        x: Math.max(0, (availableW - boardW * scale) / 2),
        y: Math.max(0, (availableH - boardH * scale) / 2),
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frameEl);
    observer.observe(boardEl);
    return () => observer.disconnect();
  }, []);

  return { frame, board, fit };
}

function FittedBoard({ columns }) {
  const { frame, board, fit } = useFitScale();
  return (
    <div ref={frame} className="relative h-[22rem] overflow-hidden rounded-3xl bg-[#EFE8D8] sm:h-[28rem] lg:h-[32rem]">
      <div
        ref={board}
        className="absolute left-0 top-0 origin-top-left"
        style={{
          transform: `translate(${fit.x}px, ${fit.y}px) scale(${fit.scale || 1})`,
          visibility: fit.scale ? 'visible' : 'hidden',
        }}
      >
        <NoteBoard columns={columns} />
      </div>
    </div>
  );
}

function MapLightbox({ open, columns, onClose }) {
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
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1A1814]/45 p-3 sm:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Feature map"
        className="relative flex h-[min(92dvh,900px)] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-[#EFE8D8] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="portfolio-icon-btn absolute right-3 top-3 z-10 bg-[#EFE8D8]"
          aria-label="Close"
          onClick={onClose}
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
        <div className="min-h-0 flex-1 overflow-auto">
          <NoteBoard columns={columns} />
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function FeatureMapBoard({ intro, columns = [] }) {
  const [open, setOpen] = useState(false);
  if (!columns.length) return null;

  return (
    <div className={intro ? 'grid items-start gap-6 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)] lg:gap-10' : ''}>
      {intro ? (
        <p className="max-w-2xl text-base leading-relaxed text-[#3B2F1A]">{intro}</p>
      ) : null}
      <div className="relative min-w-0">
        <FittedBoard columns={columns} />
        <button
          type="button"
          aria-label="Expand feature map"
          onClick={() => setOpen(true)}
          className="portfolio-ghost-btn absolute bottom-4 left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F3EA]"
        >
          <KahanaIcon name="maximize" className="h-5 w-5" />
        </button>
        <MapLightbox open={open} columns={columns} onClose={() => setOpen(false)} />
      </div>
    </div>
  );
}
