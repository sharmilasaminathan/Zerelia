import React, { useRef, useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Clock, ShieldCheck, Heart } from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../../types';
import { formatPrice } from '../../data/sareesData';

interface DailyDropsSectionProps {
  sarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  onSelectProduct: (saree: SareeProduct) => void;
  onViewDailyUpdate: () => void;
  wishlistIds?: string[];
  onToggleWishlist?: (saree: SareeProduct) => void;
}

export const DailyDropsSection: React.FC<DailyDropsSectionProps> = ({
  sarees,
  currentCurrency,
  onSelectProduct,
  onViewDailyUpdate,
  wishlistIds = [],
  onToggleWishlist,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Filter strictly Daily Drop Sarees (falls back to 4 featured if none marked)
  const dropSarees = sarees.filter(
    (s) => s.isNewArrival || s.tags?.includes("Today's Drop")
  );
  const displayDrops = dropSarees.length > 0 ? dropSarees : sarees.slice(0, 4);
  const totalPages = Math.ceil(displayDrops.length / 2);

  // Smooth Auto-scrolling on Mobile
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (!scrollRef.current) return;
      const container = scrollRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth - 15;

      if (container.scrollLeft >= maxScroll) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: container.clientWidth, behavior: 'smooth' });
      }
    }, 3600);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const pageWidth = scrollRef.current.clientWidth || 1;
      const pageIndex = Math.round(scrollLeft / pageWidth);
      setActivePageIndex(Math.min(Math.max(pageIndex, 0), totalPages - 1));
    }
  };

  return (
    <section
      id="daily-drops-showcase"
      aria-label="Today's Daily Drops"
      className="relative py-6 sm:py-9 lg:py-12 bg-gradient-to-b from-[#060D20] via-[#0A1535] to-[#060D20] text-[#FDFBF7] border-y border-[#C9A34A]/25 overflow-hidden select-none"
    >
      {/* Subtle Golden Radial Glow in Background */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[300px] bg-[#C9A34A]/6 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="relative max-w-[1360px] mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Sleek Minimalist Luxury Header */}
        <div className="flex items-end justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[9px] sm:text-[10.5px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#C9A34A] font-semibold mb-1 truncate">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C9A34A] shrink-0" />
              <span className="truncate">Today's Fresh Weaves · Single Edition</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal text-[#FDFBF7] tracking-tight">
              Daily Drops
            </h2>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onViewDailyUpdate}
              className="group inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#C9A34A] hover:text-[#E2C98A] transition-colors cursor-pointer font-bold pb-0.5 whitespace-nowrap"
            >
              <span className="whitespace-nowrap">VIEW ALL ({displayDrops.length})</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Gallery: 2 Items per view on Mobile (Auto-Scrolling) / 4 on Desktop */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => {
            setTimeout(() => setIsPaused(false), 2500);
          }}
          className="flex sm:grid sm:grid-cols-4 overflow-x-auto sm:overflow-visible gap-3 sm:gap-6 lg:gap-7 pb-2 sm:pb-0 snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {displayDrops.map((saree) => {
            const isWishlisted = wishlistIds.includes(saree.id);

            return (
              <article
                key={saree.id}
                onClick={() => onSelectProduct(saree)}
                className="flex-none w-[calc(50%-6px)] sm:w-auto snap-start group flex flex-col cursor-pointer bg-[#0A1535]/90 rounded-xl border border-[#C9A34A]/30 hover:border-[#C9A34A] shadow-lg hover:shadow-2xl hover:shadow-[#C9A34A]/20 transition-all duration-400 overflow-hidden"
              >
                {/* 1. Full-Bleed High-Contrast Image Container */}
                <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden bg-[#060D20]">
                  <img
                    src={saree.image}
                    alt={saree.name}
                    className="w-full h-full object-cover object-top sm:object-center transform transition-transform duration-700 ease-out group-hover:scale-106 filter brightness-95 group-hover:brightness-105"
                    loading="lazy"
                  />

                  {/* Top-Left Glowing Golden Badge */}
                  <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10">
                    <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#060D20]/90 backdrop-blur-md border border-[#C9A34A]/70 text-[8.5px] sm:text-[9.5px] uppercase tracking-wider font-bold text-[#E2C98A] shadow-md">
                      <Sparkles className="w-2.5 h-2.5 text-[#C9A34A]" />
                      <span>Today's Drop</span>
                    </span>
                  </div>

                  {/* Top-Right Wishlist Button */}
                  {onToggleWishlist && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(saree);
                      }}
                      aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                      className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#060D20]/80 hover:bg-[#060D20] text-[#FDFBF7] border border-[#C9A34A]/40 backdrop-blur-xs flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-md"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-colors ${
                          isWishlisted ? 'fill-[#C9A34A] text-[#C9A34A]' : 'text-[#D9D4C8]'
                        }`}
                      />
                    </button>
                  )}

                  {/* Bottom Image Gradient Overlay for Royal Contrast */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A1535] via-[#0A1535]/50 to-transparent pointer-events-none" />
                </div>

                {/* 2. Refined Dark Velvet Metadata Card */}
                <div className="p-3 sm:p-4 flex flex-col flex-1 text-left bg-[#0A1535]/95">
                  {/* Category & Origin */}
                  <p className="text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.22em] text-[#C9A34A] font-bold truncate mb-1">
                    {saree.category} · {saree.origin?.split(',')[0] || 'Tamil Nadu'}
                  </p>

                  {/* Saree Name */}
                  <h3 className="font-serif text-[13px] sm:text-[15px] lg:text-[16px] text-[#FDFBF7] font-normal tracking-wide leading-snug line-clamp-1 group-hover:text-[#E2C98A] transition-colors mb-2">
                    {saree.name}
                  </h3>

                  {/* Price & Action Row */}
                  <div className="mt-auto pt-2 border-t border-[#C9A34A]/15 flex items-center justify-between gap-2">
                    <div className="flex flex-nowrap items-baseline gap-1.5 whitespace-nowrap overflow-hidden">
                      <span className="font-sans text-sm sm:text-base font-bold text-[#E2C98A] tracking-tight shrink-0">
                        {formatPrice(saree.priceINR, currentCurrency)}
                      </span>
                      {saree.originalPriceINR && saree.originalPriceINR > saree.priceINR && (
                        <>
                          <span className="font-sans text-[10px] sm:text-xs text-[#D9D4C8]/50 line-through shrink-0">
                            {formatPrice(saree.originalPriceINR, currentCurrency)}
                          </span>
                          <span className="font-sans text-[10px] sm:text-xs font-semibold text-[#E2C98A] tracking-tight shrink-0">
                            ({saree.discountPercentage || 5}% OFF)
                          </span>
                        </>
                      )}
                    </div>

                    <span className="text-[9px] uppercase tracking-wider text-[#C9A34A] font-bold hidden xs:inline group-hover:translate-x-0.5 transition-transform">
                      Claim →
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile Page Indicator Dots */}
        <div className="flex sm:hidden items-center justify-center gap-1.5 mt-3.5">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (scrollRef.current) {
                  scrollRef.current.scrollTo({
                    left: idx * scrollRef.current.clientWidth,
                    behavior: 'smooth',
                  });
                }
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activePageIndex === idx ? 'w-6 bg-[#C9A34A]' : 'w-1.5 bg-[#FDFBF7]/20'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
