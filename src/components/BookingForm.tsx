import React, { useId, useState } from 'react';
import { CheckCircle, MessageCircle, Phone } from 'lucide-react';
import { ExperienceId } from '../types';
import { composeMessage, formatDate, openWhatsApp, todayISO, whatsAppUrl } from '../utils/whatsapp';
import { externalLink, telHref } from './ui';

const PLACES: { id: ExperienceId; label: string }[] = [
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'cafe', label: 'Café' },
  { id: 'catering', label: 'Catering' },
];

const TABLE_SIZES = ['1 guest', '2 guests', '3-4 guests', '5-8 guests', 'More than 8 guests'];
const EVENT_SIZES = ['50-150 guests', '150-300 guests', '300-600 guests', '600-1,000 guests', 'More than 1,000 guests'];
const EVENT_TYPES = ['Wedding / reception', 'Engagement / anniversary', 'Birthday', 'Corporate event', 'Other gathering'];
const SERVICES = ['Dinner', 'Lunch', 'Full day', 'High tea and snacks'];

interface BookingFormProps {
  initialPlace?: ExperienceId;
  /** Hide the Restaurant / Café / Catering choice, e.g. on the catering page. */
  fixedPlace?: boolean;
}

export const BookingForm: React.FC<BookingFormProps> = ({ initialPlace = 'restaurant', fixedPlace = false }) => {
  const id = useId();
  const [place, setPlace] = useState<ExperienceId>(initialPlace);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    date: '',
    time: '19:30',
    tableSize: '2 guests',
    eventType: EVENT_TYPES[0],
    eventSize: '150-300 guests',
    service: SERVICES[0],
    notes: '',
  });

  const isCatering = place === 'catering';

  const bind = (name: keyof typeof form) => ({
    id: `${id}-${name}`,
    name,
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [name]: e.target.value })),
    className: 'field',
  });

  const label = (name: keyof typeof form, text: string) => (
    <label htmlFor={`${id}-${name}`} className="field-label">
      {text}
    </label>
  );

  const select = (name: keyof typeof form, options: string[]) => (
    <select {...bind(name)}>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );

  const message = isCatering
    ? composeMessage('Hello NG Catters! I would like to plan an event.', [
        ['Name', form.name],
        ['Event', form.eventType],
        ['Date', formatDate(form.date)],
        ['Service', form.service],
        ['Guests', form.eventSize],
        ['Venue / details', form.notes],
      ])
    : composeMessage(
        `Hello! I would like to book a table at ${place === 'cafe' ? 'Uknow Café' : 'Narrow Gauge Restaurant'}.`,
        [
          ['Name', form.name],
          ['Date', formatDate(form.date)],
          ['Time', form.time],
          ['Guests', form.tableSize],
          ['Special requests', form.notes],
        ]
      );

  if (sent) {
    return (
      <div role="status" className="py-4 text-center">
        <CheckCircle className="mx-auto h-14 w-14 text-green-600" aria-hidden="true" />
        <h3 className="mt-4 text-2xl">One last step: press Send</h3>
        <p className="mx-auto mt-2 max-w-sm text-muted">
          Thanks, {form.name}. Your details are ready in WhatsApp. Press Send there.{' '}
          {isCatering ? 'Our team will reply in the chat.' : 'Your table is booked once we reply to confirm.'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={whatsAppUrl(message)} {...externalLink} className="btn-leaf">
            <MessageCircle className="h-5 w-5" /> Open WhatsApp again
          </a>
          <button type="button" onClick={() => setSent(false)} className="btn-outline">
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        openWhatsApp(message);
        setSent(true);
      }}
    >
      {!fixedPlace && (
        <fieldset>
          <legend className="field-label">What is this for?</legend>
          <div className="grid grid-cols-3 gap-1 rounded-2xl bg-sunk p-1">
            {PLACES.map((option) => (
              <label key={option.id} className="cursor-pointer">
                <input
                  type="radio"
                  name={`${id}-place`}
                  checked={place === option.id}
                  onChange={() => setPlace(option.id)}
                  className="peer sr-only"
                />
                <span className="flex min-h-[44px] items-center justify-center rounded-xl text-base font-semibold peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div>
        {label('name', 'Your name')}
        <input {...bind('name')} type="text" required autoComplete="name" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {isCatering && (
          <div>
            {label('eventType', 'Type of event')}
            {select('eventType', EVENT_TYPES)}
          </div>
        )}
        <div>
          {label('date', isCatering ? 'Event date' : 'Date')}
          <input {...bind('date')} type="date" required min={todayISO()} />
        </div>
        {isCatering ? (
          <div>
            {label('service', 'Meal')}
            {select('service', SERVICES)}
          </div>
        ) : (
          <div>
            {label('time', 'Time')}
            <input {...bind('time')} type="time" required />
          </div>
        )}
        <div className={isCatering ? '' : 'sm:col-span-2'}>
          {isCatering ? label('eventSize', 'Guests') : label('tableSize', 'Guests')}
          {isCatering ? select('eventSize', EVENT_SIZES) : select('tableSize', TABLE_SIZES)}
        </div>
      </div>

      <div>
        {label('notes', isCatering ? 'Venue and food you would like (optional)' : 'Anything we should know? (optional)')}
        <textarea
          {...bind('notes')}
          rows={3}
          placeholder={isCatering ? 'Venue, favourite dishes, live counters...' : 'Birthday, high chair, allergies...'}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn-leaf">
          <MessageCircle className="h-5 w-5" /> {isCatering ? 'Send on WhatsApp' : 'Book on WhatsApp'}
        </button>
        <a href={telHref} className="btn px-4 hover:underline">
          <Phone className="h-5 w-5" /> Or call us
        </a>
      </div>
    </form>
  );
};
