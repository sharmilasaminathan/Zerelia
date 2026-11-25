import React from 'react';
import { ArrowRight, Sparkles, Award, ShieldCheck, Feather } from 'lucide-react';
import { luxurySareeHeroBannerImg } from '../../assets/images';

interface HeroBannerProps {
  onExploreClick: () => void;
  onOpenConcierge: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onOpenConcierge
}) => {
  return (
    <section id="hero" className="relative w-full min-h-[90vh] lg:min-h-[94vh] flex items-center bg-[#0A1326] text-[#F8F5ED] overflow-hidden">
      {/* Background Hero Image with Measured Scrim and Luxury Vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src={luxurySareeHeroBannerImg}
          alt="Royal Indian Bride draped in bespoke Navy Blue and Champagne Gold Banarasi Silk Saree"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[center_35%] filter brightness-[0.85] contrast-[1.05] transition-transform duration-1000 scale-100 hover:scale-[1.01]"
        />
        {/* Measured Scrim: Deep Royal Navy Gradient Overlay for optimal legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1326]/95 via-[#0A1535]/70 to-[#0A1326]/40 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1326] via-transparent to-black/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0A1326]/20 to-[#0A1326]/80" />
      </div>

      {/* Decorative Gold Filigree Border Frame */}
      <div className="absolute inset-4 md:inset-8 border border-[#C9A34A]/20 pointer-events-none z-10 hidden sm:block">
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#C9A34A]" />
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#C9A34A]" />
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#C9A34A]" />
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#C9A34A]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-20 lg:py-28 w-full">
        <div className="max-w-2xl lg:max-w-3xl">

          {/* Subtle Royal Lead-in (Zero-pill clean typography) */}
          <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-[#C9A34A] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A34A] shrink-0" />
            <span>Atelier Vrinda · 2026 Festive & Bridal Collection</span>
          </div>

          {/* Majestic Serif Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-normal leading-[1.08] tracking-tight text-[#F8F5ED] mb-6 drop-shadow-sm text-balance">
            Woven for Queens. <br />
            <span className="italic font-light text-[#C9A34A]">
              Cherished for Generations.
            </span>
          </h1>

          {/* Editorial Subtitle */}
          <p className="text-base sm:text-lg text-[#F8F5ED]/85 font-light leading-relaxed mb-8 max-w-xl font-['Plus_Jakarta_Sans',sans-serif]">
            Immerse yourself in authentic Indian handloom artistry. Pure Mulberry silk,
            hand-engraved Kadwa zari, and the sacred craftsmanship of Varanasi &amp; Kanchipuram master weavers.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <button
              onClick={onExploreClick}
              className="px-8 py-3.5 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] font-semibold text-xs md:text-sm tracking-[0.18em] uppercase rounded-sm shadow-[0_4px_20px_rgba(214,183,121,0.35)] transition-all flex items-center gap-3 group cursor-pointer"
            >
              <span>Explore Royal Heirlooms</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={onOpenConcierge}
              className="px-7 py-3.5 border border-[#C9A34A]/60 hover:border-[#C9A34A] text-[#F8F5ED] hover:text-[#C9A34A] hover:bg-[#C9A34A]/10 font-semibold text-xs md:text-sm tracking-[0.18em] uppercase rounded-sm backdrop-blur-sm transition-all cursor-pointer"
            >
              Book Bridal Concierge
            </button>
          </div>

          {/* 4 Pillars Trust Strip */}
          <div className="pt-6 border-t border-[#C9A34A]/20 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
            <div className="flex items-center gap-2.5">
              <Award className="w-4 h-4 text-[#C9A34A] shrink-0" />
              <div className="text-[11px] text-[#F8F5ED]/90 leading-tight">
                <p className="font-semibold text-[#C9A34A]">Silk Mark India</p>
                <p className="text-[#F8F5ED]/65">100% Pure Certified</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#C9A34A] shrink-0" />
              <div className="text-[11px] text-[#F8F5ED]/90 leading-tight">
                <p className="font-semibold text-[#C9A34A]">Real Gold Zari</p>
                <p className="text-[#F8F5ED]/65">Tested 24K Dipped</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Feather className="w-4 h-4 text-[#C9A34A] shrink-0" />
              <div className="text-[11px] text-[#F8F5ED]/90 leading-tight">
                <p className="font-semibold text-[#C9A34A]">Pit-Loom Weave</p>
                <p className="text-[#F8F5ED]/65">180+ Craft Hours</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#C9A34A] shrink-0" />
              <div className="text-[11px] text-[#F8F5ED]/90 leading-tight">
                <p className="font-semibold text-[#C9A34A]">Complimentary</p>
                <p className="text-[#F8F5ED]/65">Fall &amp; Pico Ready</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
