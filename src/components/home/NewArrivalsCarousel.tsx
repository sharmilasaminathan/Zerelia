import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, Eye, ShoppingBag, Heart } from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../../types';
import { formatPrice } from '../../data/sareesData';

interface NewArrivalsCarouselProps {
  sarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  onQuickView: (saree: SareeProduct) => void;
  onAddToCart: (saree: SareeProduct) => void;
  onToggleWishlist: (saree: SareeProduct) => void;
  wishlistIds: string[];
}

export const NewArrivalsCarousel: React.FC<NewArrivalsCarouselProps> = ({
  sarees,
  currentCurrency,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const offset = direction === 'left' ? -360 : 360;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const newPieces = sarees.filter((s) => s.isNewArrival || s.priceINR > 20000);

  return (
    <section id="new" className="py-20 md:py-32 bg-[#EFEADF] text-[#0A1535] border-t border-[rgba(10,21,53,0.12)]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Navigation Arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[0.72rem] tracking-[0.28em] uppercase text-[#C9A34A] font-normal mb-2">
              Fresh From The Loom
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#0A1535] tracking-tight">
              New Arrivals
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-block text-xs text-[#4B5068] font-light">
              Limited Edition Weaves · Swipe to browse
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => scroll('left')}
                aria-label="Previous Arrivals"
                className="w-10 h-10 border border-[#0A1535]/30 hover:border-[#0A1535] bg-[#F8F5EF] text-[#0A1535] hover:bg-[#0A1535] hover:text-[#F8F5EF] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll('right')}
                aria-label="Next Arrivals"
                className="w-10 h-10 border border-[#0A1535]/30 hover:border-[#0A1535] bg-[#F8F5EF] text-[#0A1535] hover:bg-[#0A1535] hover:text-[#F8F5EF] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Carousel Track */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-6 scroll-smooth no-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {newPieces.map((saree) => {
            const isWishlisted = wishlistIds.includes(saree.id);

            return (
              <div
                key={saree.id}
                className="w-[280px] sm:w-[320px] md:w-[340px] shrink-0 snap-start bg-[#F8F5EF] border border-[rgba(201,163,74,0.3)] group flex flex-col justify-between"
              >
                {/* Image Frame (Aspect 4:5) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#071B49]">
                  <img
                    src={saree.image}
                    alt={saree.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-104 filter brightness-[0.88]"
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[0.62rem] uppercase tracking-[0.2em] font-medium px-2 py-0.5 bg-[#0A1535] text-[#E2C98A]">
                      New In
                    </span>
                    <button
                      onClick={() => onToggleWishlist(saree)}
                      aria-label="Wishlist"
                      className="w-7 h-7 rounded-full bg-[#F8F5EF]/90 text-[#0A1535] hover:text-[#C9A34A] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-[#C9A34A] text-[#C9A34A]' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Hover Buttons */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => onQuickView(saree)}
                      className="flex-1 py-2 px-3 bg-[#F8F5EF] text-[#0A1535] text-[0.7rem] font-medium tracking-wider uppercase flex items-center justify-center gap-1.5 cursor-pointer shadow"
                    >
                      <Eye className="w-3 h-3" />
                      <span>Inspect</span>
                    </button>
                    <button
                      onClick={() => onAddToCart(saree)}
                      className="p-2 bg-[#0A1535] hover:bg-[#C9A34A] text-[#F8F5EF] hover:text-[#0A1535] text-xs transition-colors cursor-pointer shadow"
                      title="Add to Bag"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Saree Card Info */}
                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[0.66rem] uppercase tracking-[0.2em] text-[#C9A34A] block mb-1">
                      {saree.category}
                    </span>
                    <h3
                      onClick={() => onQuickView(saree)}
                      className="font-serif text-lg font-medium text-[#0A1535] hover:text-[#C9A34A] transition-colors line-clamp-1 cursor-pointer mb-1"
                    >
                      {saree.name}
                    </h3>
                    <p className="text-xs text-[#4B5068] font-light line-clamp-1 mb-3">
                      {saree.fabric}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[rgba(10,21,53,0.12)] flex items-center justify-between">
                    <span className="font-mono text-sm font-medium text-[#0A1535] tabular-nums">
                      {formatPrice(saree.priceINR, currentCurrency)}
                    </span>
                    <button
                      onClick={() => onAddToCart(saree)}
                      className="text-[0.7rem] uppercase tracking-[0.18em] text-[#0A1535] hover:text-[#C9A34A] border-b border-[#C9A34A] pb-0.5 cursor-pointer font-medium"
                    >
                      Add to Bag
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
