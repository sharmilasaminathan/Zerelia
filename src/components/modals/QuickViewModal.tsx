import React, { useState, useEffect } from 'react';
import { X, Heart, ShoppingBag, ShieldCheck, Clock, Scissors, Award, Check, Share2 } from 'lucide-react';
import { SareeProduct, CurrencyCode } from '../../types';
import { formatPrice } from '../../data/sareesData';
import { isB2G1Eligible } from '../../utils/cartPricing';

interface QuickViewModalProps {
  saree: SareeProduct | null;
  onClose: () => void;
  currentCurrency: CurrencyCode;
  onAddToCart: (saree: SareeProduct) => void;
  onToggleWishlist: (saree: SareeProduct) => void;
  isWishlisted: boolean;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  saree,
  onClose,
  currentCurrency,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  useEffect(() => {
    setSelectedImage(null);
    setAddedSuccess(false);
  }, [saree?.id]);

  if (!saree) return null;

  const activeImage = selectedImage || saree.image;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleAdd = () => {
    onAddToCart(saree);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity" />

      {/* Modal Dialog */}
      <div className="relative bg-[#FCFAF6] text-[#0A1535] rounded-sm max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#C9A34A]/40 z-10 flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-[#0A1535] text-[#F8F5ED] hover:text-[#C9A34A] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Gallery Column (Aspect 3:4) */}
        <div className="md:w-1/2 p-6 bg-[#0A1535]/5 flex flex-col items-center justify-center">
          <div className="relative w-full aspect-[3/4] rounded overflow-hidden bg-[#0A1535] shadow-md mb-4">
            <img
              src={activeImage}
              alt={saree.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-all duration-500"
            />

            {/* Silk Mark Seal Badge */}
            <div className="absolute top-3 left-3 bg-[#0A1535]/90 backdrop-blur-sm text-[#C9A34A] border border-[#C9A34A]/40 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
              {isB2G1Eligible(saree) ? 'BUY 2 GET 1 FREE' : 'Silk Mark India'}
            </div>
          </div>

          {/* Alternate View Thumbnails */}
          {saree.secondaryImage && (
            <div className="flex gap-2 w-full justify-center">
              <button
                onClick={() => setSelectedImage(saree.image)}
                className={`w-14 h-18 rounded overflow-hidden border-2 transition-all cursor-pointer ${
                  activeImage === saree.image ? 'border-[#0A1535]' : 'border-transparent opacity-60'
                }`}
              >
                <img src={saree.image} alt="Front View" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </button>
              <button
                onClick={() => setSelectedImage(saree.secondaryImage!)}
                className={`w-14 h-18 rounded overflow-hidden border-2 transition-all cursor-pointer ${
                  activeImage === saree.secondaryImage ? 'border-[#0A1535]' : 'border-transparent opacity-60'
                }`}
              >
                <img src={saree.secondaryImage} alt="Artisan/Pallu View" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Contiguous Saree Details & Specifications */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
          <div>
            {/* Origin & Category */}
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-[#C9A34A] mb-2">
              <span>{saree.origin}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="text-slate-500 hover:text-[#0A1535] flex items-center gap-1 text-[11px] font-normal cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copiedLink ? 'Copied!' : 'Share'}</span>
                </button>
              </div>
            </div>

            <h2 className="text-2xl font-serif text-[#0A1535] font-bold mb-2 leading-tight">
              {saree.name}
            </h2>

            {/* Price Row */}
            <div className="flex items-baseline gap-3 pb-4 mb-4 border-b border-[#C9A34A]/20">
              <span className="text-2xl font-bold font-mono text-[#0A1535] tabular-nums">
                {formatPrice(saree.priceINR, currentCurrency)}
              </span>
              {saree.originalPriceINR && (
                <span className="text-sm text-[#0A1535]/50 line-through font-mono tabular-nums">
                  {formatPrice(saree.originalPriceINR, currentCurrency)}
                </span>
              )}
              <span className="text-xs text-emerald-800 font-medium">Taxes Included</span>
            </div>

            {/* Weave Narrative */}
            <p className="text-xs text-[#0A1535]/80 leading-relaxed font-light mb-5">
              {saree.description}
            </p>

            {/* Technical Specifications Grid */}
            <div className="bg-[#F8F5ED] p-4 rounded border border-[#C9A34A]/30 text-xs space-y-2 mb-5">
              <div className="flex justify-between">
                <span className="text-[#0A1535]/60 font-medium">Silk Core:</span>
                <span className="font-semibold text-right">{saree.fabric}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#0A1535]/60 font-medium">Zari Formulation:</span>
                <span className="font-semibold text-right">{saree.zariType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#0A1535]/60 font-medium">Handloom Duration:</span>
                <span className="font-semibold text-right">{saree.weaveTimeHours} Hours on Pit Loom</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#0A1535]/60 font-medium">Saree Length:</span>
                <span className="font-semibold text-right">{saree.length}</span>
              </div>
            </div>

            {/* Pure Saree Authenticity Assurance */}
            <div className="mb-6 p-3 bg-white border border-[#C9A34A]/30 rounded text-xs text-emerald-800 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Pure Handloom Silk Saree · Silk Mark Certified</span>
            </div>
          </div>

          {/* Action Suite */}
          <div className="pt-4 border-t border-[#C9A34A]/20 flex items-center gap-3">
            <button
              onClick={handleAdd}
              className={`flex-1 py-3 px-4 font-bold text-xs tracking-widest uppercase rounded shadow transition-all flex items-center justify-center gap-2 cursor-pointer ${
                addedSuccess
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{addedSuccess ? 'Added to Bag ✓' : 'Add to Shopping Bag'}</span>
            </button>

            <button
              onClick={() => onToggleWishlist(saree)}
              className="p-3 bg-white border border-[#C9A34A]/40 hover:border-[#C9A34A] rounded text-[#0A1535] transition-colors cursor-pointer"
              title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-label="Wishlist toggle"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#C9A34A] text-[#C9A34A]' : ''}`} />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
