import React from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsAppUrl } from '../utils/whatsapp';
import { useIsOpen } from '../utils/hours';
import { Train } from './Train';
import { externalLink } from './ui';

interface SentPanelProps {
  message: string;
  text: string;
  children: React.ReactNode;
}

/** Shown after WhatsApp opens. We cannot know whether Send was pressed, so it never says "booked". */
export const SentPanel: React.FC<SentPanelProps> = ({ message, text, children }) => {
  const open = useIsOpen();
  return (
    <div role="status" className="py-4 text-center">
      <div className="rail relative mb-6 h-10 overflow-hidden" aria-hidden="true">
        <div className="train-arrive absolute bottom-0 left-1/2 -ml-[60px] w-[120px]">
          <Train className="block w-full" />
        </div>
      </div>
      <h3 className="text-2xl">One last step: press Send</h3>
      <p className="mx-auto mt-2 max-w-sm text-muted">{text}</p>
      {!open && <p className="mt-2 font-semibold">We are closed now and will reply after 11:00 AM.</p>}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href={whatsAppUrl(message)} {...externalLink} className="btn-leaf">
          <MessageCircle className="h-5 w-5" /> Open WhatsApp again
        </a>
        {children}
      </div>
    </div>
  );
};
