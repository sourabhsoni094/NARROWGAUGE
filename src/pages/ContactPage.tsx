import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
import { externalLink, OpenStatus, telHref } from '../components/ui';
import { BRAND_INFO } from '../data/brandData';
import { whatsAppUrl } from '../utils/whatsapp';

const tile = 'card flex items-center gap-4 p-5 transition-shadow hover:shadow-xl';

export const ContactPage: React.FC = () => (
  <div className="wrap">
    <div className="py-8 sm:py-12">
      <h1 className="text-4xl font-extrabold sm:text-5xl">Contact and booking</h1>
      <OpenStatus className="mt-3" />
    </div>

    <div className="grid gap-4 md:grid-cols-3">
      <a href={telHref} className={tile}>
        <Phone className="h-8 w-8 shrink-0 text-brand-text" aria-hidden="true" />
        <span>
          <strong className="block text-lg">Call</strong>
          <span className="text-muted">{BRAND_INFO.contact.phone}</span>
        </span>
      </a>
      <a href={whatsAppUrl('Hello Narrow Gauge team!')} {...externalLink} className={tile}>
        <MessageCircle className="h-8 w-8 shrink-0 text-green-600" aria-hidden="true" />
        <span>
          <strong className="block text-lg">WhatsApp</strong>
          <span className="text-muted">Ask us anything</span>
        </span>
      </a>
      <a href={BRAND_INFO.contact.googleMapsDirectLink} {...externalLink} className={tile}>
        <MapPin className="h-8 w-8 shrink-0 text-brand-text" aria-hidden="true" />
        <span>
          <strong className="block text-lg">Directions</strong>
          <span className="text-muted">Opposite Badminton Court, Shivpuri Road</span>
        </span>
      </a>
    </div>

    <div className="mt-10 grid gap-5 lg:grid-cols-2">
      <section className="card p-5 sm:p-8">
        <h2 className="mb-6 text-2xl sm:text-3xl">Book a table or event</h2>
        <BookingForm />
      </section>
      <div className="flex flex-col gap-5">
        <iframe
          src={BRAND_INFO.contact.googleMapsEmbedUrl}
          title="Map showing Narrow Gauge"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="min-h-80 w-full flex-1 rounded-3xl border border-line bg-sunk"
        />
        <div className="card p-6">
          <h2 className="text-xl">Open every day</h2>
          <p className="text-muted">{BRAND_INFO.hours.display}</p>
          <h2 className="mt-4 text-xl">Instagram</h2>
          {BRAND_INFO.instagramAccounts.map((account) => (
            <a key={account.handle} href={account.url} {...externalLink} className="link block w-fit py-1.5">
              {account.handle}
            </a>
          ))}
        </div>
      </div>
    </div>
  </div>
);
