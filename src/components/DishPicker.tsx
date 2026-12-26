import React, { useEffect, useRef, useState } from 'react';
import { Shuffle } from 'lucide-react';
import { ALL_MENU_ITEMS } from '../data/brandData';
import { DISH_PHOTOS } from '../data/photos';
import { prefersReducedMotion } from '../utils/motion';
import { QuantityButton } from './QuantityButton';

const DISHES = ALL_MENU_ITEMS.filter((item) => DISH_PHOTOS[item.id]);

/** Shuffles through dishes like a slot machine, slows down and settles on one. */
export const DishPicker: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [state, setState] = useState<'idle' | 'spinning' | 'done'>('idle');
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const spin = () => {
    // Always lands on a different dish from the one showing
    const steps = DISHES.length + 1 + Math.floor(Math.random() * (DISHES.length - 1));
    const finish = (at: number) => {
      setIndex(at);
      setState('done');
      navigator.vibrate?.(30);
    };
    if (prefersReducedMotion()) return finish((index + steps) % DISHES.length);

    setState('spinning');
    let taken = 0;
    const tick = () => {
      taken += 1;
      const at = (index + taken) % DISHES.length;
      if (taken === steps) return finish(at);
      setIndex(at);
      timer.current = window.setTimeout(tick, 60 + 220 * (taken / steps) ** 3);
    };
    tick();
  };

  const dish = DISHES[index];

  return (
    <section className="bg-brand py-14 text-white sm:py-20">
      <div className="wrap grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="reveal">
          <h2 className="text-4xl sm:text-5xl">Can’t decide? Let us pick.</h2>
          <p className="mt-3 text-lg text-white/90">One tap, one dish. Don’t like it? Tap again.</p>
          <button
            type="button"
            onClick={spin}
            disabled={state === 'spinning'}
            className="btn mt-6 w-full bg-white text-[#2B1B14] sm:w-auto"
          >
            <Shuffle className={`h-5 w-5 ${state === 'spinning' ? 'animate-spin' : ''}`} aria-hidden="true" />
            {state === 'idle' ? 'Pick a dish for me' : state === 'spinning' ? 'Picking...' : 'Pick another'}
          </button>
        </div>

        <div className={`overflow-hidden rounded-3xl bg-surface text-ink shadow-2xl ${state === 'done' ? 'pop' : ''}`}>
          <div className="relative aspect-[4/3] bg-sunk">
            {DISHES.map((item, i) => (
              <img
                key={item.id}
                src={DISH_PHOTOS[item.id]}
                alt=""
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover ${i === index ? '' : 'opacity-0'}`}
              />
            ))}
          </div>
          <div className="flex min-h-[92px] items-center justify-between gap-3 p-5">
            <div className="min-w-0" aria-live={state === 'spinning' ? 'off' : 'polite'}>
              <p className="font-display text-xl font-bold leading-tight">{dish.name}</p>
              <p className="font-semibold text-muted">{dish.price}</p>
            </div>
            {state !== 'spinning' && <QuantityButton item={dish} />}
          </div>
        </div>
      </div>
    </section>
  );
};
