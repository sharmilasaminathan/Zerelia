import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, Menu, X, Sparkles } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenConcierge: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenConcierge,
  onNavigateSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Collections', sectionId: 'collections' },
    { label: 'Bestsellers', sectionId: 'bestsellers' },
    { label: 'Heritage Craft', sectionId: 'brand-story' },
    { label: 'New Arrivals', sectionId: 'new-arrivals' },
    { label: 'Draping Guide', sectionId: 'draping-guide' },
  ];

  const handleLinkClick = (sectionId: string) => {
    onNavigateSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#0A1535]/95 backdrop-blur-md border-b border-[#C9A34A]/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          
          {/* Zone 1: Brand Wordmark & Royal Insignia */}
          <div 
            onClick={() => handleLinkClick('hero')} 
            className="cursor-pointer whitespace-nowrap shrink-0 group flex items-center"
          >
            <BrandLogo variant="light" size="md" showSubtitle={true} />
          </div>

          {/* Zone 2: 4-5 Concise single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F5ED]/85">
            {navLinks.map((item) => (
              <button
                key={item.label}
                onClick={() => handleLinkClick(item.sectionId)}
                className="whitespace-nowrap shrink-0 py-2 relative transition-colors hover:text-[#C9A34A] focus:outline-none focus:text-[#C9A34A] group cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C9A34A] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Zone 3: Interactive Suite & Cart Action */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#F8F5ED]/80 hover:text-[#C9A34A] transition-colors rounded-full hover:bg-white/5 cursor-pointer"
              title="Search Sarees by weave, fabric, or occasion"
              aria-label="Search sarees"
            >
              <Search className="w-4 h-4 md:w-5 md:h-5" />
            </button>

            {/* Wishlist Trigger */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-[#F8F5ED]/80 hover:text-[#C9A34A] transition-colors rounded-full hover:bg-white/5 cursor-pointer"
              title="Saved Sarees"
              aria-label={`Wishlist with ${wishlistCount} items`}
            >
              <Heart className="w-4 h-4 md:w-5 md:h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#C9A34A] text-[#0A1535] text-[9px] font-bold rounded-full flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Trigger (Primary Button) */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] font-semibold text-xs tracking-wider uppercase rounded-md shadow-[0_2px_12px_rgba(214,183,121,0.25)] transition-all cursor-pointer whitespace-nowrap shrink-0"
              aria-label={`Shopping Bag with ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="w-4 h-4 bg-[#0A1535] text-[#F8F5ED] text-[10px] rounded-full flex items-center justify-center font-bold tabular-nums">
                {cartCount}
              </span>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#F8F5ED] hover:text-[#C9A34A] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A1326] border-b border-[#C9A34A]/20 px-6 py-6 transition-all animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-4 text-sm uppercase tracking-widest text-[#F8F5ED]">
            {navLinks.map((item) => (
              <button
                key={item.label}
                onClick={() => handleLinkClick(item.sectionId)}
                className="text-left py-2 border-b border-white/5 hover:text-[#C9A34A] transition-colors font-medium flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#C9A34A]">→</span>
              </button>
            ))}
            
            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  onOpenConcierge();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-4 bg-white/5 border border-[#C9A34A]/40 text-[#C9A34A] text-xs font-semibold uppercase tracking-wider rounded text-center flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Book Bridal Concierge</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
