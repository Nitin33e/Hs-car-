import React from 'react';
import { Phone, MessageCircle, ArrowDown, Star, MapPin, ShieldCheck, CheckCircle2, Award, Calendar } from 'lucide-react';
import { DEALERSHIP_CONFIG } from '../data/dealershipData';
import { getWhatsAppUrl } from '../utils/helpers';

interface HeroProps {
  onBrowseCarsClick?: () => void;
  totalCarsCount?: number;
}

export const Hero: React.FC<HeroProps> = ({ onBrowseCarsClick, totalCarsCount = 8 }) => {
  const scrollToInventory = () => {
    if (onBrowseCarsClick) {
      onBrowseCarsClick();
    } else {
      const element = document.getElementById('inventory');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="home" className="relative flex items-center justify-center overflow-hidden bg-[#0B0F17] py-8 sm:py-12 md:py-16 lg:py-24">
      {/* Background Image with Dark Premium Automotive Vignette & Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=2000&q=85"
          alt="Premium Used Cars at HS CARS Jagdalpur"
          className="w-full h-full object-cover object-center opacity-25 sm:opacity-30"
          loading="eager"
        />
        {/* Multilayer Dark Gradients for Readability and Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/85 to-[#0B0F17]/70"></div>
        <div className="absolute inset-0 bg-radial at-center from-transparent via-[#0B0F17]/60 to-[#0B0F17]"></div>
        {/* Subtle Warm Amber Glow Ambient Light */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-amber-500/10 blur-[100px] sm:blur-[130px] rounded-full pointer-events-none"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 text-center w-full">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-4 sm:mb-6 animate-fadeIn">
          {/* Trust Badge: 5.0 Google Rating */}
          <a
            href={DEALERSHIP_CONFIG.googleStats.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-[11px] sm:text-xs md:text-sm font-semibold backdrop-blur-md hover:bg-amber-500/20 transition-colors shadow-sm"
            id="hero-google-rating-badge"
          >
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400" />
            </div>
            <span>5.0 ★ Google Rating</span>
            <span className="text-slate-400 text-[10px] sm:text-xs">({DEALERSHIP_CONFIG.googleStats.reviewCount} Reviews)</span>
          </a>

          {/* Location Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-slate-300 text-[11px] sm:text-xs md:text-sm font-medium backdrop-blur-md">
            <MapPin className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-amber-400 shrink-0" />
            <span>Dalpat Sagar Road, Jagdalpur</span>
          </div>

          {/* Status Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] sm:text-xs md:text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block"></span>
            <span>Opens {DEALERSHIP_CONFIG.timing.openingTime} Daily</span>
          </div>
        </div>

        {/* Main Headline */}
        <h1
          id="hero-headline"
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white font-['Outfit'] max-w-4xl mx-auto leading-[1.14]"
        >
          Find Your Perfect Used Car at{' '}
          <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
            HS CARS
          </span>
        </h1>

        {/* Subheadline */}
        <p
          id="hero-subheadline"
          className="mt-3 sm:mt-4 md:mt-6 text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 font-medium max-w-2xl mx-auto leading-snug sm:leading-relaxed"
        >
          Quality Used Cars in Jagdalpur, Chhattisgarh
        </p>

        {/* Location & Bastar Region Context */}
        <p className="mt-2 text-xs sm:text-sm md:text-base text-slate-400 max-w-xl mx-auto px-1">
          Serving car buyers across Jagdalpur and the Bastar region with fully verified,
          inspected pre-owned cars, transparent pricing, and seamless RC transfer.
        </p>

        {/* Action Buttons: Browse Cars, Call Now, WhatsApp Us */}
        <div className="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
          {/* Browse Cars Button */}
          <button
            onClick={scrollToInventory}
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm sm:text-base md:text-lg shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all transform hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
            id="hero-browse-cars-button"
          >
            <span>Browse Cars</span>
            <span className="px-2 py-0.5 rounded-full bg-black/10 text-xs font-extrabold ml-1">
              {totalCarsCount} In Stock
            </span>
            <ArrowDown className="w-4 h-4 text-black" />
          </button>

          {/* Call Now Button */}
          <a
            href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
            className="inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white font-bold text-sm sm:text-base md:text-lg border border-slate-700 hover:border-slate-600 shadow-md transition-all transform hover:-translate-y-0.5 w-full sm:w-auto"
            id="hero-call-now-button"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-amber-400" />
            <span>Call: {DEALERSHIP_CONFIG.contact.phone}</span>
          </a>

          {/* WhatsApp Us Button */}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base md:text-lg shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40 transition-all transform hover:-translate-y-0.5 w-full sm:w-auto"
            id="hero-whatsapp-button"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-white" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Feature Highlights Grid beneath buttons */}
        <div className="mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8 border-t border-slate-800/80 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6 text-left">
          <div className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-white text-xs sm:text-sm font-semibold">100% Inspected</p>
              <p className="text-slate-400 text-[10px] sm:text-xs">Accident-free guarantee</p>
            </div>
          </div>

          <div className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-white text-xs sm:text-sm font-semibold">Clean RC Papers</p>
              <p className="text-slate-400 text-[10px] sm:text-xs">Hassle-free transfer</p>
            </div>
          </div>

          <div className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <Award className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-white text-xs sm:text-sm font-semibold">Bastar Trust</p>
              <p className="text-slate-400 text-[10px] sm:text-xs">5.0 Star Google rating</p>
            </div>
          </div>

          <div className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-white text-xs sm:text-sm font-semibold">Easy Test Drives</p>
              <p className="text-slate-400 text-[10px] sm:text-xs">At Dalpat Sagar Road</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
