import React from 'react';
import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';
import { MenuItem } from '../types';

interface SeasonalRestrictionModalProps {
  isOpen: boolean;
  item: MenuItem | null;
  onClose: () => void;
}

export const SeasonalRestrictionModal: React.FC<SeasonalRestrictionModalProps> = ({
  isOpen,
  item,
  onClose,
}) => {
  if (!isOpen || !item) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2 }}
        className="bg-[#1E1E1E] border border-[#D4A017]/50 rounded-sm p-8 max-w-sm w-full mx-4 text-center space-y-6"
      >
        <div className="flex items-center justify-center space-x-2 text-amber-500">
          <Calendar className="w-5 h-5" />
          <span className="text-xs uppercase tracking-[0.2em] font-bold">
            Seasonal Item
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#F8F6F2]">
          We're so sorry, but this item is only available during the winter
          season.
        </h3>

        <p className="text-xs text-[#F8F6F2]/60 italic leading-relaxed">
          "<span className="text-[#E6C280]">{item.name}</span>" is crafted with
          seasonal ingredients and is only served during the winter months. We
          apologize for any inconvenience.
        </p>

        <button
          onClick={onClose}
          className="w-full px-6 py-2.5 bg-[#D4A017] hover:bg-[#E6C280] text-[#121212] font-bold text-[10px] uppercase tracking-[0.2em] rounded-sm transition-all cursor-pointer"
        >
          Dismiss
        </button>
      </motion.div>
    </motion.div>
  );
};
