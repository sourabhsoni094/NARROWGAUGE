import React from 'react';
import { GalleryItem } from '../types';
import { Dialog } from './ui';

export const LightboxModal: React.FC<{ item: GalleryItem; onClose: () => void }> = ({ item, onClose }) => (
  <Dialog label={item.title} onClose={onClose} className="max-w-3xl">
    <img src={item.imageUrl} alt={item.title} className="max-h-[70dvh] w-full object-cover" />
    <div className="p-5">
      <h2 className="text-2xl">{item.title}</h2>
      <p className="text-muted">{item.experienceTag}</p>
    </div>
  </Dialog>
);
