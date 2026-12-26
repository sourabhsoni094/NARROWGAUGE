import React, { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { ReservationModal } from './components/ReservationModal';
import { AboutPage } from './pages/AboutPage';
import { CafePage } from './pages/CafePage';
import { CateringPage } from './pages/CateringPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { RestaurantPage } from './pages/RestaurantPage';
import { ExperienceId, GalleryItem } from './types';
import { PAGE_TITLES, pageFromHash } from './utils/routes';

export const App: React.FC = () => {
  const [page, setPage] = useState(pageFromHash);
  const [bookingPlace, setBookingPlace] = useState<ExperienceId | null>(null);
  const [photo, setPhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setPage(pageFromHash());
      setBookingPlace(null);
      setPhoto(null);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[page];
  }, [page]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar currentPage={page} onBook={() => setBookingPlace(page === 'cafe' ? 'cafe' : 'restaurant')} />

      <main key={page} className="flex-1">
        {page === 'home' && <HomePage onBook={() => setBookingPlace('restaurant')} onOpenPhoto={setPhoto} />}
        {page === 'restaurant' && <RestaurantPage onBook={() => setBookingPlace('restaurant')} />}
        {page === 'cafe' && <CafePage onBook={() => setBookingPlace('cafe')} />}
        {page === 'catering' && <CateringPage />}
        {page === 'about' && <AboutPage />}
        {page === 'contact' && <ContactPage />}
      </main>

      <Footer />
      <MobileActionBar />

      {bookingPlace && <ReservationModal place={bookingPlace} onClose={() => setBookingPlace(null)} />}
      {photo && <LightboxModal item={photo} onClose={() => setPhoto(null)} />}
    </div>
  );
};

export default App;
