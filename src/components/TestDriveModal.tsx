import React, { useState } from 'react';
import { X, Calendar, Clock, Car as CarIcon, Phone, User, CheckCircle2, MessageCircle } from 'lucide-react';
import { Car } from '../types';
import { DEALERSHIP_CONFIG, CAR_INVENTORY } from '../data/dealershipData';
import { getTestDriveWhatsAppUrl } from '../utils/helpers';

interface TestDriveModalProps {
  isOpen: boolean;
  selectedCar: Car | null;
  onClose: () => void;
}

export const TestDriveModal: React.FC<TestDriveModalProps> = ({ isOpen, selectedCar, onClose }) => {
  const [carId, setCarId] = useState(selectedCar ? selectedCar.id : (CAR_INVENTORY[0]?.id || ''));
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('11:00 AM - 1:00 PM');
  const [submitted, setSubmitted] = useState(false);

  // Update selected car when prop changes
  React.useEffect(() => {
    if (selectedCar) {
      setCarId(selectedCar.id);
    }
  }, [selectedCar]);

  if (!isOpen) return null;

  const currentCar = CAR_INVENTORY.find(c => c.id === carId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    const carName = currentCar ? `${currentCar.year} ${currentCar.brand} ${currentCar.model}` : "a used car";
    const dateInfo = preferredDate ? ` on ${preferredDate}` : "";
    const message = `Hello HS CARS, my name is ${name}. I would like to schedule a test drive for ${carName}${dateInfo} around ${preferredTime}. My contact number is ${phone}. Please confirm slot availability at your Dalpat Sagar Road showroom.`;
    const url = `https://wa.me/${DEALERSHIP_CONFIG.contact.whatsappRaw}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose}></div>

      <div 
        className="relative bg-[#111622] w-full max-w-lg rounded-2xl border border-slate-700/80 shadow-2xl p-6 z-10 my-8"
        onClick={(e) => e.stopPropagation()}
        id="test-drive-modal"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white font-['Outfit']">Test Drive Requested!</h3>
            <p className="text-sm text-slate-300">
              Thank you, <span className="text-amber-400 font-semibold">{name}</span>. Our team at HS CARS will contact you shortly on{' '}
              <span className="text-white font-semibold">{phone}</span> to confirm your test drive of{' '}
              <span className="text-amber-400 font-semibold">{currentCar ? `${currentCar.brand} ${currentCar.model}` : 'the car'}</span>.
            </p>
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-400 text-left">
              <p className="font-semibold text-slate-300 mb-1">Showroom Test Drive Location:</p>
              <p>HS CARS, In front of Rotary Club, Dalpat Sagar Road, Jagdalpur, Chhattisgarh</p>
              <p className="mt-1 text-amber-400">Opens at 10:30 AM Daily</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleWhatsAppSend}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </button>

              <button
                onClick={onClose}
                className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-5">
              <span className="px-2.5 py-0.5 rounded bg-amber-400/10 text-amber-400 font-bold text-xs uppercase tracking-wider border border-amber-400/30">
                Showroom Experience
              </span>
              <h3 className="text-2xl font-extrabold text-white font-['Outfit'] mt-1">
                Book a Test Drive
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Test drive on Dalpat Sagar Road. No obligation to buy.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Select Car */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                  <CarIcon className="w-3.5 h-3.5 text-amber-400" />
                  <span>Select Car</span>
                </label>
                <select
                  value={carId}
                  onChange={(e) => setCarId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                >
                  {CAR_INVENTORY.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.year} {c.brand} {c.model} ({c.priceDisplay})
                    </option>
                  ))}
                </select>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>Your Full Name</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kashyap"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Phone / WhatsApp Number</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 098765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>

              {/* Date & Time Slot Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Preferred Time</span>
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                  >
                    <option value="11:00 AM - 1:00 PM">Morning (11:00 AM - 1:00 PM)</option>
                    <option value="2:00 PM - 4:00 PM">Afternoon (2:00 PM - 4:00 PM)</option>
                    <option value="4:00 PM - 6:30 PM">Evening (4:00 PM - 6:30 PM)</option>
                  </select>
                </div>
              </div>

              {/* Location Note */}
              <p className="text-[11px] text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                📍 Location: In front of Rotary Club, Dalpat Sagar Road, Jagdalpur. Bring a valid driving license for the test drive.
              </p>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm shadow-md transition-colors cursor-pointer"
                  id="submit-test-drive-button"
                >
                  Schedule Test Drive
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  title="Book via WhatsApp immediately"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
