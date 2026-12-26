import React, { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { OrderBar, OrderSheet } from './components/Order';
import { ReservationModal } from './components/ReservationModal';
import { AboutPage } from './pages/AboutPage';
import { CafePage } from './pages/CafePage';
import { CateringPage } from './pages/CateringPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { RestaurantPage } from './pages/RestaurantPage';
import { ExperienceId, GalleryItem } from './types';
import { prefersReducedMotion } from './utils/motion';
import { PAGE_TITLES, pageFromHash } from './utils/routes';

export const App: React.FC = () => {
  const [page, setPage] = useState(pageFromHash);
  const [bookingPlace, setBookingPlace] = useState<ExperienceId | null>(null);
  const [orderOpen, setOrderOpen] = useState(false);
  const [photo, setPhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const showPage = () => {
      flushSync(() => {
        setPage(pageFromHash());
        setBookingPlace(null);
        setOrderOpen(false);
        setPhoto(null);
      });
      window.scrollTo(0, 0);
    };
    const onHashChange = () => {
      // Older browsers have no view transitions and just switch page
      if ('startViewTransition' in document && !prefersReducedMotion()) document.startViewTransition(showPage);
      else showPage();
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
      <OrderBar onOpen={() => setOrderOpen(true)} />
      <MobileActionBar />

      {bookingPlace && <ReservationModal place={bookingPlace} onClose={() => setBookingPlace(null)} />}
      {orderOpen && <OrderSheet onClose={() => setOrderOpen(false)} />}
      {photo && <LightboxModal item={photo} onClose={() => setPhoto(null)} />}
    </div>
  );
};

export default App;
