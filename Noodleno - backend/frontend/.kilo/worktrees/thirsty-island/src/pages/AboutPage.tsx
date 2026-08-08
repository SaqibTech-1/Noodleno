import React from 'react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO, TIMELINE } from '../data/restaurantData';
import { Sparkles, Award, HeartHandshake, Flame, Utensils, Box, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Page } from '../types';

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const fiveElements = [
    { title: 'Sweet (甘)', desc: 'Rock sugar glaze & caramelized shallots to harmonize spices.', symbol: '☯' },
    { title: 'Sour (酸)', desc: 'Aged Shanxi black vinegar for digestive vitality and brightness.', symbol: '☯' },
    { title: 'Salty (咸)', desc: 'Supreme naturally-fermented sea salt & Cantonese light soy.', symbol: '☯' },
    { title: 'Bitter (苦)', desc: 'Pre-Qingming tea tannins & dried tangerine peel undertones.', symbol: '☯' },
    { title: 'Umami (鲜)', desc: '12-hour simmered marrow bones & wild black truffle essence.', symbol: '☯' },
  ];

  return (
     <div className="pb-20 space-y-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-sm bg-[#1E1E1E] border border-[#D4A017]/40 text-[#E6C280] text-[10px] font-inter uppercase tracking-[0.25em]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
          <span>Our Heritage & Philosophy</span>
        </motion.div>
        <h1 className="font-playfair text-4xl sm:text-6xl font-bold text-[#F8F6F2]">
          The Noodleno Legacy
        </h1>
        <p className="font-inter text-xs sm:text-sm text-[#F8F6F2]/70 leading-relaxed max-w-2xl mx-auto">
          Founded in 2018 by Master Chef Chen Wei, Noodleno was born from a singular mission: to restore the dignity, art, and meditative reverence of authentic Chinese hand-pulled noodles.
        </p>
      </div>

      {/* Main Story & Photographs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 font-inter text-xs sm:text-sm text-[#F8F6F2]/80 leading-relaxed">
          <div className="space-y-2 border-l-2 border-[#D4A017] pl-4">
            <h2 className="font-playfair text-2xl font-bold text-[#F8F6F2]">
              Ancestral Techniques Meets Modern Gastronomy
            </h2>
            <div className="text-[#E6C280] font-cormorant text-base italic">
              "A bowl of noodles should tell the story of the soil, the wheat, and the hands that pulled it."
            </div>
          </div>

          <p>
            In an era dominated by mass-manufactured dry pasta and automated machinery, Noodleno stands as an oasis of true culinary craftsmanship. Every morning before dawn, our master chefs mill organic heritage wheat grains to create live dough with precise elasticity.
          </p>

          <p>
            Our open kitchen operates like an acoustic orchestra. Guests seated at the mahogany counter witness dough transformed into delicate threads through rhythm, tension, and centuries of muscle memory.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-[#D4A017] flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-playfair font-bold text-white text-sm">Zero Preservatives</div>
                <div className="text-[10px] text-[#F8F6F2]/60 font-inter">100% natural organic wheat</div>
              </div>
            </div>
            <div className="p-4 bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 flex items-start space-x-3">
              <Award className="w-5 h-5 text-[#D4A017] flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-playfair font-bold text-white text-sm">Michelin Recommended</div>
                 <div className="text-[10px] text-[#F8F6F2]/60 font-inter">Karachi 2026</div>
              </div>
            </div>
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <img
              src="/src/assets/images/master_chef_portrait_1785447681752.jpg"
              alt="Master Chef Chen"
              referrerPolicy="no-referrer"
              className="w-full h-64 object-cover rounded-sm border border-[#D4A017]/30 shadow-lg"
            />
            <img
              src="/src/assets/images/artisan_dumplings_1785447662193.jpg"
              alt="Artisan Dim Sum"
              referrerPolicy="no-referrer"
              className="w-full h-44 object-cover rounded-sm border border-[#D4A017]/30 shadow-lg"
            />
          </div>
          <div className="space-y-4 pt-6">
            <img
              src="/src/assets/images/signature_beef_noodles_1785447644297.jpg"
              alt="Signature Beef Noodles"
              referrerPolicy="no-referrer"
              className="w-full h-44 object-cover rounded-sm border border-[#D4A017]/30 shadow-lg"
            />
            <img
              src="/src/assets/images/restaurant_interior_1785447702325.jpg"
              alt="Restaurant Interior"
              referrerPolicy="no-referrer"
              className="w-full h-64 object-cover rounded-sm border border-[#D4A017]/30 shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* 5 Elements Philosophy Section */}
      <div className="bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 p-8 sm:p-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[10px] font-inter text-[#D4A017] uppercase tracking-[0.25em] font-semibold">
            Traditional Chinese Culinary Science
          </span>
          <h2 className="font-playfair text-3xl font-bold text-[#F8F6F2]">
            The 5 Elements of Taste Harmony
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {fiveElements.map((elem, idx) => (
            <div
              key={idx}
              className="p-5 bg-[#121212] rounded-sm border border-[#D4A017]/20 hover:border-[#D4A017] transition-all space-y-3"
            >
              <div className="text-2xl text-[#D4A017] font-serif">{elem.symbol}</div>
              <h3 className="font-playfair text-base font-bold text-[#F8F6F2]">
                {elem.title}
              </h3>
              <p className="font-inter text-xs text-[#F8F6F2]/70 leading-relaxed">
                {elem.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* TIMELINE DESIGN */}
      <div className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[10px] font-inter text-[#D4A017] uppercase tracking-[0.25em] font-semibold">
            Milestones & Honors
          </span>
          <h2 className="font-playfair text-3xl font-bold text-[#F8F6F2]">
            Our Journey Through Time
          </h2>
        </div>

        <div className="relative border-l-2 border-[#D4A017]/40 ml-4 sm:ml-32 space-y-12 pl-6">
          {TIMELINE.map((event, idx) => (
            <div key={idx} className="relative group">
              {/* Gold Dot */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-sm bg-[#D4A017] border-2 border-[#121212]" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <span className="font-playfair text-2xl font-bold text-[#D4A017] sm:-ml-28 sm:absolute sm:-left-6">
                  {event.year}
                </span>
                <div className="p-6 bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 group-hover:border-[#D4A017] transition-colors space-y-2 flex-1">
                  <h3 className="font-playfair text-xl font-bold text-[#F8F6F2]">
                    {event.title}
                  </h3>
                  <p className="font-inter text-xs text-[#F8F6F2]/70 leading-relaxed">
                    {event.description}
                  </p>
                  {event.achievement && (
                    <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#121212] text-[#E6C280] text-[10px] font-inter uppercase tracking-wider rounded-sm border border-[#D4A017]/30">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A017]" />
                      <span>{event.achievement}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Luxury Packaging & Delivery Showcase */}
      <div className="bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 p-8 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 text-[#D4A017] text-[10px] font-inter uppercase tracking-[0.25em]">
            <Box className="w-4 h-4" />
            <span>Luxury Packaging Design</span>
          </div>
          <h2 className="font-playfair text-3xl font-bold text-[#F8F6F2]">
            Takeaway Reimagined as Fine Giftware
          </h2>
          <p className="font-inter text-xs sm:text-sm text-[#F8F6F2]/80 leading-relaxed">
            Every Noodleno delivery order is presented in our signature gold-embossed thermal box with separated broth compartments. Your noodles arrive at exact serving temperature with zero sogginess.
          </p>
          <button
            onClick={() => onNavigate('menu')}
            className="px-6 py-3 bg-[#D4A017] text-[#121212] font-inter font-bold text-[10px] uppercase tracking-[0.2em] rounded-sm hover:bg-[#E6C280] transition-colors cursor-pointer"
          >
            Order Luxury Box Delivery
          </button>
        </div>

        <div className="relative h-64 rounded-sm overflow-hidden border border-[#D4A017]/40 shadow-xl">
          <img
            src="/src/assets/images/hero_dining_ambience_1785447625356.jpg"
            alt="Luxury Packaging"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-4 left-4 right-4 bg-[#121212]/95 backdrop-blur-md p-3.5 rounded-sm text-center border border-[#D4A017]/40">
            <span className="font-playfair font-bold text-sm text-[#D4A017]">
              Thermal Gold Box • Sealed Freshness Guaranteed
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
