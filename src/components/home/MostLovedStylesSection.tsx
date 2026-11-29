import React from 'react';
import { ArrowRight, Star, Heart } from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../../types';
import { formatPrice } from '../../data/sareesData';

interface MostLovedStylesSectionProps {
  sarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  onSelectProduct: (saree: SareeProduct) => void;
  onViewAll?: () => void;
  wishlistIds?: string[];
  onToggleWishlist?: (saree: SareeProduct) => void;
}

export const MostLovedStylesSection: React.FC<MostLovedStylesSectionProps> = ({
  sarees,
  currentCurrency,
  onSelectProduct,
  onViewAll,
  wishlistIds = [],
  onToggleWishlist,
}) => {
  // Get top 4 best-loved styles for the pristine 4-card showcase
  const bestsellers = sarees.filter((s) => s.isBestseller);
  const displaySarees = bestsellers.length >= 4 ? bestsellers.slice(0, 4) : sarees.slice(0, 4);

  // Badges array corresponding to the reference image ("New", "Best Seller", "Top", "New")
  const defaultBadges = ['New', 'Best Seller', 'Top', 'Trending'];

  return (
    <section id="bestsellers" className="py-8 sm:py-12 lg:py-14 bg-[#F8F6F0] text-[#0A1535] border-t border-stone-200/50">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <span className="block text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#0A1535]/60 font-semibold mb-1">
              BESTSELLERS
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#0A1535] tracking-tight">
              Our Most Loved Styles
            </h2>
            <p className="text-xs sm:text-sm text-[#0A1535]/65 mt-1 font-light">
              Customer favorites you fell in love with.
            </p>
          </div>

          <div className="self-start sm:self-end">
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-stone-300 hover:border-[#0A1535] text-xs font-medium text-[#0A1535] hover:bg-[#0A1535] hover:text-[#FDFBF7] transition-all cursor-pointer shadow-2xs group"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* 4-Card Responsive Grid (2 columns on mobile, 4 columns on desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {displaySarees.map((saree, idx) => {
            const isWishlisted = wishlistIds.includes(saree.id);
            const badgeText = defaultBadges[idx % defaultBadges.length];

            return (
              <div
                key={saree.id}
                onClick={() => onSelectProduct(saree)}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col group cursor-pointer"
              >
                {/* Image Container with Badges */}
                <div className="relative aspect-[3/3.8] overflow-hidden bg-stone-100">
                  <img
                    src={saree.image}
                    alt={saree.name}
                    className="w-full h-full object-cover object-top sm:object-center transform transition-transform duration-500 ease-out group-hover:scale-106"
                    loading="lazy"
                  />

                  {/* Top-Left Category/Status Badge (Muted Sage Green like reference) */}
                  <div className="absolute top-2.5 left-2.5 z-10">
                    <span className="inline-block px-2 sm:px-2.5 py-0.5 rounded-md bg-[#8A9A86] text-white text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase shadow-2xs">
                      {badgeText}
                    </span>
                  </div>

                  {/* Top-Right Wishlist Heart Button */}
                  {onToggleWishlist && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(saree);
                      }}
                      className="absolute top-2.5 right-2.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-stone-600 hover:text-rose-600 transition-colors shadow-2xs cursor-pointer"
                      title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
                          isWishlisted ? 'fill-rose-600 text-rose-600' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* Saree Details */}
                <div className="p-3 sm:p-4 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-serif text-xs sm:text-sm font-semibold text-[#0A1535] group-hover:text-[#5E6D55] transition-colors truncate">
                      {saree.name}
                    </h3>

                    {/* Star Rating & Review Count */}
                    <div className="flex items-center gap-1 mt-1 text-[10px] sm:text-[11px] text-[#0A1535]/65">
                      <div className="flex items-center text-amber-500">
                        <Star className="w-3 h-3 fill-amber-500" />
                        <Star className="w-3 h-3 fill-amber-500" />
                        <Star className="w-3 h-3 fill-amber-500" />
                        <Star className="w-3 h-3 fill-amber-500" />
                        <Star className="w-3 h-3 fill-amber-500" />
                      </div>
                      <span className="font-light">
                        ({saree.reviewsCount || 16 + idx * 8})
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mt-2.5 flex items-baseline gap-1.5">
                    <span className="text-xs sm:text-sm font-bold text-[#0A1535]">
                      {formatPrice(saree.priceINR, currentCurrency)}
                    </span>
                    {saree.originalPriceINR && saree.originalPriceINR > saree.priceINR && (
                      <span className="text-[10px] sm:text-xs text-[#0A1535]/40 line-through">
                        {formatPrice(saree.originalPriceINR, currentCurrency)}
                      </span>
                    )}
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
