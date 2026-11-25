import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { luxurySareeHeroBannerImg } from '../../assets/images';

interface CampaignSectionProps {
  onExploreCampaign: () => void;
}

export const CampaignSection: React.FC<CampaignSectionProps> = ({ onExploreCampaign }) => {
  return (
    <section className="relative w-full min-h-[580px] lg:min-h-[680px] flex items-center justify-center bg-[#0A1535] text-[#F8F5EF] overflow-hidden select-none">
      {/* Immersive Editorial Photography Background */}
      <div className="absolute inset-0">
        <img
          src={luxurySareeHeroBannerImg}
          alt="Campaign Saree Editorial"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[center_35%] filter brightness-[0.78] contrast-[1.08] scale-100 transition-transform duration-1000 ease-out hover:scale-102"
        />
        {/* Measured Scrim for Editorial Tone */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1535] via-[#071B49]/50 to-[#0A1535]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0A1535]/30 to-[#0A1535]/80" />
      </div>

      {/* Campaign Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 text-center py-20">
        <div className="inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.32em] text-[#E2C98A] font-normal mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A34A]" />
          <span>Haute Fashion Campaign · The Autumn Chapter</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#F8F5EF] leading-[1.08] tracking-tight mb-6 text-balance">
          Woven for the Days You Will Remember Forever.
        </h2>

        <div className="w-16 h-[1.5px] bg-[#C9A34A] mx-auto mb-8" />

        <p className="text-sm sm:text-base text-[#D9D4C8] font-light leading-relaxed max-w-xl mx-auto mb-10">
          An intimate exploration of heritage brocades, hand-twisted pure silk, 
          and gold threads crafted for royal courts and sacred ceremonies.
        </p>

        {/* Prominent Collection Button */}
        <div>
          <button
            onClick={onExploreCampaign}
            className="inline-flex items-center justify-center font-['Jost',sans-serif] text-[0.78rem] tracking-[0.24em] uppercase font-medium px-10 py-4 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] transition-all duration-300 shadow-[0_6px_30px_rgba(201,163,74,0.4)] cursor-pointer group"
          >
            <span>Explore The Campaign Lookbook</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Minimal Provenance Label */}
        <p className="mt-8 text-[0.66rem] uppercase tracking-[0.26em] text-[#D9D4C8]/60 font-light">
          Photographed on Location · Udaipur Heritage Court · Pure Mulberry Silk
        </p>
      </div>

      {/* Decorative Gold Corner Borders */}
      <div className="absolute top-8 left-8 w-6 h-6 border-t border-l border-[#C9A34A]/40 hidden md:block" />
      <div className="absolute top-8 right-8 w-6 h-6 border-t border-r border-[#C9A34A]/40 hidden md:block" />
      <div className="absolute bottom-8 left-8 w-6 h-6 border-b border-l border-[#C9A34A]/40 hidden md:block" />
      <div className="absolute bottom-8 right-8 w-6 h-6 border-b border-r border-[#C9A34A]/40 hidden md:block" />
    </section>
  );
};
