import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Page, MenuItem } from '../types';
import { menuSeedData as MENU_ITEMS } from '../data/menuData';
import { RESTAURANT_INFO, REVIEWS } from '../data/restaurantData';
import { Calendar, Utensils, Play, ChevronRight, Star, Flame, Sparkles, Award, ArrowRight, Quote, Clock, Check } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: Page) => void;
  onOpenFilm: () => void;
  onSelectDish: (item: MenuItem) => void;
  onQuickAddToCart: (item: MenuItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenFilm,
  onSelectDish,
  onQuickAddToCart,
}) => {
  const [activeTabCraft, setActiveTabCraft] = useState<'noodles' | 'broth' | 'flame'>('noodles');
  const [seasonalPopupOpen, setSeasonalPopupOpen] = useState(false);

  // Specific required 6 signature dishes for home page section
  const signatureDishes = [
    MENU_ITEMS.find((i) => i.id === 'hot-and-sour-soup')!,
    MENU_ITEMS.find((i) => i.id === 'chicken-shashlik')!,
    MENU_ITEMS.find((i) => i.id === 'chicken-manchurian')!,
    MENU_ITEMS.find((i) => i.id === 'chicken-chilli-dry')!,
    MENU_ITEMS.find((i) => i.id === 'vegetable-chowmein')!,
    MENU_ITEMS.find((i) => i.id === 'chicken-chowmein')!,
   ].filter(Boolean);

  const WINTER_ONLY_IDS = ['corn-soup', 'vegetable-soup', 'hot-and-sour-soup'];

  return (
    <div className="space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen py-5 flex items-center justify-center overflow-hidden">
        {/* Full-screen background image with dark mood lighting */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_dining_ambience_1785447625356.jpg"
            alt="Noodleno Luxury Dining Atmosphere"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-105 animate-pulse-glow"
          />
          {/* Multi-layer luxury dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/75 to-[#121212]/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-transparent to-[#121212]" />
        </div>

        {/* Floating Steam/Particle Decorative Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4A017]/10 rounded-full filter blur-[120px] pointer-events-none animate-float" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8 pt-12">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-sm bg-[#1E1E1E]/90 backdrop-blur-md border border-[#D4A017]/50 text-[#E6C280]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">
               Karachi's Premier Imperial Noodle House
             </span>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#F8F6F2] leading-[1.1]">
              Experience <br />
              <span className="italic font-normal text-[#E6C280]">the Art of </span>
              Authentic <span className="text-[#8B0000]">Chinese</span> Cuisine
            </h1>
            <p className="text-lg sm:text-xl text-[#F8F6F2]/80 max-w-2xl mx-auto italic leading-relaxed">
              "{RESTAURANT_INFO.tagline}. Crafting moments of heritage through the delicate balance of fire, spice, and silk-thin noodles."
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            {/* Explore Menu CTA */}
            <button
              onClick={() => onNavigate('menu')}
              id="hero-menu-cta"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#1E1E1E] hover:bg-[#2A2A2A] text-[#F8F6F2] font-bold text-[11px] uppercase tracking-[0.2em] rounded-sm border border-[#D4A017]/40 hover:border-[#D4A017] transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Utensils className="w-4 h-4 text-[#D4A017]" />
              <span>Explore the Menu</span>
            </button>

            {/* Watch Film CTA */}
            <button
              onClick={onOpenFilm}
              id="hero-film-cta"
              className="w-full sm:w-auto px-6 py-3.5 bg-transparent text-[#E6C280] hover:text-white text-[10px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer group"
            >
              <div className="w-7 h-7 rounded-full bg-[#D4A017]/20 border border-[#D4A017] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-3 h-3 text-[#D4A017] fill-[#D4A017] ml-0.5" />
              </div>
              <span>Watch Film</span>
            </button>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="pt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {RESTAURANT_INFO.stats.map((stat, i) => (
              <div key={i} className="bg-[#1E1E1E] flex flex-col items-center justify-center p-4 border border-[#D4A017]/30 rounded-sm">
                <div className="text-2xl sm:text-3xl font-bold text-[#D4A017]">
                  {stat.value}
                </div>
                <div className="text-[8px] text-[#F8F6F2]/60 uppercase tracking-[0.25em] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. SIGNATURE DISHES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 text-[#D4A017] text-xs uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Masterpiece Selection</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#F8F6F2]">
            Signature Culinary Creations
          </h2>
          <p className="text-xs sm:text-sm text-[#F8F6F2]/70">
            Handpicked by Master Chef Chen Wei. Each dish represents decades of culinary mastery and supreme ingredients.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {signatureDishes.map((dish) => (
            <motion.div
              key={dish.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 overflow-hidden shadow-xl hover:border-[#D4A017] transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Card Image */}
              <div className="relative h-56 overflow-hidden cursor-pointer" onClick={() => onSelectDish(dish)}>
                <img
                  src={dish.image}
                  alt={dish.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-transparent to-transparent opacity-90" />

                {/* Tags */}
                <div className="absolute top-3 left-3 flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 bg-[#121212]/90 backdrop-blur-md text-[#D4A017] border border-[#D4A017]/50 text-[9px] font-bold rounded-sm uppercase tracking-wider">
                    {dish.chineseName}
                  </span>
                  {dish.spiceLevel > 0 && (
                    <span className="px-2 py-0.5 bg-[#8B0000] text-white text-[9px] rounded-sm flex items-center">
                      <Flame className="w-3 h-3 mr-0.5" />
                      {'🔥'.repeat(dish.spiceLevel)}
                    </span>
                  )}
                </div>

                 {/* Price Pill */}
                  <div className="absolute bottom-3 right-3 px-3 py-1 bg-[#121212]/95 backdrop-blur-md border border-[#D4A017] rounded-sm font-bold text-sm text-[#D4A017]">
                    Rs. {dish.price.toFixed(0)}
                  </div>

               {/* Seasonal Badge - Winters Only */}
               {WINTER_ONLY_IDS.includes(dish.id) && (
                 <div className="absolute top-3 right-3 bg-amber-500 text-black font-bold px-2.5 py-1 text-xs rounded shadow-md flex items-center space-x-1">
                   <Calendar className="w-3 h-3" />
                   <span>Winters Only</span>
                 </div>
               )}
              </div>

              {/* Card Details */}
              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3
                    onClick={() => onSelectDish(dish)}
                    className="text-xl font-bold text-[#F8F6F2] group-hover:text-[#D4A017] transition-colors cursor-pointer"
                  >
                    {dish.name}
                  </h3>
                  <p className="text-xs text-[#F8F6F2]/70 leading-relaxed line-clamp-2">
                    {dish.description}
                  </p>
                </div>

                {/* Card Controls */}
                <div className="pt-3 border-t border-[#D4A017]/15 flex items-center justify-between">
                  <button
                    onClick={() => onSelectDish(dish)}
                    className="text-[10px] uppercase tracking-[0.15em] text-[#E6C280] hover:text-[#D4A017] flex items-center space-x-1 transition-colors cursor-pointer"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                   <button
                     onClick={WINTER_ONLY_IDS.includes(dish.id) ? () => setSeasonalPopupOpen(true) : () => onQuickAddToCart(dish)}
                     className="px-3.5 py-1.5 bg-[#121212] hover:bg-[#D4A017] text-[#D4A017] hover:text-[#121212] border border-[#D4A017]/50 rounded-sm text-[10px] uppercase tracking-[0.15em] font-semibold transition-all duration-300 cursor-pointer"
                   >
                     {WINTER_ONLY_IDS.includes(dish.id) ? 'Order' : '+ Quick Order'}
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu Callout */}
        <div className="mt-12 text-center">
          <button
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center space-x-2 px-8 py-3.5 bg-[#1E1E1E] border border-[#D4A017] text-[#D4A017] hover:bg-[#D4A017] hover:text-[#121212] font-bold text-[10px] uppercase tracking-[0.2em] rounded-sm transition-all duration-300 cursor-pointer"
          >
            <span>Explore Complete Imperial Menu (10+ Dishes)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Seasonal Order Popup */}
      {seasonalPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="bg-[#1E1E1E] border border-[#D4A017]/50 rounded-sm p-8 max-w-sm w-full mx-4 text-center space-y-6"
          >
            <div className="flex items-center justify-center space-x-2 text-amber-500">
              <Calendar className="w-5 h-5" />
              <span className="text-xs uppercase tracking-[0.2em] font-bold">Seasonal Item</span>
            </div>
            <h3 className="text-lg font-bold text-[#F8F6F2]">We're so sorry, but this item is only available during the winter season.</h3>
            <p className="text-xs text-[#F8F6F2]/60 leading-relaxed">
              These starter soups are crafted with seasonal ingredients and are only served during the winter months. We apologize for any inconvenience.
            </p>
            <button
              onClick={() => setSeasonalPopupOpen(false)}
              className="w-full px-6 py-2.5 bg-[#D4A017] hover:bg-[#E6C280] text-[#121212] font-bold text-[10px] uppercase tracking-[0.2em] rounded-sm transition-all cursor-pointer"
            >
              Dismiss
            </button>
          </motion.div>
        </div>
      )}

      {/* 3. CRAFT & PHILOSOPHY HIGHLIGHTS */}
      <section className="bg-[#121212] border-y border-[#D4A017]/30 py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Image Showcase */}
            <div className="relative rounded-sm overflow-hidden border border-[#D4A017]/40 shadow-2xl group">
              <img
                src="/src/assets/images/restaurant_interior_1785447702325.jpg"
                alt="Noodleno Open Kitchen Craft"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-80" />

              {/* Floating Quote Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#1E1E1E]/95 backdrop-blur-md rounded-sm border-l-2 border-[#D4A017] border-y border-r border-y-[#D4A017]/30 border-r-[#D4A017]/30 space-y-2">
                <Quote className="w-5 h-5 text-[#D4A017]" />
                <p className="text-lg text-[#F8F6F2] italic">
                  {RESTAURANT_INFO.chef.quote}
                </p>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#E6C280] font-semibold">
                  — Master Chef Chen Wei
                </div>
              </div>
            </div>

            {/* Right Tabs & Explanation */}
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] text-[#D4A017] uppercase tracking-[0.3em] font-semibold">
                  The 3 Pillars of Craft
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F8F6F2]">
                  Uncompromising Culinary Perfection
                </h2>
              </div>

              {/* Tab Selector */}
              <div className="flex border-b border-[#D4A017]/20 space-x-6">
                {[
                  { id: 'noodles', label: 'Hand-Pulled Flour' },
                  { id: 'broth', label: '12-Hour Bone Broth' },
                  { id: 'flame', label: 'Wok Hei Chemistry' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTabCraft(tab.id as any)}
                    className={`pb-3 text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors relative cursor-pointer ${
                      activeTabCraft === tab.id
                        ? 'text-[#D4A017]'
                        : 'text-[#F8F6F2]/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                    {activeTabCraft === tab.id && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4A017]" />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Details */}
              <div className="p-6 bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 space-y-4 text-xs leading-relaxed text-[#F8F6F2]/80">
                {activeTabCraft === 'noodles' && (
                  <div className="space-y-3">
                    <h3 className="text-lg text-[#F8F6F2] font-bold">
                      Hand-Pulled Fresh to Order
                    </h3>
                    <p>
                      Our noodle dough is prepared each dawn using high-protein spring wheat flour and alkaline mineral water. Pulled by hand into 5 classic thickness forms—from delicate Dragon Beard to thick Belt ribbons.
                    </p>
                    <ul className="space-y-2 text-[#E6C280] pt-2">
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-[#D4A017]" />
                        <span>Zero artificial preservatives or instant doughs</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-[#D4A017]" />
                        <span>Boiled in high-altitude copper kettles for exactly 45 seconds</span>
                      </li>
                    </ul>
                  </div>
                )}

                {activeTabCraft === 'broth' && (
                  <div className="space-y-3">
                    <h3 className="text-lg text-[#F8F6F2] font-bold">
                      12-Hour Master Bone Broth
                    </h3>
                    <p>
                      Simmered continuously overnight with Wagyu beef marrow bones, aged Jinhua ham, supreme whole hens, and 18 aromatic medicinal herbs including Sichuan pepper, star anise, and roasted ginger.
                    </p>
                    <ul className="space-y-2 text-[#E6C280] pt-2">
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-[#D4A017]" />
                        <span>Skimmed hourly to maintain crystal clarity and rich collagen</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-[#D4A017]" />
                        <span>Balanced according to traditional Five-Element culinary therapy</span>
                      </li>
                    </ul>
                  </div>
                )}

                {activeTabCraft === 'flame' && (
                  <div className="space-y-3">
                    <h3 className="text-lg text-[#F8F6F2] font-bold">
                      The Breath of the Wok (Wok Hei)
                    </h3>
                    <p>
                      Our heavy carbon steel woks reach temperatures exceeding 800°F over custom high-pressure burners. This intense heat vaporizes oil drops to impart a signature smoky, caramelized aroma to stir-fried dishes.
                    </p>
                    <ul className="space-y-2 text-[#E6C280] pt-2">
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-[#D4A017]" />
                        <span>Executed in under 90 seconds to lock in vegetable crispness</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-[#D4A017]" />
                        <span>Hand-tossed with supreme soy reduction and aged sesame oil</span>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CHEF SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 p-8 sm:p-12 overflow-hidden relative shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Chef Photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-sm overflow-hidden border border-[#D4A017]">
                <img
                  src={RESTAURANT_INFO.chef.image}
                  alt={RESTAURANT_INFO.chef.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-[480px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-60" />

                <div className="absolute bottom-4 left-4 right-4 bg-[#121212]/95 backdrop-blur-md p-3 rounded-sm border border-[#D4A017]/40 text-center">
                  <div className="font-bold text-[#F8F6F2] text-sm">
                    {RESTAURANT_INFO.chef.name}
                  </div>
                  <div className="text-[9px] uppercase tracking-[0.2em] text-[#D4A017] mt-0.5">
                    {RESTAURANT_INFO.chef.title}
                  </div>
                </div>
              </div>
            </div>

            {/* Chef Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 bg-[#8B0000] text-[#E6C280] text-[10px] uppercase tracking-[0.25em] rounded-sm">
                  Master Heritage
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F8F6F2]">
                  28 Years of Imperial Culinary Dedication
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-[#F8F6F2]/80 leading-relaxed">
                {RESTAURANT_INFO.chef.story}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[#121212] rounded-sm border-l-2 border-[#D4A017] border-y border-r border-[#D4A017]/20">
                  <div className="text-xl font-bold text-[#D4A017]">Chengdu Lineage</div>
                  <div className="text-[10px] text-[#F8F6F2]/70 uppercase tracking-wider mt-1">4th Generation Noodle Master</div>
                </div>
                <div className="p-4 bg-[#121212] rounded-sm border-l-2 border-[#D4A017] border-y border-r border-[#D4A017]/20">
                  <div className="text-xl font-bold text-[#D4A017]">Imperial Court</div>
                  <div className="text-[10px] text-[#F8F6F2]/70 uppercase tracking-wider mt-1">12-Year Beijing Apprentice</div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('about')}
                  className="px-6 py-3 bg-[#D4A017] text-[#121212] font-bold text-[10px] uppercase tracking-[0.2em] rounded-sm hover:bg-[#E6C280] transition-colors cursor-pointer"
                >
                  Read Full Brand Story
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-[10px] text-[#D4A017] uppercase tracking-[0.3em] font-semibold">
            Critique & Recognition
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8F6F2]">
            Endorsed by Connoisseurs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="p-6 bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 space-y-4 flex flex-col justify-between shadow-lg hover:border-[#D4A017] transition-colors"
            >
              <div className="space-y-3">
                {/* Rating stars */}
                <div className="flex items-center space-x-1 text-[#D4A017]">
                  {[...Array(rev.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#D4A017]" />
                  ))}
                </div>
                <p className="text-base text-[#F8F6F2]/90 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4A017]/20 flex items-center space-x-3">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#D4A017]"
                />
                <div>
                  <div className="font-bold text-sm text-[#F8F6F2]">
                    {rev.author}
                  </div>
                  <div className="text-[9px] uppercase tracking-[0.15em] text-[#E6C280]">
                    {rev.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};


