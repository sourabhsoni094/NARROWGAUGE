import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { hrefFor, NAV_ITEMS, PageRoute } from '../utils/routes';
import { ParentBrandLogo } from './Logos';
import { ThemeToggle } from './ThemeToggle';
import { ScrollTrain } from './Train';
import { OpenStatus, telHref } from './ui';

interface NavbarProps {
  currentPage: PageRoute;
  onBook: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onBook }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className="app-header sticky top-0 z-40 bg-canvas">
      <div className="wrap flex h-14 items-center justify-between gap-3">
        <a href={hrefFor('home')} onClick={close} aria-label="Narrow Gauge home">
          <ParentBrandLogo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map(({ label, page }) => (
            <a
              key={page}
              href={hrefFor(page)}
              aria-current={currentPage === page ? 'page' : undefined}
              className={`rounded-full px-3.5 py-2.5 font-medium transition-colors ${
                currentPage === page ? 'bg-sunk font-semibold text-brand-text' : 'hover:bg-sunk'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <button type="button" onClick={onBook} className="btn-brand hidden min-h-[44px] px-5 py-2 sm:inline-flex">
            Book a table
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-sunk lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <ScrollTrain />

      {menuOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-canvas lg:hidden"
        >
          <div className="wrap flex min-h-full flex-col gap-6 pb-24 pt-4">
            <nav aria-label="Mobile">
              {NAV_ITEMS.map(({ label, page }) => (
                <a
                  key={page}
                  href={hrefFor(page)}
                  onClick={close}
                  aria-current={currentPage === page ? 'page' : undefined}
                  className={`block border-b border-line py-3.5 font-display text-2xl font-bold ${
                    currentPage === page ? 'text-brand-text' : ''
                  }`}
                >
                  {label}
                </a>
              ))}
            </nav>
            <OpenStatus />
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                className="btn-leaf"
                onClick={() => {
                  close();
                  onBook();
                }}
              >
                <MessageCircle className="h-5 w-5" /> Book on WhatsApp
              </button>
              <a href={telHref} className="btn-outline">
                <Phone className="h-5 w-5" /> Call us
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
