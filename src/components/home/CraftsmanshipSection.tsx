import React from 'react';
import { Award, Compass, Feather, ShieldCheck, Sparkles } from 'lucide-react';
import { artisanHandloomWeaverImg } from '../../assets/images';

interface CraftsmanshipSectionProps {
  onOpenAuthenticity: () => void;
}

export const CraftsmanshipSection: React.FC<CraftsmanshipSectionProps> = ({ onOpenAuthenticity }) => {
  return (
    <section id="craft" className="py-20 md:py-32 bg-[#0A1535] text-[#F8F5EF] relative overflow-hidden">
      {/* Background Subtle Weave Grain */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-[0.72rem] tracking-[0.28em] uppercase text-[#E2C98A] font-normal mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A34A]" />
            <span>Provenance &amp; Guild Heritage</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#F8F5EF] tracking-tight mb-4 text-balance">
            The Anatomy of an Heirloom Saree
          </h2>

          <div className="w-16 h-[1.5px] bg-[#C9A34A] mx-auto mb-6" />

          <p className="text-sm sm:text-base text-[#D9D4C8] font-light leading-relaxed">
            Where human patience defies industrial speed. Every millimeter of pure silk filament and 
            silver-core gold zari is an unhurried act of ancestral devotion.
          </p>
        </div>

        {/* 2-Column Split: Artisan Photography + 3 Craft Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left: Documentary Pit-Loom Visual (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative border border-[rgba(201,163,74,0.4)] shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden group">
              <img
                src={artisanHandloomWeaverImg}
                alt="Master Indian Handloom Artisan weaving gold zari in Varanasi"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/5] object-cover object-center filter brightness-[0.88] transition-transform duration-700 ease-out group-hover:scale-103"
              />

              {/* Inset Hairline Frame */}
              <div className="absolute inset-3 border border-[rgba(201,163,74,0.3)] pointer-events-none" />

              {/* Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0A1535] via-[#0A1535]/80 to-transparent text-[#F8F5EF]">
                <p className="font-serif italic text-sm text-[#E2C98A]">
                  “A master weaver does not merely interlace warp and weft; he embeds prayers for the woman who drapes it.”
                </p>
                <p className="text-[0.66rem] uppercase tracking-[0.2em] text-[#D9D4C8] mt-1">
                  Ustad Ramnarayanji · 4th-Gen Master Weaver, Varanasi
                </p>
              </div>
            </div>

            {/* Floating Trust Metrics Badge */}
            <div className="absolute -bottom-5 -right-5 bg-[#071B49] border border-[#C9A34A] p-4 text-center hidden sm:block shadow-xl">
              <span className="block font-mono text-2xl font-bold text-[#E2C98A] tabular-nums">100%</span>
              <span className="text-[0.66rem] uppercase tracking-wider text-[#D9D4C8]">Silk Mark India</span>
            </div>
          </div>

          {/* Right: Three Deep Craft Pillars (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Pillar 1: Pure Mulberry Silk */}
            <div className="p-6 bg-white/[0.03] border border-[rgba(201,163,74,0.2)] hover:border-[rgba(201,163,74,0.5)] transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-[#C9A34A] text-[#C9A34A] flex items-center justify-center shrink-0 mt-0.5">
                  <Feather className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-medium text-[#E2C98A] mb-1">
                    01. The Mulberry Warp &amp; Weft
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D9D4C8] font-light leading-relaxed">
                    We select exclusively high-twist 20/22 denier Mulberry silk yarn. 
                    The natural protein filaments impart high tensile endurance and a subtle, non-conductive shimmer 
                    that never wrinkles or creases rigidly.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 2: 24K Liquid Gold Dipped Zari */}
            <div className="p-6 bg-white/[0.03] border border-[rgba(201,163,74,0.2)] hover:border-[rgba(201,163,74,0.5)] transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-[#C9A34A] text-[#C9A34A] flex items-center justify-center shrink-0 mt-0.5">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-medium text-[#E2C98A] mb-1">
                    02. Certified Real Silver &amp; Gold Zari
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D9D4C8] font-light leading-relaxed">
                    Unlike metallic polyester imitations, our zari consists of 98.5% pure silver wire wrapped around silk 
                    threads and electroplated with 24-karat champagne gold. It matures into an antique burnished patina over decades.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 3: Handloom Pit-Loom Interlock */}
            <div className="p-6 bg-white/[0.03] border border-[rgba(201,163,74,0.2)] hover:border-[rgba(201,163,74,0.5)] transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-[#C9A34A] text-[#C9A34A] flex items-center justify-center shrink-0 mt-0.5">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-medium text-[#E2C98A] mb-1">
                    03. The Kadwa &amp; Korvai Interlocking Craft
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D9D4C8] font-light leading-relaxed">
                    In the Kadwa technique, each petal motif is woven individually without loose float threads 
                    on the reverse side. The saree glides smoothly over royal petticoats without snagging delicate jewellery.
                  </p>
                </div>
              </div>
            </div>

            {/* Verification Charter Button */}
            <div className="pt-2">
              <button
                onClick={onOpenAuthenticity}
                className="inline-flex items-center gap-2 text-[0.74rem] uppercase tracking-[0.2em] font-medium text-[#C9A34A] hover:text-[#E2C98A] border-b border-[#C9A34A] pb-1 cursor-pointer transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Inspect Govt. Silk Mark &amp; GI Tag Credentials</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
