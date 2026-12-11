import { useEffect, useState } from 'react';
import {
  FaCommentSms,
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaRedditAlien,
  FaTelegram,
  FaWhatsapp,
  FaXTwitter,
} from 'react-icons/fa6';
import { CheckIcon, LinkIcon, XMarkIcon } from '@heroicons/react/24/outline';

function encode(value) {
  return encodeURIComponent(value || '');
}

function channelsFor({ url, title, description }) {
  const mailBody = [description, url].filter(Boolean).join('\n\n');
  return [
    { id: 'email', label: 'Email', Icon: FaEnvelope, href: `mailto:?subject=${encode(title)}&body=${encode(mailBody)}` },
    { id: 'sms', label: 'SMS', Icon: FaCommentSms, href: `sms:?&body=${encode(url)}` },
    { id: 'whatsapp', label: 'WhatsApp', Icon: FaWhatsapp, href: `https://wa.me/?text=${encode(url)}` },
    { id: 'x', label: 'X', Icon: FaXTwitter, href: `https://twitter.com/intent/tweet?text=${encode(title)}&url=${encode(url)}` },
    { id: 'linkedin', label: 'LinkedIn', Icon: FaLinkedinIn, href: `https://www.linkedin.com/feed/?shareActive=true&text=${encode(url)}` },
    { id: 'facebook', label: 'Facebook', Icon: FaFacebookF, href: `https://www.facebook.com/sharer/sharer.php?u=${encode(url)}` },
    { id: 'reddit', label: 'Reddit', Icon: FaRedditAlien, href: `https://www.reddit.com/submit?url=${encode(url)}&title=${encode(title)}` },
    { id: 'telegram', label: 'Telegram', Icon: FaTelegram, href: `https://t.me/share/url?url=${encode(url)}` },
  ];
}

export default function CaseShareModal({ open, onClose, title, description }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    setUrl(window.location.href);
    setCopied(false);
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url || window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#1A1814]/45 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-share-title"
        className="w-full max-w-md rounded-2xl border border-[#E8DFC6] bg-[#F7F3EA] p-5 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="case-share-title" className="font-bricolage text-lg font-semibold text-[#1A1814]">
              Share
            </h2>
            {title ? <p className="mt-1 text-sm font-semibold text-[#3B2F1A]">{title}</p> : null}
            {description ? <p className="mt-1 text-sm text-[#6B5C45]">{description}</p> : null}
          </div>
          <button type="button" className="portfolio-icon-btn" aria-label="Close share" onClick={onClose}>
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        <button
          type="button"
          className="portfolio-share-btn mt-4 flex w-full items-center gap-3 px-3 py-3 text-left"
          onClick={copy}
        >
          {copied ? <CheckIcon className="h-5 w-5 shrink-0" /> : <LinkIcon className="h-5 w-5 shrink-0" />}
          <span className="min-w-0">
            <span className="block text-sm font-semibold">{copied ? 'Link copied' : 'Copy link'}</span>
            <span className="mt-0.5 block truncate text-xs font-normal text-[#6B5C45]">{url}</span>
          </span>
        </button>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {channelsFor({ url, title, description }).map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              target={channel.id === 'email' || channel.id === 'sms' ? undefined : '_blank'}
              rel={channel.id === 'email' || channel.id === 'sms' ? undefined : 'noopener noreferrer'}
              className="portfolio-share-btn flex flex-col items-center gap-1.5 px-1 py-3 text-xs font-semibold"
            >
              <channel.Icon className="h-4 w-4" aria-hidden="true" />
              {channel.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
