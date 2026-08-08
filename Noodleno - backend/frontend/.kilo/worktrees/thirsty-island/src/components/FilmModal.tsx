import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Volume2, Sparkles, Award } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface FilmModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FilmModal: React.FC<FilmModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#000000]/90 backdrop-blur-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl bg-[#121212] border border-[#D4A017] rounded-sm overflow-hidden shadow-2xl"
        >
          {/* Top Bar */}
          <div className="p-4 bg-[#1E1E1E] border-b border-[#D4A017]/30 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-[10px] font-inter uppercase tracking-[0.2em] text-[#E6C280]">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
              <span className="font-bold">Noodleno Cinema • The Craft of Wok & Flour</span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-sm hover:bg-[#2A2A2A] text-[#F8F6F2] hover:text-[#D4A017] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Film Stage Simulation */}
          <div className="relative aspect-video bg-black overflow-hidden flex items-center justify-center group">
            <img
              src="/src/assets/images/hero_dining_ambience_1785447625356.jpg"
              alt="Cinematic Experience"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-[#121212]/50" />

            {/* Simulated Animated Flame & Steam Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#D4A017]/20 border border-[#D4A017] flex items-center justify-center cursor-pointer transform hover:scale-110 transition-transform">
                <Play className="w-7 h-7 text-[#D4A017] fill-[#D4A017] ml-1" />
              </div>

              <div className="space-y-1">
                <div className="font-playfair text-2xl md:text-3xl text-[#F8F6F2] font-bold">
                  "Every Strand Has a Soul"
                </div>
                <div className="font-cormorant text-base text-[#E6C280] italic">
                  Directed by Master Chef Chen Wei • 4K HDR Culinary Atmosphere
                </div>
              </div>

              <div className="flex items-center space-x-2 px-4 py-1.5 bg-[#1E1E1E]/90 backdrop-blur-md rounded-sm border border-[#D4A017]/30 text-[10px] font-inter uppercase tracking-wider text-[#F8F6F2]">
                <Volume2 className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>Ambient Guzheng & Wok Soundscape Active</span>
              </div>
            </div>
          </div>

          {/* Details footer */}
          <div className="p-6 bg-[#1E1E1E] flex flex-col sm:flex-row items-center justify-between gap-4 font-inter text-xs text-[#F8F6F2]/80">
            <div>
              <strong className="text-[#D4A017]">The Noodleno Promise:</strong> 100% organic hand-milled wheat flour, zero artificial additives, simmered for 12 hours with 18 rare medicinal herbs.
            </div>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-[#D4A017] text-[#121212] font-inter font-bold text-[10px] uppercase tracking-[0.2em] rounded-sm hover:bg-[#E6C280] transition-colors flex-shrink-0 cursor-pointer"
            >
              Explore Menu
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
