import React from 'react';
import { ExperienceId } from '../types';
import { BookingForm } from './BookingForm';
import { Dialog } from './ui';

export const ReservationModal: React.FC<{ place: ExperienceId; onClose: () => void }> = ({ place, onClose }) => (
  <Dialog label="Book on WhatsApp" onClose={onClose}>
    <div className="p-5 sm:p-8">
      <h2 className="mb-6 pr-12 text-3xl">Book with us</h2>
      <BookingForm initialPlace={place} />
    </div>
  </Dialog>
);
