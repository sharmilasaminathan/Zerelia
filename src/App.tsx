import React, { useState, useEffect } from 'react';
import { SAREES_DATA } from './data/sareesData';
import { SareeProduct, CartItem, CurrencyCode } from './types';
import { fetchSareesFromSupabase } from './lib/supabase';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

// Homepage Editorial Sections
import { HeroSlider } from './components/home/HeroSlider';
import { ArchCategorySection } from './components/home/ArchCategorySection';
import { HeritageCraftSection } from './components/home/HeritageCraftSection';
import { DailyDropsSection } from './components/home/DailyDropsSection';
import { BestSellersSection } from './components/home/BestSellersSection';
import { ArtisanSpotlightSection } from './components/home/ArtisanSpotlightSection';
import { PreFooterSection } from './components/home/PreFooterSection';

// Full Page Views
import { AllProductsPage } from './pages/AllProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AdminPage } from './pages/AdminPage';
import { DailyUpdatePage } from './pages/DailyUpdatePage';

// Interactive Modals & Drawers
import { CartDrawer } from './components/modals/CartDrawer';
import { WishlistDrawer } from './components/modals/WishlistDrawer';
import { QuickViewModal } from './components/modals/QuickViewModal';
import { SearchModal } from './components/modals/SearchModal';
import { ConciergeModal } from './components/modals/ConciergeModal';
import { AccountPage } from './pages/AccountPage';
import { InfoModal } from './components/modals/InfoModal';
import { Check, MessageCircle, Home, Sparkles, Heart, ShoppingBag, User, Phone } from 'lucide-react';

export default function App() {
  // Global Currency State (defaults to INR as in ZERÈLIA)
  const [currentCurrency] = useState<CurrencyCode>('INR');

  // Supabase Sarees State with Instant Offline/LocalStorage Persistence & Supabase Sync
  const [sarees, setSarees] = useState<SareeProduct[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('zerelia_sarees_catalog_v7');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length >= SAREES_DATA.length) return parsed;
        } catch (e) {
          console.warn('Failed to parse saved sarees catalog:', e);
        }
      }
    }
    return SAREES_DATA;
  });

  const handleUpdateSarees = (newSarees: SareeProduct[]) => {
    setSarees(newSarees);
    try {
      localStorage.setItem('zerelia_sarees_catalog_v7', JSON.stringify(newSarees));
    } catch (e) {
      console.warn('Failed to save sarees catalog to localStorage:', e);
    }
  };

  useEffect(() => {
    async function loadSupabaseSarees() {
      let deletedIds: string[] = [];
      try {
        const raw = localStorage.getItem('zerelia_deleted_sarees');
        if (raw) deletedIds = JSON.parse(raw);
      } catch {}

      if (deletedIds.length > 0) {
        setSarees((prev) => prev.filter((s) => !deletedIds.includes(s.id)));
      }

      const dbSarees = await fetchSareesFromSupabase();
      if (dbSarees && dbSarees.length >= SAREES_DATA.length) {
        const filteredDb = dbSarees.filter((s) => !deletedIds.includes(s.id));
        const saved = localStorage.getItem('zerelia_sarees_catalog_v7');
        if (!saved) {
          setSarees(filteredDb);
          localStorage.setItem('zerelia_sarees_catalog_v7', JSON.stringify(filteredDb));
        }
      }
    }
    loadSupabaseSarees();
  }, []);

  // Page Navigation State ('home' vs 'products' vs 'product-detail' vs 'cart' vs 'checkout' vs 'admin' vs 'daily-update' vs 'account' vs 'orders')
  const [currentPage, setCurrentPage] = useState<'home' | 'products' | 'product-detail' | 'cart' | 'checkout' | 'admin' | 'daily-update' | 'account' | 'orders'>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      if (path === '/admin' || path.startsWith('/admin')) {
        return 'admin';
      }
      if (path === '/daily-update' || path === '/daily-drops') {
        return 'daily-update';
      }
      if (path === '/collections' || path === '/products' || path === '/all-products') {
        return 'products';
      }
      if (path === '/cart') {
        return 'cart';
      }
      if (path === '/checkout') {
        return 'checkout';
      }
      if (path === '/account') {
        return 'account';
      }
      if (path === '/orders') {
        return 'orders';
      }
    }
    return 'home';
  });

  // Sync browser URL with routes
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase();
      if (path === '/admin' || path.startsWith('/admin')) {
        setCurrentPage('admin');
      } else if (path === '/daily-update' || path === '/daily-drops') {
        setCurrentPage('daily-update');
      } else if (path === '/collections' || path === '/products' || path === '/all-products') {
        setCurrentPage('products');
      } else if (path === '/cart') {
        setCurrentPage('cart');
      } else if (path === '/checkout') {
        setCurrentPage('checkout');
      } else if (path === '/account') {
        setCurrentPage('account');
      } else if (path === '/orders') {
        setCurrentPage('orders');
      } else if (path === '/' || path === '') {
        setCurrentPage('home');
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSaree, setSelectedSaree] = useState<SareeProduct>(SAREES_DATA[0]);

  // Dynamic SEO Document Title, Meta Description & Product JSON-LD Schema
  useEffect(() => {
    const defaultTitle = 'ZERÈLIA — Luxury Silk Sarees, Traditional & Designer Weaves';
    const defaultDesc =
      'Shop luxury silk sarees, traditional pattu, bridal & designer fancy sarees at Zerelia. Hand-picked heritage weaves & cottons with insured pan-India delivery.';

    let title = defaultTitle;
    let desc = defaultDesc;

    if (currentPage === 'product-detail' && selectedSaree) {
      title = `${selectedSaree.name} (₹${selectedSaree.priceINR}) — ${selectedSaree.category} | Zerelia`;
      desc = `${selectedSaree.name} in ${selectedSaree.category} for ₹${selectedSaree.priceINR}. ${selectedSaree.description}`;
    } else if (currentPage === 'products') {
      if (selectedCategory && selectedCategory !== 'All') {
        title = `${selectedCategory} Online | Zerelia Traditional Sarees`;
        desc = `Explore ${selectedCategory} at Zerelia — authentic traditional & handloom sarees with pan-India insured shipping.`;
      } else {
        title = 'All Traditional & Pattu Saree Collections | Zerelia (ZERÈLIA)';
        desc = 'Browse all traditional pattu, silk cotton, Kalyani cotton, linen cotton, and bridal handloom sarees at Zerelia.';
      }
    } else if (currentPage === 'daily-update') {
      title = "Today's Curated Traditional Saree Drops | Zerelia (ZERÈLIA)";
      desc = 'Discover newly added limited-edition traditional pattu and handloom sarees at Zerelia.';
    } else if (currentPage === 'cart') {
      title = 'Shopping Bag | Zerelia';
    } else if (currentPage === 'checkout') {
      title = 'Checkout | Zerelia';
    } else if (currentPage === 'account') {
      title = 'My Account | Zerelia';
    } else if (currentPage === 'orders') {
      title = 'My Orders & Tracking | Zerelia';
    } else if (currentPage === 'admin') {
      title = 'Atelier Admin | Zerelia';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', desc);
    }

    const existingSchema = document.getElementById('zerelia-product-schema');
    if (currentPage === 'product-detail' && selectedSaree) {
      const schemaScript = existingSchema || document.createElement('script');
      schemaScript.id = 'zerelia-product-schema';
      schemaScript.setAttribute('type', 'application/ld+json');
      schemaScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: selectedSaree.name,
        description: selectedSaree.description,
        category: selectedSaree.category,
        sku: selectedSaree.id,
        brand: {
          '@type': 'Brand',
          name: 'Zerelia',
        },
        offers: {
          '@type': 'Offer',
          url: window.location.href,
          priceCurrency: 'INR',
          price: selectedSaree.priceINR,
          availability: selectedSaree.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: selectedSaree.rating,
          reviewCount: selectedSaree.reviewsCount,
        },
      });
      if (!existingSchema) {
        document.head.appendChild(schemaScript);
      }
    } else if (existingSchema) {
      existingSchema.remove();
    }
  }, [currentPage, selectedCategory, selectedSaree]);

  // Shopping Bag / Cart State with localStorage Persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('zerelia_cart');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return parsed;
        } catch (e) {
          console.warn('Failed to parse saved cart:', e);
        }
      }
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('zerelia_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.warn('Failed to save cart to localStorage:', e);
    }
  }, [cartItems]);

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Wishlist State with localStorage Persistence
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('zerelia_wishlist');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return parsed;
        } catch (e) { }
      }
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('zerelia_wishlist', JSON.stringify(wishlistIds));
    } catch (e) { }
  }, [wishlistIds]);

  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Modals State
  const [quickViewSaree, setQuickViewSaree] = useState<SareeProduct | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [infoModalType, setInfoModalType] = useState<'about' | 'shipping' | 'contact' | null>(null);

  // Toast Notification State
  const [toast, setToast] = useState<{
    message: string;
    actionLabel?: string;
    actionTarget?: 'cart' | 'wishlist';
  } | null>(null);

  const showToast = (
    message: string,
    actionLabel?: string,
    actionTarget?: 'cart' | 'wishlist'
  ) => {
    setToast({ message, actionLabel, actionTarget });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3000);
  };

  // Cart Handlers
  const handleAddToCart = (
    saree: SareeProduct,
    customOptions?: { blouseOption?: CartItem['blouseStitchingOption'] }
  ) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.saree.id === saree.id);
      if (existing) {
        return prev.map((item) =>
          item.saree.id === saree.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          saree,
          quantity: 1,
          customFallPico: true,
          blouseStitchingOption: customOptions?.blouseOption || 'Unstitched (Complimentary)'
        }
      ];
    });
    showToast(`Added “${saree.name}” to your royal shopping bag.`, 'View Cart', 'cart');
  };

  const handleUpdateQuantity = (sareeId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.saree.id === sareeId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (sareeId: string) => {
    setCartItems((prev) => prev.filter((item) => item.saree.id !== sareeId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist Handlers (requires login)
  const handleToggleWishlist = (saree: SareeProduct) => {
    const isLoggedIn = Boolean(
      localStorage.getItem('zerelia_patron_email') || localStorage.getItem('zerelia_patron_phone')
    );
    if (!isLoggedIn) {
      showToast('Please sign in to save sarees to your wishlist.');
      setCurrentPage('account');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setWishlistIds((prev) => {
      if (prev.includes(saree.id)) {
        showToast(`Removed “${saree.name}” from saved heirlooms.`);
        return prev.filter((id) => id !== saree.id);
      } else {
        showToast(`Saved “${saree.name}” to your trousseau wishlist.`, 'View Wishlist', 'wishlist');
        return [...prev, saree.id];
      }
    });
  };

  const handleRemoveFromWishlist = (saree: SareeProduct) => {
    setWishlistIds((prev) => prev.filter((id) => id !== saree.id));
  };

  // Navigation & Page Switching Handler
  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'all-products' || sectionId === 'products' || sectionId === 'shop-now' || sectionId === 'collections') {
      setSelectedCategory('All');
      setCurrentPage('products');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId === 'home' || sectionId === 'top') {
      setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId === 'admin') {
      window.history.pushState(null, '', '/admin');
      setCurrentPage('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId === 'daily-update') {
      setCurrentPage('daily-update');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId === 'categories') {
      if (currentPage !== 'home') {
        setCurrentPage('home');
        setTimeout(() => {
          const el = document.getElementById('shop-by-craft');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 180);
      } else {
        setTimeout(() => {
          const el = document.getElementById('shop-by-craft');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
      return;
    }

    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const wishlistedSarees = sarees.filter((s) => wishlistIds.includes(s.id));
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Dedicated Full-Screen Atelier Admin Management Portal (Accessed strictly via URL /admin)
  if (currentPage === 'admin') {
    return (
      <AdminPage
        sarees={sarees}
        onUpdateSarees={handleUpdateSarees}
        onNavigateHome={() => {
          window.history.pushState(null, '', '/');
          setCurrentPage('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <div id="top" className="min-h-screen bg-[#F8F5EF] text-[#0A1535] flex flex-col selection:bg-[#C9A34A]/25 selection:text-[#0A1535]">

      {/* Existing Header EXACTLY unchanged from uploaded project */}
      <Header
        onNavigate={handleNavigateSection}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setCurrentPage('products');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenProfile={() => {
          setCurrentPage('account');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'home' ? (
          <>
            {/* 1. Hero Banner – Pure Image Slider with Shop Now CTA */}
            <HeroSlider
              onShopNow={() => {
                setSelectedCategory('All');
                setCurrentPage('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 2. Shop by Category – "Find Your Perfect Style" (Arched Windows Showcase) */}
            <ArchCategorySection
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setCurrentPage('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Exclusive Today's Drop Showcase – Ultra Luxurious Royal Velvet Design */}
            <DailyDropsSection
              sarees={sarees}
              currentCurrency={currentCurrency}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={(saree) => {
                setSelectedSaree(saree);
                setCurrentPage('product-detail');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onViewDailyUpdate={() => {
                setCurrentPage('daily-update');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 3. Shop by Craft – Located directly below Daily Updates as requested */}
            <HeritageCraftSection
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setCurrentPage('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Artisan Spotlight — Handcrafted with Heritage */}
            <ArtisanSpotlightSection
              onMeetArtisans={() => {
                setSelectedCategory('All');
                setCurrentPage('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Best Sellers Section – In its original position above PreFooter */}
            <BestSellersSection
              sarees={sarees}
              currentCurrency={currentCurrency}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={(saree) => {
                setSelectedSaree(saree);
                setCurrentPage('product-detail');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onViewAll={() => {
                setSelectedCategory('All');
                setCurrentPage('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Top of Footer: Trust Guarantees & Newsletter Subscription Strip (Stay Connected) */}
            <PreFooterSection
              onSubscribe={(email) => showToast(`Subscribed “${email}” to ZERÈLIA Privileges.`)}
            />
          </>
        ) : currentPage === 'daily-update' ? (
          <>
            {/* Dedicated Daily Collection Update Page */}
            <DailyUpdatePage
              sarees={sarees.filter(s => s.isNewArrival || s.tags?.includes("Today's Drop"))}
              currentCurrency={currentCurrency}
              wishlistIds={wishlistIds}
              onNavigateHome={() => {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateAllProducts={(cat) => {
                if (cat) setSelectedCategory(cat);
                setCurrentPage('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectProduct={(saree) => {
                setSelectedSaree(saree);
                setCurrentPage('product-detail');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
            />

            {/* Top of Footer: Trust Guarantees & Newsletter Subscription Strip */}
            <PreFooterSection
              onSubscribe={(email) => showToast(`Subscribed “${email}” to ZERÈLIA Privileges.`)}
            />
          </>
        ) : currentPage === 'products' ? (
          <>
            {/* Dedicated All Products Page */}
            <AllProductsPage
              sarees={sarees.filter(s => !s.isNewArrival && !s.tags?.includes("Today's Drop"))}
              currentCurrency={currentCurrency}
              wishlistIds={wishlistIds}
              initialCategory={selectedCategory}
              onNavigateHome={() => {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onQuickView={(saree) => {
                setSelectedSaree(saree);
                setCurrentPage('product-detail');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectProduct={(saree) => {
                setSelectedSaree(saree);
                setCurrentPage('product-detail');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              onBuyNow={() => {
                setCurrentPage('checkout');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Top of Footer: Trust Guarantees & Newsletter Subscription Strip */}
            <PreFooterSection
              onSubscribe={(email) => showToast(`Subscribed “${email}” to ZERÈLIA Privileges.`)}
            />
          </>
        ) : currentPage === 'cart' ? (
          <>
            {/* Dedicated Full Cart Page */}
            <CartPage
              items={cartItems}
              currentCurrency={currentCurrency}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveFromCart}
              onClearCart={handleClearCart}
              onNavigateHome={() => {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateProducts={() => {
                setCurrentPage('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onProceedCheckout={() => {
                setCurrentPage('checkout');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            <PreFooterSection
              onSubscribe={(email) => showToast(`Subscribed “${email}” to ZERÈLIA Privileges.`)}
            />
          </>
        ) : currentPage === 'checkout' ? (
          <CheckoutPage
            items={cartItems}
            currentCurrency={currentCurrency}
            onClearCart={handleClearCart}
            onNavigateHome={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateCart={() => {
              setCurrentPage('cart');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenOrderHistory={() => {
              setCurrentPage('orders');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : currentPage === 'account' || currentPage === 'orders' ? (
          <AccountPage
            initialTab={currentPage === 'orders' ? 'orders' : 'profile'}
            wishlistCount={wishlistIds.length}
            onNavigateHome={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onOpenConcierge={() => setIsConciergeOpen(true)}
          />
        ) : (
          <>
            {/* Dedicated Product Detail Page */}
            <ProductDetailPage
              saree={selectedSaree}
              allSarees={sarees}
              currentCurrency={currentCurrency}
              wishlistIds={wishlistIds}
              onNavigateHome={() => {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateCollection={() => {
                setCurrentPage('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectProduct={(saree) => {
                setSelectedSaree(saree);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              onBuyNow={() => {
                setCurrentPage('checkout');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onBookVideoCall={() => setIsConciergeOpen(true)}
            />

            {/* Top of Footer: Trust Guarantees & Newsletter Subscription Strip */}
            <PreFooterSection
              onSubscribe={(email) => showToast(`Subscribed “${email}” to ZERÈLIA Privileges.`)}
            />
          </>
        )}
      </main>

      {/* Existing Footer EXACTLY unchanged from uploaded project */}
      <Footer
        onNavigate={handleNavigateSection}
        onOpenInfo={(type) => setInfoModalType(type)}
      />

      {/* Fully Functional Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        currentCurrency={currentCurrency}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onViewCart={() => {
          setIsCartOpen(false);
          setCurrentPage('cart');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onProceedCheckout={() => {
          setIsCartOpen(false);
          setCurrentPage('checkout');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistedSarees={wishlistedSarees}
        currentCurrency={currentCurrency}
        onAddToCart={(saree) => handleAddToCart(saree)}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onQuickView={(saree) => setQuickViewSaree(saree)}
      />

      <QuickViewModal
        saree={quickViewSaree}
        onClose={() => setQuickViewSaree(null)}
        currentCurrency={currentCurrency}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewSaree ? wishlistIds.includes(quickViewSaree.id) : false}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        sarees={sarees}
        currentCurrency={currentCurrency}
        onQuickView={(saree) => {
          setSelectedSaree(saree);
          setCurrentPage('product-detail');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onAddToCart={(saree) => handleAddToCart(saree)}
      />

      <ConciergeModal
        isOpen={isConciergeOpen}
        onClose={() => setIsConciergeOpen(false)}
      />

      <InfoModal
        type={infoModalType}
        onClose={() => setInfoModalType(null)}
      />

      {/* Floating AI Voice Stylist Call Button */}
      <button
        type="button"
        onClick={() => setIsConciergeOpen(true)}
        className="fixed bottom-20 sm:bottom-6 left-4 sm:left-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-[#0A1535] hover:bg-[#132557] text-[#C9A34A] border border-[#C9A34A]/50 shadow-2xl transition-all hover:scale-105 cursor-pointer"
        aria-label="Zerelia AI Voice Stylist"
      >
        <Phone className="w-4 h-4" />
        <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">AI Voice Stylist</span>
      </button>

      {/* Subtle Toast Feedback Notification with Contextual Action */}
      {toast && (
        <aside
          aria-label="Notifications"
          className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 bg-[#0A1535] text-[#F8F5EF] border border-[#C9A34A] px-5 py-3.5 shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300 rounded-xl"
        >
          <div className="w-5 h-5 rounded-full bg-[#C9A34A] text-[#0A1535] flex items-center justify-center shrink-0">
            <Check className="w-3 h-3 stroke-[3]" />
          </div>
          <span className="text-xs font-light tracking-wide">
            {toast.message}
          </span>
          {toast.actionLabel && (
            <button
              type="button"
              onClick={() => {
                const target = toast.actionTarget;
                setToast(null);
                if (target === 'wishlist') {
                  setIsWishlistOpen(true);
                } else {
                  setCurrentPage('cart');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="ml-2 text-xs font-bold text-[#C9A34A] hover:underline uppercase tracking-wider cursor-pointer shrink-0"
            >
              {toast.actionLabel}
            </button>
          )}
        </aside>
      )}

      {/* Floating WhatsApp Concierge Button (Positioned safely above bottom nav on mobile) */}
      <a
        href="https://wa.me/917904757469?text=Namaste%20ZERELIA,%20I%20have%20a%20query%20about%20your%20handloom%20sarees."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-18 sm:bottom-6 right-4 sm:right-6 z-40 bg-[#25D366] text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2 font-bold text-xs cursor-pointer group"
        title="Chat with ZERÈLIA Atelier"
      >
        <MessageCircle className="w-5 h-5 fill-white" />
        <span className="hidden sm:inline tracking-wide font-sans">Chat with Us</span>
      </a>

      {/* Fixed Mobile Bottom Navigation Bar (Home, Sarees, Wishlist, Bag, Account) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0A1535]/95 backdrop-blur-md border-t border-[#C9A34A]/30 py-1.5 px-3 shadow-[0_-10px_30px_rgba(2,6,35,0.45)] flex items-center justify-around select-none"
      >
        {/* 1. Home */}
        <button
          type="button"
          onClick={() => {
            setCurrentPage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-all cursor-pointer ${currentPage === 'home' ? 'text-[#C9A34A]' : 'text-[#FDFBF7]/70 hover:text-[#FDFBF7]'
            }`}
          aria-label="Home"
        >
          <Home className={`w-5 h-5 ${currentPage === 'home' ? 'stroke-[2.2]' : 'stroke-[1.5]'}`} />
          <span className="text-[9px] tracking-wider uppercase font-medium mt-1">Home</span>
        </button>

        {/* 2. Sarees / Collections */}
        <button
          type="button"
          onClick={() => {
            setSelectedCategory('All');
            setCurrentPage('products');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-all cursor-pointer ${currentPage === 'products' ? 'text-[#C9A34A]' : 'text-[#FDFBF7]/70 hover:text-[#FDFBF7]'
            }`}
          aria-label="Collections"
        >
          <Sparkles className={`w-5 h-5 ${currentPage === 'products' ? 'stroke-[2.2]' : 'stroke-[1.5]'}`} />
          <span className="text-[9px] tracking-wider uppercase font-medium mt-1">Sarees</span>
        </button>

        {/* 3. Wishlist */}
        <button
          type="button"
          onClick={() => setIsWishlistOpen(true)}
          className="relative flex flex-col items-center justify-center py-1 px-2.5 rounded-lg text-[#FDFBF7]/70 hover:text-[#FDFBF7] transition-all cursor-pointer"
          aria-label={`Wishlist (${wishlistIds.length})`}
        >
          <div className="relative">
            <Heart className="w-5 h-5 stroke-[1.5]" />
            {wishlistIds.length > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#C9A34A] text-[#0A1535] text-[9px] font-bold flex items-center justify-center leading-none">
                {wishlistIds.length}
              </span>
            )}
          </div>
          <span className="text-[9px] tracking-wider uppercase font-medium mt-1">Wishlist</span>
        </button>

        {/* 4. Cart / Bag */}
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center py-1 px-2.5 rounded-lg text-[#FDFBF7]/70 hover:text-[#FDFBF7] transition-all cursor-pointer"
          aria-label={`Cart (${cartCount})`}
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#C9A34A] text-[#0A1535] text-[9px] font-bold flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[9px] tracking-wider uppercase font-medium mt-1">Bag</span>
        </button>

        {/* 5. Account / Profile */}
        <button
          type="button"
          onClick={() => {
            setCurrentPage('account');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-all cursor-pointer ${
            currentPage === 'account' || currentPage === 'orders'
              ? 'text-[#C9A34A]'
              : 'text-[#FDFBF7]/70 hover:text-[#FDFBF7]'
          }`}
          aria-label="Account Profile"
        >
          <User className={`w-5 h-5 ${currentPage === 'account' || currentPage === 'orders' ? 'stroke-[2.2]' : 'stroke-[1.5]'}`} />
          <span className="text-[9px] tracking-wider uppercase font-medium mt-1">Account</span>
        </button>
      </nav>

    </div>
  );
}
