import React, { useState, useMemo, useEffect } from 'react';
import {
  Heart,
  ShoppingBag,
  Check,
  SlidersHorizontal,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  X,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../types';
import { formatPrice } from '../data/sareesData';
import { DEFAULT_CATEGORIES } from '../lib/supabase';
import { isB2G1Eligible } from '../utils/cartPricing';

interface AllProductsPageProps {
  sarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  wishlistIds: string[];
  initialCategory?: string;
  onNavigateHome: () => void;
  onQuickView: (saree: SareeProduct) => void;
  onSelectProduct?: (saree: SareeProduct) => void;
  onAddToCart: (saree: SareeProduct) => void;
  onToggleWishlist: (saree: SareeProduct) => void;
}

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

export const AllProductsPage: React.FC<AllProductsPageProps> = ({
  sarees,
  currentCurrency,
  wishlistIds,
  initialCategory = 'All',
  onNavigateHome,
  onQuickView,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [addedId, setAddedId] = useState<string | null>(null);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);

  // Scroll to top when page mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Sync initial category if changed from outside
  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isFilterDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFilterDrawerOpen]);

  // Extract unique categories & occasions
  const categories = useMemo(() => {
    const list = Array.from(new Set([...DEFAULT_CATEGORIES.map((c) => c.name), ...sarees.map((s) => s.category)]));
    return ['All', ...list];
  }, [sarees]);

  const occasions = ['All', 'Bridal', 'Reception', 'Festive', 'Cocktail', 'Puja & Rituals'];

  const colorOptions = [
    { label: 'All Colours', value: 'All', hex: '' },
    { label: 'Navy Blue', value: 'Navy', hex: '#0A1535' },
    { label: 'Crimson Red', value: 'Crimson', hex: '#8B1E28' },
    { label: 'Ivory & Cream', value: 'Ivory', hex: '#F5EFEB' },
    { label: 'Emerald Green', value: 'Emerald', hex: '#0F4A2F' },
    { label: 'Champagne Gold', value: 'Gold', hex: '#C9A34A' },
  ];

  // Filter & Sort Logic
  const filteredSarees = useMemo(() => {
    let result = [...sarees];

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter((s) => s.category === selectedCategory);
    }

    // Filter by occasion
    if (selectedOccasion !== 'All') {
      result = result.filter((s) => s.occasions?.includes(selectedOccasion as any));
    }

    // Filter by price range
    if (selectedPriceRange === 'under-800') {
      result = result.filter((s) => s.priceINR < 800);
    } else if (selectedPriceRange === '800-1400') {
      result = result.filter((s) => s.priceINR >= 800 && s.priceINR <= 1400);
    } else if (selectedPriceRange === 'above-1400') {
      result = result.filter((s) => s.priceINR > 1400);
    }

    // Filter by colour
    if (selectedColor !== 'All') {
      result = result.filter((s) => s.color.toLowerCase().includes(selectedColor.toLowerCase()));
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.priceINR - b.priceINR);
        break;
      case 'price-high':
        result.sort((a, b) => b.priceINR - a.priceINR);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default: {
        // featured: interleave categories round-robin so products appear mixed
        const byCat: Record<string, typeof result> = {};
        for (const item of result) {
          if (!byCat[item.category]) byCat[item.category] = [];
          byCat[item.category].push(item);
        }
        const queues = Object.values(byCat);
        const mixed: typeof result = [];
        let added = true;
        while (added) {
          added = false;
          for (const q of queues) {
            if (q.length > 0) {
              mixed.push(q.shift()!);
              added = true;
            }
          }
        }
        result = mixed;
        break;
      }
    }

    return result;
  }, [sarees, selectedCategory, selectedOccasion, selectedPriceRange, selectedColor, sortBy]);

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedOccasion !== 'All' ? 1 : 0) +
    (selectedPriceRange !== 'All' ? 1 : 0) +
    (selectedColor !== 'All' ? 1 : 0);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedOccasion('All');
    setSelectedPriceRange('All');
    setSelectedColor('All');
    setSortBy('featured');
  };

  const handleQuickAdd = (e: React.MouseEvent, saree: SareeProduct) => {
    e.stopPropagation();
    onAddToCart(saree);
    setAddedId(saree.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#0A1535] flex flex-col">

      {/* 1. Ultra-Luxurious Editorial Atelier Banner */}
      <section className="bg-gradient-to-br from-[#070E22] via-[#0A1535] to-[#0E1A3D] text-[#F8F5EF] border-b border-[#C9A34A]/40 py-7 sm:py-9 relative overflow-hidden shadow-[inset_0_-10px_30px_rgba(0,0,0,0.2)]">
        {/* Subtle Radial Gold Ambient Sheen */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(201,163,74,0.12),transparent)] pointer-events-none"
        />

        {/* Delicate Royal Mandala Watermark safely positioned in right background */}
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 w-64 h-64 sm:w-80 sm:h-80 pointer-events-none opacity-[0.06] text-[#E2C98A]"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full fill-none stroke-current" strokeWidth="1">
            <circle cx="100" cy="100" r="90" strokeDasharray="3 3" />
            <circle cx="100" cy="100" r="70" />
            <circle cx="100" cy="100" r="50" strokeDasharray="2 2" />
            <circle cx="100" cy="100" r="30" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line key={deg} x1="100" y1="10" x2="100" y2="190" transform={`rotate(${deg} 100 100)`} strokeWidth="0.7" />
            ))}
          </svg>
        </div>

        {/* Subtle Luxury Gold Accent Line at Top */}
        <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9A34A]/60 to-transparent pointer-events-none" />

        <div className="max-w-[1560px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
            <div className="space-y-1.5">
              {/* Royal Eyebrow Badge */}
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#E2C98A] font-semibold">
                <span className="w-4 sm:w-6 h-[1px] bg-gradient-to-r from-transparent to-[#C9A34A]" />
                <span className="text-[#C9A34A]">✦</span>
                <span>THE COMPLETE HEIRLOOM ATELIER</span>
                <span className="text-[#C9A34A]">✦</span>
                <span className="w-4 sm:w-6 h-[1px] bg-gradient-to-l from-transparent to-[#C9A34A]" />
              </div>

              {/* Regal Serif Heading with Gold Gradient Accent */}
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-white tracking-wide leading-tight">
                Imperial Silk{' '}
                <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-[#E2C98A] via-[#F6E8C3] to-[#C9A34A]">
                  Sarees
                </span>
              </h1>

              {/* Sub-description */}
              <p className="text-[11.5px] sm:text-xs text-[#D9D4C8]/85 font-light max-w-lg leading-relaxed pt-0.5">
                Authentic bridal, festive, and heirloom handlooms certified by Silk Mark India with 24K gold zari and pure mulberry silk.
              </p>
            </div>

            {/* Right: Certified Royal Hallmarks */}
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap pt-1 md:pt-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#070F24]/80 border border-[#C9A34A]/35 text-[10px] sm:text-[10.5px] text-[#E2C98A] tracking-wider uppercase font-medium shadow-xs backdrop-blur-xs">
                <span className="text-[#C9A34A] text-xs">❖</span> Silk Mark Certified
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#070F24]/80 border border-[#C9A34A]/35 text-[10px] sm:text-[10.5px] text-[#E2C98A] tracking-wider uppercase font-medium shadow-xs backdrop-blur-xs">
                <span className="text-[#C9A34A] text-xs">❖</span> 24K Gold Zari
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Catalog Body with Filter Controls */}
      <main className="flex-1 max-w-[1560px] 2xl:max-w-[1680px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">

        {/* Breadcrumb Navigation below Banner */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#0A1535]/70 mb-4 sm:mb-6">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 text-[#C9A34A] hover:text-[#0A1535] transition-colors cursor-pointer font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3 h-3 text-[#0A1535]/40" />
          <span className="text-[#0A1535] font-semibold">All Sarees Collection</span>
        </nav>

        {/* Clean Luxury Filter & Sort Control Bar (Filters on Left & Sort on Right) */}
        <div className="mb-5 sm:mb-8 pb-3 border-b border-[#0A1535]/12">
          {/* Top Line: FILTERS (Left) & SORT (Right) — Perfectly Aligned, Text-Only (No Box) */}
          <div className="flex items-center justify-between gap-4">
            {/* Left: Filter Trigger Button */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-[#0A1535] hover:text-[#C9A34A] transition-colors cursor-pointer py-1"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C9A34A]" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-[#0A1535] text-[#E2C98A] text-[10px] flex items-center justify-center font-bold">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <span className="hidden sm:inline-block text-xs text-[#0A1535]/70 font-medium tracking-wide border-l border-[#0A1535]/20 pl-3">
                Showing <span className="font-bold text-[#0A1535]">{filteredSarees.length}</span> {filteredSarees.length === 1 ? 'Heirloom' : 'Heirlooms'}
              </span>
            </div>

            {/* Right: Sort Trigger Dropdown (Text-Only, No Box, Perfectly Aligned) */}
            <div className="relative shrink-0 flex items-center">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products by"
                className="appearance-none bg-transparent text-xs text-[#0A1535] font-bold tracking-[0.18em] uppercase focus:outline-none cursor-pointer pr-5 py-1 hover:text-[#C9A34A] transition-colors"
              >
                <option value="featured">SORT</option>
                <option value="price-low">PRICE: LOW TO HIGH</option>
                <option value="price-high">PRICE: HIGH TO LOW</option>
                <option value="rating">CUSTOMER RATING</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#C9A34A] absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Mobile Showing Count & Active Filter Badges */}
          <div className="flex items-center justify-between gap-2 mt-2 sm:hidden">
            <span className="text-[11px] text-[#0A1535]/70 font-medium tracking-wide">
              Showing <span className="font-bold text-[#0A1535]">{filteredSarees.length}</span> {filteredSarees.length === 1 ? 'Heirloom' : 'Heirlooms'}
            </span>
          </div>

          {/* Active filter badges for quick remove */}
          {activeFilterCount > 0 && (
            <div className="flex items-center gap-2 flex-wrap mt-2.5 pt-2 border-t border-[#0A1535]/8">
              {selectedCategory !== 'All' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F0ECE3] text-[10.5px] text-[#0A1535] rounded-full">
                  <span>{selectedCategory}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('All')}
                    className="hover:text-[#C9A34A] cursor-pointer font-bold leading-none"
                  >
                    ×
                  </button>
                </span>
              )}
              {selectedPriceRange !== 'All' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F0ECE3] text-[10.5px] text-[#0A1535] rounded-full">
                  <span>
                    {selectedPriceRange === 'under-800'
                      ? 'Under ₹800'
                      : selectedPriceRange === '800-1400'
                        ? '₹800 – ₹1,400'
                        : 'Above ₹1,400'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPriceRange('All')}
                    className="hover:text-[#C9A34A] cursor-pointer font-bold leading-none"
                  >
                    ×
                  </button>
                </span>
              )}
              {selectedColor !== 'All' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F0ECE3] text-[10.5px] text-[#0A1535] rounded-full">
                  <span>Colour: {selectedColor}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedColor('All')}
                    className="hover:text-[#C9A34A] cursor-pointer font-bold leading-none"
                  >
                    ×
                  </button>
                </span>
              )}
              {selectedOccasion !== 'All' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F0ECE3] text-[10.5px] text-[#0A1535] rounded-full">
                  <span>Occasion: {selectedOccasion}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedOccasion('All')}
                    className="hover:text-[#C9A34A] cursor-pointer font-bold leading-none"
                  >
                    ×
                  </button>
                </span>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] text-[#C9A34A] hover:text-[#0A1535] underline ml-1 cursor-pointer font-medium"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Silk Cotton Special Buy 2 Get 1 Free Banner */}
        {selectedCategory === 'Silk Cotton Sarees' && (
          <div className="mb-5 p-3.5 sm:p-4 rounded-xl bg-[#0A1535] text-white border border-[#C9A34A]/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 shadow-sm">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#C9A34A] shrink-0" />
              <p className="text-xs sm:text-sm font-medium">
                <strong className="text-[#E2C98A] uppercase tracking-wider mr-1.5">Buy 1 Get 1 Free:</strong>
                Single piece ₹600 · Pick any 3 Silk Cotton sarees &amp; pay only <strong className="text-[#E2C98A]">₹1,200</strong> (1 saree FREE in your bag!)
              </p>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest bg-[#C9A34A] text-[#0A1535] px-2.5 py-1 rounded-full self-start sm:self-auto shrink-0">
              Auto Applied in Bag
            </span>
          </div>
        )}

        {/* 3. Product Catalog Grid — STRICTLY 4 PER ROW ON DESKTOP WITH LEFT ALIGNED CONTENT */}
        {filteredSarees.length === 0 ? (
          <div className="py-16 text-center bg-white border border-neutral-200 p-8 my-6">
            <X className="w-8 h-8 text-[#C9A34A] mx-auto mb-2" />
            <h3 className="font-serif text-xl text-[#0A1535] font-normal mb-1">
              No Heirlooms Found
            </h3>
            <p className="text-xs text-[#0A1535]/70 max-w-sm mx-auto mb-4">
              No sarees match your current filter combination. Try adjusting or clearing your filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2 bg-[#0A1535] hover:bg-[#0A1535] text-[#F8F5EF] text-[11px] uppercase tracking-widest font-semibold transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
            {filteredSarees.map((saree) => {
              const isWishlisted = wishlistIds.includes(saree.id);
              const isJustAdded = addedId === saree.id;

              return (
                <article
                  key={saree.id}
                  onClick={() => {
                    if (onSelectProduct) {
                      onSelectProduct(saree);
                    } else {
                      onQuickView(saree);
                    }
                  }}
                  className="group flex flex-col bg-white border border-[#0A1535]/10 transition-all duration-500 cursor-pointer shadow-xs hover:shadow-md"
                >
                  {/* Clean Editorial Photo Frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4EFE6]">
                    <img
                      src={saree.image}
                      alt={saree.name}
                      className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-104"
                      loading="lazy"
                    />

                    {/* Buy 2 Get 1 Free Offer Badge */}
                    {isB2G1Eligible(saree) && (
                      <div className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-full bg-[#0A1535]/95 text-[#E2C98A] border border-[#C9A34A]/60 text-[8.5px] sm:text-[9.5px] font-bold uppercase tracking-wider shadow-xs">
                        BUY 1 GET 1 FREE
                      </div>
                    )}

                    {/* Top Actions: Wishlist Heart & Hover Quick Add */}
                    <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
                      {/* Subtle Quick Add Icon */}
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, saree)}
                        aria-label="Add to bag"
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full backdrop-blur-xs flex items-center justify-center transition-all duration-300 shadow-xs cursor-pointer ${isJustAdded
                          ? 'bg-[#0A1535] text-[#E2C98A] opacity-100'
                          : 'bg-white/90 hover:bg-[#0A1535] text-[#0A1535] hover:text-[#E2C98A] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:scale-105'
                          }`}
                      >
                        {isJustAdded ? (
                          <Check className="w-3.5 h-3.5 text-[#E2C98A]" />
                        ) : (
                          <ShoppingBag className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {/* Minimalist Wishlist Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWishlist(saree);
                        }}
                        aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white text-[#0A1535] backdrop-blur-xs flex items-center justify-center transition-all hover:scale-105 cursor-pointer shadow-xs"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 transition-colors ${isWishlisted ? 'fill-[#C9A34A] text-[#C9A34A]' : 'text-[#0A1535]/70'
                            }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Left-Aligned Luxury Information (Per User Request) */}
                  <div className="pt-3 pb-3 px-3 text-left">
                    {/* Category Kicker */}
                    <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#C9A34A] font-medium mb-1">
                      {saree.category}
                    </p>

                    {/* Saree Name */}
                    <h3 className="font-serif text-[15px] sm:text-[16px] text-[#0A1535] font-bold leading-snug line-clamp-1 group-hover:text-[#C9A34A] transition-colors mb-1.5">
                      {saree.name}
                    </h3>

                    {/* Price with Original Price & % OFF - Guaranteed Single Line with Blue Discount */}
                    <div className="flex flex-nowrap items-baseline gap-1.5 whitespace-nowrap overflow-hidden">
                      <span className="font-sans text-sm sm:text-base font-bold text-[#0A1535] shrink-0">
                        {formatPrice(saree.priceINR, currentCurrency)}
                      </span>
                      {saree.originalPriceINR && saree.originalPriceINR > saree.priceINR ? (
                        <>
                          <span className="font-sans text-[11px] sm:text-xs text-[#0A1535]/40 line-through shrink-0">
                            {formatPrice(saree.originalPriceINR, currentCurrency)}
                          </span>
                          <span className="font-sans text-[10.5px] sm:text-xs font-semibold text-[#0A1535] tracking-tight shrink-0">
                            ({saree.discountPercentage || 5}% OFF)
                          </span>
                        </>
                      ) : isB2G1Eligible(saree) ? (
                        <span className="font-sans text-[10px] sm:text-[11px] font-bold text-[#9A7422] bg-[#C9A34A]/12 px-1.5 py-0.5 rounded shrink-0">
                          Buy 1 Get 1 · 2 for ₹1,000
                        </span>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

      </main>

      {/* 5. Slide-Out Filter Drawer (Opens from Right) */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-[70] overflow-hidden">
          {/* Backdrop */}
          <div
            onClick={() => setIsFilterDrawerOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <aside
              aria-label="Filter Sarees Drawer"
              className="w-screen max-w-md bg-[#FDFBF7] text-[#0A1535] shadow-2xl flex flex-col justify-between border-l border-[#C9A34A]/40"
            >
              {/* Drawer Header */}
              <div className="p-5 bg-[#0A1535] text-[#F8F5EF] flex items-center justify-between border-b border-[#C9A34A]/30">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#E2C98A]" />
                  <h2 className="text-sm sm:text-base font-serif font-bold uppercase tracking-wider text-[#F8F5EF]">
                    Filter Heirlooms
                  </h2>
                  {activeFilterCount > 0 && (
                    <span className="text-xs bg-[#E2C98A] text-[#0A1535] font-bold px-2 py-0.5 rounded-full">
                      {activeFilterCount}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="text-[11px] uppercase tracking-wider text-[#E2C98A] hover:text-white transition-colors cursor-pointer"
                    >
                      Reset All
                    </button>
                  )}
                  <button
                    onClick={() => setIsFilterDrawerOpen(false)}
                    className="p-1.5 text-[#F8F5EF]/70 hover:text-[#E2C98A] transition-colors rounded-xs hover:bg-white/5 cursor-pointer"
                    aria-label="Close filters"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Body — Scrollable Filter Controls */}
              <div className="p-6 flex-1 overflow-y-auto space-y-7 divide-y divide-[#0A1535]/10">

                {/* A. Weave / Category Filter */}
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#0A1535] mb-3">
                    Weave &amp; Heritage
                  </h3>
                  <div className="space-y-2">
                    {categories.map((cat) => {
                      const count = cat === 'All' ? sarees.length : sarees.filter((s) => s.category === cat).length;
                      const isSelected = selectedCategory === cat;

                      return (
                        <label
                          key={cat}
                          className="flex items-center justify-between text-xs cursor-pointer group py-1 hover:text-[#C9A34A] transition-colors"
                        >
                          <div className="flex items-center gap-2.5">
                            <input
                              type="radio"
                              name="category"
                              checked={isSelected}
                              onChange={() => setSelectedCategory(cat)}
                              className="accent-[#0A1535] w-3.5 h-3.5 cursor-pointer"
                            />
                            <span className={isSelected ? 'font-semibold text-[#0A1535]' : 'text-[#0A1535]/80'}>
                              {cat}
                            </span>
                          </div>
                          <span className="text-[10px] text-[#0A1535]/45">({count})</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* B. Price Range Filter */}
                <div className="pt-6">
                  <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#0A1535] mb-3">
                    Price Range
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {[
                      { label: 'All Prices', value: 'All' },
                      { label: 'Under ₹800', value: 'under-800' },
                      { label: '₹800 – ₹1,400', value: '800-1400' },
                      { label: 'Above ₹1,400', value: 'above-1400' },
                    ].map((p) => {
                      const isSelected = selectedPriceRange === p.value;
                      return (
                        <button
                          key={p.value}
                          type="button"
                          onClick={() => setSelectedPriceRange(p.value)}
                          className={`p-2.5 text-center text-[11px] tracking-wide border transition-all cursor-pointer ${isSelected
                            ? 'bg-[#0A1535] text-[#E2C98A] border-[#0A1535] font-medium shadow-2xs'
                            : 'bg-white text-[#0A1535]/80 border-[#0A1535]/15 hover:border-[#0A1535]'
                            }`}
                        >
                          {p.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* C. Colours Filter (Royal Colours with Visual Swatches) */}
                <div className="pt-6">
                  <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#0A1535] mb-3">
                    Royal Colours
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {colorOptions.map((c) => {
                      const isSelected = selectedColor === c.value;
                      return (
                        <button
                          key={c.value}
                          type="button"
                          onClick={() => setSelectedColor(c.value)}
                          className={`p-2 flex items-center gap-2 border text-[11px] tracking-wide transition-all cursor-pointer ${isSelected
                            ? 'bg-[#0A1535] text-[#E2C98A] border-[#0A1535] font-medium shadow-2xs'
                            : 'bg-white text-[#0A1535]/80 border-[#0A1535]/15 hover:border-[#0A1535]'
                            }`}
                        >
                          {c.hex ? (
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0 shadow-2xs"
                              style={{ backgroundColor: c.hex }}
                            />
                          ) : (
                            <span className="w-3.5 h-3.5 rounded-full border border-dashed border-[#0A1535]/40 shrink-0" />
                          )}
                          <span className="truncate">{c.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* D. Occasions Filter */}
                <div className="pt-6">
                  <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#0A1535] mb-3">
                    Auspicious Occasions
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {occasions.map((occ) => {
                      const isSelected = selectedOccasion === occ;
                      return (
                        <button
                          key={occ}
                          type="button"
                          onClick={() => setSelectedOccasion(occ)}
                          className={`px-3 py-1.5 text-[11px] uppercase tracking-wider transition-all cursor-pointer border ${isSelected
                            ? 'bg-[#0A1535] text-[#E2C98A] border-[#0A1535] font-medium shadow-2xs'
                            : 'bg-white text-[#0A1535]/75 border-[#0A1535]/15 hover:border-[#0A1535]'
                            }`}
                        >
                          {occ === 'All' ? 'All Occasions' : occ}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Drawer Footer with Show Results button */}
              <div className="p-4 border-t border-[#0A1535]/10 bg-white flex items-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex-1 py-3 text-xs uppercase tracking-[0.16em] font-medium border border-[#0A1535]/20 hover:border-[#0A1535] text-[#0A1535] transition-colors cursor-pointer text-center"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="flex-2 py-3 bg-[#0A1535] hover:bg-[#071026] text-[#E2C98A] text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer shadow-sm text-center"
                >
                  Show {filteredSarees.length} {filteredSarees.length === 1 ? 'Saree' : 'Sarees'}
                </button>
              </div>

            </aside>
          </div>
        </div>
      )}

    </div>
  );
};
