import React, { useEffect, useRef } from 'react';
import { Star, X } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';
import { useIsOpen } from '../utils/hours';

export const telHref = `tel:${BRAND_INFO.contact.phone.replace(/[^0-9+]/g, '')}`;

export const externalLink = { target: '_blank', rel: 'noopener noreferrer' } as const;

export const TrackLine: React.FC = () => <div className="track no-print" aria-hidden="true" />;

export const OpenStatus: React.FC<{ className?: string }> = ({ className = '' }) => {
  const open = useIsOpen();
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-semibold ${className}`}>
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        {open && <span className="absolute inset-0 animate-ping rounded-full bg-green-500 [animation-iteration-count:3]" />}
        <span className={`relative h-2.5 w-2.5 rounded-full ${open ? 'bg-green-500' : 'bg-red-500'}`} />
      </span>
      {open ? 'Open now · till 10:45 PM' : 'Closed now · opens 11:00 AM'}
    </span>
  );
};

export const Rating: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${className}`}>
    <Star className="h-4 w-4 fill-mustard text-mustard" aria-hidden="true" />
    {BRAND_INFO.rating.score} on Google ({BRAND_INFO.rating.reviewCount} reviews)
  </span>
);

/** The green-dot-in-a-square mark used on Indian menus. */
export const VegMark: React.FC = () => (
  <span
    role="img"
    aria-label="Vegetarian"
    className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-2 border-green-600 bg-white"
  >
    <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
  </span>
);

export const SectionHeading: React.FC<{ title: string; text?: string; children?: React.ReactNode }> = ({
  title,
  text,
  children,
}) => (
  <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-4">
    <div className="max-w-2xl">
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      {text && <p className="mt-2 text-muted">{text}</p>}
    </div>
    {children}
  </div>
);

interface DialogProps {
  label: string;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
}

/** Bottom sheet on phones, centred dialog on larger screens.
 * Native modal dialog: the browser handles focus trapping, Escape and restoring focus. */
export const Dialog: React.FC<DialogProps> = ({ label, onClose, className = 'sm:max-w-xl', children }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={`mx-auto mb-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-3xl bg-canvas p-0 pb-[env(safe-area-inset-bottom)] sm:my-auto sm:rounded-3xl text-ink shadow-2xl backdrop:bg-black/70 ${className}`}
    >
      <div className="relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink shadow"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </dialog>
  );
};
