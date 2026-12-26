import React from 'react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { DishPicker } from '../components/DishPicker';
import { Hero } from '../components/Hero';
import { NarrowGaugeRestaurantLogo, NGCattersLogo, UknowCafeLogo } from '../components/Logos';
import { PhotoGallery } from '../components/PhotoGallery';
import { QuantityButton } from '../components/QuantityButton';
import { externalLink, OpenStatus, SectionHeading, telHref, TrackLine, VegMark } from '../components/ui';
import { ALL_MENU_ITEMS, BRAND_INFO } from '../data/brandData';
import { DISH_PHOTOS, FEATURED_DISH_IDS, PHOTOS } from '../data/photos';
import { GalleryItem, MenuItem } from '../types';
import { hrefFor, PageRoute } from '../utils/routes';

const featured = FEATURED_DISH_IDS.map((id) => ALL_MENU_ITEMS.find((item) => item.id === id)).filter(
  (item): item is MenuItem => item !== undefined
);

const PLACES: { page: PageRoute; name: string; text: string; cta: string; image: string; Logo: React.FC }[] = [
  {
    page: 'restaurant',
    name: 'Narrow Gauge Restaurant',
    text: 'Family dining with North Indian, Chinese and pizza.',
    cta: 'See the menu',
    image: PHOTOS.thali,
    Logo: NarrowGaugeRestaurantLogo,
  },
  {
    page: 'cafe',
    name: 'Uknow Café',
    text: 'Thick shakes, cold coffee and quick bites with friends.',
    cta: 'See the café menu',
    image: PHOTOS.shake,
    Logo: UknowCafeLogo,
  },
  {
    page: 'catering',
    name: 'NG Catters',
    text: 'Weddings, birthdays and corporate events across Madhya Pradesh.',
    cta: 'Plan your event',
    image: PHOTOS.buffet,
    Logo: NGCattersLogo,
  },
];

interface HomePageProps {
  onBook: () => void;
  onOpenPhoto: (item: GalleryItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onBook, onOpenPhoto }) => (
  <>
    <Hero onBook={onBook} />
    <TrackLine />

    <section className="bg-sunk py-14 sm:py-20">
      <div className="wrap">
        <SectionHeading title="Try these first">
          <a href={hrefFor('restaurant')} className="link inline-flex min-h-[44px] items-center gap-1">
            Full menu <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </SectionHeading>
      </div>
      <ul className="no-scrollbar mx-auto flex max-w-6xl snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:scroll-px-8 sm:px-8 lg:grid lg:grid-cols-3">
        {featured.map((item) => (
          <li key={item.id} className="card flex w-[72%] max-w-xs shrink-0 flex-col snap-start overflow-hidden lg:w-auto lg:max-w-none">
            <img src={DISH_PHOTOS[item.id]} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
              <h3 className="flex items-start gap-2 text-lg leading-snug">
                <VegMark />
                {item.name}
              </h3>
              <div className="flex items-center justify-between gap-3">
                <span className="ticket">{item.price}</span>
                <QuantityButton item={item} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>

    <DishPicker />

    <section className="wrap py-14 sm:py-20">
      <SectionHeading title="Restaurant, café and catering" />
      <div className="grid gap-5 md:grid-cols-3">
        {PLACES.map(({ page, name, text, cta, image, Logo }) => (
          <a
            key={page}
            href={hrefFor(page)}
            className={`reveal card group flex flex-col overflow-hidden transition-shadow hover:shadow-xl ${
              page === 'cafe' ? 'theme-cafe' : ''
            }`}
          >
            <img
              src={image}
              alt=""
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="relative flex flex-1 flex-col bg-surface px-6 pb-6">
              <span className="-mt-8 mb-4 inline-flex">
                <Logo />
              </span>
              <h3 className="text-2xl">{name}</h3>
              <p className="mb-5 mt-1 text-muted">{text}</p>
              <span className="mt-auto inline-flex items-center gap-1 font-semibold text-brand-text">
                {cta} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>

    <section className="bg-[#2B1B14] py-14 text-white sm:py-20">
      <div className="reveal wrap max-w-3xl text-center">
        <h2 className="text-3xl sm:text-4xl">Named after Sheopur’s little railway</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
          For decades the narrow-gauge train connected Sheopur and brought people together. We try to do the same with
          food.
        </p>
        <a href={hrefFor('about')} className="btn mt-6 bg-white text-[#2B1B14] hover:bg-white/90">
          Read our story
        </a>
      </div>
    </section>

    <section className="wrap py-14 sm:py-20">
      <SectionHeading title="Photos">
        <a href={BRAND_INFO.socialLinks.instagram} {...externalLink} className="link inline-flex min-h-[44px] items-center">
          See more on Instagram
        </a>
      </SectionHeading>
      <PhotoGallery onOpen={onOpenPhoto} />
    </section>

    <section className="wrap grid gap-5 md:grid-cols-2">
      <div className="reveal card p-6 sm:p-10">
        <p className="font-display text-6xl font-extrabold">
          {BRAND_INFO.rating.score}
          <span className="text-2xl text-muted"> / 5</span>
        </p>
        <h2 className="mt-2 text-2xl">Rated by {BRAND_INFO.rating.reviewCount} people on Google</h2>
        <a href={BRAND_INFO.contact.googleMapsDirectLink} {...externalLink} className="btn-outline mt-6">
          Read the reviews
        </a>
      </div>
      <div className="reveal card p-6 sm:p-10">
        <OpenStatus />
        <h2 className="mt-2 text-2xl">Opposite Badminton Court, Shivpuri Road</h2>
        <p className="mt-1 text-muted">Sheopur, Madhya Pradesh · {BRAND_INFO.hours.display}, every day</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={BRAND_INFO.contact.googleMapsDirectLink} {...externalLink} className="btn-brand">
            <MapPin className="h-5 w-5" /> Get directions
          </a>
          <a href={telHref} className="btn-outline">
            <Phone className="h-5 w-5" /> Call us
          </a>
        </div>
      </div>
    </section>
  </>
);
