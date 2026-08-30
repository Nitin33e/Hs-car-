import React from 'react';
import { 
  Car, Phone, MapPin, Clock, Star, MessageCircle, 
  ExternalLink, Instagram, Facebook, ShieldCheck, Heart, Sliders 
} from 'lucide-react';
import { DEALERSHIP_CONFIG } from '../data/dealershipData';
import { getWhatsAppUrl } from '../utils/helpers';

interface FooterProps {
  onOpenOwnerGuide?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenOwnerGuide }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070A0F] text-slate-400 text-xs border-t border-slate-800/90 pt-8 sm:pt-12 md:pt-16 pb-20 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 pb-8 sm:pb-10 border-b border-slate-800/80">
          {/* Col 1: Dealership Branding & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-extrabold shadow-lg shadow-amber-500/20">
                <Car className="w-5 h-5 text-black stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white font-['Outfit']">
                  HS <span className="text-amber-400">CARS</span>
                </span>
                <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                  Used Car Dealer • Jagdalpur
                </p>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs">
              HS CARS is your trusted used car dealership in Jagdalpur, Chhattisgarh.
              Serving car buyers across the Bastar region with fully verified, inspected pre-owned cars,
              transparent paperwork, and friendly customer support.
            </p>

            <div className="flex items-center gap-2 text-amber-400 font-semibold pt-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>5.0 Star Google Rating (7 Reviews)</span>
            </div>

            {/* Social Media Buttons (Instagram & Facebook as requested) */}
            <div className="pt-2">
              <span className="text-[11px] uppercase tracking-wider text-slate-500 font-bold block mb-2">
                Follow HS CARS
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={DEALERSHIP_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-gradient-to-tr hover:from-purple-600 hover:to-pink-500 text-slate-300 hover:text-white border border-slate-800 flex items-center justify-center transition-all"
                  aria-label="HS CARS Instagram"
                  id="footer-social-instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                <a
                  href={DEALERSHIP_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white border border-slate-800 flex items-center justify-center transition-all"
                  aria-label="HS CARS Facebook"
                  id="footer-social-facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-emerald-600 text-slate-300 hover:text-white border border-slate-800 flex items-center justify-center transition-all"
                  aria-label="HS CARS WhatsApp"
                  id="footer-social-whatsapp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>

                <a
                  href={DEALERSHIP_CONFIG.googleStats.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-black text-slate-300 border border-slate-800 flex items-center justify-center transition-all"
                  aria-label="HS CARS Google Maps Location"
                  id="footer-social-maps"
                >
                  <MapPin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Outfit']">
              Quick Links
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#home" className="hover:text-amber-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-amber-400 transition-colors">Used Car Inventory</a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">About HS CARS</a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-amber-400 transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-amber-400 transition-colors">Google Reviews</a>
              </li>
              <li>
                <a href="#location" className="hover:text-amber-400 transition-colors">Location & Directions</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-400 transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Outfit']">
              Popular Vehicles
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#inventory" className="hover:text-amber-400 transition-colors">Used SUVs in Jagdalpur</a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-amber-400 transition-colors">Pre-Owned Hyundai Creta</a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-amber-400 transition-colors">Mahindra Thar 4x4 Pre-Owned</a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-amber-400 transition-colors">Maruti Suzuki Swift & Brezza</a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-amber-400 transition-colors">Family Hatchbacks & Sedans</a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-amber-400 transition-colors">CG 17 Registered Vehicles</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Dealership Address & Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Outfit']">
              Dealership Info
            </h4>

            <div className="space-y-3 text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">HS CARS</p>
                  <p>In front of Rotary Club, Dalpat Sagar Road</p>
                  <p>Jagdalpur, Chhattisgarh 494001</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <a
                    href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
                    className="font-bold text-white hover:text-amber-400"
                  >
                    {DEALERSHIP_CONFIG.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <span>Opens daily at <strong>{DEALERSHIP_CONFIG.timing.openingTime}</strong></span>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={DEALERSHIP_CONFIG.googleStats.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-amber-400 hover:underline font-semibold"
                >
                  <span>Google Maps Location</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Owner Guide */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <p>© {currentYear} HS CARS (Used Car Dealer, Jagdalpur, Chhattisgarh). All rights reserved.</p>

          <div className="flex items-center gap-4 text-xs">
            <span>In front of Rotary Club, Dalpat Sagar Road</span>

            {onOpenOwnerGuide && (
              <button
                onClick={onOpenOwnerGuide}
                className="text-amber-400/80 hover:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                title="Instructions on updating inventory and details"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Owner Edit Guide</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
