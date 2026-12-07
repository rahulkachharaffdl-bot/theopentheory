import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { BookTourModal } from './components/BookTourModal';
import { ScrollToTop } from './components/ScrollToTop';
import { BrandPreloader } from './components/animations/BrandPreloader';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SpacesPage } from './pages/SpacesPage';
import { MembershipPage } from './pages/MembershipPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [defaultTourSpace, setDefaultTourSpace] = useState<string | undefined>(undefined);

  const handleOpenTourModal = (spaceName?: string) => {
    setDefaultTourSpace(spaceName);
    setTourModalOpen(true);
  };

  const handleCloseTourModal = () => {
    setTourModalOpen(false);
    setDefaultTourSpace(undefined);
  };

  return (
    <BrowserRouter>
      {/* Luxury Brand Intro Preloader */}
      <BrandPreloader />

      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#171717] font-body selection:bg-[#B28B61]/25 selection:text-[#172A45]">
        {/* Top Navigation */}
        <Header onOpenTourModal={() => handleOpenTourModal()} />

        {/* Page Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenTourModal={() => handleOpenTourModal()} />} />
            <Route path="/about" element={<AboutPage onOpenTourModal={() => handleOpenTourModal()} />} />
            <Route path="/spaces" element={<SpacesPage onOpenTourModal={(space) => handleOpenTourModal(space)} />} />
            <Route path="/membership" element={<MembershipPage onOpenTourModal={(space) => handleOpenTourModal(space)} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer onOpenTourModal={() => handleOpenTourModal()} />

        {/* Floating WhatsApp Action on Every Page */}
        <WhatsAppButton />

        {/* Global Book a Tour Modal */}
        <BookTourModal
          isOpen={tourModalOpen}
          onClose={handleCloseTourModal}
          defaultSpace={defaultTourSpace}
        />
      </div>
    </BrowserRouter>
  );
}
