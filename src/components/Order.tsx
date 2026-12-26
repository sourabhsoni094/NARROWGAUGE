import React, { useId, useState } from 'react';
import { ArrowRight, MessageCircle, ShoppingBag } from 'lucide-react';
import { priceOf, useOrder } from '../context/OrderContext';
import { composeMessage, openWhatsApp } from '../utils/whatsapp';
import { QuantityButton } from './QuantityButton';
import { SentPanel } from './SentPanel';
import { Dialog } from './ui';

const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;
const WAYS = ['Takeaway', 'Eating at the restaurant'];

/** Floating summary; sits above the phone action bar. */
export const OrderBar: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const { count, total } = useOrder();
  if (count === 0) return null;
  return (
    <>
      {/* Keeps the end of the footer clear of the bar */}
      <div className="h-20 bg-[#2B1B14]" aria-hidden="true" />
      <div className="slide-up fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md md:bottom-6">
        <button
          type="button"
          onClick={onOpen}
          className="flex min-h-[56px] w-full items-center justify-between rounded-full bg-leaf px-6 font-semibold text-white shadow-2xl transition active:scale-95"
        >
          <span key={count} className="pop inline-flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {count} {count === 1 ? 'item' : 'items'}
            {total > 0 && ` · ${rupees(total)}`}
          </span>
          <span className="inline-flex items-center gap-1">
            View order <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </button>
      </div>
    </>
  );
};

export const OrderSheet: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { lines, count, total, hasMrpItems, clear } = useOrder();
  const id = useId();
  const [name, setName] = useState('');
  const [way, setWay] = useState(WAYS[0]);
  const [notes, setNotes] = useState('');
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const message = [
    composeMessage('Hello Narrow Gauge! I would like to order:', []),
    ...lines.map(({ item, quantity }) => {
      const price = priceOf(item);
      return `${quantity} x ${item.name} - ${price > 0 ? rupees(price * quantity) : 'MRP'}`;
    }),
    composeMessage('', [
      ['Total', `${rupees(total)}${hasMrpItems ? ' + MRP items' : ''}`],
      ['Order type', way],
      ['Name', name],
      ['Notes', notes],
    ]),
  ].join('\n');

  return (
    <Dialog label="Your order" onClose={onClose}>
      <div className="p-5 sm:p-8">
        {sentMessage ? (
          <SentPanel
            message={sentMessage}
            text={`Thanks, ${name}. Your order is ready in WhatsApp. Press Send there and we will confirm the order and total.`}
          >
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                clear();
                onClose();
              }}
            >
              Done, clear my order
            </button>
          </SentPanel>
        ) : count === 0 ? (
          <div className="py-10 text-center">
            <h2 className="text-2xl">Your order is empty</h2>
            <button type="button" onClick={onClose} className="btn-brand mt-6">
              Back to the menu
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              openWhatsApp(message);
              setSentMessage(message);
            }}
          >
            <h2 className="pr-12 text-3xl">Your order</h2>
            <ul className="my-5 divide-y divide-line">
              {lines.map(({ item, quantity }) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug">{item.name}</p>
                    <p className="text-muted">{priceOf(item) > 0 ? rupees(priceOf(item) * quantity) : 'At MRP'}</p>
                  </div>
                  <QuantityButton item={item} />
                </li>
              ))}
            </ul>
            <p className="flex justify-between border-t-2 border-ink pt-3 font-display text-2xl font-bold">
              <span>Total</span>
              <span>
                {rupees(total)}
                {hasMrpItems && <span className="text-base font-semibold text-muted"> + MRP items</span>}
              </span>
            </p>

            <fieldset className="mt-6">
              <legend className="field-label">How would you like it?</legend>
              <div className="grid grid-cols-2 gap-1 rounded-2xl bg-sunk p-1">
                {WAYS.map((option) => (
                  <label key={option} className="cursor-pointer">
                    <input
                      type="radio"
                      name={`${id}-way`}
                      checked={way === option}
                      onChange={() => setWay(option)}
                      className="peer sr-only"
                    />
                    <span className="flex h-full min-h-[44px] items-center justify-center rounded-xl px-2 text-center font-semibold leading-tight peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-5 block">
              <span className="field-label">Your name</span>
              <input
                className="field"
                type="text"
                name="name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="mt-5 block">
              <span className="field-label">Notes (optional)</span>
              <input
                className="field"
                type="text"
                name="notes"
                placeholder="Less spicy, pick up at 8 PM..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>
            <button type="submit" className="btn-leaf mt-6 w-full">
              <MessageCircle className="h-5 w-5" /> Send order on WhatsApp
            </button>
          </form>
        )}
      </div>
    </Dialog>
  );
};
