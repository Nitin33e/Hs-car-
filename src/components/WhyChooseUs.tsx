import React from 'react';
import { 
  ShieldCheck, FileCheck2, Compass, Users, Car, BadgePercent, CheckCircle2 
} from 'lucide-react';
import { WHY_CHOOSE_US_ITEMS } from '../data/dealershipData';

export const WhyChooseUs: React.FC = () => {
  // Icon mapper helper
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-amber-400" />;
      case 'FileCheck2':
        return <FileCheck2 className="w-6 h-6 text-amber-400" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-amber-400" />;
      case 'Users':
        return <Users className="w-6 h-6 text-amber-400" />;
      case 'Car':
        return <Car className="w-6 h-6 text-amber-400" />;
      case 'BadgePercent':
        return <BadgePercent className="w-6 h-6 text-amber-400" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-[#0e131d] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2.5 sm:mb-3">
            <span>Why Choose HS CARS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit']">
            Built on Trust, Quality & <span className="text-amber-400">Transparency</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-400">
            We are committed to elevating the used car buying experience in Jagdalpur.
            Here is why families and car lovers across the Bastar region choose HS CARS.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 md:gap-8">
          {WHY_CHOOSE_US_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group bg-[#111622] rounded-2xl p-4 sm:p-6 md:p-7 border border-slate-800 hover:border-amber-400/50 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-amber-500/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5 sm:mb-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(item.icon)}
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-amber-400 bg-amber-400/5 border border-amber-400/20 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full uppercase tracking-wider">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-white group-hover:text-amber-300 transition-colors font-['Outfit'] mb-2 sm:mb-3">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-800/80 flex items-center gap-2 text-[11px] sm:text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                <span>Verified HS CARS Standard</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
