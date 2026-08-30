import React from 'react';
import { Star, CheckCircle, ExternalLink, Quote } from 'lucide-react';
import { DEALERSHIP_CONFIG, GOOGLE_REVIEWS_DATA } from '../data/dealershipData';

export const GoogleReviews: React.FC = () => {
  return (
    <section id="reviews" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-[#0B0F17] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header & Rating Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-10 lg:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2.5 sm:mb-3">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>Customer Testimonials</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit']">
              What Customers Say About <span className="text-amber-400">HS CARS</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
              Authentic feedback from car buyers in Jagdalpur and Bastar who purchased their
              pre-owned vehicles at our Dalpat Sagar Road dealership.
            </p>
          </div>

          {/* Prominent Google Rating Showcase Badge */}
          <div className="bg-[#111622] p-3.5 sm:p-5 rounded-2xl border border-amber-500/30 flex items-center gap-4 sm:gap-5 shadow-xl shrink-0">
            <div className="text-center border-r border-slate-800 pr-4 sm:pr-5">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-['Outfit'] flex items-center justify-center gap-1">
                <span>5.0</span>
                <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-amber-400 text-amber-400 inline" />
              </div>
              <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                Google Rating
              </p>
            </div>

            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm font-bold text-white">
                7 Google Reviews
              </p>
              <a
                href={DEALERSHIP_CONFIG.googleStats.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-amber-400 hover:underline flex items-center gap-1 mt-0.5"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {GOOGLE_REVIEWS_DATA.slice(0, 6).map((rev) => (
            <div
              key={rev.id}
              className="bg-[#111622] rounded-2xl p-4 sm:p-5 md:p-6 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between relative shadow-md"
            >
              <div>
                {/* Top Card Bar */}
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(Math.floor(rev.rating))].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-500">{rev.timeAgo}</span>
                </div>

                {/* Quote Icon */}
                <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700 mb-2" />

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs text-amber-400">
                    {rev.authorName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white">{rev.authorName}</h4>
                    {rev.carPurchased && (
                      <p className="text-[10px] sm:text-[11px] text-amber-400/90 font-medium">
                        Purchased: {rev.carPurchased}
                      </p>
                    )}
                  </div>
                </div>

                <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-medium">
                  <CheckCircle className="w-3 h-3" />
                  <span>Google</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Note for Dealership Owner & Review Actions */}
        <div className="mt-6 sm:mt-8 md:mt-10 p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800 text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="text-left text-xs text-slate-400">
            <p className="font-semibold text-slate-300">Have you visited HS CARS in Jagdalpur?</p>
            <p>Your honest feedback helps fellow car buyers in the Bastar region.</p>
          </div>

          <a
            href={DEALERSHIP_CONFIG.googleStats.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs sm:text-sm transition-colors shrink-0"
            id="write-google-review-btn"
          >
            <Star className="w-4 h-4 fill-black" />
            <span>Write a Google Review</span>
          </a>
        </div>
      </div>
    </section>
  );
};
