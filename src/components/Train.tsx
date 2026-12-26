import React, { useEffect, useRef } from 'react';

/** Small train in the colours of the restaurant's logo. */
export const Train: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 60 18" className={className} aria-hidden="true">
    <path d="M14 11h32" stroke="#6B574B" strokeWidth="2" />
    <rect x="1" y="4" width="14" height="9" rx="2" fill="#F08A24" />
    <rect x="18" y="4" width="14" height="9" rx="2" fill="#7B3FA0" />
    <path d="M35 13V3h9v3h5V2h4v4h2a3 3 0 0 1 3 3v4z" fill="#D6336C" />
    <path d="M4 6.5h3v3H4zM9 6.5h3v3H9zM21 6.5h3v3h-3zM26 6.5h3v3h-3zM37 5h4v4h-4z" fill="#FFF3D6" />
    <g fill="#2B1B14" stroke="#E8A838" strokeWidth="1">
      {[4.5, 11.5, 21.5, 28.5, 39, 46, 53].map((x) => (
        <circle key={x} cx={x} cy="14.5" r="2.5" />
      ))}
    </g>
  </svg>
);

const TRAIN_WIDTH = 54;

/** Reading progress: the train travels across the header as the page scrolls. */
export const ScrollTrain: React.FC = () => {
  const strip = useRef<HTMLDivElement>(null);
  const train = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!strip.current || !train.current) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      train.current.style.transform = `translateX(${progress * (strip.current.clientWidth - TRAIN_WIDTH)}px)`;
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div ref={strip} className="rail relative h-4 overflow-hidden" aria-hidden="true">
      <div ref={train} className="absolute bottom-0 left-0" style={{ width: TRAIN_WIDTH }}>
        <Train className="block w-full" />
      </div>
    </div>
  );
};
