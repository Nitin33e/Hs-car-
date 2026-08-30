import React from 'react';
import { X, Code2, Check, FileCode, Sliders, ExternalLink } from 'lucide-react';
import { DEALERSHIP_CONFIG } from '../data/dealershipData';

interface OwnerGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OwnerGuideModal: React.FC<OwnerGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose}></div>

      <div
        className="relative bg-[#111622] w-full max-w-2xl rounded-2xl border border-slate-700 shadow-2xl p-6 z-10 my-8 space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        id="owner-guide-modal"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                HS CARS - Owner Configuration Guide
              </h3>
              <p className="text-xs text-slate-400">
                How to easily edit car inventory, prices, and contact details
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-slate-800">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-1.5">
              <FileCode className="w-4 h-4" />
              <span>Everything is Centralized in One File:</span>
            </div>
            <code className="text-amber-300 font-mono bg-slate-900 px-2 py-1 rounded text-xs block mb-2">
              src/data/dealershipData.ts
            </code>
            <p className="text-slate-400">
              You do not need to touch HTML or complex components! Open that file to customize:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
              <h4 className="font-bold text-white flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Business & Contact Info</span>
              </h4>
              <ul className="space-y-1 text-slate-400 pl-5 list-disc">
                <li>Phone number: <strong className="text-slate-200">{DEALERSHIP_CONFIG.contact.phone}</strong></li>
                <li>WhatsApp raw number: <strong className="text-slate-200">{DEALERSHIP_CONFIG.contact.whatsappRaw}</strong></li>
                <li>Opening time & address text</li>
                <li>Instagram & Facebook URL links</li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
              <h4 className="font-bold text-white flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Car Inventory Management</span>
              </h4>
              <ul className="space-y-1 text-slate-400 pl-5 list-disc">
                <li>Car photos (paste any image URL)</li>
                <li>Car name, model, variant, year</li>
                <li>Price (e.g. ₹6.45 Lakh)</li>
                <li>Kilometers driven (KM)</li>
                <li>Status: 'available', 'reserved', 'sold'</li>
              </ul>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-2">
            <h4 className="font-bold text-white">Example Car Data Block:</h4>
            <pre className="p-3 bg-black/80 rounded-lg text-slate-300 font-mono text-[11px] overflow-x-auto leading-normal border border-slate-800">
{`{
  id: "hs-car-01",
  brand: "Hyundai",
  model: "Creta",
  variant: "SX (O) 1.5 Diesel",
  year: 2021,
  priceDisplay: "₹12.90 Lakh",
  kmDrivenDisplay: "38,500 km",
  fuel: "Diesel",
  transmission: "Manual",
  registration: "CG 17 (Jagdalpur)",
  status: "available",
  images: ["https://...your-car-photo-1.jpg", "..."]
}`}
            </pre>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs transition-colors"
            >
              Got It, Close Guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
