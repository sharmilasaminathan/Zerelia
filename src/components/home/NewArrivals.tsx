import React, { useState } from 'react';
import { Sparkles, ArrowRight, Eye, ShoppingBag, Heart } from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../../types';
import { formatPrice } from '../../data/sareesData';

interface NewArrivalsProps {
  sarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  onQuickView: (saree: SareeProduct) => void;
  onAddToCart: (saree: SareeProduct) => void;
  onToggleWishlist: (saree: SareeProduct) => void;
  wishlistIds: string[];
}

export const NewArrivals: React.FC<NewArrivalsProps> = ({
  sarees,
  currentCurrency,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {
  const newArrivals = sarees.filter((s) => s.isNewArrival);
  const [activeTab, setActiveTab] = useState(0);
  const currentSaree = newArrivals[activeTab] || newArrivals[0];

  if (!currentSaree) return null;

  const isWishlisted = wishlistIds.includes(currentSaree.id);

  return (
    <section id="new-arrivals" className="py-20 md:py-28 bg-[#F8F5ED] text-[#0A1535] border-t border-[#C9A34A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.3em] uppercase text-[#C9A34A] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A34A]" />
            <span>Curated Haute Couture · 2026 Drop</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif text-[#0A1535] tracking-tight mb-4">
            The Festive Lookbook
          </h2>

          <p className="text-sm text-[#0A1535]/70 font-light leading-relaxed">
            Fresh off the looms of our master weavers. Limited artisanal batches crafted for 
            intimate weddings, royal receptions, and landmark festive moments.
          </p>
        </div>

        {/* Feature Lookbook Split Stage */}
        <div className="bg-[#FCFAF6] border border-[#C9A34A]/30 rounded-sm shadow-sm overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left: High-Fashion Editorial Image (7 cols) */}
            <div className="lg:col-span-7 relative bg-[#0A1535] aspect-[4/3] lg:aspect-auto min-h-[420px] lg:min-h-[580px] overflow-hidden group">
              <img
                src={currentSaree.image}
                alt={currentSaree.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1535]/80 via-transparent to-transparent opacity-60" />

              {/* Floating Editorial Saree Spec Badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[#F8F5ED]">
                <div className="bg-[#0A1535]/85 backdrop-blur-md border border-[#C9A34A]/40 px-3.5 py-1.5 rounded-sm">
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-[#C9A34A] block">
                    Provenance
                  </span>
                  <span className="text-xs font-medium">{currentSaree.origin}</span>
                </div>

                <div className="bg-[#0A1535]/85 backdrop-blur-md border border-[#C9A34A]/40 px-3.5 py-1.5 rounded-sm">
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-[#C9A34A] block">
                    Weaving Technique
                  </span>
                  <span className="text-xs font-medium">{currentSaree.category}</span>
                </div>
              </div>
            </div>

            {/* Right: Contiguous Purchase & Editorial Module (5 cols) */}
            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between bg-[#FCFAF6]">
              <div>
                {/* Lookbook Nav Tabs */}
                <div className="flex items-center gap-2 pb-4 mb-6 border-b border-[#C9A34A]/20">
                  {newArrivals.map((saree, idx) => (
                    <button
                      key={saree.id}
                      onClick={() => setActiveTab(idx)}
                      className={`text-[11px] font-semibold uppercase tracking-wider py-1 px-2.5 rounded transition-all cursor-pointer ${
                        activeTab === idx
                          ? 'bg-[#0A1535] text-[#C9A34A]'
                          : 'text-[#0A1535]/60 hover:text-[#0A1535]'
                      }`}
                    >
                      Look 0{idx + 1}
                    </button>
                  ))}
                </div>

                {/* Tag & Category */}
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C9A34A] mb-2">
                  <span>{currentSaree.category}</span>
                  <span>·</span>
                  <span>New Drop</span>
                </div>

                {/* Saree Name */}
                <h3 className="text-2xl lg:text-3xl font-serif text-[#0A1535] mb-3 leading-snug">
                  {currentSaree.name}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-2xl font-bold font-mono text-[#0A1535] tabular-nums">
                    {formatPrice(currentSaree.priceINR, currentCurrency)}
                  </span>
                  {currentSaree.originalPriceINR && (
                    <span className="text-sm text-[#0A1535]/45 line-through font-mono tabular-nums">
                      {formatPrice(currentSaree.originalPriceINR, currentCurrency)}
                    </span>
                  )}
                </div>

                {/* Story Prose */}
                <p className="text-xs sm:text-sm text-[#0A1535]/75 leading-relaxed font-light mb-6">
                  {currentSaree.description}
                </p>

                {/* Specifications Checklist */}
                <div className="space-y-2.5 py-4 border-y border-[#C9A34A]/20 text-xs text-[#0A1535]/85 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[#0A1535]/60 uppercase tracking-wider text-[11px]">Fabric Core:</span>
                    <span className="font-medium">{currentSaree.fabric}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#0A1535]/60 uppercase tracking-wider text-[11px]">Zari Formulation:</span>
                    <span className="font-medium">{currentSaree.zariType}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#0A1535]/60 uppercase tracking-wider text-[11px]">Blouse Included:</span>
                    <span className="font-medium text-emerald-800">Unstitched Fabric (0.8m)</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => onAddToCart(currentSaree)}
                  className="flex-1 py-3.5 px-6 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] font-semibold text-xs tracking-widest uppercase rounded-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  onClick={() => onQuickView(currentSaree)}
                  className="p-3.5 bg-white border border-[#C9A34A]/50 hover:border-[#0A1535] text-[#0A1535] rounded-sm transition-colors cursor-pointer"
                  title="Quick View Saree Specifications"
                  aria-label="Quick View Saree Specifications"
                >
                  <Eye className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onToggleWishlist(currentSaree)}
                  className="p-3.5 bg-white border border-[#C9A34A]/50 hover:border-[#C9A34A] text-[#0A1535] rounded-sm transition-colors cursor-pointer"
                  title="Save to Wishlist"
                  aria-label="Save to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#C9A34A] text-[#C9A34A]' : ''}`} />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
