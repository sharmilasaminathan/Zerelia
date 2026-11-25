import React from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { COLLECTIONS_DATA } from '../../data/sareesData';
import { SareeCategory } from '../../types';

interface ShopByCollectionProps {
  onSelectCollection: (category: SareeCategory) => void;
}

export const ShopByCollection: React.FC<ShopByCollectionProps> = ({
  onSelectCollection
}) => {
  return (
    <section id="collections" className="py-20 md:py-28 bg-[#F8F5ED] text-[#0A1535] relative">
      {/* Subtle background ambient filigree */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.3em] uppercase text-[#C9A34A] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#C9A34A]" />
            <span>Regional Textile Heritage</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif text-[#0A1535] tracking-tight mb-4 text-balance">
            Shop by Curated Collection
          </h2>

          <div className="w-16 h-[2px] bg-[#C9A34A] mx-auto mb-6" />

          <p className="text-[#0A1535]/70 text-sm md:text-base leading-relaxed font-light">
            Each collection represents a centuries-old guild tradition, from the sacred 
            temple looms of Kanchipuram to the imperial brocade workshops of Varanasi.
          </p>
        </div>

        {/* Collections Grid: 4-Column Responsive Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {COLLECTIONS_DATA.map((col) => (
            <div
              key={col.id}
              onClick={() => onSelectCollection(col.category)}
              className="group relative bg-[#FCFAF6] border border-[#C9A34A]/30 rounded-sm overflow-hidden shadow-sm hover:shadow-[0_12px_30px_rgba(16,29,58,0.12)] transition-all duration-500 cursor-pointer flex flex-col"
            >
              {/* Image Frame with Aspect Ratio 3:4 */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0A1535]">
                <img
                  src={col.image}
                  alt={col.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle scrim overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1535]/90 via-[#0A1535]/25 to-transparent opacity-80 group-hover:opacity-70 transition-opacity" />

                {/* Top Corner Badge: Origin */}
                <div className="absolute top-3 left-3 bg-[#0A1535]/85 backdrop-blur-sm border border-[#C9A34A]/40 text-[#C9A34A] text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-sm">
                  {col.craftHeritage}
                </div>

                {/* Bottom Overlay Text */}
                <div className="absolute bottom-4 left-4 right-4 text-[#F8F5ED]">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-medium tracking-[0.2em] text-[#C9A34A] uppercase">
                      {col.pieceCount} Heirlooms
                    </span>
                    <div className="w-7 h-7 rounded-full bg-[#C9A34A] text-[#0A1535] flex items-center justify-center transform group-hover:rotate-45 group-hover:scale-110 transition-transform">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-serif font-medium text-[#F8F5ED] group-hover:text-[#C9A34A] transition-colors leading-tight">
                    {col.title}
                  </h3>
                </div>
              </div>

              {/* Card Footer Detail */}
              <div className="p-4 bg-[#FCFAF6] border-t border-[#C9A34A]/20 flex-1 flex flex-col justify-between">
                <p className="text-xs text-[#0A1535]/75 font-light line-clamp-2 leading-relaxed mb-3">
                  {col.description}
                </p>

                <div className="flex items-center text-[11px] font-bold tracking-widest uppercase text-[#0A1535] group-hover:text-[#C9A34A] transition-colors">
                  <span>View Collection</span>
                  <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
