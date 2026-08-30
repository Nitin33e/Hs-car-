import React, { useState } from 'react';
import { Fuel, Gauge, Calendar, Cog, MessageCircle, Eye, ShieldCheck, MapPin, Car as CarIcon } from 'lucide-react';
import { Car } from '../types';
import { getCarWhatsAppUrl } from '../utils/helpers';

interface CarCardProps {
  car: Car;
  onViewDetails: (car: Car) => void;
}

const FALLBACK_CAR_IMAGE = 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80';

export const CarCard: React.FC<CarCardProps> = ({ car, onViewDetails }) => {
  const [imgSrc, setImgSrc] = useState(car.images[0] || FALLBACK_CAR_IMAGE);
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div
      id={`car-card-${car.id}`}
      className="group bg-[#111622] rounded-2xl overflow-hidden border border-slate-800/90 hover:border-amber-400/50 transition-all duration-300 flex flex-col shadow-lg hover:shadow-2xl hover:shadow-amber-500/10"
    >
      {/* Top Image Container with aspect ratio, no fixed pixel height */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 flex items-center justify-center">
        {/* Placeholder skeleton while loading */}
        {!imgLoaded && (
          <div className="absolute inset-0 bg-slate-900 animate-pulse flex items-center justify-center text-slate-700">
            <CarIcon className="w-10 h-10 opacity-30" />
          </div>
        )}

        <img
          src={imgSrc}
          alt={`${car.year} ${car.brand} ${car.model}`}
          className={`w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-500 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => {
            setImgSrc(FALLBACK_CAR_IMAGE);
            setImgLoaded(true);
          }}
        />

        {/* Gradient Overlay on top & bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111622] via-transparent to-black/40 opacity-70 pointer-events-none"></div>

        {/* Top Badges */}
        <div className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 right-2.5 sm:right-3 flex items-center justify-between pointer-events-none">
          <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-black/75 backdrop-blur-md text-amber-400 font-bold text-[11px] sm:text-xs border border-amber-400/30">
            {car.registration}
          </span>
          {car.ownership && (
            <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-slate-900/80 backdrop-blur-md text-slate-200 text-[11px] sm:text-xs font-semibold">
              {car.ownership}
            </span>
          )}
        </div>

        {/* Subtle Inspection Verified Ribbon */}
        <div className="absolute bottom-2 left-2.5 sm:left-3 flex items-center gap-1 text-[10px] sm:text-[11px] font-medium text-emerald-400 bg-slate-950/85 backdrop-blur-md px-2 py-0.5 rounded border border-emerald-500/30">
          <ShieldCheck className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
          <span>Verified Inspected</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3.5 sm:p-4 md:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Model Header */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[11px] sm:text-xs uppercase tracking-wider font-bold text-amber-400/90">
                {car.brand}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors font-['Outfit'] line-clamp-1">
                {car.model} <span className="text-xs sm:text-sm font-normal text-slate-400">{car.variant}</span>
              </h3>
            </div>
            <span className="shrink-0 px-2 py-0.5 sm:py-1 rounded bg-slate-800 text-slate-300 font-semibold text-[11px] sm:text-xs border border-slate-700">
              {car.year}
            </span>
          </div>

          {/* Quick Specifications Grid */}
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mt-3 sm:mt-4 text-[11px] sm:text-xs text-slate-300">
            <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-lg bg-slate-900/70 border border-slate-800/80">
              <Gauge className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="font-medium truncate">{car.kmDrivenDisplay}</span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-lg bg-slate-900/70 border border-slate-800/80">
              <Fuel className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="font-medium truncate">{car.fuel}</span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-lg bg-slate-900/70 border border-slate-800/80">
              <Cog className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="font-medium truncate">{car.transmission}</span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-lg bg-slate-900/70 border border-slate-800/80">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="font-medium truncate">{car.rto}</span>
            </div>
          </div>
        </div>

        {/* Price & Action CTA */}
        <div className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-slate-800/90 flex flex-col gap-2.5 sm:gap-3">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-wider">HS CARS Price</p>
              <p className="text-xl sm:text-2xl font-extrabold text-amber-400 font-['Outfit']">
                {car.priceDisplay}
              </p>
            </div>
            <span className="text-[10px] sm:text-xs text-slate-400 font-medium">Negotiable on Table</span>
          </div>

          {/* Action Buttons: View Details + WhatsApp Enquiry */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onViewDetails(car)}
              className="w-full flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-2.5 sm:px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-xs border border-slate-700 transition-all cursor-pointer"
              id={`view-details-${car.id}`}
            >
              <Eye className="w-3.5 h-3.5 text-slate-300" />
              <span>Details</span>
            </button>

            <a
              href={getCarWhatsAppUrl(car)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-2.5 sm:px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
              id={`whatsapp-enquire-${car.id}`}
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
