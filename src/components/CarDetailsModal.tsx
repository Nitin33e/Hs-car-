import React, { useState, useEffect } from 'react';
import { 
  X, Phone, MessageCircle, Calendar, Gauge, Fuel, Cog, 
  MapPin, ShieldCheck, Check, Share2, Sparkles, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { Car } from '../types';
import { DEALERSHIP_CONFIG } from '../data/dealershipData';
import { getCarWhatsAppUrl } from '../utils/helpers';

interface CarDetailsModalProps {
  car: Car | null;
  onClose: () => void;
  onBookTestDrive: (car: Car) => void;
}

export const CarDetailsModal: React.FC<CarDetailsModalProps> = ({ car, onClose, onBookTestDrive }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Reset active image index when car changes
  useEffect(() => {
    setActiveImageIndex(0);
  }, [car]);

  if (!car) return null;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${car.year} ${car.brand} ${car.model} at HS CARS`,
          text: `Check out this ${car.year} ${car.brand} ${car.model} (${car.priceDisplay}) at HS CARS Jagdalpur!`,
          url: window.location.href,
        });
      } catch (err) {
        // Fallback to clipboard
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % car.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-fadeIn">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Modal Container */}
      <div 
        className="relative bg-[#0E131E] w-full max-w-5xl rounded-2xl sm:rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden z-10 my-8 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
        id="car-details-modal"
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-[#0B0F17]">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-amber-400/10 text-amber-400 font-bold text-xs border border-amber-400/30 uppercase">
              HS CARS Verified Stock
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline-block">
              Showroom: Dalpat Sagar Road, Jagdalpur
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors text-xs flex items-center gap-1.5"
              title="Share listing"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">{copied ? 'Link Copied!' : 'Share'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              aria-label="Close modal"
              id="close-car-modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6 flex-1">
          {/* Main Title & Price Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-amber-400">
                <span>{car.brand}</span>
                <span>•</span>
                <span>{car.bodyType}</span>
                <span>•</span>
                <span>{car.year} Model</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] mt-1">
                {car.brand} {car.model}{' '}
                <span className="text-slate-400 font-normal text-lg sm:text-xl">{car.variant}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 flex items-center gap-2 mt-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Available at HS CARS, In front of Rotary Club, Dalpat Sagar Road, Jagdalpur</span>
              </p>
            </div>

            <div className="bg-slate-900/90 p-3 sm:p-4 rounded-xl border border-slate-800 flex items-baseline md:flex-col md:items-end justify-between">
              <span className="text-xs uppercase tracking-wider text-slate-400">Offered Price</span>
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-['Outfit']">
                {car.priceDisplay}
              </div>
              <span className="text-[11px] text-emerald-400 font-medium">Negotiable upon viewing</span>
            </div>
          </div>

          {/* Image Gallery Section */}
          <div className="space-y-3">
            {/* Primary Large Image */}
            <div className="relative aspect-[16/9] sm:aspect-[16/9] md:aspect-[21/10] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800">
              <img
                src={car.images[activeImageIndex]}
                alt={`${car.brand} ${car.model} view ${activeImageIndex + 1}`}
                className="w-full h-full object-cover object-center"
              />

              {/* Prev / Next Buttons */}
              {car.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-colors"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Image Counter Badge */}
              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md text-xs font-semibold text-white">
                Photo {activeImageIndex + 1} of {car.images.length}
              </div>
            </div>

            {/* Thumbnail Row */}
            {car.images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {car.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 sm:w-24 aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-amber-400 scale-105 shadow-md shadow-amber-500/20'
                        : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Specifications Cards Grid */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Vehicle Specifications</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm">
              <div className="p-3 rounded-xl bg-[#131926] border border-slate-800/80">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>Model Year</span>
                </div>
                <p className="font-bold text-white text-base">{car.year}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#131926] border border-slate-800/80">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Gauge className="w-3.5 h-3.5 text-amber-400" />
                  <span>Kilometers Driven</span>
                </div>
                <p className="font-bold text-white text-base">{car.kmDrivenDisplay}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#131926] border border-slate-800/80">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Fuel className="w-3.5 h-3.5 text-amber-400" />
                  <span>Fuel Type</span>
                </div>
                <p className="font-bold text-white text-base">{car.fuel}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#131926] border border-slate-800/80">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Cog className="w-3.5 h-3.5 text-amber-400" />
                  <span>Transmission</span>
                </div>
                <p className="font-bold text-white text-base">{car.transmission}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#131926] border border-slate-800/80">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Registration</span>
                </div>
                <p className="font-bold text-white text-base truncate">{car.registration}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#131926] border border-slate-800/80">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>RTO Authority</span>
                </div>
                <p className="font-bold text-white text-base truncate">{car.rto}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#131926] border border-slate-800/80">
                <div className="text-slate-400 text-xs mb-1">Ownership</div>
                <p className="font-bold text-white text-base">{car.ownership}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#131926] border border-slate-800/80">
                <div className="text-slate-400 text-xs mb-1">Exterior Color</div>
                <p className="font-bold text-white text-base truncate">{car.color}</p>
              </div>
            </div>

            {car.insuranceValidity && (
              <div className="mt-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs flex items-center justify-between text-slate-300">
                <span className="font-semibold text-slate-400">Insurance Status:</span>
                <span className="font-medium text-emerald-400">{car.insuranceValidity}</span>
              </div>
            )}
          </div>

          {/* Inspection & Trust Verification Checklist */}
          {car.inspectionHighlights && car.inspectionHighlights.length > 0 && (
            <div className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/20">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>HS CARS Jagdalpur Inspection Checkpoint</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                {car.inspectionHighlights.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Features List */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3">
              Key Features & Equipment
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
              {car.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-[#111622] border border-slate-800/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"></div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-2">
              Vehicle Overview & Condition
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed bg-[#111622] p-4 rounded-xl border border-slate-800">
              {car.description}
            </p>
          </div>
        </div>

        {/* Fixed Action Footer inside Modal */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-[#0B0F17] flex flex-wrap items-center justify-between gap-3">
          <div className="hidden sm:block">
            <p className="text-xs text-slate-400">Location:</p>
            <p className="text-xs font-semibold text-white">
              In front of Rotary Club, Dalpat Sagar Road, Jagdalpur
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
            {/* Book Test Drive Button */}
            <button
              onClick={() => {
                onClose();
                onBookTestDrive(car);
              }}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm border border-slate-700 transition-colors cursor-pointer"
              id="modal-book-test-drive"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Book Test Drive</span>
            </button>

            {/* Call Now Button */}
            <a
              href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs sm:text-sm shadow-md transition-colors"
              id="modal-call-now"
            >
              <Phone className="w-4 h-4 fill-black text-black" />
              <span>Call: {DEALERSHIP_CONFIG.contact.phone}</span>
            </a>

            {/* WhatsApp Enquiry Button */}
            <a
              href={getCarWhatsAppUrl(car)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-colors"
              id="modal-whatsapp-enquiry"
            >
              <MessageCircle className="w-4 h-4 fill-white text-white" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
