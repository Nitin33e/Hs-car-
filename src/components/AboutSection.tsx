import React from 'react';
import { ShieldCheck, FileText, HeartHandshake, Compass, Check, MapPin, Phone, Car } from 'lucide-react';
import { DEALERSHIP_CONFIG } from '../data/dealershipData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-[#0B0F17] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Left Column: Story & Region Context */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-5 lg:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Car className="w-3.5 h-3.5" />
              <span>About HS CARS Jagdalpur</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] leading-tight">
              Your Trusted Used Car Destination in <span className="text-amber-400">Bastar</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed">
              <strong className="text-white">HS CARS</strong> is a dedicated pre-owned car dealership situated
              conveniently on Dalpat Sagar Road, right in front of the Rotary Club in Jagdalpur. We proudly serve car
              buyers throughout Jagdalpur and the wider Bastar region seeking dependable, quality pre-owned vehicles.
            </p>

            <p className="text-slate-400 text-xs sm:text-sm lg:text-base leading-relaxed">
              Buying a used car should be an exciting and confident experience. That is why at HS CARS, every
              automobile in our showroom is hand-selected, mechanically examined, and vetted for transparent documentation.
              We believe in honest conversations, fair market pricing, and zero surprises.
            </p>

            {/* Core Commitments List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 pt-1">
              <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-3.5 rounded-xl bg-[#111622] border border-slate-800">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white">Quality Verified Cars</h4>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    Thorough inspection of engine, transmission, body panels, and electricals.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-3.5 rounded-xl bg-[#111622] border border-slate-800">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white">Transparent Information</h4>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    Genuine odometer readings, verifiable service history, and clear RC transfer.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-3.5 rounded-xl bg-[#111622] border border-slate-800">
                <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white">Customer Satisfaction</h4>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    Helpful, patient guidance without pushy sales tactics or hidden costs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-3.5 rounded-xl bg-[#111622] border border-slate-800">
                <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white">Easy Test Drives</h4>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    Drive at your own pace along Dalpat Sagar Road to feel the car firsthand.
                  </p>
                </div>
              </div>
            </div>

            {/* Dealership Physical Address Reminder */}
            <div className="p-3 sm:p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>In front of Rotary Club, Dalpat Sagar Road, Jagdalpur, CG 494001</span>
              </div>
              <a
                href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
                className="inline-flex items-center gap-1.5 text-amber-400 hover:underline font-bold"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {DEALERSHIP_CONFIG.contact.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Visual Showcase & Dealership Credibility Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-800 bg-[#111622] p-2 shadow-2xl">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:h-80 xl:h-96 w-full rounded-xl sm:rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80"
                  alt="HS CARS Showroom Pre-Owned Vehicles"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Floating Floating Trust Card */}
              <div className="p-3.5 sm:p-5 mt-2 rounded-xl sm:rounded-2xl bg-[#0e131d] border border-slate-800/90 text-left space-y-2.5 sm:space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="text-[11px] sm:text-xs font-bold text-white uppercase tracking-wider">
                      Jagdalpur Showroom
                    </span>
                  </div>
                  <span className="text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-amber-500/10 text-amber-400 font-bold border border-amber-400/20">
                    5.0 ★ Google Rated
                  </span>
                </div>

                <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                  "Our mission is simple: provide people in Jagdalpur and Bastar with honest car buying options,
                  complete paper transparency, and reliable vehicles they can drive home with peace of mind."
                </p>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] sm:text-xs text-slate-400">
                  <span>Opens: <strong>10:30 AM Daily</strong></span>
                  <span className="text-amber-400 font-semibold">Easy RC Transfer Assistance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
