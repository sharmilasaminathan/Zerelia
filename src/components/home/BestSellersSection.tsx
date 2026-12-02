import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../../types';
import { formatPrice } from '../../data/sareesData';
import { isB2G1Eligible } from '../../utils/cartPricing';

interface BestSellersSectionProps {
  sarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  onSelectProduct: (saree: SareeProduct) => void;
  onViewAll?: () => void;
  wishlistIds?: string[];
  onToggleWishlist?: (saree: SareeProduct) => void;
}

export const BestSellersSection: React.FC<BestSellersSectionProps> = ({
  sarees,
  currentCurrency,
  onSelectProduct,
  onViewAll,
  wishlistIds = [],
  onToggleWishlist,
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Top 8 Bestselling Royal Sarees (4 clean pairs for mobile 2-per-row auto-scrolling)
  const topSarees = sarees.filter((s) => s.isBestseller);
  const displaySarees = topSarees.length >= 8 ? topSarees.slice(0, 8) : sarees.slice(0, 8);
  const totalPages = Math.ceil(displaySarees.length / 2);

  // Auto-scrolling effect: smoothly slides to next pair every 3.5 seconds on mobile
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (!sliderRef.current) return;
      const container = sliderRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth - 15;

      if (container.scrollLeft >= maxScroll) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: container.clientWidth, behavior: 'smooth' });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Update active dot when user scrolls or auto-scroll advances
  const handleScroll = () => {
    if (sliderRef.current) {
      const scrollLeft = sliderRef.current.scrollLeft;
      const pageWidth = sliderRef.current.clientWidth || 1;
      const pageIndex = Math.round(scrollLeft / pageWidth);
      setActivePageIndex(Math.min(Math.max(pageIndex, 0), totalPages - 1));
    }
  };

  return (
    <section id="bestsellers" className="py-6 sm:py-9 lg:py-14 bg-[#F8F5EF] text-[#0A1535] border-t border-[#0A1535]/8 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-3.5 sm:px-6 lg:px-8">

        {/* Luxury Section Header */}
        <div className="flex items-end justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[9px] sm:text-[10.5px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#C9A34A] font-semibold mb-1 truncate">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C9A34A] shrink-0" />
              <span className="truncate">Patron Favorites · Handwoven Mastery</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal text-[#0A1535] tracking-tight">
              Best Sellers
            </h2>
          </div>

          <div className="shrink-0">
            {/* Arrows removed; pristine single-line VIEW ALL button */}
            <button
              type="button"
              onClick={onViewAll}
              className="group inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#C9A34A] hover:text-[#0A1535] transition-colors cursor-pointer font-bold pb-0.5 whitespace-nowrap"
            >
              <span className="whitespace-nowrap">VIEW ALL</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Track: Exactly 2 Items per Mobile View (Auto-Scrolling) / 4 on Desktop */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => {
            setTimeout(() => setIsPaused(false), 2500);
          }}
          className="flex sm:grid sm:grid-cols-4 overflow-x-auto sm:overflow-visible gap-3 sm:gap-6 lg:gap-8 pb-2 sm:pb-0 snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {displaySarees.map((saree) => {
            const isWishlisted = wishlistIds.includes(saree.id);

            return (
              <article
                key={saree.id}
                onClick={() => onSelectProduct(saree)}
                className="flex-none w-[calc(50%-6px)] sm:w-auto snap-start group flex flex-col cursor-pointer bg-white border border-[#0A1535]/10 shadow-2xs hover:shadow-md transition-all duration-300"
              >
                {/* 1. Full-Bleed Editorial Media Stage */}
                <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden bg-[#F4EFE6]">
                  {/* Edge-to-Edge Product Image */}
                  <img
                    src={saree.image}
                    alt={saree.name}
                    className="w-full h-full object-cover object-top sm:object-center transform transition-transform duration-700 ease-out group-hover:scale-104 filter brightness-[0.98] group-hover:brightness-100"
                    loading="lazy"
                  />

                  {isB2G1Eligible(saree) && (
                    <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10 px-2 py-0.5 rounded-full bg-[#0A1535]/95 text-[#E2C98A] border border-[#C9A34A]/60 text-[8.5px] sm:text-[9.5px] font-bold uppercase tracking-wider shadow-xs">
                      BUY 2 GET 1 FREE
                    </div>
                  )}

                  {/* Top-Right: Minimalist Wishlist Heart Button */}
                  {onToggleWishlist && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(saree);
                      }}
                      aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                      className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white text-[#0A1535] backdrop-blur-xs flex items-center justify-center transition-all hover:scale-105 cursor-pointer shadow-xs"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-colors ${isWishlisted ? 'fill-[#C9A34A] text-[#C9A34A]' : 'text-[#0A1535]/70'
                          }`}
                      />
                    </button>
                  )}
                </div>

                {/* 2. Refined Editorial Metadata */}
                <div className="p-2.5 sm:p-3.5 flex flex-col flex-1 text-left">
                  {/* Category & Origin */}
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#C9A34A] font-semibold truncate mb-1">
                    {saree.category} · {saree.origin.split(',')[0]}
                  </p>

                  {/* Saree Name — Pristine Editorial Serif */}
                  <h3 className="font-serif text-[13.5px] sm:text-[15.5px] lg:text-[16px] text-[#0A1535] font-normal tracking-wide leading-snug line-clamp-1 group-hover:text-[#C9A34A] transition-colors mb-2">
                    {saree.name}
                  </h3>

                  {/* Bottom Row: Pure Luxury Price Display */}
                  <div className="mt-auto flex flex-nowrap items-baseline gap-1.5 whitespace-nowrap overflow-hidden">
                    <span className="font-sans text-sm sm:text-base font-bold text-[#0A1535] tracking-tight shrink-0">
                      {formatPrice(saree.priceINR, currentCurrency)}
                    </span>
                    {saree.originalPriceINR && saree.originalPriceINR > saree.priceINR ? (
                      <>
                        <span className="font-sans text-[10.5px] sm:text-xs text-[#0A1535]/40 line-through shrink-0">
                          {formatPrice(saree.originalPriceINR, currentCurrency)}
                        </span>
                        <span className="font-sans text-[10.5px] sm:text-xs font-semibold text-[#0A1535] tracking-tight shrink-0">
                          ({saree.discountPercentage || 5}% OFF)
                        </span>
                      </>
                    ) : isB2G1Eligible(saree) ? (
                      <span className="font-sans text-[10px] sm:text-[11px] font-bold text-[#9A7422] bg-[#C9A34A]/12 px-1.5 py-0.5 rounded shrink-0">
                        3 for ₹1,200
                      </span>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile Page Indicator Dots */}
        <div className="flex sm:hidden items-center justify-center gap-1.5 mt-3">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (sliderRef.current) {
                  sliderRef.current.scrollTo({
                    left: idx * sliderRef.current.clientWidth,
                    behavior: 'smooth',
                  });
                }
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${activePageIndex === idx ? 'w-5 bg-[#C9A34A]' : 'w-1.5 bg-[#0A1535]/20'
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
