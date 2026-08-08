import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';
import { X, Sparkles, Eye, Maximize2 } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Lightbox' },
    { id: 'food', label: 'Food Photography' },
    { id: 'interior', label: 'Restaurant Interior' },
    { id: 'kitchen', label: 'Kitchen & Craft' },
    { id: 'experience', label: 'Customer Experience' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((i) => i.category === activeCategory);

  return (
     <div className="pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-sm bg-[#1E1E1E] border border-[#D4A017]/40 text-[#E6C280] text-[10px] font-inter uppercase tracking-[0.25em]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
          <span>Visual Sanctuary</span>
        </motion.div>
        <h1 className="font-playfair text-4xl sm:text-6xl font-bold text-[#F8F6F2]">
          The Light & Atmosphere Gallery
        </h1>
        <p className="font-inter text-xs sm:text-sm text-[#F8F6F2]/70 leading-relaxed max-w-2xl mx-auto">
          Explore our intimate dining spaces, culinary art, master kitchen techniques, and the dark gold elegance of Noodleno.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex justify-center flex-wrap gap-2">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-sm text-[10px] font-inter font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#D4A017] text-[#121212] shadow-md'
                  : 'bg-[#1E1E1E] text-[#F8F6F2]/80 hover:text-[#D4A017] border border-[#D4A017]/30'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredItems.map((item) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={item.id}
            onClick={() => setLightboxItem(item)}
            className="break-inside-avoid relative rounded-sm overflow-hidden border border-[#D4A017]/30 bg-[#1E1E1E] group cursor-pointer shadow-xl hover:border-[#D4A017] transition-all duration-300"
          >
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/30 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-end p-5">
              <span className="text-[9px] font-inter uppercase tracking-[0.2em] font-semibold text-[#D4A017]">
                {item.category}
              </span>
              <h3 className="font-playfair text-xl font-bold text-[#F8F6F2]">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="font-cormorant text-sm italic text-[#E6C280] mt-0.5">
                  {item.subtitle}
                </p>
              )}
              <div className="mt-2.5 inline-flex items-center space-x-1.5 text-[10px] font-inter uppercase tracking-wider text-white">
                <Maximize2 className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>Expand Lightbox</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-5xl w-full bg-[#121212] border border-[#D4A017] rounded-sm overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-sm bg-[#1E1E1E] text-[#F8F6F2] hover:text-[#D4A017] border border-[#D4A017]/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative max-h-[75vh] bg-black flex items-center justify-center">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>

              <div className="p-6 bg-[#1E1E1E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#D4A017]/30">
                <div>
                  <span className="text-[9px] font-inter text-[#D4A017] uppercase tracking-[0.2em]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="font-playfair text-2xl font-bold text-[#F8F6F2]">
                    {lightboxItem.title}
                  </h3>
                  <p className="font-cormorant text-base italic text-[#E6C280]">
                    {lightboxItem.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => setLightboxItem(null)}
                  className="px-6 py-2 bg-[#D4A017] text-[#121212] font-poppins font-bold text-xs uppercase rounded-lg"
                >
                  Close Inspection
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
