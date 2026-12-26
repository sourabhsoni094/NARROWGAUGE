import React from 'react';
import { GALLERY_ITEMS } from '../data/brandData';
import { GalleryItem } from '../types';

export const PhotoGallery: React.FC<{ onOpen: (item: GalleryItem) => void }> = ({ onOpen }) => (
  <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
    {GALLERY_ITEMS.map((item) => (
      <li key={item.id} className="reveal">
        <button
          type="button"
          onClick={() => onOpen(item)}
          aria-label={`View photo: ${item.title}`}
          className="group block aspect-square w-full overflow-hidden rounded-3xl bg-sunk transition active:scale-95"
        >
          <img
            src={item.imageUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </button>
      </li>
    ))}
  </ul>
);
