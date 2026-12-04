import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Phone, Video, Calendar } from 'lucide-react';

interface ConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConciergeModal: React.FC<ConciergeModalProps> = ({
  isOpen,
  onClose
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-11-20');
  const [timeSlot, setTimeSlot] = useState('11:00 AM - 12:00 PM (IST)');
  const [interest, setInterest] = useState('Bridal Trousseau Curation');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity" />

      <div className="relative bg-[#FCFAF6] text-[#0A1535] rounded-sm max-w-lg w-full overflow-hidden shadow-2xl border border-[#C9A34A]/40 z-10 flex flex-col">
        {/* Header */}
        <div className="p-5 bg-[#0A1535] text-[#F8F5ED] flex items-center justify-between border-b border-[#C9A34A]/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C9A34A]" />
            <h2 className="text-base font-serif font-bold uppercase tracking-wider text-[#F8F5ED]">
              VIP Bridal Concierge
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#F8F5ED]/70 hover:text-[#C9A34A] transition-colors"
            aria-label="Close concierge"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center bg-[#FCFAF6]">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#0A1535] mb-2">
              Appointment Scheduled
            </h3>
            <p className="text-xs text-[#0A1535]/70 mb-4 font-light">
              Our Senior Royal Saree Stylist will connect with you on WhatsApp at <span className="font-semibold">{phone}</span> for your private HD video consultation.
            </p>
            <div className="p-3 bg-[#F8F5ED] border border-[#C9A34A]/30 rounded text-xs text-left mb-6 space-y-1">
              <p><strong>Patron:</strong> {name}</p>
              <p><strong>Scheduled Slot:</strong> {date} · {timeSlot}</p>
              <p><strong>Topic:</strong> {interest}</p>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="w-full py-3 bg-[#0A1535] text-[#C9A34A] font-bold text-xs uppercase tracking-widest rounded cursor-pointer"
            >
              Return to Boutique
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="text-xs text-[#0A1535]/75 font-light leading-relaxed">
              Experience a private virtual walkthrough of our Varanasi &amp; Kanchipuram loom archives with our master draper. Complimentary for discerning brides &amp; patrons.
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Radhika Merchant"
                className="w-full bg-white border border-[#C9A34A]/40 rounded p-2.5 text-xs text-[#0A1535] focus:outline-none focus:border-[#0A1535]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                WhatsApp Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210 (or international code)"
                className="w-full bg-white border border-[#C9A34A]/40 rounded p-2.5 text-xs text-[#0A1535] focus:outline-none focus:border-[#0A1535]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-white border border-[#C9A34A]/40 rounded p-2 text-xs text-[#0A1535] focus:outline-none focus:border-[#0A1535]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  Time Slot (IST)
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full bg-white border border-[#C9A34A]/40 rounded p-2 text-xs text-[#0A1535] focus:outline-none focus:border-[#0A1535]"
                >
                  <option value="11:00 AM - 12:00 PM (IST)">11:00 AM - 12:00 PM</option>
                  <option value="03:00 PM - 04:00 PM (IST)">03:00 PM - 04:00 PM</option>
                  <option value="06:00 PM - 07:00 PM (IST)">06:00 PM - 07:00 PM</option>
                  <option value="08:30 PM - 09:30 PM (IST)">08:30 PM - 09:30 PM (US/UK friendly)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                Consultation Focus
              </label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full bg-white border border-[#C9A34A]/40 rounded p-2.5 text-xs text-[#0A1535] focus:outline-none focus:border-[#0A1535]"
              >
                <option value="Bridal Trousseau Curation">Bridal Trousseau Curation (Varanasi / Kanjeevaram)</option>
                <option value="Live Saree Draping & Pleating Masterclass">Live Saree Draping &amp; Pleating Masterclass</option>
                <option value="Authentic 24K Zari & Silk Inspection">Authentic 24K Zari &amp; Silk Inspection</option>
                <option value="Custom Blouse Embroidery & Sizing">Custom Blouse Embroidery &amp; Sizing</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] font-bold text-xs uppercase tracking-widest rounded shadow transition-colors cursor-pointer"
              >
                Confirm Video Consultation Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
