import React, { useState, useEffect } from 'react';
import { Sparkles, Phone, ShieldCheck, ChevronRight } from 'lucide-react';
import { CurrencyCode } from '../../types';
import { CURRENCIES } from '../../data/sareesData';

interface AnnouncementBarProps {
  currentCurrency: CurrencyCode;
  onCurrencyChange: (curr: CurrencyCode) => void;
  onOpenConcierge: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  currentCurrency,
  onCurrencyChange,
  onOpenConcierge
}) => {
  const announcements = [
    'Govt. Silk Mark India Certified · 100% Pure Mulberry & Katan Silks',
    'Complimentary Worldwide Insured Air Shipping on Orders Above ₹25,000',
    'Heirloom Bridal Trousseau Appointments Now Open for 2026',
    'Bespoke Hand-Finished Fall & Pico Included with Every Saree'
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [announcements.length]);

  return (
    <aside aria-label="Store Announcement" className="bg-[#0A1326] text-[#C9A34A] border-b border-[#C9A34A]/20 text-[11px] md:text-xs py-2 px-4 select-none relative z-40 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Trust & Authenticity Indicator */}
        <div className="hidden lg:flex items-center gap-2 text-[#F8F5ED]/80 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-[#C9A34A]" />
          <span>Handloom Guild Direct · Varanasi & Kanchipuram</span>
        </div>

        {/* Center: Rotating Royal Announcement */}
        <div className="flex-1 flex items-center justify-center text-center overflow-hidden h-5">
          <div
            key={currentIndex}
            className="flex items-center gap-2 transition-all duration-700 ease-in-out text-[#F8F5ED] tracking-wide"
          >
            <Sparkles className="w-3 h-3 text-[#C9A34A] shrink-0 animate-pulse" />
            <span className="font-medium truncate max-w-[280px] sm:max-w-md md:max-w-xl">
              {announcements[currentIndex]}
            </span>
          </div>
        </div>

        {/* Right: Currency & Concierge Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            onClick={onOpenConcierge}
            className="hidden sm:flex items-center gap-1.5 text-[#C9A34A] hover:text-[#F8F5ED] transition-colors font-medium tracking-wider uppercase text-[10px]"
          >
            <Phone className="w-3 h-3" />
            <span>VIP Concierge</span>
          </button>

          <span className="hidden sm:inline-block w-px h-3 bg-[#C9A34A]/30" aria-hidden="true" />

          {/* Currency Switcher */}
          <div className="flex items-center gap-1">
            <label htmlFor="currency-select" className="sr-only">Select Currency</label>
            <select
              id="currency-select"
              value={currentCurrency}
              onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
              className="bg-[#0A1535] text-[#C9A34A] text-[11px] font-semibold border border-[#C9A34A]/30 rounded px-1.5 py-0.5 focus:outline-none focus:border-[#C9A34A] cursor-pointer"
            >
              {Object.keys(CURRENCIES).map((code) => (
                <option key={code} value={code} className="bg-[#0A1535] text-[#F8F5ED]">
                  {CURRENCIES[code as CurrencyCode].label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </aside>
  );
};
