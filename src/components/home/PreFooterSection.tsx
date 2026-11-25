import React, { useState } from 'react';
import { Gem, RotateCcw, ShieldCheck, Headphones, Check } from 'lucide-react';

interface PreFooterSectionProps {
  onSubscribe?: (email: string) => void;
}

export const PreFooterSection: React.FC<PreFooterSectionProps> = ({ onSubscribe }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    
    if (onSubscribe) {
      onSubscribe(email.trim());
    }
    setIsSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setIsSubscribed(false);
    }, 4000);
  };

  return (
    <section aria-label="Authenticity Guarantees and Newsletter" className="w-full select-none">
      {/* Stay Connected / Newsletter Bar (Warm Ivory with subtle motif watermark) */}
      <div className="relative bg-[#F8F5EF] text-[#0A1535] border-t border-b border-[#0A1535]/10 py-5 sm:py-6.5 overflow-hidden">
        {/* Subtle Ornamental Mandala Watermark on the Left */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="absolute -left-12 -top-12 w-64 h-64 text-[#C9A34A] opacity-[0.09] pointer-events-none"
        >
          <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="1" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="100"
              y1="10"
              x2="100"
              y2="190"
              stroke="currentColor"
              strokeWidth="0.6"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </svg>

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12">
            
            {/* Left Editorial Copy */}
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#0A1535] tracking-tight font-normal mb-1.5">
                Stay Connected
              </h2>
              <p className="text-xs sm:text-sm text-[#0A1535]/70 font-light max-w-xl leading-relaxed">
                Subscribe to get special offers, complimentary bridal styling sessions, and once-in-a-lifetime heirloom deals.
              </p>
            </div>

            {/* Right Newsletter Form */}
            <div className="w-full lg:w-auto shrink-0">
              {isSubscribed ? (
                <div className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0A1535] text-[#E2C98A] text-xs uppercase tracking-wider font-medium border border-[#C9A34A]/40 animate-in fade-in duration-300">
                  <Check className="w-4 h-4 text-[#C9A34A]" />
                  <span>Thank you for subscribing to ZERÈLIA Privileges.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch gap-0 w-full sm:w-auto shadow-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full sm:w-80 lg:w-96 px-4 py-3.5 bg-white text-[#0A1535] border border-[#0A1535]/25 focus:border-[#C9A34A] focus:outline-none text-xs sm:text-sm placeholder:text-[#0A1535]/40 transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#0A1535] hover:bg-[#0A1535] text-[#F8F5EF] text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 cursor-pointer shrink-0 border border-[#0A1535] hover:border-[#0A1535]"
                  >
                    SUBSCRIBE
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
