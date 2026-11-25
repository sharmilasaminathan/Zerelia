import React from 'react';
import { Award, Compass, Feather, CheckCircle2, Sparkles } from 'lucide-react';
import { artisanHandloomWeaverImg } from '../../assets/images';

interface BrandStoryProps {
  onLearnMoreClick: () => void;
}

export const BrandStory: React.FC<BrandStoryProps> = ({
  onLearnMoreClick
}) => {
  return (
    <section id="brand-story" className="py-20 md:py-32 bg-[#0A1535] text-[#F8F5ED] relative overflow-hidden">
      {/* Background Subtle Regal Weave Grid */}
      <div className="absolute inset-0 bg-regal-pattern opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Narrative & Craft Pillars (7 cols on lg) */}
          <div className="lg:col-span-7">
            {/* Unboxed editorial kicker */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.3em] uppercase text-[#C9A34A] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A34A]" />
              <span>The Atelier Legacy · Generational Weaving Guilds</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F8F5ED] leading-tight mb-6 text-balance">
              Where Time Dissolves into <br />
              <span className="italic text-[#C9A34A]">Liquid Gold &amp; Mulberry Silk</span>
            </h2>

            <div className="w-20 h-[1.5px] bg-[#C9A34A] mb-6" />

            <p className="text-[#F8F5ED]/80 text-sm md:text-base leading-relaxed font-light mb-6 font-['Plus_Jakarta_Sans',sans-serif]">
              Born from a reverence for India’s venerable textile civilisations, 
              <strong> Vrinda Luxe</strong> bridges the sacred ghats of Varanasi with the grand temple corridors of Kanchipuram. 
              We do not produce seasonal fast-fashion garments; we curate living cultural heirlooms.
            </p>

            <p className="text-[#F8F5ED]/80 text-sm md:text-base leading-relaxed font-light mb-8 font-['Plus_Jakarta_Sans',sans-serif]">
              Every single saree in our collection is hand-interlocked on ancient wooden pit looms by 
              third- and fourth-generation master weavers. Up to 300 painstaking hours are devoted to a single 
              Kadwa bridal masterpiece—ensuring the reverse side has zero floating threads, draping like a second skin.
            </p>

            {/* 3 Craft Pillars */}
            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4 p-4 rounded-sm bg-white/5 border border-[#C9A34A]/20 hover:border-[#C9A34A]/40 transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#C9A34A]/15 text-[#C9A34A] flex items-center justify-center shrink-0 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C9A34A] mb-1">
                    01. Govt Silk Mark India Certified
                  </h3>
                  <p className="text-xs text-[#F8F5ED]/75 leading-relaxed font-light">
                    Guaranteed 100% natural Mulberry silk with non-conductive filament luster. Tested for purity and tensile endurance.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-sm bg-white/5 border border-[#C9A34A]/20 hover:border-[#C9A34A]/40 transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#C9A34A]/15 text-[#C9A34A] flex items-center justify-center shrink-0 mt-0.5">
                  <Feather className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C9A34A] mb-1">
                    02. Liquid Gold Dipped Zari
                  </h3>
                  <p className="text-xs text-[#F8F5ED]/75 leading-relaxed font-light">
                    Real silver threads spun over pure silk filaments, electroplated with 24-karat champagne gold that never blackens.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-sm bg-white/5 border border-[#C9A34A]/20 hover:border-[#C9A34A]/40 transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#C9A34A]/15 text-[#C9A34A] flex items-center justify-center shrink-0 mt-0.5">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C9A34A] mb-1">
                    03. Master Weaver Guild Direct
                  </h3>
                  <p className="text-xs text-[#F8F5ED]/75 leading-relaxed font-light">
                    Bypassing commercial middlemen to ensure fair wages and healthcare directly for 120+ handloom artisan families.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="flex items-center gap-4">
              <button
                onClick={onLearnMoreClick}
                className="px-6 py-3 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] font-semibold text-xs tracking-widest uppercase rounded-sm shadow-md transition-colors cursor-pointer"
              >
                Inspect Authenticity Seal &amp; GI Marks
              </button>
            </div>
          </div>

          {/* Right Column: Documentary Photography & Artisan Provenance (5 cols on lg) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-sm overflow-hidden border-2 border-[#C9A34A]/40 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <img
                src={artisanHandloomWeaverImg}
                alt="Master Handloom Artisan weaving pure gold zari threads on traditional wooden pit loom in Varanasi"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] lg:aspect-[3/4] object-cover object-center"
              />

              {/* Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0A1326] via-[#0A1326]/85 to-transparent text-[#F8F5ED]">
                <div className="flex items-center gap-2 text-[10px] tracking-widest text-[#C9A34A] uppercase font-bold mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Artisan Provenance Verified</span>
                </div>
                <p className="text-sm font-serif italic text-[#F8F5ED]">
                  “When a weaver works, he is not just interlacing warp and weft; he is embedding prayers for the woman who drapes it.”
                </p>
                <p className="text-[10px] uppercase tracking-wider text-[#C9A34A]/80 mt-1">
                  Ustad Ramnarayanji · Master Pit Loom Weaver, Varanasi
                </p>
              </div>
            </div>

            {/* Floating Luxury Counter Badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#0A1326] border border-[#C9A34A] p-4 rounded-sm shadow-xl hidden sm:flex items-center gap-4">
              <div className="text-center border-r border-[#C9A34A]/30 pr-4">
                <span className="text-2xl font-bold font-mono text-[#C9A34A] tabular-nums">180+</span>
                <span className="block text-[9px] uppercase tracking-wider text-[#F8F5ED]/70">Hours Per Saree</span>
              </div>
              <div className="text-center">
                <span className="text-2xl font-bold font-mono text-[#C9A34A] tabular-nums">100%</span>
                <span className="block text-[9px] uppercase tracking-wider text-[#F8F5ED]/70">Silk Mark Certified</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
