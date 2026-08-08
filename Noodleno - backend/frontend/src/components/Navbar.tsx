import React, { useState } from 'react';
import { Page } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { NoodlenoLogo } from './NoodlenoLogo';
import { Calendar, ShoppingBag, Menu as MenuIcon, X, ChevronRight, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onOpenCart: () => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenCart,
  cartCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: Page; label: string; chinese: string }[] = [
    { id: 'home', label: 'Home', chinese: '首页' },
    { id: 'about', label: 'About', chinese: '关于我们' },
    { id: 'menu', label: 'Menu', chinese: '御膳菜单' },
    { id: 'gallery', label: 'Gallery', chinese: '光影廊' },
    { id: 'contact', label: 'Contact', chinese: '联系预定' },
  ];

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-[#121212]/95 backdrop-blur-md border-b border-[#D4A017]/20 py-2 lg:py-5 min-h-14 lg:min-h-[90px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between flex-wrap md:flex-nowrap gap-3">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="text-left focus:outline-none group cursor-pointer flex-shrink-0"
            id="nav-logo-btn"
          >
            <NoodlenoLogo showTagline={true} size="xl" className="[&>img]:w-16 [&>img]:h-16 lg:[&>img]:w-24 lg:[&>img]:h-24" />
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1 lg:space-x-2 bg-[#1E1E1E]/90 backdrop-blur-md px-4 py-1.5 rounded-sm border border-[#D4A017]/30">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`relative px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] font-medium transition-all duration-300 rounded-sm cursor-pointer flex items-center space-x-1.5 ${
                    isActive
                      ? 'text-[#121212] font-bold'
                      : 'text-[#F8F6F2]/80 hover:text-[#D4A017]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-gradient-to-r from-[#D4A017] to-[#E6C280] rounded-sm shadow-md shadow-[#D4A017]/30"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  <span
                    className={`relative z-10 text-[9px] opacity-75 normal-case tracking-normal hidden lg:inline ${
                      isActive ? 'text-[#121212]' : 'text-[#E6C280]'
                    }`}
                  >
                    {item.chinese}
                  </span>
                </button>
              );
            })}
          </nav>

           {/* Action Controls (Cart) */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              id="nav-cart-btn"
              className="relative p-2.5 rounded-sm bg-[#1E1E1E] text-[#F8F6F2] hover:text-[#D4A017] border border-[#D4A017]/40 hover:border-[#D4A017] transition-all duration-300 group cursor-pointer"
              title="View Cart & Orders"
            >
              <ShoppingBag className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#8B0000] text-[#F8F6F2] text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-[#D4A017]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Explore Menu CTA */}
            <button
              onClick={() => handleNavClick('menu')}
              id="nav-reserve-btn"
              className="px-5 py-2.5 border border-[#D4A017] text-[#D4A017] hover:bg-[#D4A017] hover:text-[#121212] text-[10px] font-bold uppercase tracking-[0.2em] transition-colors rounded-sm flex items-center space-x-2 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Explore Menu</span>
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenCart}
              id="mobile-nav-cart-btn"
              className="relative p-1.5 lg:p-2 rounded-full bg-[#1E1E1E] text-[#F8F6F2] border border-[#D4A017]/30"
            >
              <ShoppingBag className="w-4 h-4 lg:w-5 lg:h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#8B0000] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              className="p-1.5 lg:p-2 rounded-lg bg-[#1E1E1E] text-[#F8F6F2] border border-[#D4A017]/30 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 lg:w-6 lg:h-6 text-[#D4A017]" /> : <MenuIcon className="w-5 h-5 lg:w-6 lg:h-6" />}
            </button>
          </div>
        </div>
        
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#121212]/95 backdrop-blur-xl px-6 pt-30 lg:pt-24 pb-10 flex flex-col justify-between lg:hidden"
          >
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-widest text-[#E6C280] mb-4 border-b border-[#D4A017]/20 pb-2">
                Navigation
              </div>
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left py-2.5 lg:py-3 px-4 rounded-xl flex items-center justify-between text-[15px] lg:text-lg transition-all ${
                      isActive
                        ? 'bg-[#1E1E1E] text-[#D4A017] border border-[#D4A017]/30 font-bold'
                        : 'text-[#F8F6F2]/80 hover:text-[#D4A017]'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span>{item.label}</span>
                      <span className="text-xs text-[#E6C280] hidden lg:inline">
                        ({item.chinese})
                      </span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#D4A017]/60" />
                  </button>
                );
              })}
            </div>

            <div className="space-y-3 pt-6 border-t border-[#D4A017]/20">
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="w-full py-3 lg:py-3.5 bg-[#1E1E1E] text-[#F8F6F2] text-xs rounded-xl flex items-center justify-center space-x-2 border border-[#D4A017]/30"
              >
                <PhoneCall className="w-4 h-4 text-[#D4A017]" />
                <span>Direct Concierge: {RESTAURANT_INFO.phone}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};


