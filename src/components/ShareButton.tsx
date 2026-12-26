import React from 'react';
import { Share2 } from 'lucide-react';

/** Phone share sheet where available, otherwise a WhatsApp share. */
export const ShareButton: React.FC<{ text: string; label: string }> = ({ text, label }) => {
  const share = async () => {
    const url = window.location.href;
    if (!navigator.share) {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, '_blank', 'noopener,noreferrer');
      return;
    }
    try {
      await navigator.share({ text, url });
    } catch {
      // The visitor closed the share sheet
    }
  };
  return (
    <button type="button" onClick={share} className="btn-outline max-sm:px-3">
      <Share2 className="h-5 w-5" /> {label}
    </button>
  );
};
