import React from 'react';
import { BRAND_INFO } from '../data/brandData';
import { hrefFor, NAV_ITEMS } from '../utils/routes';
import { externalLink, OpenStatus, telHref, TrackLine } from './ui';

export const Footer: React.FC = () => (
  <footer className="mt-20">
    <TrackLine />
    {/* Extra bottom padding on phones keeps the last line clear of the action bar */}
    <div className="bg-[#2B1B14] pb-28 pt-12 text-[#F8F0E1] md:pb-10">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-extrabold">Narrow Gauge</p>
          <p className="mt-2 text-[#DCC9B4]">Restaurant, café and catering in Sheopur.</p>
          <OpenStatus className="mt-4" />
        </div>
        <nav aria-label="Footer">
          <p className="mb-2 font-semibold">Pages</p>
          {NAV_ITEMS.map(({ label, page }) => (
            <a key={page} href={hrefFor(page)} className="block py-1.5 text-[#DCC9B4] hover:text-white hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <div>
          <p className="mb-2 font-semibold">Visit or call</p>
          <address className="not-italic text-[#DCC9B4]">{BRAND_INFO.contact.address}</address>
          <p className="mt-2 text-[#DCC9B4]">{BRAND_INFO.hours.display}, every day</p>
          <a href={telHref} className="mt-2 inline-block py-1.5 font-semibold hover:underline">
            {BRAND_INFO.contact.phone}
          </a>
        </div>
        <div>
          <p className="mb-2 font-semibold">Instagram</p>
          {BRAND_INFO.instagramAccounts.map((account) => (
            <a
              key={account.handle}
              href={account.url}
              {...externalLink}
              className="block py-1.5 text-[#DCC9B4] hover:text-white hover:underline"
            >
              {account.handle}
            </a>
          ))}
        </div>
      </div>
      <p className="wrap mt-10 text-sm text-[#DCC9B4]">
        © {new Date().getFullYear()} Narrow Gauge. Photos on this site are for illustration.
      </p>
    </div>
  </footer>
);
