import React, { useState } from 'react';
import { NoodlenoLogo } from './NoodlenoLogo';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { Page } from '../types';
import { Mail, Phone, MapPin, Clock, Send, Instagram, Facebook, Youtube, Award, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#0B0B0B] text-[#F8F6F2] border-t border-[#D4A017]/20 pt-16 pb-12 relative overflow-hidden">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4A017]/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#8B0000]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-[#1E1E1E]">
          {/* Column 1: Brand Info */}
          <div className="space-y-5">
            <NoodlenoLogo showTagline size="lg" />
            <p className="text-xs text-[#F8F6F2]/70 leading-relaxed pt-2">
              Combining 100 years of ancestral Chinese hand-pulled noodle traditions with modern Western fine dining artistry. Crafted daily with organic wheat and 12-hour master broths.
            </p>
            {/* <div className="flex items-center space-x-2 pt-2 text-xs text-[#E6C280]">
              <Award className="w-4 h-4 text-[#D4A017]" />
              <span className="text-sm italic">Recognized by Michelin Guide 2026</span>
            </div> */}
          </div>

          {/* Column 2: Hours & Dining */}
          <div className="space-y-4">
            <h3 className="text-base text-[#D4A017] tracking-[0.2em] uppercase border-b border-[#D4A017]/20 pb-2">
              Hours of Service
            </h3>
            <ul className="space-y-3 text-xs text-[#F8F6F2]/80">
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-[#D4A017] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#F8F6F2]">Lunch Dining</div>
                  <div className="text-[#E6C280]/80">{RESTAURANT_INFO.hours.lunch}</div>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-[#D4A017] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#F8F6F2]">Dinner Service</div>
                  <div className="text-[#E6C280]/80">{RESTAURANT_INFO.hours.dinner}</div>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-[#D4A017] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#F8F6F2]">Imperial Tea Bar</div>
                  <div className="text-[#E6C280]/80">{RESTAURANT_INFO.hours.teaBar}</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Location */}
          <div className="space-y-4">
            <h3 className="text-base text-[#D4A017] tracking-[0.2em] uppercase border-b border-[#D4A017]/20 pb-2">
               Karachi Sanctuary
            </h3>
            <ul className="space-y-3 text-xs text-[#F8F6F2]/80">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#D4A017] flex-shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#D4A017] flex-shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-[#D4A017] transition-colors">
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#D4A017] flex-shrink-0" />
                <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-[#D4A017] transition-colors">
                  {RESTAURANT_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Social */}
          <div className="space-y-4">
            <h3 className="text-base text-[#D4A017] tracking-[0.2em] uppercase border-b border-[#D4A017]/20 pb-2">
              Imperial Society
            </h3>
            <p className="text-xs text-[#F8F6F2]/70">
              Subscribe to receive private invitations to seasonal menu debuts and rare vintage tea tastings.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#1E1E1E] border border-[#D4A017]/50 rounded-sm text-xs text-[#E6C280] flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-[#D4A017]" />
                <span className="text-xs">Welcome to Noodleno VIP Circle. Check your inbox for your complimentary dessert token.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-[#1E1E1E] text-[#F8F6F2] placeholder-[#F8F6F2]/40 text-xs px-3.5 py-3 rounded-sm border border-[#D4A017]/30 focus:outline-none focus:border-[#D4A017]"
                  />
                  <button
                    type="submit"
                    id="newsletter-submit-btn"
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-[#D4A017] text-[#121212] rounded-sm font-semibold hover:bg-[#E6C280] transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

            <div className="pt-2">
              <div className="text-[10px] text-[#E6C280] uppercase tracking-[0.2em] mb-2">
                Connect With Us
              </div>
              <div className="flex items-center space-x-3">
                <a
                  href={RESTAURANT_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-[#1E1E1E] text-[#F8F6F2]/80 hover:text-[#D4A017] hover:bg-[#2A2A2A] rounded-sm border border-[#D4A017]/30 transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={RESTAURANT_INFO.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-[#1E1E1E] text-[#F8F6F2]/80 hover:text-[#D4A017] hover:bg-[#2A2A2A] rounded-sm border border-[#D4A017]/30 transition-all duration-300"
                  aria-label="TikTok"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                </a>
                <a
                  href={RESTAURANT_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-[#1E1E1E] text-[#F8F6F2]/80 hover:text-[#D4A017] hover:bg-[#2A2A2A] rounded-sm border border-[#D4A017]/30 transition-all duration-300"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={RESTAURANT_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-[#1E1E1E] text-[#F8F6F2]/80 hover:text-[#D4A017] hover:bg-[#2A2A2A] rounded-sm border border-[#D4A017]/30 transition-all duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#F8F6F2]/50 space-y-4 md:space-y-0">
          <div>
            © {new Date().getFullYear()} Noodleno Restaurant Group. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <button onClick={() => onNavigate('home')} className="hover:text-[#D4A017] transition-colors cursor-pointer">
              Home
            </button>
            <button onClick={() => onNavigate('about')} className="hover:text-[#D4A017] transition-colors cursor-pointer">
              About Story
            </button>
            <button onClick={() => onNavigate('menu')} className="hover:text-[#D4A017] transition-colors cursor-pointer">
              Menu
            </button>
            <button onClick={() => onNavigate('gallery')} className="hover:text-[#D4A017] transition-colors cursor-pointer">
              Gallery
            </button>
            <button onClick={() => onNavigate('contact')} className="hover:text-[#D4A017] transition-colors cursor-pointer">
              Contact & Directions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};


