import React from 'react';
import { Briefcase, Cake, HeartHandshake, MessageCircle, Phone, Sparkles, Users, Wine } from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
import { NGCattersLogo } from '../components/Logos';
import { externalLink, SectionHeading, telHref, TrackLine } from '../components/ui';
import { BRAND_INFO } from '../data/brandData';
import { PHOTOS } from '../data/photos';

const EVENTS = [
  { icon: HeartHandshake, name: 'Weddings and receptions', text: 'Full buffets and live food counters for big gatherings.' },
  { icon: Cake, name: 'Birthdays and anniversaries', text: 'Party menus, finger food and desserts.' },
  { icon: Briefcase, name: 'Corporate events', text: 'Lunches, tea breaks and formal dinners, served on time.' },
  { icon: Wine, name: 'House parties', text: 'Food cooked and served at your home or venue.' },
  { icon: Users, name: 'Family get-togethers', text: 'High tea, festive meals and regional favourites.' },
  { icon: Sparkles, name: 'Something different', text: 'Tell us your idea and we will plan a menu around it.' },
];

const STEPS = [
  { title: 'Tell us about your event', text: 'Send the date, place and number of guests on WhatsApp.' },
  { title: 'Choose your menu', text: 'We suggest dishes and live counters, and you decide.' },
  { title: 'Enjoy your day', text: 'We cook, set up and serve.' },
];

export const CateringPage: React.FC = () => (
  <>
    <section className="wrap grid items-center gap-8 py-8 md:grid-cols-2 md:gap-12 md:py-14">
      <img
        src={PHOTOS.eventTable}
        alt="Long tables set with white cloth and flowers for an event"
        width={900}
        height={675}
        className="h-[28vh] w-full rounded-[2rem] object-cover md:order-2 md:h-[26rem]"
      />
      <div>
        <div className="mb-5 flex">
          <NGCattersLogo />
        </div>
        <h1 className="text-4xl font-extrabold sm:text-6xl">Your event. Our kitchen.</h1>
        <p className="mt-4 max-w-md text-lg text-muted">
          NG Catters serves 50 to 2,000+ guests in Sheopur and across Madhya Pradesh.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn-leaf"
            onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <MessageCircle className="h-5 w-5" /> Plan my event
          </button>
          <a href={telHref} className="btn-outline">
            <Phone className="h-5 w-5" /> Call us
          </a>
        </div>
      </div>
    </section>
    <TrackLine />

    <section className="bg-sunk py-14 sm:py-20">
      <div className="wrap">
        <SectionHeading title="Events we cater" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map(({ icon: Icon, name, text }) => (
            <li key={name} className="reveal card p-6">
              <Icon className="h-8 w-8 text-brand-text" aria-hidden="true" />
              <h3 className="mt-4 text-xl">{name}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="wrap py-14 sm:py-20">
      <SectionHeading title="How it works" />
      <ol className="grid gap-8 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.title} className="reveal flex gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand font-display text-xl font-extrabold text-white">
              {index + 1}
            </span>
            <div>
              <h3 className="text-xl">{step.title}</h3>
              <p className="mt-1 text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section id="enquiry" className="wrap scroll-mt-24">
      <div className="card grid gap-8 p-5 sm:p-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-3xl">Plan your event</h2>
          <p className="mt-2 text-muted">Fill this in and send it on WhatsApp. Our catering team will reply in the chat.</p>
          <p className="mt-4 text-muted">Call for catering between 10:00 AM and 9:00 PM.</p>
          <a href={BRAND_INFO.socialLinks.catering} {...externalLink} className="link mt-2 inline-block py-2.5">
            See @ngcaterers on Instagram
          </a>
        </div>
        <BookingForm initialPlace="catering" fixedPlace />
      </div>
    </section>
  </>
);
