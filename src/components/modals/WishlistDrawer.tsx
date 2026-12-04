import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../../types';
import { formatPrice } from '../../data/sareesData';
import { isB2G1Eligible } from '../../utils/cartPricing';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistedSarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  onAddToCart: (saree: SareeProduct) => void;
  onRemoveFromWishlist: (saree: SareeProduct) => void;
  onQuickView: (saree: SareeProduct) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistedSarees,
  currentCurrency,
  onAddToCart,
  onRemoveFromWishlist,
  onQuickView
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] overflow-hidden">
      <div onClick={onClose} className="absolute inset-0 bg-[#0A1535]/60 backdrop-blur-xs transition-opacity" />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10 w-full sm:w-auto">
        <aside aria-label="Saved Heirlooms Wishlist" className="w-full sm:w-[420px] max-w-full bg-[#F8F5ED] text-[#0A1535] shadow-2xl flex flex-col justify-between border-l border-[#C9A34A]/40 animate-in slide-in-from-right duration-300 h-full max-h-screen">
          
          {/* Header */}
          <div className="p-5 bg-[#0A1535] text-[#F8F5ED] flex items-center justify-between border-b border-[#C9A34A]/30">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#C9A34A] fill-[#C9A34A]" />
              <h2 className="text-base font-serif font-bold uppercase tracking-wider text-[#F8F5ED]">
                Saved Heirlooms
              </h2>
              <span className="text-xs bg-[#C9A34A] text-[#0A1535] font-bold px-2 py-0.5 rounded-full tabular-nums">
                {wishlistedSarees.length}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-[#F8F5ED]/70 hover:text-[#C9A34A] transition-colors rounded hover:bg-white/5 cursor-pointer"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {wishlistedSarees.length === 0 ? (
              <div className="text-center py-20">
                <Heart className="w-12 h-12 text-[#C9A34A]/40 mx-auto mb-3" />
                <p className="text-sm font-serif text-[#0A1535]">No saved sarees yet.</p>
                <p className="text-xs text-[#0A1535]/60 mt-1 max-w-xs mx-auto">
                  Click the heart icon on any saree to save it for your bridal trousseau or festive moments.
                </p>
              </div>
            ) : (
              wishlistedSarees.map((saree) => (
                <div
                  key={saree.id}
                  className="p-3 bg-white rounded border border-[#C9A34A]/30 flex gap-3 shadow-sm hover:border-[#C9A34A] transition-all"
                >
                  <img
                    src={saree.image}
                    alt={saree.name}
                    referrerPolicy="no-referrer"
                    onClick={() => {
                      onQuickView(saree);
                      onClose();
                    }}
                    className="w-20 h-24 object-cover rounded bg-[#0A1535] shrink-0 cursor-pointer"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 
                          onClick={() => {
                            onQuickView(saree);
                            onClose();
                          }}
                          className="text-xs font-serif font-bold text-[#0A1535] line-clamp-1 hover:text-[#C9A34A] cursor-pointer"
                        >
                          {saree.name}
                        </h3>
                        <button
                          onClick={() => onRemoveFromWishlist(saree)}
                          className="text-slate-400 hover:text-[#C9A34A] transition-colors p-1"
                          title="Remove from wishlist"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-[10px] text-[#C9A34A] block uppercase tracking-wider">
                        {saree.category}
                      </span>
                      {isB2G1Eligible(saree) && (
                        <span className="inline-block mt-1 text-[9px] px-1.5 py-0.5 rounded bg-[#0A1535] text-[#E2C98A] font-bold uppercase tracking-wider">
                          BUY 2 GET 1 FREE
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-xs font-bold font-mono text-[#0A1535] tabular-nums">
                        {formatPrice(saree.priceINR, currentCurrency)}
                      </span>

                      <button
                        onClick={() => {
                          onAddToCart(saree);
                          onRemoveFromWishlist(saree);
                        }}
                        className="px-3 py-1.5 bg-[#0A1535] hover:bg-[#0E1E4A] text-[#C9A34A] text-[11px] font-semibold uppercase tracking-wider rounded transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlistedSarees.length > 0 && (
            <div className="p-4 pb-7 sm:pb-4 bg-white border-t border-[#C9A34A]/20">
              <button
                onClick={() => {
                  wishlistedSarees.forEach((s) => {
                    onAddToCart(s);
                    onRemoveFromWishlist(s);
                  });
                  onClose();
                }}
                className="w-full py-3 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] font-bold text-xs tracking-widest uppercase rounded shadow transition-colors cursor-pointer"
              >
                Move All Heirlooms to Bag
              </button>
            </div>
          )}

        </aside>
      </div>
    </div>
  );
};
