import React from 'react';
import { MessageCircle } from 'lucide-react';
import { UknowCafeLogo } from '../components/Logos';
import { MenuGroup, MenuList } from '../components/MenuList';
import { externalLink, OpenStatus } from '../components/ui';
import { BRAND_INFO, CAFE_BITES, OFFICIAL_BEVERAGES_MENU } from '../data/brandData';
import { PHOTOS } from '../data/photos';
import { whatsAppUrl } from '../utils/whatsapp';

const ITEMS = [...OFFICIAL_BEVERAGES_MENU, ...CAFE_BITES];

const GROUPS: MenuGroup[] = [
  { id: 'shakes', label: 'Shakes' },
  { id: 'coffee', label: 'Cold coffee' },
  { id: 'bites', label: 'Pizza & bites' },
  { id: 'beverages', label: 'Mojitos & coolers' },
];

export const CafePage: React.FC<{ onBook: () => void }> = ({ onBook }) => (
  <div className="theme-cafe">
    <section className="bg-brand text-white">
      <div className="wrap grid items-center gap-8 py-8 md:grid-cols-[1.2fr_1fr] md:py-14">
        <div>
          <div className="mb-5 flex">
            <UknowCafeLogo />
          </div>
          <h1 className="text-4xl font-extrabold sm:text-6xl">Shakes, coffee and good company.</h1>
          <OpenStatus className="mt-4" />
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsAppUrl('Hello Uknow Café, I would like to place an order.')}
              {...externalLink}
              className="btn bg-white text-[#2B1B14] hover:bg-white/90"
            >
              <MessageCircle className="h-5 w-5" /> Order on WhatsApp
            </a>
            <button type="button" onClick={onBook} className="btn border-2 border-white/60 hover:border-white">
              Book a table
            </button>
          </div>
        </div>
        <img
          src={PHOTOS.shake}
          alt="Chocolate cookie shake topped with cream"
          width={900}
          height={675}
          className="hidden h-80 w-full rounded-[2rem] object-cover md:block"
        />
      </div>
    </section>
    <div className="wrap pt-2">
      <MenuList items={ITEMS} groups={GROUPS} />
      <p className="mt-10">
        <a href={BRAND_INFO.socialLinks.cafe} {...externalLink} className="link inline-block py-2.5">
          Follow @cafeuknow on Instagram
        </a>
      </p>
    </div>
  </div>
);
