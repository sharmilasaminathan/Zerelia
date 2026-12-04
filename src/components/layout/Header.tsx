import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Sparkles, ChevronRight, ChevronDown, Heart, User, ShoppingBag, Truck, Search } from 'lucide-react';
import { ZERELIA_LOGO_BASE64 } from '../../assets/zereliaLogo';
import { DEFAULT_CATEGORIES } from '../../lib/supabase';

const ANNOUNCEMENTS = [
  '✦ Silk sarees, hand-picked from master weavers ✦',
  '✦ Order directly on WhatsApp: +91 79047 57469 ✦',
  '✦ Complimentary insured shipping across India ✦',
  '✦ 100% pure handloom silk mark certified ✦'
];

interface HeaderProps {
  onNavigate?: (id: string) => void;
  onSelectCategory?: (category: string) => void;
  cartCount?: number;
  wishlistCount?: number;
  onOpenSearch?: () => void;
  onOpenCart?: () => void;
  onOpenWishlist?: () => void;
  onOpenProfile?: () => void;
}

const WishlistIcon: React.FC<{ sizeClass?: string }> = ({
  sizeClass = 'w-[17px] h-[17px]',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.4}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={sizeClass}
    aria-hidden="true"
  >
    <path d="M12 20.5s-7-4.55-9.1-8.4C1.25 9.05 2.75 5.2 6.6 4.55c2.15-.36 4.1.62 5.4 2.25 1.3-1.63 3.25-2.61 5.4-2.25 3.85.65 5.35 4.5 3.7 7.55C19 15.95 12 20.5 12 20.5z" />
  </svg>
);

const ProfileIcon: React.FC<{ sizeClass?: string }> = ({ sizeClass = 'w-[17px] h-[17px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.4}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={sizeClass}
    aria-hidden="true"
  >
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 19.75c.85-3.3 3.65-5.25 7-5.25s6.15 1.95 7 5.25" />
  </svg>
);

const CartIcon: React.FC<{ sizeClass?: string }> = ({ sizeClass = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.4}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={sizeClass}
    aria-hidden="true"
  >
    <path d="M2.75 4.5h2.4l2.1 9.8a1.4 1.4 0 0 0 1.37 1.1h8.83a1.4 1.4 0 0 0 1.36-1.06l1.44-5.74H6.1" />
    <circle cx="9.75" cy="19.25" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="17.25" cy="19.25" r="1.25" fill="currentColor" stroke="none" />
  </svg>
);

interface ActionButtonsProps {
  cartCount: number;
  wishlistCount: number;
  onOpenSearch?: () => void;
  onOpenWishlist?: () => void;
  onOpenProfile?: () => void;
  onOpenCart?: () => void;
  compact?: boolean;
}

const HeaderActionIcons: React.FC<ActionButtonsProps> = ({
  cartCount,
  wishlistCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenProfile,
  onOpenCart,
  compact = false,
}) => {
  const btnSize = compact ? 'w-8 h-8' : 'w-9 h-9';
  const badgeSize = compact ? 'min-w-[15px] h-[15px]' : 'min-w-[16px] h-4';
  const iconSize = compact ? 'w-3.5 h-3.5' : 'w-[17px] h-[17px]';
  const sharedBtnClass = `relative ${btnSize} rounded-full border border-[rgba(201,163,74,0.35)] hover:border-[#C9A34A] bg-transparent hover:bg-[#C9A34A]/12 text-[#E2C98A] hover:text-[#F8F5EF] flex items-center justify-center transition-all duration-300 cursor-pointer`;
  const badgeClass = `absolute -top-1 -right-1 ${badgeSize} px-1 rounded-full bg-[#C9A34A] text-[#0A1535] text-[9px] font-semibold flex items-center justify-center tabular-nums leading-none shadow-sm`;

  return (
    <div className={compact ? 'flex items-center gap-1.5 sm:gap-2 pl-0 sm:pl-1' : 'flex items-center gap-3'}>
      {onOpenSearch && (
        <button
          type="button"
          onClick={onOpenSearch}
          className={`hidden md:flex ${sharedBtnClass}`}
          title="Search Sarees"
          aria-label="Search Sarees"
        >
          <Search className={iconSize} />
        </button>
      )}

      {onOpenWishlist && (
        <button
          type="button"
          onClick={onOpenWishlist}
          className={sharedBtnClass}
          title="Wishlist"
          aria-label={`Wishlist (${wishlistCount})`}
        >
          <WishlistIcon sizeClass={iconSize} />
          {wishlistCount > 0 && (
            <span className={badgeClass}>
              {wishlistCount}
            </span>
          )}
        </button>
      )}

      {onOpenProfile && (
        <button
          type="button"
          onClick={onOpenProfile}
          className={`hidden md:flex ${sharedBtnClass}`}
          title="Profile"
          aria-label="Profile"
        >
          <ProfileIcon sizeClass={iconSize} />
        </button>
      )}

      {onOpenCart && (
        <button
          type="button"
          onClick={onOpenCart}
          className={sharedBtnClass}
          title="Cart"
          aria-label={`Cart (${cartCount})`}
        >
          <CartIcon sizeClass={iconSize} />
          {cartCount > 0 && (
            <span className={badgeClass}>
              {cartCount}
            </span>
          )}
        </button>
      )}
    </div>
  );
};

export const Header: React.FC<HeaderProps> = ({
  onNavigate,
  onSelectCategory,
  cartCount = 0,
  wishlistCount = 0,
  onOpenSearch,
  onOpenCart,
  onOpenWishlist,
  onOpenProfile
}) => {
  const [announceIndex, setAnnounceIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnounceIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'home', label: 'HOME' },
    { id: 'daily-update', label: 'DAILY UPDATE' },
    { id: 'categories', label: 'CATEGORIES' },
    { id: 'collections', label: 'COLLECTIONS' },
    { id: 'all-products', label: 'ALL PRODUCTS' },
  ];

  return (
    <>
      {/* Royal Single-Line Auto-Sliding Announcement Bar */}
      <aside 
        aria-label="Store Announcement"
        className="announce select-none bg-[#C9A34A] text-[#0A1535] h-7 sm:h-8 px-4 flex items-center justify-center overflow-hidden"
      >
        <div className="w-full text-center overflow-hidden">
          <p
            key={announceIndex}
            className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] uppercase truncate animate-in fade-in slide-in-from-bottom-1 duration-500"
          >
            {ANNOUNCEMENTS[announceIndex]}
          </p>
        </div>
      </aside>

      {/* Site Header */}
      <header className="site-head select-none">
        <div className="w-full px-3 sm:px-8 lg:px-10">
          <div className="head-row">
            {/* Left: Hamburger & Search on Mobile / Navigation Links on Desktop */}
            <div className="flex items-center justify-start gap-1.5">
              {/* Mobile Hamburger Toggle Button */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden w-8 h-8 rounded-full border border-[rgba(201,163,74,0.35)] hover:border-[#C9A34A] bg-transparent hover:bg-[#C9A34A]/12 text-[#E2C98A] hover:text-[#F8F5EF] flex items-center justify-center transition-all cursor-pointer shrink-0"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-4 h-4" />
              </button>

              {/* Mobile Search Toggle Button (Symmetric Left) */}
              {onOpenSearch && (
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className="md:hidden w-8 h-8 rounded-full border border-[rgba(201,163,74,0.35)] hover:border-[#C9A34A] bg-transparent hover:bg-[#C9A34A]/12 text-[#E2C98A] hover:text-[#F8F5EF] flex items-center justify-center transition-all cursor-pointer shrink-0"
                  aria-label="Search Sarees"
                  title="Search Sarees"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Desktop Left Nav Links */}
              <nav className="nav-left hidden md:flex" aria-label="Main navigation">
                <a href="#home" onClick={(e) => handleClick(e, 'home')}>HOME</a>
                <a href="#daily-update" onClick={(e) => handleClick(e, 'daily-update')}>DAILY UPDATE</a>
                <a href="#categories" onClick={(e) => handleClick(e, 'categories')}>CATEGORIES</a>
              </nav>
            </div>

            {/* Center: Brand Logo (Always Centered) */}
            <div className="flex items-center justify-center">
              <a className="logo" href="#top" aria-label="ZERÈLIA home" onClick={(e) => handleClick(e, 'top')}>
                <img
                  src={ZERELIA_LOGO_BASE64}
                  alt="ZERÈLIA"
                  width={900}
                  height={310}
                  className="max-h-[44px] sm:max-h-[52px] w-auto mx-auto object-contain"
                />
              </a>
            </div>

            {/* Right: Desktop Nav Links & Action Icons (Pinned to Right Corner) */}
            <div className="flex items-center justify-end">
              <div className="nav-right" aria-label="Account and bag actions">
                <a href="#collections" className="hidden md:inline-block" onClick={(e) => handleClick(e, 'collections')}>COLLECTIONS</a>
                <a href="#all-products" className="hidden md:inline-block" onClick={(e) => handleClick(e, 'all-products')}>ALL PRODUCTS</a>
                {(onOpenSearch || onOpenWishlist || onOpenProfile || onOpenCart) && (
                  <HeaderActionIcons
                    cartCount={cartCount}
                    wishlistCount={wishlistCount}
                    onOpenSearch={onOpenSearch}
                    onOpenWishlist={onOpenWishlist}
                    onOpenProfile={onOpenProfile}
                    onOpenCart={onOpenCart}
                    compact={true}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[70] md:hidden">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-[#0A1535]/80 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <aside
            className="fixed top-0 left-0 bottom-0 w-[285px] max-w-[85vw] bg-[#0A1535] text-[#FDFBF7] z-[70] border-r border-[#C9A34A]/30 p-5 flex flex-col justify-between gap-4 overflow-y-auto shadow-2xl animate-in slide-in-from-left duration-300"
            aria-label="Mobile Navigation Menu"
          >
            {/* Top Bar with Logo & Close Button */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#C9A34A]/25">
                <a 
                  href="#top" 
                  onClick={(e) => handleClick(e, 'top')} 
                  className="block w-28"
                >
                  <img
                    src={ZERELIA_LOGO_BASE64}
                    alt="ZERÈLIA"
                    className="max-h-[38px] w-auto object-contain mix-blend-lighten"
                  />
                </a>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full border border-[rgba(201,163,74,0.35)] text-[#E2C98A] hover:text-[#F8F5EF] hover:border-[#C9A34A] flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Atelier Tagline */}
              <div className="pt-3 pb-2 text-[10px] font-semibold tracking-[0.22em] text-[#C9A34A] uppercase flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                <span>Haute Handloom Silk</span>
              </div>

              {/* Menu Navigation Links */}
              <nav className="mt-4 flex flex-col space-y-1" aria-label="Mobile Menu Links">
                {navLinks.map((link) =>
                  link.id === 'categories' ? (
                    <div key={link.id} className="border-b border-[#C9A34A]/10">
                      <button
                        type="button"
                        onClick={() => setIsMobileCategoriesOpen((prev) => !prev)}
                        className="w-full flex items-center justify-between py-3 px-3 rounded-lg text-xs font-semibold tracking-[0.16em] uppercase text-[#FDFBF7]/90 hover:text-[#C9A34A] hover:bg-[#C9A34A]/10 transition-colors cursor-pointer"
                      >
                        <span>{link.label}</span>
                        {isMobileCategoriesOpen ? (
                          <ChevronDown className="w-3.5 h-3.5 text-[#C9A34A]" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-[#C9A34A]/60" />
                        )}
                      </button>

                      {isMobileCategoriesOpen && (
                        <div className="pl-4 pr-2 pb-2 space-y-1 max-h-56 overflow-y-auto">
                          {DEFAULT_CATEGORIES.map((cat) => (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => {
                                setIsMobileCategoriesOpen(false);
                                setIsMobileMenuOpen(false);
                                if (onSelectCategory) {
                                  onSelectCategory(cat.name);
                                } else {
                                  onNavigate?.('categories');
                                }
                              }}
                              className="w-full text-left py-2 px-2.5 rounded text-[11px] text-[#FDFBF7]/80 hover:text-[#C9A34A] hover:bg-[#C9A34A]/10 transition-colors flex items-center justify-between cursor-pointer"
                            >
                              <span className="truncate">{cat.name}</span>
                              <ChevronRight className="w-3 h-3 text-[#C9A34A]/50 shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => handleClick(e, link.id)}
                      className="flex items-center justify-between py-3 px-3 rounded-lg text-xs font-semibold tracking-[0.16em] uppercase text-[#FDFBF7]/90 hover:text-[#C9A34A] hover:bg-[#C9A34A]/10 border-b border-[#C9A34A]/10 transition-colors"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#C9A34A]/60" />
                    </a>
                  )
                )}

                {/* Track Order / My Orders prominent mobile menu item */}
                {onOpenProfile && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenProfile();
                    }}
                    className="w-full mt-2 flex items-center justify-between py-3 px-3 rounded-lg text-xs font-bold tracking-[0.16em] uppercase text-[#C9A34A] bg-[#C9A34A]/15 hover:bg-[#C9A34A]/25 border border-[#C9A34A]/40 transition-all cursor-pointer shadow-xs"
                  >
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#C9A34A]" />
                      <span>Track Order / My Orders</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-[#C9A34A]" />
                  </button>
                )}
              </nav>

              {/* Quick Actions inside Drawer */}
              <div className="mt-5 pt-4 border-t border-[#C9A34A]/20">
                <p className="text-[9px] font-bold tracking-[0.2em] text-[#C9A34A] uppercase mb-2.5">
                  Direct Boutique Access
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {onOpenSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onOpenSearch();
                      }}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded border border-[#C9A34A]/30 text-[#FDFBF7] hover:border-[#C9A34A] hover:bg-[#C9A34A]/10 transition-all text-[11px] font-medium cursor-pointer"
                    >
                      <Search className="w-3.5 h-3.5 text-[#C9A34A]" />
                      <span>Search</span>
                    </button>
                  )}
                  {onOpenProfile && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onOpenProfile();
                      }}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded border border-[#C9A34A]/30 text-[#FDFBF7] hover:border-[#C9A34A] hover:bg-[#C9A34A]/10 transition-all text-[11px] font-medium cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5 text-[#C9A34A]" />
                      <span>Account</span>
                    </button>
                  )}
                  {onOpenWishlist && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onOpenWishlist();
                      }}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded border border-[#C9A34A]/30 text-[#FDFBF7] hover:border-[#C9A34A] hover:bg-[#C9A34A]/10 transition-all text-[11px] font-medium cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 text-[#C9A34A]" />
                      <span>Wishlist ({wishlistCount})</span>
                    </button>
                  )}
                  {onOpenCart && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onOpenCart();
                      }}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded bg-[#C9A34A] text-[#0A1535] font-semibold hover:bg-[#D6B779] transition-all text-[11px] cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Bag ({cartCount})</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Atelier Support */}
            <div className="pt-4 border-t border-[#C9A34A]/25">
              <a
                href="https://wa.me/917904757469?text=Hello%20Zerelia,%20I%20would%20like%20assistance%20with%20pure%20silk%20sarees"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#C9A34A]/15 hover:bg-[#C9A34A]/25 border border-[#C9A34A]/40 text-[#E2C98A] hover:text-[#F8F5EF] text-xs font-semibold tracking-wide transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Atelier Support</span>
              </a>
              <p className="mt-2.5 text-[9px] text-[#FDFBF7]/60 text-center tracking-wider">
                100% Pure Handloom Silk Mark Certified
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
