import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../../types';
import { formatPrice } from '../../data/sareesData';

interface SignatureCollectionProps {
  sarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  onQuickView: (saree: SareeProduct) => void;
  onAddToCart: (saree: SareeProduct) => void;
  onToggleWishlist: (saree: SareeProduct) => void;
  wishlistIds: string[];
}

export const SignatureCollection: React.FC<SignatureCollectionProps> = ({
  sarees,
  currentCurrency,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {
  const [filter, setFilter] = useState('All Pieces');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories = [
    'All Pieces',
    'Kanjeevaram Silk',
    'Banarasi Brocade',
    'Chanderi Organza',
    'Royal Paithani'
  ];

  const filtered = sarees.filter((saree) => {
    if (filter === 'All Pieces') return true;
    return saree.category === filter;
  });

  const handleAdd = (saree: SareeProduct) => {
    onAddToCart(saree);
    setAddedId(saree.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <section id="signature" className="py-20 md:py-32 bg-[#F8F5EF] text-[#0A1535]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[0.72rem] tracking-[0.28em] uppercase text-[#C9A34A] font-normal mb-2">
              Curated Masterpieces
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#0A1535] tracking-tight">
              Signature Collection
            </h2>
          </div>
          <p className="text-sm text-[#4B5068] max-w-sm font-light leading-relaxed">
            Clean silhouettes, hand-spun pure silk yarn, and authentic silver-core 
            gold zari preserved for celebratory occasions.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 border-b border-[rgba(10,21,53,0.12)]">
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-[0.72rem] font-medium tracking-[0.18em] uppercase whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'text-[#0A1535] border-b-2 border-[#C9A34A] font-semibold'
                    : 'text-[#4B5068] hover:text-[#0A1535]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid: 3-Column Luxury Architecture */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filtered.map((saree) => {
            const isWishlisted = wishlistIds.includes(saree.id);
            const isHovered = hoveredId === saree.id;
            const isJustAdded = addedId === saree.id;

            return (
              <article
                key={saree.id}
                onMouseEnter={() => setHoveredId(saree.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group flex flex-col justify-between bg-transparent"
              >
                {/* Large Clean Photo Container (Aspect 4:5) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#071B49] border border-[rgba(201,163,74,0.25)] transition-all duration-500 group-hover:border-[#C9A34A]">
                  <img
                    src={isHovered && saree.secondaryImage ? saree.secondaryImage : saree.image}
                    alt={saree.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-104 filter brightness-[0.88] group-hover:brightness-[0.95]"
                  />

                  {/* Top Subtle Tags */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="text-[0.62rem] uppercase tracking-[0.2em] font-medium px-2.5 py-1 bg-[#0A1535]/80 text-[#E2C98A] backdrop-blur-sm">
                      {saree.origin.split(',')[0]}
                    </span>

                    {/* Wishlist Icon */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(saree);
                      }}
                      aria-label="Save to Wishlist"
                      className="pointer-events-auto w-8 h-8 rounded-full bg-[#F8F5EF]/90 hover:bg-[#F8F5EF] text-[#0A1535] hover:text-[#C9A34A] flex items-center justify-center transition-all shadow-sm cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${isWishlisted ? 'fill-[#C9A34A] text-[#C9A34A]' : 'text-[#0A1535]'}`}
                      />
                    </button>
                  </div>

                  {/* Hover Floating Action Bar */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => onQuickView(saree)}
                      className="flex-1 py-2.5 px-3 bg-[#F8F5EF]/95 hover:bg-[#F8F5EF] text-[#0A1535] text-[0.72rem] font-medium tracking-[0.18em] uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>

                    <button
                      onClick={() => handleAdd(saree)}
                      className={`p-2.5 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer shadow-md ${
                        isJustAdded
                          ? 'bg-emerald-800 text-white'
                          : 'bg-[#0A1535] hover:bg-[#C9A34A] text-[#F8F5EF] hover:text-[#0A1535]'
                      }`}
                      title="Add to Shopping Bag"
                      aria-label="Add to Shopping Bag"
                    >
                      {isJustAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Minimal Elegant Product Info (Below Card) */}
                <div className="pt-4 flex flex-col">
                  {/* Clean unboxed metadata */}
                  <div className="text-[0.68rem] uppercase tracking-[0.2em] text-[#C9A34A] font-normal mb-1">
                    {saree.category}
                  </div>

                  {/* Saree Title */}
                  <h3
                    onClick={() => onQuickView(saree)}
                    className="font-serif text-lg sm:text-xl font-bold text-[#0A1535] hover:text-[#C9A34A] transition-colors leading-snug cursor-pointer mb-2 line-clamp-1"
                  >
                    {saree.name}
                  </h3>

                  {/* Price & Action Strip */}
                  <div className="flex items-center justify-between pt-2 border-t border-[rgba(10,21,53,0.12)]">
                    <div className="flex flex-wrap items-baseline gap-2 font-mono tabular-nums">
                      <span className="text-base font-bold text-[#0A1535]">
                        {formatPrice(saree.priceINR, currentCurrency)}
                      </span>
                      {saree.originalPriceINR && (
                        <>
                          <span className="text-xs text-[#0A1535]/40 line-through">
                            {formatPrice(saree.originalPriceINR, currentCurrency)}
                          </span>
                          <span className="bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/30 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">
                            {Math.round(((saree.originalPriceINR - saree.priceINR) / saree.originalPriceINR) * 100)}% OFF
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      onClick={() => handleAdd(saree)}
                      className="text-[0.72rem] uppercase tracking-[0.2em] text-[#0A1535] hover:text-[#C9A34A] border-b border-[#C9A34A] pb-0.5 cursor-pointer font-medium"
                    >
                      {isJustAdded ? 'Added ✓' : 'Add to Bag'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
