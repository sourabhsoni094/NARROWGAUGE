import React, { useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { DISH_PHOTOS } from '../data/photos';
import { MenuItem } from '../types';
import { QuantityButton } from './QuantityButton';
import { VegMark } from './ui';

export interface MenuGroup {
  id: MenuItem['category'];
  label: string;
}

const Row: React.FC<{ item: MenuItem }> = ({ item }) => (
  <li className="flex gap-4 reveal rounded-3xl border border-line bg-surface p-4">
    <div className="flex min-w-0 flex-1 flex-col">
      <h3 className="flex items-start gap-2 text-lg leading-snug">
        {item.dietary === 'veg' && <VegMark />}
        {item.name}
      </h3>
      <p className="mb-3 mt-1 text-muted">{item.description}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="ticket">{item.price}</span>
        <QuantityButton item={item} />
      </div>
    </div>
    {DISH_PHOTOS[item.id] && (
      <img
        src={DISH_PHOTOS[item.id]}
        alt=""
        loading="lazy"
        className="no-print h-24 w-24 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-28"
      />
    )}
  </li>
);

export const MenuList: React.FC<{ items: MenuItem[]; groups: MenuGroup[] }> = ({ items, groups }) => {
  const [active, setActive] = useState<string>('all');
  const [query, setQuery] = useState('');
  const top = useRef<HTMLDivElement>(null);

  const search = query.trim().toLowerCase();
  const visible = groups
    // Searching looks through the whole menu, whichever tab is selected
    .filter((group) => search !== '' || active === 'all' || group.id === active)
    .map((group) => ({
      ...group,
      items: items.filter(
        (item) =>
          item.category === group.id && `${item.name} ${item.description}`.toLowerCase().includes(search)
      ),
    }))
    .filter((group) => group.items.length > 0);

  const choose = (id: string) => {
    setActive(id);
    setQuery('');
    top.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={top} className="scroll-mt-[4.5rem]">
      <div className="no-print sticky top-[4.5rem] z-20 -mx-5 border-b border-line bg-canvas px-5 py-3 sm:-mx-8 sm:px-8">
        <div className="flex flex-col gap-3 lg:flex-row-reverse lg:items-center lg:justify-between">
          <label className="relative block lg:w-64">
            <span className="sr-only">Search the menu</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the menu"
              className="field rounded-full pl-12"
            />
          </label>
          <div role="group" aria-label="Menu categories" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:px-1">
            {[{ id: 'all', label: 'All' }, ...groups].map((group) => {
              const selected = search === '' && active === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => choose(group.id)}
                  className={`min-h-[44px] shrink-0 rounded-full px-4 font-semibold transition active:scale-95 ${
                    selected ? 'bg-brand text-white' : 'bg-sunk hover:bg-line'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {visible.map((group) => (
        <section key={group.id} className="pt-8">
          <h2 className="mb-4 text-2xl sm:text-3xl">{group.label}</h2>
          <ul className="grid gap-3 sm:gap-4 md:grid-cols-2">
            {group.items.map((item) => (
              <Row key={item.id} item={item} />
            ))}
          </ul>
        </section>
      ))}

      {visible.length === 0 && (
        <p role="status" className="py-16 text-center text-lg text-muted">
          Nothing matches “{query}”. Try another word, or call us to ask.
        </p>
      )}
    </div>
  );
};
