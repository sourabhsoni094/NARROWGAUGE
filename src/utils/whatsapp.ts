import { BRAND_INFO } from '../data/brandData';

/** wa.me links only accept digits: country code + number, no "+" or spaces. */
export const whatsAppUrl = (message: string): string =>
  `https://wa.me/${BRAND_INFO.contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

export const openWhatsApp = (message: string): void => {
  window.open(whatsAppUrl(message), '_blank', 'noopener,noreferrer');
};

/** Builds "Label: value" lines under an intro, skipping anything left blank. */
export const composeMessage = (intro: string, details: [label: string, value: string][]): string =>
  [
    intro,
    ...details
      .filter(([, value]) => value.trim() !== '')
      .map(([label, value]) => `${label}: ${value.trim()}`),
  ].join('\n');

/** Today (plus some days) in the visitor's own timezone as YYYY-MM-DD, for <input type="date">. */
export const todayISO = (daysAhead = 0): string => {
  const now = new Date();
  now.setDate(now.getDate() + daysAhead);
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
};

/** "2026-12-30" -> "Wed, 30 Dec 2026"; blank stays blank. */
export const formatDate = (isoDate: string): string =>
  isoDate
    ? new Date(`${isoDate}T00:00`).toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '';
