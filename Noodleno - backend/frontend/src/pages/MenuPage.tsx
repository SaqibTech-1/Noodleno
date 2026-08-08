import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuCategory, MenuItem } from '../types';
import { Search, Flame, Filter, Sparkles, ShoppingBag, ChevronRight, Check } from 'lucide-react';

interface MenuPageProps {
  onSelectDish: (item: MenuItem) => void;
  onQuickAddToCart: (item: MenuItem) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  onSelectDish,
  onQuickAddToCart,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [showSpicyOnly, setShowSpicyOnly] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch('http://localhost:5000/api/products');
        if (!res.ok) throw new Error('Failed to fetch menu');
        const json = await res.json();
        const products = json.data?.products || [];
        const mapped: MenuItem[] = products.map((p: any) => ({
          id: String(p.id),
          name: p.name,
          chineseName: p.chineseName || undefined,
          category: p.category?.slug || 'main-course',
          price: Number(p.price),
          description: p.description || '',
          fullStory: p.fullStory || undefined,
          image: p.image || '',
          isSignature: p.isSignature || undefined,
          isWinterOnly: p.isWinterOnly || undefined,
          spiceLevel: p.spiceLevel ?? 0,
          dietary: p.dietary || undefined,
          ingredients: p.ingredients || undefined,
          calories: p.calories || undefined,
          prepTimeMinutes: p.prepTimeMinutes || undefined,
        }));
        setMenuItems(mapped);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const categories: { id: MenuCategory; label: string; chinese: string }[] = [
    { id: 'all', label: 'All Dishes', chinese: '全部' },
    { id: 'starters', label: 'Starters', chinese: '开胃菜' },
    { id: 'main-course', label: 'Main Course', chinese: '主菜' },
  ];

  const toggleDietary = (tag: string) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesChinese = item.chineseName?.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        if (!matchesName && !matchesChinese && !matchesDesc) {
          return false;
        }
      }

      if (showSpicyOnly && item.spiceLevel === 0) {
        return false;
      }

      if (selectedDietary.length > 0) {
        const itemTags = item.dietary || [];
        const matchesAllDietary = selectedDietary.every((tag) =>
          itemTags.includes(tag as any)
        );
        if (!matchesAllDietary) return false;
      }

      return true;
    });
  }, [menuItems, activeCategory, searchQuery, showSpicyOnly, selectedDietary]);

  if (loading) {
    return (
      <div className="pb-24 max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-sm bg-[#1E1E1E] border border-[#D4A017]/40 text-[#E6C280] text-[10px] uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
            <span>Imperial Culinary Selection</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-[#F8F6F2]">Our Craft Menu</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 overflow-hidden shadow-xl animate-pulse">
                <div className="h-56 bg-[#121212]" />
                <div className="p-5 space-y-4">
                  <div className="h-6 bg-[#121212] rounded w-3/4" />
                  <div className="h-4 bg-[#121212] rounded w-full" />
                  <div className="h-4 bg-[#121212] rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pb-24 max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8 text-center space-y-4">
        <h1 className="text-4xl sm:text-6xl font-bold text-[#F8F6F2]">Our Craft Menu</h1>
        <p className="text-sm text-red-400">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2.5 bg-[#D4A017] text-[#121212] text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
     <div className="pb-24 max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8 space-y-12">
      {/* Menu Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-sm bg-[#1E1E1E] border border-[#D4A017]/40 text-[#E6C280] text-[10px] uppercase tracking-[0.25em]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
          <span>Imperial Culinary Selection</span>
        </motion.div>
        <h1 className="text-4xl sm:text-6xl font-bold text-[#F8F6F2]">
          Our Craft Menu
        </h1>
        <p className="text-xs sm:text-sm text-[#F8F6F2]/70 leading-relaxed max-w-2xl mx-auto">
          Prepared fresh to order using organic heritage wheat, 12-hour simmered broths, and authentic Chinese spices. Select any dish to customize noodle style and spice levels.
        </p>
      </div>

      {/* Search Bar & Dietary Filter Pills */}
      <div className="bg-[#1E1E1E] p-5 rounded-sm border border-[#D4A017]/30 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Live Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-[#D4A017]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes (e.g. Wagyu, Chow Mein, Dumplings)..."
              className="w-full bg-[#121212] text-[#F8F6F2] placeholder-[#F8F6F2]/40 text-xs pl-10 pr-4 py-3 rounded-sm border border-[#D4A017]/30 focus:outline-none focus:border-[#D4A017]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-[10px] uppercase tracking-wider text-[#E6C280] hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Dietary Filter Toggles */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setShowSpicyOnly(!showSpicyOnly)}
              className={`px-3 py-2 rounded-sm text-[10px] uppercase tracking-wider font-semibold flex items-center space-x-1 transition-all cursor-pointer ${
                showSpicyOnly
                  ? 'bg-[#8B0000] text-white border border-[#D4A017]'
                  : 'bg-[#121212] text-[#F8F6F2]/70 border border-[#D4A017]/30 hover:border-[#D4A017]'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-[#D4A017]" />
              <span>Spicy Dishes</span>
            </button>

            {[
              { id: 'chef-special', label: "Chef's Special" },
              { id: 'vegetarian', label: 'Vegetarian' },
              { id: 'gluten-free', label: 'Gluten-Free' },
            ].map((diet) => {
              const active = selectedDietary.includes(diet.id);
              return (
                <button
                  key={diet.id}
                  onClick={() => toggleDietary(diet.id)}
                  className={`px-3 py-2 rounded-sm text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-[#D4A017] text-[#121212] font-bold'
                      : 'bg-[#121212] text-[#F8F6F2]/70 border border-[#D4A017]/30 hover:border-[#D4A017]'
                  }`}
                >
                  {diet.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-4 scrollbar-none">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 rounded-sm text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all duration-300 flex items-center space-x-1.5 cursor-pointer ${
                isActive
                  ? 'bg-[#D4A017] text-[#121212] shadow-md'
                  : 'bg-[#1E1E1E] text-[#F8F6F2]/80 hover:text-[#D4A017] border border-[#D4A017]/30'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[9px] normal-case tracking-normal ${isActive ? 'text-[#121212]' : 'text-[#E6C280]'}`}>
                ({cat.chinese})
              </span>
            </button>
          );
        })}
      </div>

      {/* Dish Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-20 bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 space-y-4">
          <div className="text-3xl text-[#D4A017]">🍜</div>
          <h3 className="text-xl text-[#F8F6F2]">No dishes match your filter</h3>
          <p className="text-xs text-[#F8F6F2]/60">
            Try resetting your search query or dietary filters.
          </p>
          <button
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
              setSelectedDietary([]);
              setShowSpicyOnly(false);
            }}
            className="px-6 py-2.5 bg-[#D4A017] text-[#121212] text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredItems.map((dish) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={dish.id}
                className="bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 overflow-hidden shadow-xl hover:border-[#D4A017] transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Image */}
                <div
                  className="relative h-56 overflow-hidden cursor-pointer"
                  onClick={() => onSelectDish(dish)}
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-transparent to-transparent opacity-80" />

                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    {dish.chineseName && (
                      <span className="px-2.5 py-0.5 bg-[#121212]/90 backdrop-blur-md text-[#D4A017] border border-[#D4A017]/50 text-[9px] font-bold rounded-sm uppercase tracking-wider">
                        {dish.chineseName}
                      </span>
                    )}
                    {dish.isSignature && (
                      <span className="px-2.5 py-0.5 bg-[#8B0000] text-[#E6C280] text-[9px] font-bold rounded-sm uppercase tracking-wider">
                        Signature
                      </span>
                    )}
                  </div>

                   <div className="absolute bottom-3 right-3 px-3 py-1 bg-[#121212]/95 backdrop-blur-md border border-[#D4A017] rounded-sm font-bold text-sm text-[#D4A017]">
                     Rs. {dish.price.toFixed(0)}
                   </div>
                </div>

                {/* Content */}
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

                  {/* Actions */}
                  <div className="pt-3 border-t border-[#D4A017]/15 flex items-center justify-between">
                    <button
                      onClick={() => onSelectDish(dish)}
                      className="text-[10px] uppercase tracking-[0.15em] text-[#E6C280] hover:text-[#D4A017] flex items-center space-x-1 transition-colors cursor-pointer"
                    >
                      <span>Customize</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onQuickAddToCart(dish)}
                      className="px-3.5 py-1.5 bg-[#121212] hover:bg-[#D4A017] text-[#D4A017] hover:text-[#121212] border border-[#D4A017]/50 rounded-sm text-[10px] uppercase tracking-[0.15em] font-semibold transition-all duration-300 flex items-center space-x-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>+ Order</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};
