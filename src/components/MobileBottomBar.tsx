import React from 'react';
import { Phone, MessageCircle, Navigation, Calendar } from 'lucide-react';
import { DEALERSHIP_CONFIG } from '../data/dealershipData';
import { getWhatsAppUrl } from '../utils/helpers';

interface MobileBottomBarProps {
  onOpenTestDrive?: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onOpenTestDrive }) => {
  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B0F17]/95 backdrop-blur-lg border-t border-slate-800 p-2.5 px-3 flex items-center gap-2 shadow-2xl">
      {/* Call Button */}
      <a
        href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
        className="flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-amber-400 text-black font-extrabold text-sm shadow-md"
        id="mobile-bottom-call-btn"
      >
        <Phone className="w-4 h-4 fill-black text-black" />
        <span>Call Now</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-emerald-600 text-white font-bold text-sm shadow-md"
        id="mobile-bottom-whatsapp-btn"
      >
        <MessageCircle className="w-4 h-4 fill-white text-white" />
        <span>WhatsApp</span>
      </a>

      {/* Quick Test Drive Icon Button */}
      {onOpenTestDrive && (
        <button
          onClick={onOpenTestDrive}
          className="p-3 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 flex items-center justify-center"
          title="Book Test Drive"
          aria-label="Book Test Drive"
        >
          <Calendar className="w-4 h-4 text-amber-400" />
        </button>
      )}
    </div>
  );
};
