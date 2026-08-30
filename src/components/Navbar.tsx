import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, MapPin, Clock, Star, Menu, X, Car, ChevronRight } from 'lucide-react';
import { DEALERSHIP_CONFIG } from '../data/dealershipData';
import { getWhatsAppUrl } from '../utils/helpers';

interface NavbarProps {
  onOpenTestDrive?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTestDrive }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Cars / Inventory', href: '#inventory' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'About Us', href: '#about' },
    { name: 'Google Reviews', href: '#reviews' },
    { name: 'Location & Map', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Notification / Quick Contact Bar */}
      <div id="top-contact-bar" className="bg-[#0e131d] border-b border-slate-800 text-xs text-slate-300 py-1.5 sm:py-2 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center flex-wrap gap-3 sm:gap-6">
            <div className="flex items-center gap-1.5 text-amber-400 font-medium text-[11px] sm:text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{DEALERSHIP_CONFIG.googleStats.rating.toFixed(1)} Google Rating ({DEALERSHIP_CONFIG.googleStats.reviewCount} Reviews)</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Opens at {DEALERSHIP_CONFIG.timing.openingTime} Daily</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>In front of Rotary Club, Dalpat Sagar Road, Jagdalpur</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <a
              href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
              className="flex items-center gap-1.5 text-white hover:text-amber-400 transition-colors font-semibold text-xs sm:text-sm"
              id="top-bar-phone"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{DEALERSHIP_CONFIG.contact.phone}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
              id="top-bar-whatsapp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header
        id="main-navbar"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B0F17]/95 backdrop-blur-md shadow-xl border-b border-slate-800/80 py-2 sm:py-3'
            : 'bg-[#0B0F17] border-b border-slate-800/50 py-2.5 sm:py-3.5 md:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo & Dealership Name */}
          <a href="#home" className="flex items-center gap-3 group" id="nav-brand-logo">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-extrabold shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Car className="w-5 h-5 text-black stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white font-['Outfit']">
                  HS <span className="text-amber-400">CARS</span>
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400/10 text-amber-400 font-semibold border border-amber-400/30 uppercase tracking-wider">
                  Jagdalpur
                </span>
              </div>
              <p className="text-[11px] text-slate-400 tracking-wider uppercase font-medium">
                Used Car Dealer
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300" id="desktop-nav-links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-amber-400 transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-200 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            {onOpenTestDrive && (
              <button
                onClick={onOpenTestDrive}
                className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 transition-all"
                id="nav-book-test-drive"
              >
                Book Test Drive
              </button>
            )}

            <a
              href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-md shadow-amber-500/20 hover:shadow-amber-500/35 transition-all transform hover:-translate-y-0.5"
              id="nav-call-now-button"
            >
              <Phone className="w-4 h-4 fill-black text-black" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
              className="sm:hidden p-2 rounded-lg bg-amber-400 text-black"
              aria-label="Call Dealership"
              id="mobile-nav-call-quick"
            >
              <Phone className="w-4 h-4 fill-black text-black" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 focus:outline-none"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden bg-[#0e131d] border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 mt-3 animate-fadeIn"
          >
            <div className="space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-amber-400 font-medium text-sm transition-colors"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2">
              <a
                href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm shadow-md transition-colors"
                id="mobile-menu-call-now"
              >
                <Phone className="w-4 h-4 fill-black text-black" />
                <span>Call {DEALERSHIP_CONFIG.contact.phone}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-md transition-colors"
                id="mobile-menu-whatsapp"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="pt-2 text-xs text-slate-400 text-center">
              <p>In front of Rotary Club, Dalpat Sagar Road, Jagdalpur</p>
              <p className="text-amber-400 mt-0.5">Opens 10:30 AM Daily</p>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
