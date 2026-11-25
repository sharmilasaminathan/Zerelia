import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  artisanHandloomWeaverImg,
  banarasiBridalSareeImg,
  chanderiOrganzaSareeImg,
  kanjeevaramSilkSareeImg,
  luxurySareeHeroBannerImg,
} from '../../assets/images';

interface CreativeCollectionsProps {
  onSelectCollection: (category: string) => void;
}

export const CreativeCollections: React.FC<CreativeCollectionsProps> = ({ onSelectCollection }) => {
  return (
    <section id="weaves" className="py-20 md:py-32 bg-[#F8F5EF] text-[#0A1535]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-[0.72rem] tracking-[0.28em] uppercase text-[#C9A34A] font-normal mb-2">
              Curated Weaving Archives
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#0A1535] tracking-tight">
              The Five Pillars of Couture
            </h2>
          </div>
          <p className="text-sm text-[#4B5068] max-w-md font-light leading-relaxed">
            Unconventional silhouettes, bespoke zari formulations, and generational 
            loom artistry curated for the modern connoisseur.
          </p>
        </div>

        {/* Magazine-Inspired Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-stretch">
          
          {/* 1. Signature Sarees (Large Tall Editorial Anchor: 5 cols, full height) */}
          <div
            onClick={() => onSelectCollection('Banarasi Brocade')}
            className="md:col-span-5 relative group overflow-hidden bg-[#071B49] rounded-none cursor-pointer border border-[rgba(201,163,74,0.3)] min-h-[480px] md:min-h-[640px] flex flex-col justify-end p-8"
          >
            <img
              src={luxurySareeHeroBannerImg}
              alt="Signature Sarees"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-[center_25%] transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.85]"
            />
            {/* Scrim Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1535]/95 via-[#071B49]/40 to-transparent" />

            {/* Content */}
            <div className="relative z-10 text-[#F8F5EF]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[0.68rem] uppercase tracking-[0.24em] text-[#E2C98A]">
                  01 · Atelier Signature
                </span>
                <div className="w-8 h-8 rounded-full border border-[#C9A34A] text-[#C9A34A] flex items-center justify-center group-hover:bg-[#C9A34A] group-hover:text-[#0A1535] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#F8F5EF] mb-2 leading-tight">
                Signature Sarees
              </h3>
              <p className="text-xs text-[#D9D4C8] font-light leading-relaxed max-w-sm mb-4">
                Imperial navy Katan silk infused with champagne gold zari pallus. The definitive house silhouette.
              </p>
              <span className="inline-block text-[0.72rem] uppercase tracking-[0.2em] text-[#C9A34A] border-b border-[#C9A34A] pb-0.5">
                Explore Signature Archive
              </span>
            </div>
          </div>

          {/* Right Column Grid (7 cols) */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            
            {/* 2. Bridal Edit (Wide / Stately Card) */}
            <div
              onClick={() => onSelectCollection('Heritage Bridal')}
              className="sm:col-span-2 relative group overflow-hidden bg-[#3a0718] cursor-pointer border border-[rgba(201,163,74,0.3)] min-h-[300px] flex flex-col justify-end p-7"
            >
              <img
                src={banarasiBridalSareeImg}
                alt="Bridal Edit"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1535]/90 via-[#3a0718]/40 to-transparent" />

              <div className="relative z-10 text-[#F8F5EF] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[0.68rem] uppercase tracking-[0.24em] text-[#E2C98A] block mb-1">
                    02 · Bridal Troussau
                  </span>
                  <h3 className="text-2xl font-serif font-medium text-[#F8F5EF]">
                    Bridal Edit
                  </h3>
                  <p className="text-xs text-[#D9D4C8] font-light mt-1">
                    Authentic Kadwa brocade and 24K gold zari for the grand wedding day.
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full border border-[#C9A34A] text-[#C9A34A] flex items-center justify-center shrink-0 group-hover:bg-[#C9A34A] group-hover:text-[#0A1535] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* 3. Silk Collection (Vertical Portrait) */}
            <div
              onClick={() => onSelectCollection('Kanjeevaram Silk')}
              className="relative group overflow-hidden bg-[#071B49] cursor-pointer border border-[rgba(201,163,74,0.3)] min-h-[310px] flex flex-col justify-end p-6"
            >
              <img
                src={kanjeevaramSilkSareeImg}
                alt="Silk Collection"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.82]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1535]/92 via-transparent to-transparent" />

              <div className="relative z-10 text-[#F8F5EF]">
                <span className="text-[0.66rem] uppercase tracking-[0.22em] text-[#E2C98A] block mb-1">
                  03 · Temple Looms
                </span>
                <h3 className="text-xl font-serif font-medium text-[#F8F5EF] mb-1">
                  Silk Collection
                </h3>
                <span className="text-[0.7rem] uppercase tracking-[0.16em] text-[#C9A34A]">
                  Kanchipuram Korvai
                </span>
              </div>
            </div>

            {/* 4. Festive Collection (Square Card) */}
            <div
              onClick={() => onSelectCollection('Chanderi Organza')}
              className="relative group overflow-hidden bg-[#F8F5EF] cursor-pointer border border-[rgba(201,163,74,0.3)] min-h-[310px] flex flex-col justify-end p-6"
            >
              <img
                src={chanderiOrganzaSareeImg}
                alt="Festive Collection"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.88]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1535]/92 via-transparent to-transparent" />

              <div className="relative z-10 text-[#F8F5EF]">
                <span className="text-[0.66rem] uppercase tracking-[0.22em] text-[#E2C98A] block mb-1">
                  04 · Sheer Shimmer
                </span>
                <h3 className="text-xl font-serif font-medium text-[#F8F5EF] mb-1">
                  Festive Collection
                </h3>
                <span className="text-[0.7rem] uppercase tracking-[0.16em] text-[#C9A34A]">
                  Chanderi &amp; Tissue Organza
                </span>
              </div>
            </div>

            {/* 5. Handloom Collection (Spanning bottom row with Pit-Loom Weave Texture) */}
            <div
              onClick={() => onSelectCollection('All Heirlooms')}
              className="sm:col-span-2 relative group overflow-hidden bg-[#0A1535] text-[#F8F5EF] cursor-pointer border border-[rgba(201,163,74,0.3)] p-6 flex items-center justify-between transition-colors hover:border-[#C9A34A]"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 overflow-hidden shrink-0 border border-[#C9A34A]/50">
                  <img
                    src={artisanHandloomWeaverImg}
                    alt="Artisan loom work"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[0.66rem] uppercase tracking-[0.24em] text-[#C9A34A] block">
                    05 · Generational Weaves
                  </span>
                  <h4 className="text-lg font-serif font-medium text-[#F8F5EF]">
                    Handloom Collection
                  </h4>
                  <p className="text-xs text-[#D9D4C8] font-light">
                    Direct from master artisan guilds in Varanasi, Paithan &amp; Kanchi.
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#C9A34A] group-hover:translate-x-1 transition-transform">
                View All →
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
