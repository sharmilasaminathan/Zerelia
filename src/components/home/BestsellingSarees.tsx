import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Sparkles, Check, Clock } from 'lucide-react';
import { SareeProduct, CurrencyCode, SareeCategory } from '../../types';
import { formatPrice } from '../../data/sareesData';

interface BestsellingSareesProps {
  sarees: SareeProduct[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  currentCurrency: CurrencyCode;
  onQuickView: (saree: SareeProduct) => void;
  onAddToCart: (saree: SareeProduct) => void;
  onToggleWishlist: (saree: SareeProduct) => void;
  wishlistIds: string[];
}

export const BestsellingSarees: React.FC<BestsellingSareesProps> = ({
  sarees,
  selectedCategory,
  onSelectCategory,
  currentCurrency,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {
  const [hoveredSareeId, setHoveredSareeId] = useState<string | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const categories = [
    'All Heirlooms',
    'Kanjeevaram Silk',
    'Banarasi Brocade',
    'Chanderi Organza',
    'Royal Paithani',
    'Tussar & Raw Silk'
  ];

  const filteredSarees = sarees.filter((saree) => {
    if (selectedCategory === 'All Heirlooms') return true;
    return saree.category === selectedCategory;
  });

  const handleAdd = (saree: SareeProduct) => {
    onAddToCart(saree);
    setJustAddedId(saree.id);
    setTimeout(() => setJustAddedId(null), 1800);
  };

  return (
    <section id="bestsellers" className="py-20 md:py-28 bg-[#FCFAF6] text-[#0A1535] border-t border-[#C9A34A]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.3em] uppercase text-[#C9A34A] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A34A]" />
              <span>Patron Favorites · Handwoven Mastery</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-[#0A1535] tracking-tight">
              Bestselling Royal Sarees
            </h2>
          </div>

          <p className="text-sm text-[#0A1535]/70 max-w-md font-light leading-relaxed">
            Acclaimed by connoisseurs across the globe. Certified 100% pure silk marked 
            with authentic silver-core gold zari that retains its luster for decades.
          </p>
        </div>

        {/* Filter Tabs (Interactive Segmented Buttons) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all rounded-sm cursor-pointer ${
                  isActive
                    ? 'bg-[#0A1535] text-[#C9A34A] shadow-sm'
                    : 'bg-white text-[#0A1535]/75 border border-[#C9A34A]/30 hover:border-[#0A1535] hover:text-[#0A1535]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid: 3-Column Luxury Architecture */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSarees.map((saree) => {
            const isWishlisted = wishlistIds.includes(saree.id);
            const isHovered = hoveredSareeId === saree.id;
            const isAdded = justAddedId === saree.id;

            return (
              <div
                key={saree.id}
                onMouseEnter={() => setHoveredSareeId(saree.id)}
                onMouseLeave={() => setHoveredSareeId(null)}
                className="group bg-[#F8F5ED] border border-[#C9A34A]/25 rounded-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_14px_35px_rgba(16,29,58,0.12)] hover:-translate-y-1"
              >
                {/* Visual Frame: 3:4 Aspect Ratio */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0A1535]">
                  <img
                    src={isHovered && saree.secondaryImage ? saree.secondaryImage : saree.image}
                    alt={saree.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="bg-[#0A1535]/90 backdrop-blur-sm text-[#C9A34A] text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-sm border border-[#C9A34A]/40">
                      {saree.origin.split(',')[0]}
                    </span>

                    {/* Wishlist Button (Interactive) */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(saree);
                      }}
                      className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm text-[#0A1535] hover:text-[#C9A34A] flex items-center justify-center transition-all shadow-sm hover:scale-110 cursor-pointer"
                      title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                      aria-label="Wishlist toggle"
                    >
                      <Heart
                        className={`w-4 h-4 ${isWishlisted ? 'fill-[#C9A34A] text-[#C9A34A]' : 'text-[#0A1535]'}`}
                      />
                    </button>
                  </div>

                  {/* Weave Time Tag */}
                  <div className="absolute bottom-3 left-3 bg-[#0A1535]/85 backdrop-blur-sm text-[#F8F5ED] text-[10px] px-2 py-0.5 rounded-sm border border-white/10 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#C9A34A]" />
                    <span className="tabular-nums">{saree.weaveTimeHours} Hours Loom Work</span>
                  </div>

                  {/* Floating Action Overlay on Hover */}
                  <div className="absolute inset-x-3 bottom-12 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => onQuickView(saree)}
                      className="flex-1 py-2 px-3 bg-white/95 hover:bg-white text-[#0A1535] text-xs font-semibold tracking-wider uppercase rounded-sm shadow-md flex items-center justify-center gap-1.5 backdrop-blur-sm transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>

                    <button
                      onClick={() => handleAdd(saree)}
                      className={`p-2 rounded-sm shadow-md transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535]'
                      }`}
                      title="Add to Bag"
                      aria-label="Add to Bag"
                    >
                      {isAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Card Information Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Unboxed Metadata (Zero-pill discipline) */}
                    <div className="flex items-center gap-2 text-[11px] font-medium tracking-wider text-[#C9A34A] uppercase mb-1.5">
                      <span>{saree.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Silk Mark India</span>
                    </div>

                    {/* Product Title */}
                    <h3 
                      onClick={() => onQuickView(saree)}
                      className="text-lg font-serif font-bold text-[#0A1535] hover:text-[#C9A34A] transition-colors leading-snug cursor-pointer mb-2"
                    >
                      {saree.name}
                    </h3>

                    {/* Saree Description Snippet */}
                    <p className="text-xs text-[#0A1535]/70 line-clamp-2 leading-relaxed mb-4 font-light">
                      {saree.fabric} · {saree.zariType}
                    </p>
                  </div>

                  {/* Price & Primary Action Row */}
                  <div className="pt-3 border-t border-[#C9A34A]/20 flex items-center justify-between">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-base font-bold text-[#0A1535] font-mono tabular-nums">
                          {formatPrice(saree.priceINR, currentCurrency)}
                        </span>
                        {saree.originalPriceINR && (
                          <>
                            <span className="text-xs text-[#0A1535]/45 line-through font-mono tabular-nums">
                              {formatPrice(saree.originalPriceINR, currentCurrency)}
                            </span>
                            <span className="bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/30 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">
                              {Math.round(((saree.originalPriceINR - saree.priceINR) / saree.originalPriceINR) * 100)}% OFF
                            </span>
                          </>
                        )}
                      </div>
                      <span className="text-[10px] text-[#5E6B87] block">Includes Hand-Finished Fall &amp; Pico</span>
                    </div>

                    <button
                      onClick={() => handleAdd(saree)}
                      className={`text-xs font-semibold tracking-wider uppercase px-3 py-2 rounded-sm transition-all cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#0A1535] hover:bg-[#0E1E4A] text-[#C9A34A]'
                      }`}
                    >
                      {isAdded ? 'Added ✓' : 'Add to Bag'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
