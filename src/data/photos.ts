/**
 * Stock photos standing in until the restaurant's own arrive.
 * To replace one, save the real photo over the same file name in public/photos.
 */
const photo = (name: string) => `/photos/${name}.webp`;

export const PHOTOS = {
  hero: photo('paneer-butter-masala'),
  thali: photo('thali'),
  shake: photo('oreo-shake'),
  cafe: photo('cafe-room'),
  eventTable: photo('event-table'),
  buffet: photo('buffet'),
};

/** Menu item id -> photo. Items without one simply show text. */
export const DISH_PHOTOS: Record<string, string> = {
  'rf-1': photo('paneer-butter-masala'),
  'rf-5': photo('noodles'),
  'rf-7': photo('paneer-tikka'),
  'rf-8': photo('fries'),
  'rf-9': photo('pizza'),
  'rf-10': photo('sandwich'),
  'bev-16': photo('oreo-shake'),
  'bev-18': photo('cold-coffee'),
  'cb-1': photo('pizza'),
  'cb-2': photo('sandwich'),
  'cb-3': photo('fries'),
};

/** Shown first on the home page. */
export const FEATURED_DISH_IDS = ['rf-1', 'rf-7', 'rf-5', 'rf-9', 'bev-16', 'bev-18'];
