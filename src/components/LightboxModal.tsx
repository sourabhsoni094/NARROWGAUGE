import React, { useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/brandData';
import { GalleryItem } from '../types';
import { Dialog } from './ui';

export const LightboxModal: React.FC<{ item: GalleryItem; onClose: () => void }> = ({ item, onClose }) => {
  const start = GALLERY_ITEMS.indexOf(item);
  const [index, setIndex] = useState(start);
  const scroller = useRef<HTMLUListElement>(null);

  const goTo = (target: number, behavior: ScrollBehavior = 'smooth') =>
    scroller.current?.scrollTo({ left: target * scroller.current.clientWidth, behavior });

  useLayoutEffect(() => {
    // Wait a frame so the dialog is open and has a width
    const frame = requestAnimationFrame(() => goTo(start, 'instant'));
    return () => cancelAnimationFrame(frame);
  }, [start]);

  const current = GALLERY_ITEMS[index] ?? item;

  return (
    <Dialog label="Photos" onClose={onClose} className="sm:max-w-3xl">
      <ul
        ref={scroller}
        tabIndex={0}
        aria-label="Photos, swipe to see more"
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto bg-sunk"
      >
        {GALLERY_ITEMS.map((photo) => (
          <li key={photo.id} className="h-[60svh] w-full shrink-0 snap-center">
            <img src={photo.imageUrl} alt={photo.title} className="h-full w-full object-cover" />
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-3 p-5">
        <div aria-live="polite">
          <h2 className="text-2xl leading-tight">{current.title}</h2>
          <p className="text-muted">
            {current.experienceTag} · {index + 1} of {GALLERY_ITEMS.length}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous photo"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-sunk transition active:scale-90 disabled:opacity-40"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === GALLERY_ITEMS.length - 1}
            aria-label="Next photo"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-sunk transition active:scale-90 disabled:opacity-40"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </Dialog>
  );
};
