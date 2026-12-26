import React from 'react';
import { MapPin, MessageCircle, Phone, UtensilsCrossed } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';
import { hrefFor } from '../utils/routes';
import { whatsAppUrl } from '../utils/whatsapp';
import { externalLink, telHref } from './ui';

const item = 'flex min-h-[60px] flex-col items-center justify-center gap-1 text-sm font-semibold transition active:scale-90 active:bg-sunk';

export const MobileActionBar: React.FC = () => (
  <nav
    aria-label="Quick actions"
    className="app-actions fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
  >
    <a href={hrefFor('restaurant')} className={item}>
      <UtensilsCrossed className="h-5 w-5 text-brand-text" aria-hidden="true" /> Menu
    </a>
    <a href={telHref} className={item}>
      <Phone className="h-5 w-5 text-brand-text" aria-hidden="true" /> Call
    </a>
    <a href={whatsAppUrl('Hello Narrow Gauge team!')} {...externalLink} className={item}>
      <MessageCircle className="h-5 w-5 text-green-600" aria-hidden="true" /> WhatsApp
    </a>
    <a href={BRAND_INFO.contact.googleMapsDirectLink} {...externalLink} className={item}>
      <MapPin className="h-5 w-5 text-brand-text" aria-hidden="true" /> Map
    </a>
  </nav>
);
