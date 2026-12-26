import React from 'react';
import { MessageCircle, Printer } from 'lucide-react';
import { NarrowGaugeRestaurantLogo } from '../components/Logos';
import { MenuGroup, MenuList } from '../components/MenuList';
import { ShareButton } from '../components/ShareButton';
import { OpenStatus } from '../components/ui';
import { ALL_MENU_ITEMS } from '../data/brandData';

const GROUPS: MenuGroup[] = [
  { id: 'mains', label: 'North Indian' },
  { id: 'chinese', label: 'Chinese' },
  { id: 'starters', label: 'Starters' },
  { id: 'pizza-cafe', label: 'Pizza & sandwiches' },
  { id: 'beverages', label: 'Lassi & coolers' },
  { id: 'shakes', label: 'Shakes' },
  { id: 'coffee', label: 'Cold coffee' },
];

export const RestaurantPage: React.FC<{ onBook: () => void }> = ({ onBook }) => (
  <div className="wrap">
    <div className="flex flex-wrap items-end justify-between gap-6 py-8 sm:py-12">
      <div>
        <div className="mb-4 flex">
          <NarrowGaugeRestaurantLogo />
        </div>
        <h1 className="text-4xl font-extrabold sm:text-5xl">Restaurant menu</h1>
        <p className="no-print mt-2 text-lg text-muted">Tap Add, then send your order on WhatsApp.</p>
        <OpenStatus className="no-print mt-3" />
      </div>
      <div className="no-print grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto">
        <button type="button" onClick={onBook} className="btn-leaf max-sm:px-3">
          <MessageCircle className="h-5 w-5" /> Book a table
        </button>
        <ShareButton label="Share menu" text="Look at the Narrow Gauge menu:" />
        <button type="button" onClick={() => window.print()} className="btn-outline hidden md:inline-flex">
          <Printer className="h-5 w-5" /> Print menu
        </button>
      </div>
    </div>
    <MenuList items={ALL_MENU_ITEMS} groups={GROUPS} />
  </div>
);
