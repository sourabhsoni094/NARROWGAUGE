import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { MenuItem } from '../types';

const step = 'flex h-11 w-11 items-center justify-center rounded-full transition active:scale-90';

/** "Add" until the item is in the order, then a - 1 + stepper. */
export const QuantityButton: React.FC<{ item: MenuItem }> = ({ item }) => {
  const { quantityOf, setQuantity } = useOrder();
  const quantity = quantityOf(item.id);

  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={() => setQuantity(item.id, 1)}
        aria-label={`Add ${item.name} to order`}
        className="inline-flex h-11 shrink-0 items-center gap-1 rounded-full border-2 border-brand-text px-4 font-semibold text-brand-text transition hover:bg-sunk active:scale-90"
      >
        <Plus className="h-4 w-4" aria-hidden="true" /> Add
      </button>
    );
  }

  return (
    <div role="group" aria-label={`Quantity of ${item.name}`} className="pop inline-flex shrink-0 items-center rounded-full bg-brand text-white">
      <button type="button" onClick={() => setQuantity(item.id, quantity - 1)} aria-label={`Remove one ${item.name}`} className={step}>
        <Minus className="h-4 w-4" />
      </button>
      <span key={quantity} aria-live="polite" className="pop min-w-[1.5rem] text-center font-bold tabular-nums">
        {quantity}
      </span>
      <button type="button" onClick={() => setQuantity(item.id, quantity + 1)} aria-label={`Add one more ${item.name}`} className={step}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
};
