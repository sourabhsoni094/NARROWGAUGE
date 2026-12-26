import React, { useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ALL_MENU_ITEMS } from '../data/brandData';
import { DISH_PHOTOS } from '../data/photos';
import { hrefFor } from '../utils/routes';
import { OpenStatus, Rating } from './ui';

const SLIDES = ['rf-1', 'rf-7', 'bev-16', 'rf-9'].map((id) => ALL_MENU_ITEMS.find((item) => item.id === id)!);

export const Hero: React.FC<{ onBook: () => void }> = ({ onBook }) => {
  const scroller = useRef<HTMLUListElement>(null);
  const [slide, setSlide] = useState(0);

  const goTo = (index: number) =>
    scroller.current?.scrollTo({ left: index * scroller.current.clientWidth, behavior: 'smooth' });

  return (
    <section className="mx-auto max-w-6xl md:grid md:grid-cols-2 md:items-center md:gap-12 md:px-8 md:py-16">
      {/* Phones: edge-to-edge photos to swipe. The text panel overlaps them. */}
      <div className="relative md:order-2">
        <ul
          ref={scroller}
          aria-label="Popular dishes, swipe to see more"
          tabIndex={0}
          onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="no-scrollbar flex h-[46svh] min-h-[260px] snap-x snap-mandatory overflow-x-auto bg-sunk md:h-[30rem] md:rounded-[2rem]"
        >
          {SLIDES.map((item, index) => (
            <li key={item.id} className="relative w-full shrink-0 snap-center overflow-hidden">
              <img
                src={DISH_PHOTOS[item.id]}
                alt={item.name}
                fetchPriority={index === 0 ? 'high' : 'low'}
                className="hero-zoom h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 to-transparent px-5 pb-12 pt-16 text-white md:pb-10">
                <span className="font-display text-xl font-bold leading-tight">{item.name}</span>
                <span className="ticket pop">{item.price}</span>
              </div>
            </li>
          ))}
        </ul>
        <div className="absolute inset-x-0 bottom-5 flex justify-center md:bottom-1">
          {SLIDES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show ${item.name}`}
              aria-current={slide === index}
              className="flex h-6 items-center px-1"
            >
              <span className={`h-2 rounded-full transition-all duration-300 ${slide === index ? 'w-7 bg-white' : 'w-2 bg-white/60'}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="relative -mt-5 rounded-t-3xl bg-canvas px-5 pb-12 pt-6 md:mt-0 md:p-0">
        <div className="stagger">
          <OpenStatus />
          <h1 className="mt-2 text-[2.5rem] font-extrabold leading-[1.02] sm:text-6xl">Good food, made for family.</h1>
          <p className="mt-3 max-w-md text-lg text-muted">
            North Indian, Chinese, pizza and thick shakes on Shivpuri Road, Sheopur.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a href={hrefFor('restaurant')} className="btn-brand">
              See menu and order
            </a>
            <button type="button" onClick={onBook} className="btn-leaf">
              <MessageCircle className="h-5 w-5" /> Book on WhatsApp
            </button>
          </div>
          <Rating className="mt-5" />
        </div>
      </div>
    </section>
  );
};
