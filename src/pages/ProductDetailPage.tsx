import React, { useState, useEffect } from 'react';
import {
  Heart,
  ShoppingBag,
  Check,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  Share2,
  Star,
  Sparkles,
  Package,
  ShieldCheck,
  Gem,
  Scissors,
  MessageSquare,
  Phone,
  Mail,
} from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../types';
import { formatPrice } from '../data/sareesData';

const formatDisplayPrice = (amountINR: number, currency: CurrencyCode): string => {
  const base = formatPrice(amountINR, currency);
  return `${base}.00`;
};

const getColorSwatchStyle = (colorStr: string): React.CSSProperties => {
  const lower = colorStr.toLowerCase();
  if (lower.includes('red') || lower.includes('crimson')) {
    return { background: 'linear-gradient(135deg, #8B1E22 60%, #D4AF37 100%)' };
  }
  if (lower.includes('navy') || lower.includes('blue')) {
    return { background: 'linear-gradient(135deg, #0F172A 60%, #D4AF37 100%)' };
  }
  if (lower.includes('emerald') || lower.includes('green')) {
    return { background: 'linear-gradient(135deg, #065F46 60%, #D4AF37 100%)' };
  }
  if (lower.includes('ivory') || lower.includes('cream')) {
    return { background: 'linear-gradient(135deg, #FBF8F0 60%, #D4AF37 100%)' };
  }
  return { background: 'linear-gradient(135deg, #D4AF37 60%, #E2C98A 100%)' };
};

interface ProductDetailPageProps {
  saree: SareeProduct;
  allSarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  wishlistIds: string[];
  onNavigateHome: () => void;
  onNavigateCollection: () => void;
  onSelectProduct: (saree: SareeProduct) => void;
  onAddToCart: (saree: SareeProduct) => void;
  onToggleWishlist: (saree: SareeProduct) => void;
  onBookVideoCall?: () => void;
  onBuyNow?: (saree: SareeProduct) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  saree,
  allSarees,
  currentCurrency,
  wishlistIds,
  onNavigateHome,
  onNavigateCollection,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  onBookVideoCall,
  onBuyNow,
}) => {
  // Gallery Image State
  const [activeImage, setActiveImage] = useState<string>(saree.image);
  const [quantity, setQuantity] = useState<number>(1);
  const [isAddedSuccess, setIsAddedSuccess] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [openSection, setOpenSection] = useState<'description' | 'details' | 'shipping' | null>('description');

  const toggleSection = (section: 'description' | 'details' | 'shipping') => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const isWishlisted = wishlistIds.includes(saree.id);

  // When saree changes, reset states and scroll to top
  useEffect(() => {
    setActiveImage(saree.image);
    setQuantity(1);
    setOpenSection('description');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [saree.id, saree.image]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(saree);
    }
    setIsAddedSuccess(true);
    setTimeout(() => setIsAddedSuccess(false), 2000);
  };

  const relatedSarees = allSarees
    .filter((s) => s.id !== saree.id)
    .slice(0, 4);


  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#0A1535]">

      {/* 1. Header Breadcrumbs Nav */}
      <nav aria-label="Breadcrumbs" className="border-b border-[#0A1535]/10 bg-white sticky top-0 z-20">
        <div className="max-w-[1440px] mx-auto px-8 sm:px-14 lg:px-20 xl:px-24 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#0A1535]/70 overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-[#0A1535] transition-colors cursor-pointer shrink-0"
            >
              Home
            </button>
            <ChevronRight className="w-3 h-3 text-[#0A1535]/40 shrink-0" />
            <button
              type="button"
              onClick={onNavigateCollection}
              className="hover:text-[#0A1535] transition-colors cursor-pointer shrink-0"
            >
              All Sarees
            </button>
            <ChevronRight className="w-3 h-3 text-[#0A1535]/40 shrink-0" />
            <span className="text-[#C9A34A] font-medium shrink-0">
              {saree.category}
            </span>
            <ChevronRight className="w-3 h-3 text-[#0A1535]/40 shrink-0 hidden sm:inline" />
            <span className="text-[#0A1535] font-medium truncate max-w-[200px] hidden sm:inline">
              {saree.name}
            </span>
          </div>

          <button
            type="button"
            onClick={onNavigateCollection}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#C9A34A] hover:text-[#0A1535] transition-colors cursor-pointer font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Collection</span>
          </button>
        </div>
      </nav>

      {/* 2. Main Product Stage */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-20 xl:px-24 py-5 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start relative">

          {/* LEFT: Clean Hero Portrait Saree Image (50% Column) */}
          <div className="lg:sticky lg:top-20 lg:self-start w-full">
            <div className="relative w-full max-h-[600px] lg:max-h-[660px] aspect-[4/4.8] bg-[#F4EFE6] border border-[#0A1535]/10 overflow-hidden shadow-xs group rounded-xl">
              <img
                src={saree.image}
                alt={saree.name}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-102"
              />

              {/* Top-Right Share and Wishlist Buttons */}
              <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share this saree"
                  className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0A1535] backdrop-blur-xs flex items-center justify-center transition-all hover:scale-105 cursor-pointer shadow-xs"
                  title={copiedLink ? 'Link copied!' : 'Share Saree'}
                >
                  {copiedLink ? (
                    <Check className="w-3.5 h-3.5 text-[#C9A34A]" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(saree)}
                  aria-label={isWishlisted ? 'Remove from trousseau' : 'Save to trousseau'}
                  className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0A1535] backdrop-blur-xs flex items-center justify-center transition-all hover:scale-105 cursor-pointer shadow-xs"
                >
                  <Heart
                    className={`w-3.5 h-3.5 transition-colors ${isWishlisted ? 'fill-[#C9A34A] text-[#C9A34A]' : 'text-[#0A1535]'
                      }`}
                  />
                </button>
              </div>

            </div>

          </div>

          {/* RIGHT: High-Impact Clean Saree Details (50% Column) */}
          <div className="flex flex-col text-left w-full">

            {/* Top Brow: Category on Left, Star Rating on Right */}
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[11.5px] uppercase tracking-[0.2em] text-[#C9A34A] font-semibold flex items-center gap-1.5">
                <span className="text-[#C9A34A]">—</span> {saree.category.toUpperCase()}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-[#0A1535]">
                <div className="flex items-center text-[#C9A34A]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C9A34A]" />
                  ))}
                </div>
                <span className="font-semibold text-xs">{saree.rating.toFixed(1)}</span>
                <span className="text-[#0A1535]/50 text-[11px]">({saree.reviewsCount} reviews)</span>
              </div>
            </div>

            {/* Saree Name */}
            <h1 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#0A1535] tracking-tight leading-tight mb-1">
              {saree.name}
            </h1>

            {/* Sub-tags below title */}
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#0A1535]/60 font-medium mb-3.5">
              {saree.category.toUpperCase()} + HANDLOOM SAREE
            </p>

            {/* High-Impact Rounded Price Card (Strict 3-Color Brand Palette: Ivory, Navy #0A1535, Gold #C9A34A) */}
            <div className="bg-white rounded-xl border border-[#0A1535]/12 p-4 sm:p-5 shadow-xs mb-4">
              <div className="flex flex-wrap items-center gap-3.5 mb-2.5">
                <span className="font-sans text-3xl sm:text-4xl font-bold text-[#0A1535] tracking-tight">
                  {formatDisplayPrice(saree.priceINR, currentCurrency)}
                </span>
                {saree.originalPriceINR && saree.originalPriceINR > saree.priceINR && (
                  <>
                    <span className="font-sans text-lg sm:text-xl font-normal text-[#0A1535]/40 line-through">
                      {formatDisplayPrice(saree.originalPriceINR, currentCurrency)}
                    </span>
                    <span className="font-sans text-sm font-semibold text-[#0A1535] tracking-tight">
                      ({Math.round(((saree.originalPriceINR - saree.priceINR) / saree.originalPriceINR) * 100)}% OFF)
                    </span>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#0A1535]/8">
                <span className="text-[10.5px] font-bold tracking-wider text-[#0A1535]/60 uppercase">
                  TAXES INCLUDED
                </span>
                <span className="text-[10.5px] font-bold text-[#C9A34A] flex items-center gap-1.5 uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A34A] animate-pulse" />
                  ONLY 1 LEFT IN ATELIER
                </span>
              </div>
            </div>

            {/* Action Row: Quantity Selector + Dual Impact Buttons (ADD TO CART + BUY IT NOW) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 mb-5">
              {/* Rounded Quantity Selector */}
              <div className="flex items-center justify-between border border-[#0A1535]/25 rounded-xl h-11 bg-white px-3 w-full sm:w-28 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-6 h-full flex items-center justify-center text-lg text-[#0A1535] hover:text-[#C9A34A] transition-colors cursor-pointer font-bold"
                >
                  −
                </button>
                <span className="text-xs font-bold text-[#0A1535]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-6 h-full flex items-center justify-center text-lg text-[#0A1535] hover:text-[#C9A34A] transition-colors cursor-pointer font-bold"
                >
                  +
                </button>
              </div>

              {/* ADD TO CART */}
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 rounded-xl border-2 border-[#0A1535] h-11 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${isAddedSuccess
                  ? 'bg-[#0A1535] text-[#C9A34A]'
                  : 'bg-white hover:bg-stone-50 text-[#0A1535]'
                  }`}
              >
                {isAddedSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-[#C9A34A]" />
                    <span>ADDED TO CART</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#0A1535]" />
                    <span>ADD TO CART</span>
                  </>
                )}
              </button>

              {/* BUY IT NOW */}
              <button
                type="button"
                onClick={() => {
                  onAddToCart(saree);
                  if (onBuyNow) {
                    onBuyNow(saree);
                  }
                }}
                className="flex-1 rounded-xl bg-[#0A1535] hover:bg-[#071026] text-white h-11 flex items-center justify-center text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg"
              >
                BUY IT NOW
              </button>
            </div>

            {/* Accordions: Description, Product Details & Shipping/Returns */}
            <div className="mt-6 border-t border-[#0A1535]/10 text-left divide-y divide-[#0A1535]/10">
              {/* 1. Description Accordion (Default Open) */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('description')}
                  className="w-full py-3.5 flex items-center justify-between text-left font-serif text-[16px] sm:text-[17px] font-normal tracking-[0.03em] text-[#0A1535] hover:text-[#C9A34A] transition-colors cursor-pointer group"
                >
                  <span>Description</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C9A34A] transition-transform duration-300 ${openSection === 'description' ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {openSection === 'description' && (
                  <div className="pb-4 pt-1 text-xs sm:text-[13px] text-[#0A1535]/80 space-y-2.5 animate-fadeIn leading-relaxed">
                    <p className="text-[13.5px] sm:text-[14px] text-[#0A1535]/85 leading-relaxed font-normal pl-3.5 border-l-2 border-[#C9A34A]/60 bg-[#FAF7F2]/60 py-2 rounded-r">
                      "{saree.description}"
                    </p>
                    {saree.drapeStyleRecommendation && (
                      <p className="text-[12px] text-[#0A1535]/75 pt-1">
                        <span className="font-semibold text-[#C9A34A] uppercase tracking-wider text-[10.5px]">Draping Advice: </span>
                        <span>{saree.drapeStyleRecommendation}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* 2. Product Details Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('details')}
                  className="w-full py-3.5 flex items-center justify-between text-left font-serif text-[16px] sm:text-[17px] font-normal tracking-[0.03em] text-[#0A1535] hover:text-[#C9A34A] transition-colors cursor-pointer group"
                >
                  <span>Product Details</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C9A34A] transition-transform duration-300 ${openSection === 'details' ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {openSection === 'details' && (
                  <div className="pb-4 pt-1.5 text-xs text-[#0A1535]/80 animate-fadeIn">
                    <div className="grid grid-cols-2 gap-x-5 gap-y-3 bg-[#FAF7F2]/60 p-3.5 rounded-xl border border-[#0A1535]/8">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A34A] block mb-0.5">Fabric</span>
                        <span className="text-xs sm:text-[12.5px] font-medium text-[#0A1535] leading-snug">{saree.fabric}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A34A] block mb-0.5">Category</span>
                        <span className="text-xs sm:text-[12.5px] font-medium text-[#0A1535] leading-snug">{saree.category}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A34A] block mb-0.5">Color</span>
                        <span className="text-xs sm:text-[12.5px] font-medium text-[#0A1535] leading-snug">{saree.color}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A34A] block mb-0.5">Weave Craft</span>
                        <span className="text-xs sm:text-[12.5px] font-medium text-[#0A1535] leading-snug">Handloom ({saree.weaveTimeHours} Hours)</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Shipping & Returns Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('shipping')}
                  className="w-full py-3.5 flex items-center justify-between text-left font-serif text-[16px] sm:text-[17px] font-normal tracking-[0.03em] text-[#0A1535] hover:text-[#C9A34A] transition-colors cursor-pointer group"
                >
                  <span>Shipping & Returns</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C9A34A] transition-transform duration-300 ${openSection === 'shipping' ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {openSection === 'shipping' && (
                  <div className="pb-4 pt-1.5 text-xs sm:text-[12.5px] text-[#0A1535]/80 animate-fadeIn">
                    <div className="bg-[#FAF7F2]/60 p-3.5 rounded-xl border border-[#0A1535]/8 space-y-2">
                      <p className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A34A] shrink-0 mt-1.5" />
                        <span className="leading-relaxed">Complimentary insured domestic shipping across India (3–5 business days).</span>
                      </p>
                      <p className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A34A] shrink-0 mt-1.5" />
                        <span className="leading-relaxed">Worldwide express priority shipping available at checkout.</span>
                      </p>
                      <p className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A34A] shrink-0 mt-1.5" />
                        <span className="leading-relaxed">7 Days hassle-free exchange & returns with Silk Mark tamper tag intact.</span>
                      </p>
                      <p className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A34A] shrink-0 mt-1.5" />
                        <span className="leading-relaxed">Delivered in signature handcrafted cedar keepsake box with muslin wrap.</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 3. Customer Support Section */}
            <div className="pt-5 mt-1 border-t border-[#0A1535]/10 text-left">
              <h4 className="font-serif text-[16px] sm:text-[17px] font-normal tracking-[0.03em] text-[#0A1535] mb-3">Customer Support</h4>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onBookVideoCall && onBookVideoCall()}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#0A1535]/20 hover:border-[#C9A34A] hover:bg-white rounded-full text-xs font-medium text-[#0A1535] transition-all cursor-pointer shadow-2xs group"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#C9A34A] group-hover:scale-110 transition-transform" />
                  <span>Chat with us</span>
                </button>

                <a
                  href="tel:02242792123"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#0A1535]/20 hover:border-[#C9A34A] hover:bg-white rounded-full text-xs font-medium text-[#0A1535] transition-all cursor-pointer shadow-2xs group"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C9A34A] group-hover:scale-110 transition-transform" />
                  <span>02242792123</span>
                </a>

                <a
                  href="mailto:care@zerelia.com"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#0A1535]/20 hover:border-[#C9A34A] hover:bg-white rounded-full text-xs font-medium text-[#0A1535] transition-all cursor-pointer shadow-2xs group"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C9A34A] group-hover:scale-110 transition-transform" />
                  <span>Mail us</span>
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* 3. "You May Also Cherish" Related Sarees Section */}
        <section className="mt-16 sm:mt-24 pt-12 border-t border-[#0A1535]/10">
          <div className="text-center mb-8 sm:mb-12">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C9A34A] font-semibold mb-2">
              ✦ HEIRLOOM ATELIER CURATIONS ✦
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#0A1535]">
              You May Also Cherish
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedSarees.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectProduct(item)}
                className="group flex flex-col bg-white border border-[#0A1535]/10 transition-all duration-500 cursor-pointer shadow-xs hover:shadow-md"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4EFE6]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-104"
                    loading="lazy"
                  />
                </div>

                <div className="pt-3 pb-3 px-3 text-left">
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#C9A34A] font-medium mb-1">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-[15px] sm:text-[16px] text-[#0A1535] font-bold leading-snug line-clamp-1 group-hover:text-[#C9A34A] transition-colors mb-1.5">
                    {item.name}
                  </h3>
                  <div className="flex flex-nowrap items-baseline gap-1.5 whitespace-nowrap overflow-hidden">
                    <span className="font-sans text-sm sm:text-base font-bold text-[#0A1535] shrink-0">
                      {formatPrice(item.priceINR, currentCurrency)}
                    </span>
                    {item.originalPriceINR && item.originalPriceINR > item.priceINR && (
                      <>
                        <span className="font-sans text-[11px] sm:text-xs text-[#0A1535]/40 line-through shrink-0">
                          {formatPrice(item.originalPriceINR, currentCurrency)}
                        </span>
                        <span className="font-sans text-[10.5px] sm:text-xs font-semibold text-[#0A1535] tracking-tight shrink-0">
                          ({Math.round(((item.originalPriceINR - item.priceINR) / item.originalPriceINR) * 100)}% OFF)
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

      </main>

    </div>
  );
};
