import React from 'react';
import { Star, Quote, CheckCircle2, HeartHandshake } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/sareesData';

export const CustomerTestimonials: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#F8F5ED] text-[#0A1535] border-t border-[#C9A34A]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.3em] uppercase text-[#C9A34A] mb-3">
            <HeartHandshake className="w-3.5 h-3.5 text-[#C9A34A]" />
            <span>Words from Royal Brides &amp; Connoisseurs</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif text-[#0A1535] tracking-tight mb-4">
            Cherished Across Generations
          </h2>

          <p className="text-sm text-[#0A1535]/70 font-light leading-relaxed">
            From palace weddings in Rajasthan to heritage galas in London and Chennai, 
            here is how our handloom sarees transform unforgettable moments.
          </p>
        </div>

        {/* Testimonials 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="bg-[#FCFAF6] border border-[#C9A34A]/30 p-8 rounded-sm shadow-sm flex flex-col justify-between hover:shadow-[0_12px_30px_rgba(16,29,58,0.08)] transition-all"
            >
              <div>
                {/* 5 Stars and Quote Mark */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C9A34A] text-[#C9A34A]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#C9A34A]/40" />
                </div>

                {/* Saree Mention */}
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C9A34A] mb-3">
                  Saree: {t.sareePurchased}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-[#0A1535]/85 leading-relaxed font-light italic font-serif mb-6">
                  “{t.review}”
                </p>
              </div>

              {/* Author & Verification */}
              <div className="pt-4 border-t border-[#C9A34A]/20 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#0A1535] font-['Plus_Jakarta_Sans',sans-serif]">
                    {t.author}
                  </h3>
                  <p className="text-[11px] text-[#0A1535]/60 font-light">
                    {t.location}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-[10px] text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                  <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                  <span>Verified Bride</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quantitative Proof Strip */}
        <div className="max-w-4xl mx-auto bg-[#0A1535] text-[#F8F5ED] rounded-sm p-6 sm:p-8 border border-[#C9A34A]/30 shadow-lg grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <span className="text-2xl sm:text-3xl font-bold font-mono text-[#C9A34A] tabular-nums">4.96/5</span>
            <span className="block text-[11px] uppercase tracking-wider text-[#F8F5ED]/70 mt-1">Average Patron Rating</span>
          </div>

          <div>
            <span className="text-2xl sm:text-3xl font-bold font-mono text-[#C9A34A] tabular-nums">1,400+</span>
            <span className="block text-[11px] uppercase tracking-wider text-[#F8F5ED]/70 mt-1">Heirlooms Delivered</span>
          </div>

          <div>
            <span className="text-2xl sm:text-3xl font-bold font-mono text-[#C9A34A] tabular-nums">100%</span>
            <span className="block text-[11px] uppercase tracking-wider text-[#F8F5ED]/70 mt-1">Silk Mark Certified</span>
          </div>

          <div>
            <span className="text-2xl sm:text-3xl font-bold font-mono text-[#C9A34A] tabular-nums">34+</span>
            <span className="block text-[11px] uppercase tracking-wider text-[#F8F5ED]/70 mt-1">Countries Shipped To</span>
          </div>
        </div>

      </div>
    </section>
  );
};
