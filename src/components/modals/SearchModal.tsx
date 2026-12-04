import React, { useState, useMemo } from 'react';
import { X, Search, Sparkles } from 'lucide-react';
import { SareeProduct, CurrencyCode, Occasion } from '../../types';
import { formatPrice } from '../../data/sareesData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  sarees: SareeProduct[];
  currentCurrency: CurrencyCode;
  onQuickView: (saree: SareeProduct) => void;
  onAddToCart: (saree: SareeProduct) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  sarees,
  currentCurrency,
  onQuickView,
  onAddToCart
}) => {
  const [query, setQuery] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(80000);

  const occasions: string[] = ['All', 'Bridal', 'Festive', 'Reception', 'Cocktail'];

  const filtered = useMemo(() => {
    return sarees.filter((saree) => {
      const matchesQuery =
        !query.trim() ||
        saree.name.toLowerCase().includes(query.toLowerCase()) ||
        saree.category.toLowerCase().includes(query.toLowerCase()) ||
        saree.origin.toLowerCase().includes(query.toLowerCase()) ||
        saree.fabric.toLowerCase().includes(query.toLowerCase()) ||
        saree.color.toLowerCase().includes(query.toLowerCase());

      const matchesOccasion =
        selectedOccasion === 'All' ||
        saree.occasions.includes(selectedOccasion as Occasion);

      const matchesPrice = saree.priceINR <= maxPrice;

      return matchesQuery && matchesOccasion && matchesPrice;
    });
  }, [sarees, query, selectedOccasion, maxPrice]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center pt-16 sm:pt-20 px-4">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity" />

      {/* Search Container */}
      <div className="relative bg-[#FCFAF6] text-[#0A1535] rounded-sm max-w-3xl w-full max-h-[85vh] overflow-hidden shadow-2xl border border-[#C9A34A]/40 z-10 flex flex-col">
        
        {/* Search Header Bar */}
        <div className="p-5 bg-[#0A1535] text-[#F8F5ED] border-b border-[#C9A34A]/30 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#C9A34A] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by weave, fabric (Katan, Organza), color, or city (Varanasi)..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#F8F5ED] placeholder-[#F8F5ED]/50 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-[#C9A34A] hover:underline"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 text-[#F8F5ED]/70 hover:text-[#C9A34A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="p-4 bg-[#F8F5ED] border-b border-[#C9A34A]/20 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-[#0A1535]/60 font-semibold uppercase text-[10px] tracking-wider">
              Occasion:
            </span>
            {occasions.map((occ) => (
              <button
                key={occ}
                onClick={() => setSelectedOccasion(occ)}
                className={`px-3 py-1 rounded-sm uppercase tracking-wider text-[11px] font-semibold transition-all cursor-pointer ${
                  selectedOccasion === occ
                    ? 'bg-[#0A1535] text-[#C9A34A]'
                    : 'bg-white text-[#0A1535]/70 border border-slate-200 hover:border-[#C9A34A]'
                }`}
              >
                {occ}
              </button>
            ))}
          </div>

          <div className="text-[11px] text-[#0A1535]/70 font-mono">
            {filtered.length} Sarees found
          </div>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <Sparkles className="w-10 h-10 text-[#C9A34A]/40 mx-auto mb-2" />
              <p className="text-sm font-serif text-[#0A1535]">No matching handlooms found.</p>
              <p className="text-xs text-[#0A1535]/60 mt-1">Try searching for "Banarasi", "Kanjeevaram", or "Gold".</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.map((saree) => (
                <div
                  key={saree.id}
                  className="p-3 bg-white border border-[#C9A34A]/30 rounded-sm flex gap-3 hover:border-[#0A1535] transition-all group"
                >
                  <img
                    src={saree.image}
                    alt={saree.name}
                    referrerPolicy="no-referrer"
                    onClick={() => {
                      onQuickView(saree);
                      onClose();
                    }}
                    className="w-18 h-24 object-cover rounded bg-[#0A1535] shrink-0 cursor-pointer group-hover:scale-102 transition-transform"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-semibold uppercase text-[#C9A34A] tracking-wider block">
                        {saree.category} · {saree.origin.split(',')[0]}
                      </span>
                      <h4
                        onClick={() => {
                          onQuickView(saree);
                          onClose();
                        }}
                        className="text-xs font-serif font-bold text-[#0A1535] hover:text-[#C9A34A] transition-colors line-clamp-1 cursor-pointer"
                      >
                        {saree.name}
                      </h4>
                      <p className="text-[11px] text-[#0A1535]/70 line-clamp-1 font-light">
                        {saree.fabric}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-xs font-bold font-mono text-[#0A1535] tabular-nums">
                        {formatPrice(saree.priceINR, currentCurrency)}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            onQuickView(saree);
                            onClose();
                          }}
                          className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-[#0A1535] text-[10px] uppercase font-bold rounded cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          onClick={() => {
                            onAddToCart(saree);
                            onClose();
                          }}
                          className="px-2.5 py-1 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] text-[10px] uppercase font-bold rounded cursor-pointer"
                        >
                          + Bag
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
