import React, { useState } from 'react';
import { Page, MenuItem, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MenuPage } from './pages/MenuPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { DishDetailModal } from './components/DishDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { FilmModal } from './components/FilmModal';
import { SeasonalRestrictionModal } from './components/SeasonalRestrictionModal';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [filmModalOpen, setFilmModalOpen] = useState(false);
  const [seasonalPopupOpen, setSeasonalPopupOpen] = useState(false);
  const [restrictedItem, setRestrictedItem] = useState<MenuItem | null>(null);

  // Cart Handlers
  const handleAddToCart = (
    item: MenuItem,
    quantity: number = 1,
    noodleType?: string,
    spiceOverride?: number
  ) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (ci) => ci.item.id === item.id && ci.noodleType === noodleType
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [
        ...prev,
        {
          item,
          quantity,
          noodleType,
          spiceLevelOverride: spiceOverride,
        },
      ];
    });
  };

  const handleQuickAddToCart = (item: MenuItem) => {
    if (item.isWinterOnly) {
      setRestrictedItem(item);
      setSeasonalPopupOpen(true);
      return;
    }
    handleAddToCart(item, 1);
  };

  const handleSeasonalAttempt = (item: MenuItem) => {
    setRestrictedItem(item);
    setSeasonalPopupOpen(true);
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    setCartItems((prev) => {
      if (newQty <= 0) {
        return prev.filter((_, i) => i !== index);
      }
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="min-h-screen bg-[#121212] text-[#F8F6F2] selection:bg-[#D4A017] selection:text-[#121212] flex flex-col justify-between  border-[#1E1E1E]">
      {/* Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onOpenCart={() => setCartDrawerOpen(true)}
        cartCount={cartCount}
      />

      {/* Main Active Page View */}
      <main className="flex-1 pt-24">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={setCurrentPage}
            onOpenFilm={() => setFilmModalOpen(true)}
            onSelectDish={(dish) => setSelectedDish(dish)}
            onQuickAddToCart={handleQuickAddToCart}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'menu' && (
          <MenuPage
            onSelectDish={(dish) => setSelectedDish(dish)}
            onQuickAddToCart={handleQuickAddToCart}
          />
        )}

        {currentPage === 'gallery' && <GalleryPage />}

        {currentPage === 'contact' && <ContactPage />}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={setCurrentPage}
      />

      {/* Modals & Slide-overs */}
      <DishDetailModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={handleAddToCart}
        onSeasonalAttempt={handleSeasonalAttempt}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />

      <FilmModal
        isOpen={filmModalOpen}
        onClose={() => setFilmModalOpen(false)}
      />

      {/* Seasonal Order Restriction Popup */}
      <AnimatePresence>
        {seasonalPopupOpen && (
          <SeasonalRestrictionModal
            item={restrictedItem}
            isOpen={seasonalPopupOpen}
            onClose={() => {
              setSeasonalPopupOpen(false);
              setRestrictedItem(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}


