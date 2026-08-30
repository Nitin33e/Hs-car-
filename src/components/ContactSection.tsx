import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Send, CheckCircle2, Clock, Car } from 'lucide-react';
import { DEALERSHIP_CONFIG, CAR_INVENTORY } from '../data/dealershipData';
import { getWhatsAppUrl } from '../utils/helpers';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carInterest: 'General Inquiry / Looking for Car',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    setIsSubmitting(true);
    // Simulate sending enquiry
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleSendViaWhatsApp = () => {
    const text = `Hello HS CARS, my name is ${formData.name || 'a customer'}. I am inquiring about: ${formData.carInterest}. My contact number is ${formData.phone || 'N/A'}. Message: ${formData.message || 'Please share details and availability.'}`;
    window.open(getWhatsAppUrl(text), '_blank');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      carInterest: 'General Inquiry / Looking for Car',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-[#0B0F17] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2.5 sm:mb-3">
            <Phone className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit']">
            Contact <span className="text-amber-400">HS CARS</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-400">
            Have questions about a car, want to schedule a test drive, or need valuation advice?
            Reach out directly or send us an enquiry below.
          </p>
        </div>

        {/* Contact Grid: Info Cards + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-4 md:space-y-5">
            {/* Phone Card (Clickable on Mobile) */}
            <div className="bg-[#111622] rounded-2xl p-4 sm:p-5 md:p-6 border border-slate-800 shadow-lg">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
                </div>
                <div>
                  <span className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-slate-400">
                    Call Us Directly
                  </span>
                  <div className="mt-0.5 sm:mt-1">
                    <a
                      href={`tel:${DEALERSHIP_CONFIG.contact.phoneRaw}`}
                      className="text-xl sm:text-2xl font-extrabold text-white hover:text-amber-400 transition-colors font-['Outfit'] block"
                      id="contact-phone-clickable"
                    >
                      {DEALERSHIP_CONFIG.contact.phone}
                    </a>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                    Click to call immediately from your smartphone.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-[#111622] rounded-2xl p-4 sm:p-5 md:p-6 border border-slate-800 shadow-lg">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <span className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-slate-400">
                    WhatsApp Chat
                  </span>
                  <p className="text-sm sm:text-base font-bold text-white mt-0.5 sm:mt-1">Instant Photo & Video Sharing</p>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1">
                    Ask for video walkarounds, RC copy verification, or price negotiations.
                  </p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 mt-2"
                  >
                    <span>Chat on WhatsApp</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Location & Timings Card */}
            <div className="bg-[#111622] rounded-2xl p-4 sm:p-5 md:p-6 border border-slate-800 shadow-lg space-y-3 sm:space-y-4">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
                </div>
                <div>
                  <span className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-slate-400">
                    Showroom Address
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                    {DEALERSHIP_CONFIG.businessName}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 leading-relaxed">
                    {DEALERSHIP_CONFIG.location.fullFormattedAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2.5 sm:pt-3 border-t border-slate-800 text-[11px] sm:text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
                  <span>Opens daily at <strong>{DEALERSHIP_CONFIG.timing.openingTime}</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Enquiry Form */}
          <div className="lg:col-span-7 bg-[#111622] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-slate-800 shadow-xl">
            {submitted ? (
              <div className="text-center py-8 sm:py-10 space-y-3 sm:space-y-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                  <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">Enquiry Received!</h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                  Thank you, <strong className="text-amber-400">{formData.name}</strong>. HS CARS has received your
                  inquiry regarding <strong className="text-white">{formData.carInterest}</strong>.
                  We will contact you shortly on <strong className="text-white">{formData.phone}</strong>.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 pt-3 sm:pt-4">
                  <button
                    onClick={handleSendViaWhatsApp}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Forward to WhatsApp for Faster Reply</span>
                  </button>

                  <button
                    onClick={resetForm}
                    className="w-full sm:w-auto px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs sm:text-sm transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-4 sm:mb-6">
                  <span className="text-xs uppercase tracking-wider font-bold text-amber-400">
                    Quick Inquiry Form
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit'] mt-0.5 sm:mt-1">
                    Send Us a Message
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 sm:mt-1">
                    Fill in your details below and our team will get back to you promptly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Anand Baghel"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-slate-900 border border-slate-700/90 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-300 mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="e.g. 070003 92382 or 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-slate-900 border border-slate-700/90 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  {/* Interested Car */}
                  <div>
                    <label htmlFor="contact-car" className="block text-xs font-semibold text-slate-300 mb-1">
                      Interested Car / Vehicle Type
                    </label>
                    <select
                      id="contact-car"
                      value={formData.carInterest}
                      onChange={(e) => setFormData(prev => ({ ...prev, carInterest: e.target.value }))}
                      className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-slate-900 border border-slate-700/90 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                    >
                      <option value="General Inquiry / Looking for Car">General Inquiry / Looking for Car</option>
                      {CAR_INVENTORY.map((c) => (
                        <option key={c.id} value={`${c.year} ${c.brand} ${c.model} (${c.priceDisplay})`}>
                          {c.year} {c.brand} {c.model} ({c.priceDisplay})
                        </option>
                      ))}
                      <option value="Sell My Car / Trade In">I want to Sell / Exchange my Car</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300 mb-1">
                      Message / Special Requests
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Ask about car availability, inspection details, price negotiation, loan assistance, or visit schedule..."
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-slate-900 border border-slate-700/90 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                    ></textarea>
                  </div>

                  {/* Send Button & WhatsApp alternative */}
                  <div className="pt-1.5 sm:pt-2 flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:flex-1 py-3 sm:py-3.5 px-5 sm:px-6 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-extrabold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      id="send-enquiry-button"
                    >
                      <Send className="w-4 h-4 fill-black text-black" />
                      <span>{isSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSendViaWhatsApp}
                      className="w-full sm:w-auto py-3 sm:py-3.5 px-4 sm:px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      title="Send directly via WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span>Send on WhatsApp</span>
                    </button>
                  </div>

                  <p className="text-[10px] sm:text-[11px] text-slate-500 text-center pt-1 sm:pt-2">
                    🔒 We respect your privacy. Your details are solely used by HS CARS to contact you.
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
