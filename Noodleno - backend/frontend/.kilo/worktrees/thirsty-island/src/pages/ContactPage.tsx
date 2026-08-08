import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { MapPin, Phone, Mail, Clock, Send, Sparkles, Navigation } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
     <div className="pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-sm bg-[#1E1E1E] border border-[#D4A017]/40 text-[#E6C280] text-[10px] font-inter uppercase tracking-[0.25em]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
          <span>Karachi Financial District</span>
        </motion.div>
        <h1 className="font-playfair text-4xl sm:text-6xl font-bold text-[#F8F6F2]">
          Contact Us
        </h1>
        <p className="font-inter text-xs sm:text-sm text-[#F8F6F2]/70 leading-relaxed max-w-2xl mx-auto">
          We would love to hear from you. Send us a message and our team will get back to you shortly.
        </p>
      </div>

      {/* Grid: Left Contact Cards & Map, Right Contact Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column (5 cols): Info & Map */}
        <div className="lg:col-span-5 space-y-8">
          {/* Info Card */}
          <div className="bg-[#1E1E1E] p-8 rounded-sm border border-[#D4A017]/30 space-y-6 shadow-xl">
            <h2 className="font-playfair text-2xl font-bold text-[#F8F6F2] border-b border-[#D4A017]/20 pb-3">
               Karachi Location
            </h2>

            <ul className="space-y-4 font-inter text-xs text-[#F8F6F2]/80">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#D4A017] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#F8F6F2]">Address</div>
                  <div className="text-[#E6C280]">{RESTAURANT_INFO.address}</div>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-[#D4A017] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#F8F6F2]">Direct Line & Concierge</div>
                  <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-[#E6C280] hover:underline">
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-[#D4A017] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#F8F6F2]">Email Us</div>
                  <a href={`mailto:${RESTAURANT_INFO.email}`} className="text-[#E6C280] hover:underline">
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#D4A017] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#F8F6F2]">Dining Service Hours</div>
                  <div className="text-[#F8F6F2]/70">{RESTAURANT_INFO.hours.lunch}</div>
                  <div className="text-[#F8F6F2]/70">{RESTAURANT_INFO.hours.dinner}</div>
                  <div className="text-[#E6C280] font-medium mt-1">{RESTAURANT_INFO.hours.teaBar}</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Styled Custom Google Map Component Representation */}
          <div className="bg-[#1E1E1E] rounded-sm border border-[#D4A017]/30 overflow-hidden shadow-xl space-y-3">
            <div className="relative h-64 bg-[#121212] overflow-hidden flex items-center justify-center">
              {/* Map background styling */}
              <img
                src="/src/assets/images/restaurant_interior_1785447702325.jpg"
                alt="Location map visual"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-30 grayscale filter contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-[#121212]/70 to-[#121212]/50" />

              {/* Map Marker Pin */}
              <div className="relative z-10 text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#8B0000] border-2 border-[#D4A017] flex items-center justify-center animate-pulse">
                  <MapPin className="w-6 h-6 text-[#D4A017]" />
                </div>
                <div className="bg-[#121212]/95 backdrop-blur-md px-4 py-2 rounded-sm border border-[#D4A017]/40">
                  <div className="font-playfair font-bold text-sm text-[#F8F6F2]">Noodleno SF</div>
                   <div className="font-inter text-[10px] text-[#E6C280]">Clifton Block 5 • 12 Clifton Block 5</div>
                </div>
              </div>
            </div>

            <div className="p-4 flex items-center justify-between font-inter text-xs">
              <span className="text-[#F8F6F2]/70">Valet parking available at entrance</span>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#D4A017] text-[#121212] font-bold text-[10px] uppercase tracking-wider rounded-sm flex items-center space-x-1 hover:bg-[#E6C280] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column (7 cols): Contact Form */}
        <div className="lg:col-span-7 bg-[#1E1E1E] p-8 sm:p-10 rounded-sm border border-[#D4A017]/30 shadow-2xl relative">
          <div className="space-y-2 mb-8">
            <span className="text-[10px] font-inter text-[#D4A017] uppercase tracking-[0.25em] font-semibold">
              Get in Touch
            </span>
            <h2 className="font-playfair text-3xl font-bold text-[#F8F6F2]">
              Send Us a Message
            </h2>
            <p className="font-inter text-xs text-[#F8F6F2]/70">
              Fill out the form below and we will get back to you as soon as possible.
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-12 space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#D4A017]/20 border border-[#D4A017] flex items-center justify-center text-[#D4A017]">
                <Send className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-playfair text-2xl font-bold text-[#F8F6F2]">
                  Message Sent!
                </h3>
                <p className="font-inter text-xs text-[#E6C280]">
                  Thank you for reaching out. We will respond to you shortly.
                </p>
              </div>

              <button
                onClick={() => setSubmitted(false)}
                className="px-8 py-3 bg-[#D4A017] text-[#121212] font-inter font-bold text-[10px] uppercase tracking-[0.2em] rounded-sm"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-inter text-[10px] uppercase tracking-wider text-[#E6C280]">Full Name</label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full bg-[#121212] text-[#F8F6F2] text-xs font-inter p-3 rounded-sm border border-[#D4A017]/30 focus:outline-none focus:border-[#D4A017]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-inter text-[10px] uppercase tracking-wider text-[#E6C280]">Email Address</label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. eleanor@example.com"
                    className="w-full bg-[#121212] text-[#F8F6F2] text-xs font-inter p-3 rounded-sm border border-[#D4A017]/30 focus:outline-none focus:border-[#D4A017]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-inter text-[10px] uppercase tracking-wider text-[#E6C280]">Phone Number</label>
                <input
                  type="tel"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 019-2834"
                  className="w-full bg-[#121212] text-[#F8F6F2] text-xs font-inter p-3 rounded-sm border border-[#D4A017]/30 focus:outline-none focus:border-[#D4A017]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-inter text-[10px] uppercase tracking-wider text-[#E6C280]">Message / Inquiry</label>
                <textarea
                  rows={5}
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className="w-full bg-[#121212] text-[#F8F6F2] text-xs font-inter p-3 rounded-sm border border-[#D4A017]/30 focus:outline-none focus:border-[#D4A017]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#D4A017] text-[#121212] font-inter font-bold text-[10px] uppercase tracking-[0.2em] rounded-sm shadow-xl hover:bg-[#E6C280] transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#121212]" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
