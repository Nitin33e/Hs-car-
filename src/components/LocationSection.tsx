import React from 'react';
import { MapPin, Navigation, Phone, MessageCircle, Clock, ExternalLink, Compass } from 'lucide-react';
import { DEALERSHIP_CONFIG } from '../data/dealershipData';
import { getWhatsAppUrl } from '../utils/helpers';

export const LocationSection: React.FC = () => {
  // Google Maps Directions URL
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    DEALERSHIP_CONFIG.businessName + ' ' + DEALERSHIP_CONFIG.location.fullFormattedAddress
  )}`;

  return (
    <section id="location" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-[#0e131d] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2.5 sm:mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Visit Our Showroom</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit']">
            Find Us on <span className="text-amber-400">Dalpat Sagar Road</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-400">
            Conveniently located directly in front of the Rotary Club on scenic Dalpat Sagar Road
            in Jagdalpur, Bastar.
          </p>
        </div>

        {/* Location Grid: Interactive Map + Dealership Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Interactive Map Embed */}
          <div className="lg:col-span-7 bg-[#111622] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-800 p-2 sm:p-3 flex flex-col shadow-xl">
            <div className="relative w-full h-60 sm:h-80 md:h-[380px] lg:h-[420px] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950">
              <iframe
                title="HS CARS Jagdalpur Google Map"
                src={DEALERSHIP_CONFIG.googleStats.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.05)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>

              {/* Map Floating Location Pin Card */}
              <div className="absolute top-3 left-3 bg-[#0B0F17]/95 backdrop-blur-md p-2.5 sm:p-3 rounded-xl border border-slate-700 shadow-xl max-w-[240px] sm:max-w-xs text-xs">
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></div>
                  <strong className="text-white font-bold text-xs sm:text-sm">HS CARS</strong>
                </div>
                <p className="text-slate-300 text-[11px] sm:text-xs">In front of Rotary Club, Dalpat Sagar Road, Jagdalpur</p>
                <div className="mt-1.5 flex items-center justify-between text-[10px] sm:text-[11px] text-amber-400 font-semibold border-t border-slate-800 pt-1">
                  <span>Opens 10:30 AM</span>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline flex items-center gap-1"
                  >
                    <span>Navigate</span>
                    <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Map Controls below */}
            <div className="mt-2.5 px-1 sm:px-2 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-400">
              <span>📍 Landmark: Opposite Rotary Club, Bastar, CG</span>
              <a
                href={DEALERSHIP_CONFIG.googleStats.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:underline font-medium inline-flex items-center gap-1"
              >
                <span>Open in Google Maps App</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right Column: Physical Address, Timing & Immediate Action CTAs */}
          <div className="lg:col-span-5 bg-[#111622] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-slate-800 flex flex-col justify-between shadow-xl">
            <div className="space-y-3.5 sm:space-y-5 lg:space-y-6">
              {/* Address Header */}
              <div>
                <span className="text-xs uppercase tracking-wider font-bold text-amber-400">
                  Dealership Location
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-['Outfit'] mt-0.5">
                  {DEALERSHIP_CONFIG.businessName}
                </h3>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mt-0.5">
                  {DEALERSHIP_CONFIG.businessType}
                </p>
              </div>

              {/* Exact Address formatted */}
              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#0e131d] border border-slate-800/80 space-y-1.5">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <p className="font-bold text-white">{DEALERSHIP_CONFIG.location.addressLine1}</p>
                    <p>{DEALERSHIP_CONFIG.location.road}</p>
                    <p>
                      {DEALERSHIP_CONFIG.location.city}, {DEALERSHIP_CONFIG.location.state} - {DEALERSHIP_CONFIG.location.pincode}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours & Contact Quick Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs">
                <div className="p-3 sm:p-3.5 rounded-xl bg-[#0e131d] border border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-semibold text-[11px] sm:text-xs">Opening Time</span>
                  </div>
                  <p className="font-bold text-white text-sm">10:30 AM</p>
                  <p className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">Open 7 Days a Week</p>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-[#0e131d] border border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-semibold text-[11px] sm:text-xs">Direct Phone</span>
                  </div>
                  <a
                    href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
                    className="font-bold text-white text-sm hover:text-amber-400 block truncate"
                  >
                    {DEALERSHIP_CONFIG.contact.phone}
                  </a>
                  <p className="text-[10px] sm:text-[11px] text-emerald-400 mt-0.5">Instant Call Support</p>
                </div>
              </div>

              {/* Test Drive Route Info */}
              <div className="p-3 sm:p-3.5 rounded-xl bg-amber-400/5 border border-amber-400/20 text-xs text-slate-300 flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-[11px] sm:text-xs leading-relaxed">
                  Enjoy a relaxed scenic test drive along the Dalpat Sagar lake road to experience
                  the vehicle's handling, air conditioning, and braking performance.
                </p>
              </div>
            </div>

            {/* Prominent Action Buttons Required by User */}
            <div className="mt-5 sm:mt-6 space-y-2.5 sm:space-y-3 pt-4 sm:pt-5 border-t border-slate-800">
              {/* Get Directions Button (Prominent) */}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 sm:py-3.5 px-4 sm:px-5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-extrabold text-xs sm:text-sm md:text-base shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 transition-all transform hover:-translate-y-0.5"
                id="get-directions-button"
              >
                <Navigation className="w-4 h-4 sm:w-5 sm:h-5 fill-black text-black" />
                <span>Get Directions (Google Maps)</span>
              </a>

              {/* Call Now & WhatsApp Row */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <a
                  href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
                  className="flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm border border-slate-700 transition-colors"
                  id="location-call-button"
                >
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 fill-amber-400" />
                  <span>Call Us</span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-colors"
                  id="location-whatsapp-button"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white fill-white" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
