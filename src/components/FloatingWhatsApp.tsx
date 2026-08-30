import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { DEALERSHIP_CONFIG } from '../data/dealershipData';
import { getWhatsAppUrl } from '../utils/helpers';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-5 z-40 flex flex-col items-end gap-2 group">
      {/* Floating Tooltip / Banner */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 bg-[#111622] text-white text-xs px-3.5 py-2 rounded-xl border border-slate-700 shadow-2xl animate-bounce duration-1000">
          <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
          <span>Chat with <strong>HS CARS</strong> on WhatsApp</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-slate-400 hover:text-white ml-1 p-0.5"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Main Floating Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-xl shadow-emerald-500/30 hover:scale-110 transition-all duration-300 focus:outline-none"
        aria-label="Chat on WhatsApp with HS CARS"
        id="floating-whatsapp-btn"
      >
        {/* Pulse Ripple Effect */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500 opacity-40 animate-ping"></span>

        <MessageCircle className="w-7 h-7 fill-white text-white relative z-10" />

        {/* Small Online Badge */}
        <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-white border-2 border-emerald-500 rounded-full"></span>
      </a>
    </div>
  );
};
