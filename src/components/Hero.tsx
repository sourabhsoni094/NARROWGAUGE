import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PHOTOS } from '../data/photos';
import { hrefFor } from '../utils/routes';
import { OpenStatus, Rating } from './ui';

export const Hero: React.FC<{ onBook: () => void }> = ({ onBook }) => (
  <section className="wrap grid items-center gap-7 pb-14 pt-5 md:grid-cols-2 md:gap-12 md:py-16">
    <div className="overflow-hidden rounded-[2rem] bg-sunk md:order-2">
      <img
        src={PHOTOS.hero}
        alt="Paneer curry served with rice"
        width={1200}
        height={900}
        fetchPriority="high"
        className="h-[34vh] w-full object-cover md:h-[30rem]"
      />
    </div>
    <div className="animate-rise">
      <OpenStatus />
      <h1 className="mt-3 text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl">Good food, made for family.</h1>
      <p className="mt-4 max-w-md text-lg text-muted">
        North Indian, Chinese, pizza and thick shakes on Shivpuri Road, Sheopur.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href={hrefFor('restaurant')} className="btn-brand">
          View menu
        </a>
        <button type="button" onClick={onBook} className="btn-leaf">
          <MessageCircle className="h-5 w-5" /> Book on WhatsApp
        </button>
      </div>
      <Rating className="mt-6" />
    </div>
  </section>
);
