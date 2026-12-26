import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NarrowGaugeRestaurantLogo, NGCattersLogo, UknowCafeLogo } from '../components/Logos';
import { SectionHeading, TrackLine } from '../components/ui';
import { PHOTOS } from '../data/photos';
import { hrefFor, PageRoute } from '../utils/routes';

const VALUES = [
  { title: 'Fresh every day', text: 'We cook daily with fresh curd, whole spices and no shortcuts.' },
  { title: 'Everyone is a guest', text: 'A table for two or an event for 2,000, you get the same warm welcome.' },
  { title: 'Proudly from Sheopur', text: 'We cook for our neighbours, and for travellers on the way to Kuno National Park.' },
];

const PLACES: { page: PageRoute; name: string; Logo: React.FC }[] = [
  { page: 'restaurant', name: 'Narrow Gauge Restaurant', Logo: NarrowGaugeRestaurantLogo },
  { page: 'cafe', name: 'Uknow Café', Logo: UknowCafeLogo },
  { page: 'catering', name: 'NG Catters', Logo: NGCattersLogo },
];

export const AboutPage: React.FC = () => (
  <>
    <section className="wrap grid items-center gap-8 py-8 md:grid-cols-2 md:gap-12 md:py-16">
      <div>
        <h1 className="text-4xl font-extrabold sm:text-6xl">A restaurant named after a railway.</h1>
        <div className="mt-5 max-w-prose space-y-4 text-lg text-muted">
          <p>
            Sheopur was known for its narrow-gauge line, one of the longest surviving 610 mm railways in the world. For
            decades it carried families through forests and villages.
          </p>
          <p>
            We took its name because we like what it did: it brought people together. Our restaurant, café and catering
            try to do the same over good food.
          </p>
        </div>
      </div>
      <img
        src={PHOTOS.thali}
        alt="Indian thali with roti and curries"
        width={1000}
        height={750}
        className="h-72 w-full rounded-[2rem] object-cover md:h-[26rem]"
      />
    </section>
    <TrackLine />

    <section className="bg-sunk py-14 sm:py-20">
      <div className="wrap">
        <SectionHeading title="What we care about" />
        <ul className="grid gap-4 md:grid-cols-3">
          {VALUES.map((value) => (
            <li key={value.title} className="reveal card p-6">
              <h3 className="text-xl">{value.title}</h3>
              <p className="mt-2 text-muted">{value.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="wrap pt-14 sm:pt-20">
      <SectionHeading title="Our three places" />
      <div className="grid gap-4 md:grid-cols-3">
        {PLACES.map(({ page, name, Logo }) => (
          <a key={page} href={hrefFor(page)} className="reveal card group flex flex-col items-start gap-4 p-6 hover:shadow-xl">
            <Logo />
            <span className="flex w-full items-center justify-between gap-2 font-display text-xl font-bold">
              {name}
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </section>
  </>
);
