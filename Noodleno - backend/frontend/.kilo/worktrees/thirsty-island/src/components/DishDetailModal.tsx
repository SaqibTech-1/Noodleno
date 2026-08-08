import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem } from '../types';
import { X, Flame, Plus, Minus, ShoppingBag, CheckCircle, Clock, Sparkles } from 'lucide-react';

interface DishDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, noodleType?: string, spiceOverride?: number) => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedNoodle, setSelectedNoodle] = useState('Hand-Pulled Classic Thin');
  const [spiceLevel, setSpiceLevel] = useState<number>(item?.spiceLevel || 0);
  const [added, setAdded] = useState(false);

  if (!item) return null;

  const handleAdd = () => {
    onAddToCart(item, quantity, item.category === 'noodles' ? selectedNoodle : undefined, spiceLevel);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#000000]/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl bg-[#1E1E1E] text-[#F8F6F2] border border-[#D4A017]/40 rounded-sm shadow-2xl overflow-hidden my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-sm bg-[#121212]/90 text-[#F8F6F2] hover:text-[#D4A017] border border-[#D4A017]/40 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left: Dish Image & Tags */}
            <div className="relative h-64 md:h-full min-h-[280px] overflow-hidden bg-[#121212]">
              <img
                src={item.image}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform transition-transform duration-700 hover:scale-105 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-transparent to-transparent opacity-80" />

              {/* Tags overlay */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 z-10">
                {item.isSignature && (
                  <span className="px-2.5 py-0.5 bg-[#D4A017] text-[#121212] font-inter font-bold text-[9px] uppercase tracking-wider rounded-sm shadow-md">
                    Chef Signature
                  </span>
                )}
                {item.dietary?.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 bg-[#121212]/90 backdrop-blur-md text-[#E6C280] border border-[#D4A017]/40 font-inter text-[9px] rounded-sm uppercase tracking-wider"
                  >
                    {tag.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Details & Customizations */}
            <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Title & Price */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-cormorant text-lg font-semibold text-[#E6C280]">
                      {item.chineseName}
                    </span>
                     <span className="font-playfair text-xl font-bold text-[#D4A017]">
                       Rs. {item.price.toFixed(0)}
                     </span>
                  </div>
                  <h2 className="font-playfair text-2xl font-bold text-[#F8F6F2] mt-0.5">
                    {item.name}
                  </h2>
                </div>

                {/* Description & Heritage Story */}
                <p className="font-inter text-xs text-[#F8F6F2]/80 leading-relaxed">
                  {item.description}
                </p>

                {item.fullStory && (
                  <div className="p-3 bg-[#121212] border-l-2 border-[#D4A017] rounded-r-sm space-y-1">
                    <div className="font-inter text-[10px] font-bold text-[#D4A017] uppercase tracking-wider flex items-center space-x-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Culinary Heritage</span>
                    </div>
                    <p className="font-cormorant text-sm text-[#F8F6F2]/80 italic">
                      "{item.fullStory}"
                    </p>
                  </div>
                )}

                {/* Noodle Customization (if category === 'noodles') */}
                {item.category === 'noodles' && (
                  <div className="space-y-2 pt-2 border-t border-[#D4A017]/20">
                    <label className="font-inter text-[10px] uppercase tracking-wider font-semibold text-[#E6C280]">
                      Choose Hand-Pulled Noodle Style
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        'Hand-Pulled Thin',
                        'Wide Flat Ribbon',
                        'Dragon Beard Ultra-Fine',
                        'Buckwheat Wheat Blend',
                      ].map((style) => (
                        <button
                          key={style}
                          type="button"
                          onClick={() => setSelectedNoodle(style)}
                          className={`px-3 py-2 rounded-sm text-left text-[10px] font-inter uppercase tracking-wider transition-all border cursor-pointer ${
                            selectedNoodle === style
                              ? 'bg-[#121212] border-[#D4A017] text-[#D4A017] font-bold'
                              : 'bg-[#121212]/40 border-[#D4A017]/20 text-[#F8F6F2]/70'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Spice Level Selector */}
                <div className="space-y-2 pt-2 border-t border-[#D4A017]/20">
                  <div className="flex items-center justify-between">
                    <label className="font-inter text-[10px] uppercase tracking-wider font-semibold text-[#E6C280] flex items-center space-x-1">
                      <Flame className="w-3.5 h-3.5 text-[#8B0000]" />
                      <span>Spice Level Customization</span>
                    </label>
                    <span className="text-[10px] font-inter text-[#F8F6F2]/60">
                      {spiceLevel === 0 && 'Mild (No Chili)'}
                      {spiceLevel === 1 && 'Slight Warmth'}
                      {spiceLevel === 2 && 'Authentic Sichuan Spice'}
                      {spiceLevel === 3 && 'Extra Fiery Mala'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {[0, 1, 2, 3].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSpiceLevel(level)}
                        className={`flex-1 py-1.5 rounded-sm text-xs font-inter font-medium border transition-all cursor-pointer ${
                          spiceLevel === level
                            ? 'bg-[#8B0000] text-white border-[#D4A017]'
                            : 'bg-[#121212] text-[#F8F6F2]/60 border-[#D4A017]/20 hover:border-[#D4A017]/40'
                        }`}
                      >
                        {level === 0 ? 'None' : '🔥'.repeat(level)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ingredients tag list */}
                {item.ingredients && (
                  <div className="space-y-1 pt-2">
                    <span className="font-inter text-[9px] text-[#E6C280] uppercase tracking-[0.2em]">
                      Key Fresh Ingredients
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {item.ingredients.map((ing) => (
                        <span
                          key={ing}
                          className="px-2 py-0.5 bg-[#121212] text-[#F8F6F2]/70 text-[9px] font-inter uppercase tracking-wider rounded-sm border border-[#D4A017]/30"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Add to Cart Bar */}
              <div className="pt-4 border-t border-[#D4A017]/20 flex items-center space-x-4">
                <div className="flex items-center bg-[#121212] border border-[#D4A017]/30 rounded-sm px-2 py-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1 text-[#F8F6F2]/70 hover:text-[#D4A017] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 font-inter text-xs font-bold text-[#F8F6F2]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1 text-[#F8F6F2]/70 hover:text-[#D4A017] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  disabled={added}
                  className={`flex-1 py-3.5 rounded-sm font-inter font-bold text-[10px] uppercase tracking-[0.2em] flex items-center justify-center space-x-2 transition-all duration-300 ${
                    added
                      ? 'bg-green-700 text-white'
                      : 'bg-[#D4A017] text-[#121212] hover:bg-[#E6C280] shadow-md cursor-pointer'
                  }`}
                >
                  {added ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>Added to Order</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                       <span>Add to Order • Rs. {(item.price * quantity).toFixed(0)}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
