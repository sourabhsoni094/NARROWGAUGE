import { useEffect, useState } from 'react';
import { BRAND_INFO } from '../data/brandData';

/** Open right now in Sheopur, whatever timezone the visitor is in. */
export const isOpenAt = (date: Date): boolean => {
  const time = date.toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
  });
  return time >= BRAND_INFO.hours.open && time < BRAND_INFO.hours.close;
};

export const useIsOpen = (): boolean => {
  const [open, setOpen] = useState(() => isOpenAt(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setOpen(isOpenAt(new Date())), 30_000);
    return () => clearInterval(timer);
  }, []);
  return open;
};
