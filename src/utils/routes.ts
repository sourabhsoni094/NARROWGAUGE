export type PageRoute = 'home' | 'restaurant' | 'catering' | 'cafe' | 'about' | 'contact';

export const NAV_ITEMS: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Restaurant', page: 'restaurant' },
  { label: 'Café', page: 'cafe' },
  { label: 'Catering', page: 'catering' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Narrow Gauge | Restaurant, Café & Catering in Sheopur',
  restaurant: 'Restaurant Menu & Prices | Narrow Gauge, Sheopur',
  cafe: 'Uknow Café Menu | Shakes & Cold Coffee in Sheopur',
  catering: 'NG Catters | Wedding & Event Catering, Sheopur',
  about: 'About Us | Narrow Gauge, Sheopur',
  contact: 'Contact & Booking | Narrow Gauge, Sheopur',
};

export const hrefFor = (page: PageRoute): string => (page === 'home' ? '#/' : `#/${page}`);

export const pageFromHash = (): PageRoute => {
  const name = window.location.hash.toLowerCase().replace(/^#\/?/, '');
  return NAV_ITEMS.find((item) => item.page === name)?.page ?? 'home';
};
