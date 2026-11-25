import React, { useState, useMemo, useEffect } from 'react';
import {
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Heart,
  ShoppingBag,
  Check,
  Search,
  ShieldCheck,
  Package,
  SlidersHorizontal,
  ChevronDown,
  X,
  RotateCcw
} from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../types';
import { formatPrice } from '../data/sareesData';
import { DEFAULT_CATEGORIES } from '../lib/supabase';

interface DailyUpdatePageProps {
  sarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  wishlistIds: string[];
  onNavigateHome: () => void;
  onNavigateAllProducts?: (category?: string) => void;
  onSelectProduct: (saree: SareeProduct) => void;
  onAddToCart: (saree: SareeProduct) => void;
  onToggleWishlist: (saree: SareeProduct) => void;
}

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

export const DailyUpdatePage: React.FC<DailyUpdatePageProps> = ({
  sarees,
  currentCurrency,
  wishlistIds,
  onNavigateHome,
  onNavigateAllProducts,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);
  const [addedId, setAddedId] = useState<string | null>(null);

  // Scroll to top when page mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isFilterDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isFilterDrawerOpen]);

  const handleQuickAdd = (e: React.MouseEvent, saree: SareeProduct) => {
    e.stopPropagation();
    onAddToCart(saree);
    setAddedId(saree.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  // STRICTLY Filter ONLY Sarees that belong to the Daily Drop / Daily Update collection
  const dailyDropSarees = useMemo(() => {
    return sarees.filter(
      (saree) => saree.isNewArrival || saree.tags?.includes("Today's Drop")
    );
  }, [sarees]);

  // Categories list for filter drawer
  const categories = useMemo(() => {
    const list = Array.from(
      new Set([...DEFAULT_CATEGORIES.map((c) => c.name), ...dailyDropSarees.map((s) => s.category)])
    );
    return ['All', ...list];
  }, [dailyDropSarees]);

  const occasions = ['All', 'Bridal', 'Reception', 'Festive', 'Puja & Rituals'];

  const colorOptions = [
    { label: 'All Colours', value: 'All', hex: '' },
    { label: 'Navy Blue', value: 'Navy', hex: '#0A1535' },
    { label: 'Crimson Red', value: 'Crimson', hex: '#8B1E28' },
    { label: 'Ivory & Cream', value: 'Ivory', hex: '#F5EFEB' },
    { label: 'Emerald Green', value: 'Emerald', hex: '#0F4A2F' },
    { label: 'Champagne Gold', value: 'Gold', hex: '#C9A34A' },
  ];

  // Filter & Sort Logic on Daily Drops
  const filteredSarees = useMemo(() => {
    let result = [...dailyDropSarees];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.origin.toLowerCase().includes(q) ||
          s.fabric.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategory !== 'All') {
      result = result.filter((s) => s.category === selectedCategory);
    }

    // Occasion
    if (selectedOccasion !== 'All') {
      result = result.filter((s) => s.occasions?.includes(selectedOccasion as any));
    }

    // Price range
    if (selectedPriceRange === 'under-800') {
      result = result.filter((s) => s.priceINR < 800);
    } else if (selectedPriceRange === '800-1400') {
      result = result.filter((s) => s.priceINR >= 800 && s.priceINR <= 1400);
    } else if (selectedPriceRange === 'above-1400') {
      result = result.filter((s) => s.priceINR > 1400);
    }

    // Color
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
      default:
        // featured: bestsellers first
        result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
    }

    return result;
  }, [dailyDropSarees, searchQuery, selectedCategory, selectedOccasion, selectedPriceRange, selectedColor, sortBy]);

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
    setSearchQuery('');
  };

  // Today's formatted date string
  const todayDateStr = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#0A1535] selection:bg-[#C9A34A]/25 selection:text-[#0A1535] pb-24">
      {/* Breadcrumb & Navigation */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 text-xs text-[#0A1535]/70 hover:text-[#C9A34A] uppercase tracking-wider font-semibold transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Return to Home</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateAllProducts?.('All')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0A1535] text-[#E2C98A] text-xs font-semibold hover:bg-[#C9A34A] hover:text-[#0A1535] transition-all cursor-pointer shadow-xs"
            >
              <span>Browse All Sarees ({sarees.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <span className="hidden sm:flex text-[11px] font-mono text-[#0A1535]/60 items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#C9A34A]" />
              <span>{todayDateStr}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Editorial Hero Header */}
      <section className="bg-gradient-to-b from-[#0A1535] to-[#060D20] text-[#FDFBF7] py-10 sm:py-14 border-b border-[#C9A34A]/30 relative overflow-hidden">
        {/* Subtle royal background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#C9A34A]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A34A]/15 border border-[#C9A34A]/40 text-[10px] tracking-[0.25em] uppercase font-bold text-[#E2C98A] mb-3">
            <Sparkles className="w-3 h-3 text-[#C9A34A]" />
            <span>Curated Daily Drops</span>
            <Sparkles className="w-3 h-3 text-[#C9A34A]" />
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#FDFBF7] mb-3">
            Daily Collection Drops
          </h1>

          <p className="text-xs sm:text-sm text-[#D9D4C8]/80 max-w-xl mx-auto font-light leading-relaxed mb-4">
            Hand-picked from India’s master pitlooms every morning. Discover newly listed pure silk & bridal weaves updated daily.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDFBF7]/10 border border-[#C9A34A]/30 text-xs text-[#E2C98A]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C9A34A]" />
            <span>100% Handloom Silk Mark Certified • {dailyDropSarees.length} Daily Drop Masterpieces</span>
          </div>
        </div>
      </section>

      {/* Clean Luxury Filter & Sort Control Bar */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="mb-4 pb-3 border-b border-[#0A1535]/12">
          {/* Top Line: FILTERS (Left) & SORT + SEARCH (Right) */}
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
                Showing <span className="font-bold text-[#0A1535]">{filteredSarees.length}</span> {filteredSarees.length === 1 ? 'Daily Drop' : 'Daily Drops'}
              </span>
            </div>

            {/* Right: Search Input & Sort Trigger Dropdown */}
            <div className="flex items-center gap-3">
              <div className="relative hidden md:block w-52">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#0A1535]/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search daily drops..."
                  className="w-full pl-8 pr-3 py-1 bg-white text-xs text-[#0A1535] rounded-full border border-[#0A1535]/20 focus:outline-none focus:border-[#C9A34A]"
                />
              </div>

              <div className="relative shrink-0 flex items-center">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort daily drops by"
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
          </div>

          {/* Active Filter Badges */}
          {activeFilterCount > 0 && (
            <div className="flex items-center gap-2 flex-wrap mt-2.5 pt-2 border-t border-[#0A1535]/8">
              {selectedCategory !== 'All' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F0ECE3] text-[10.5px] text-[#0A1535] rounded-full">
                  <span>Category: {selectedCategory}</span>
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
                className="text-[10.5px] text-[#C9A34A] hover:underline cursor-pointer ml-1 font-semibold"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Sarees Product Grid */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        {filteredSarees.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#0A1535]/10 p-8 shadow-xs max-w-xl mx-auto my-4">
            <Sparkles className="w-10 h-10 mx-auto text-[#C9A34A]/40 mb-3" />
            <h3 className="font-serif text-lg font-bold text-[#0A1535]">
              {selectedCategory === 'All' ? 'No daily drop sarees active today' : `No daily drop in "${selectedCategory}" today`}
            </h3>
            <p className="text-xs text-[#0A1535]/60 mt-1 mb-5 leading-relaxed">
              {selectedCategory === 'All'
                ? 'Fresh royal weaves are added to daily drops by our master atelier.'
                : `Our weavers drop new pieces daily. You can explore our complete ${selectedCategory} collection anytime!`}
            </p>
            <button
              type="button"
              onClick={() => onNavigateAllProducts?.(selectedCategory)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A1535] text-[#E2C98A] hover:bg-[#C9A34A] hover:text-[#0A1535] text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
            >
              <span>Browse All {selectedCategory === 'All' ? 'Sarees' : selectedCategory} ({sarees.filter(s => selectedCategory === 'All' || s.category === selectedCategory).length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredSarees.map((saree) => {
              const isWishlisted = wishlistIds.includes(saree.id);
              const isJustAdded = addedId === saree.id;

              return (
                <article
                  key={saree.id}
                  onClick={() => onSelectProduct(saree)}
                  className="group relative flex flex-col bg-white border border-[#E8E2D5] rounded-xl overflow-hidden hover:border-[#C9A34A] transition-all duration-300 hover:shadow-xl cursor-pointer"
                >
                  {/* Photo Container */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4EFE6]">
                    <img
                      src={saree.image}
                      alt={saree.name}
                      className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-104"
                      loading="lazy"
                    />

                    {/* Today's Drop Gold Badge */}
                    <div className="absolute top-2.5 left-2.5 z-10">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full backdrop-blur-xs text-[9px] uppercase tracking-wider font-bold shadow-md ${
                        saree.isNewArrival || saree.tags?.includes("Today's Drop")
                          ? 'bg-[#0A1535]/95 border border-[#C9A34A] text-[#E2C98A]'
                          : 'bg-[#0A1535]/80 border border-[#C9A34A]/40 text-[#D9D4C8]'
                      }`}>
                        <Sparkles className="w-2.5 h-2.5 text-[#C9A34A]" />
                        <span>{saree.isNewArrival ? "Today's Drop" : "Daily Weave"}</span>
                      </span>
                    </div>

                    {/* Quick Add & Wishlist Buttons */}
                    <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, saree)}
                        aria-label="Add to bag"
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full backdrop-blur-xs flex items-center justify-center transition-all duration-300 shadow-xs cursor-pointer ${
                          isJustAdded
                            ? 'bg-[#0A1535] text-[#E2C98A]'
                            : 'bg-white/90 hover:bg-[#0A1535] text-[#0A1535] hover:text-[#E2C98A]'
                        }`}
                      >
                        {isJustAdded ? (
                          <Check className="w-3.5 h-3.5 text-[#E2C98A]" />
                        ) : (
                          <ShoppingBag className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWishlist(saree);
                        }}
                        aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white text-[#0A1535] backdrop-blur-xs flex items-center justify-center transition-all cursor-pointer shadow-xs"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 transition-colors ${
                            isWishlisted ? 'fill-[#C9A34A] text-[#C9A34A]' : 'text-[#0A1535]/70'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Left-Aligned Information */}
                  <div className="pt-3 pb-3 px-3 text-left flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#C9A34A] font-semibold mb-1">
                        {saree.category}
                      </p>

                      <h3 className="font-serif text-[15px] sm:text-[16px] text-[#0A1535] font-bold leading-snug line-clamp-1 group-hover:text-[#C9A34A] transition-colors mb-1.5">
                        {saree.name}
                      </h3>

                      <p className="text-[11px] text-[#0A1535]/60 line-clamp-1 mb-2">
                        {saree.origin}
                      </p>
                    </div>

                    {/* Price and % OFF */}
                    <div className="flex flex-nowrap items-baseline gap-1.5 whitespace-nowrap overflow-hidden pt-1 border-t border-[#0A1535]/10">
                      <span className="font-sans text-sm sm:text-base font-bold text-[#0A1535] shrink-0">
                        {formatPrice(saree.priceINR, currentCurrency)}
                      </span>
                      {saree.originalPriceINR && saree.originalPriceINR > saree.priceINR && (
                        <>
                          <span className="font-sans text-[11px] sm:text-xs text-[#0A1535]/40 line-through shrink-0">
                            {formatPrice(saree.originalPriceINR, currentCurrency)}
                          </span>
                          <span className="font-sans text-[10.5px] sm:text-xs font-semibold text-[#0A1535] tracking-tight shrink-0">
                            ({Math.round(((saree.originalPriceINR - saree.priceINR) / saree.originalPriceINR) * 100)}% OFF)
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Slide-Over Filter Drawer */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
          {/* Backdrop */}
          <div
            onClick={() => setIsFilterDrawerOpen(false)}
            className="absolute inset-0 bg-[#060D20]/70 backdrop-blur-xs transition-opacity cursor-pointer"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col z-10 border-l border-[#C9A34A]/30 animate-slideInRight">
              {/* Drawer Header */}
              <div className="px-6 py-5 bg-[#0A1535] text-[#FDFBF7] flex items-center justify-between border-b border-[#C9A34A]/30">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#C9A34A]" />
                  <h2 className="font-serif text-base uppercase tracking-wider font-bold">
                    Filter Daily Drops
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  {activeFilterCount > 0 && (
                    <button
                      onClick={resetFilters}
                      className="text-xs text-[#E2C98A] hover:text-[#C9A34A] flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  )}
                  <button
                    onClick={() => setIsFilterDrawerOpen(false)}
                    className="p-1.5 text-[#FDFBF7]/70 hover:text-[#E2C98A] transition-colors rounded-xs hover:bg-white/5 cursor-pointer"
                    aria-label="Close filters"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Body — Scrollable Filter Controls */}
              <div className="p-6 flex-1 overflow-y-auto space-y-7 divide-y divide-[#0A1535]/10 text-xs text-[#0A1535]">
                {/* A. Weave / Category Filter */}
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#0A1535] mb-3">
                    Weave &amp; Heritage
                  </h3>
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {categories.map((cat) => {
                      const count =
                        cat === 'All'
                          ? dailyDropSarees.length
                          : dailyDropSarees.filter((s) => s.category === cat).length;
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
                          className={`p-2.5 text-center text-[11px] tracking-wide border transition-all cursor-pointer ${
                            isSelected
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

                {/* C. Colours Filter */}
                <div className="pt-6">
                  <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#0A1535] mb-3">
                    Royal Hues &amp; Colours
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {colorOptions.map((c) => {
                      const isSelected = selectedColor === c.value;
                      return (
                        <button
                          key={c.value}
                          type="button"
                          onClick={() => setSelectedColor(c.value)}
                          className={`p-2 flex items-center gap-2 border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#0A1535] text-[#E2C98A] border-[#0A1535] font-medium'
                              : 'bg-white text-[#0A1535]/80 border-[#0A1535]/15 hover:border-[#0A1535]'
                          }`}
                        >
                          {c.hex && (
                            <span
                              className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/10"
                              style={{ backgroundColor: c.hex }}
                            />
                          )}
                          <span className="text-[11px] truncate">{c.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* D. Occasions Filter */}
                <div className="pt-6">
                  <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#0A1535] mb-3">
                    Auspicious Occasion
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {occasions.map((occ) => {
                      const isSelected = selectedOccasion === occ;
                      return (
                        <button
                          key={occ}
                          type="button"
                          onClick={() => setSelectedOccasion(occ)}
                          className={`px-3 py-1.5 rounded-full text-xs transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#0A1535] text-[#E2C98A] font-semibold'
                              : 'bg-white text-[#0A1535]/70 border border-[#0A1535]/15 hover:border-[#0A1535]'
                          }`}
                        >
                          {occ}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-4 bg-[#F4EFE6] border-t border-[#0A1535]/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 text-xs font-semibold text-[#0A1535]/70 hover:text-[#0A1535] transition-colors cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="flex-1 py-2.5 px-4 bg-[#0A1535] hover:bg-[#C9A34A] text-[#E2C98A] hover:text-[#0A1535] font-serif text-xs font-bold uppercase tracking-wider transition-all cursor-pointer rounded-lg text-center shadow-md"
                >
                  Show {filteredSarees.length} Daily Drops
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
