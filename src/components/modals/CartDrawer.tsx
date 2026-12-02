import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CartItem, CurrencyCode } from '../../types';
import { formatPrice } from '../../data/sareesData';
import { calculateCartPricing, isB2G1Eligible } from '../../utils/cartPricing';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currentCurrency: CurrencyCode;
  onUpdateQuantity: (sareeId: string, delta: number) => void;
  onRemoveItem: (sareeId: string) => void;
  onClearCart: () => void;
  onViewCart: () => void;
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  currentCurrency,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onViewCart,
  onProceedCheckout
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  // Checkout form fields
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');

  if (!isOpen) return null;

  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
  const {
    subtotalINR,
    b2g1DiscountINR,
    freeCount,
    eligibleQty,
    neededForNextFree,
    finalTotalINR,
  } = calculateCartPricing(items);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderConfirmed(true);
  };

  const handleFinish = () => {
    setOrderConfirmed(false);
    setIsCheckingOut(false);
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-[#0A1535]/60 backdrop-blur-xs transition-opacity" 
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10 w-full sm:w-auto">
        <aside 
          aria-label="Shopping Cart Drawer" 
          className="w-full sm:w-[420px] max-w-full bg-[#FDFBF7] text-[#0A1535] shadow-2xl flex flex-col justify-between border-l border-[#C9A34A]/30 animate-in slide-in-from-right duration-300 h-full max-h-screen"
        >
          {/* 1. Sleek Royal Header */}
          <div className="p-4 sm:p-5 bg-[#0A1535] text-white flex items-center justify-between border-b border-[#C9A34A]/30">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#C9A34A]" />
              <h2 className="text-sm sm:text-base font-serif font-bold uppercase tracking-wider text-white">
                Your Shopping Bag
              </h2>
              <span className="text-xs bg-[#C9A34A] text-[#0A1535] font-bold px-2 py-0.5 rounded-full">
                {totalQuantity}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-white/70 hover:text-[#C9A34A] transition-colors rounded-lg hover:bg-white/10 cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {orderConfirmed ? (
            /* Order Confirmed Screen */
            <div className="p-8 flex-1 flex flex-col items-center justify-center text-center bg-[#FDFBF7]">
              <div className="w-16 h-16 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 rounded-full flex items-center justify-center mb-4 shadow-sm">
                <CheckCircle2 className="w-9 h-9 text-[#C9A34A]" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#0A1535] mb-2">
                Royal Order Placed
              </h3>
              <p className="text-xs text-[#0A1535]/65 mb-5 font-light">
                Order ID: <span className="font-mono font-bold text-[#0A1535]">#VRN-{Math.floor(100000 + Math.random() * 900000)}</span>
              </p>
              <div className="p-4 bg-white border border-[#0A1535]/12 rounded-xl text-xs text-left w-full space-y-2 mb-6 shadow-xs">
                <p><strong>Patron:</strong> {customerName || 'Valued Patron'}</p>
                <p><strong>Contact:</strong> {customerPhone || '+91 98765 43210'}</p>
                <p><strong>Shipping to:</strong> {shippingAddress || 'Royal Suite, Residence'}</p>
                <p><strong>Payment:</strong> {paymentMethod.toUpperCase()}</p>
                <p><strong>Total Amount:</strong> <span className="font-bold text-[#0A1535]">{formatPrice(finalTotalINR, currentCurrency)}</span></p>
              </div>
              <p className="text-xs text-[#0A1535]/80 font-medium mb-6">
                Your heirloom saree is being inspected and packed in our signature cedar box with cotton muslin wrapping.
              </p>
              <button
                onClick={handleFinish}
                className="w-full py-3.5 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 font-bold text-xs tracking-widest uppercase rounded-xl shadow-xs hover:bg-[#0E1E4A] transition-colors cursor-pointer"
              >
                Return to Boutique
              </button>
            </div>
          ) : isCheckingOut ? (
            /* Checkout Form Screen */
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-[#FDFBF7]">
              <div className="flex items-center justify-between pb-3 border-b border-[#0A1535]/10 mb-4">
                <h3 className="text-base font-serif font-bold text-[#0A1535]">
                  Insured Delivery Details
                </h3>
                <button
                  onClick={() => setIsCheckingOut(false)}
                  className="text-xs font-semibold text-[#C9A34A] hover:underline cursor-pointer"
                >
                  ← Back to Bag
                </button>
              </div>

              <form onSubmit={handlePlaceOrder} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Maharani Gayatri Devi"
                    className="w-full bg-white border border-[#0A1535]/20 rounded-xl p-2.5 text-xs text-[#0A1535] focus:border-[#C9A34A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-white border border-[#0A1535]/20 rounded-xl p-2.5 text-xs text-[#0A1535] focus:border-[#C9A34A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                    Shipping Address *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Villa / Suite, Street, City, State, Pincode"
                    className="w-full bg-white border border-[#0A1535]/20 rounded-xl p-2.5 text-xs text-[#0A1535] focus:border-[#C9A34A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-2">
                    Payment Preference
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-2.5 rounded-xl border text-center text-xs font-semibold cursor-pointer transition-all ${
                        paymentMethod === 'upi'
                          ? 'border-[#0A1535] bg-[#0A1535] text-[#C9A34A]'
                          : 'border-[#0A1535]/15 bg-white text-[#0A1535]'
                      }`}
                    >
                      Instant UPI
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-2.5 rounded-xl border text-center text-xs font-semibold cursor-pointer transition-all ${
                        paymentMethod === 'card'
                          ? 'border-[#0A1535] bg-[#0A1535] text-[#C9A34A]'
                          : 'border-[#0A1535]/15 bg-white text-[#0A1535]'
                      }`}
                    >
                      Cards
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-2.5 rounded-xl border text-center text-xs font-semibold cursor-pointer transition-all ${
                        paymentMethod === 'cod'
                          ? 'border-[#0A1535] bg-[#0A1535] text-[#C9A34A]'
                          : 'border-[#0A1535]/15 bg-white text-[#0A1535]'
                      }`}
                    >
                      COD
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-white border border-[#0A1535]/10 rounded-xl text-xs text-[#0A1535]/80 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C9A34A] shrink-0" />
                  <span>Insured complimentary transit with Silk Mark certificate.</span>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 hover:bg-[#0E1E4A] font-bold text-xs tracking-widest uppercase rounded-xl shadow-xs cursor-pointer transition-colors"
                  >
                    Confirm &amp; Place Order ({formatPrice(finalTotalINR, currentCurrency)})
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Neat, Minimalist Cart Items View (Clutter Free) */
            <>
              {/* Subtle Luxury Delivery Privilege Note */}
              <div className="px-4 py-2.5 bg-[#0A1535]/5 border-b border-[#0A1535]/8 flex items-center justify-between text-xs">
                <span className="text-[11px] text-[#0A1535]/75 font-medium flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C9A34A]" />
                  Complimentary Insured Air Shipping
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A34A]">
                  FREE
                </span>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {eligibleQty > 0 && (
                  <div
                    className={`p-3 rounded-xl border text-xs ${
                      freeCount > 0
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-[#0A1535]/5 border-[#C9A34A]/40 text-[#0A1535]'
                    }`}
                  >
                    {freeCount > 0 ? (
                      <p className="font-semibold leading-snug">
                        ✦ Buy 2 Get 1 Free Applied! You got <strong>{freeCount} Silk Cotton {freeCount === 1 ? 'saree' : 'sarees'} FREE</strong> (−{formatPrice(b2g1DiscountINR, currentCurrency)}).
                        {neededForNextFree > 0 && (
                          <span className="block text-[11px] font-normal mt-0.5 text-emerald-800">
                            Add {neededForNextFree} more Silk Cotton saree to unlock another FREE saree!
                          </span>
                        )}
                      </p>
                    ) : (
                      <p className="font-semibold leading-snug">
                        ✦ Silk Cotton Offer: Add <strong>{neededForNextFree} more Silk Cotton {neededForNextFree === 1 ? 'saree' : 'sarees'}</strong> to get <strong>1 FREE</strong> (3 for ₹1,200)!
                      </p>
                    )}
                  </div>
                )}

                {items.length === 0 ? (
                  <div className="text-center py-20">
                    <ShoppingBag className="w-12 h-12 text-[#C9A34A]/40 mx-auto mb-3" />
                    <p className="text-sm font-serif font-bold text-[#0A1535]">Your shopping bag is empty.</p>
                    <p className="text-xs text-[#0A1535]/60 mt-1">Explore our heirloom collections to begin.</p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.saree.id}
                      className="p-3.5 bg-white rounded-xl border border-[#0A1535]/10 flex gap-3.5 shadow-2xs hover:border-[#C9A34A]/50 transition-colors"
                    >
                      <img
                        src={item.saree.image}
                        alt={item.saree.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-24 object-cover rounded-lg bg-[#0A1535] shrink-0"
                      />

                      <div className="flex-1 flex flex-col justify-between py-0.5">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-xs sm:text-[13px] font-serif font-bold text-[#0A1535] leading-snug line-clamp-1">
                              {item.saree.name}
                            </h3>
                            <button
                              onClick={() => onRemoveItem(item.saree.id)}
                              className="text-[#0A1535]/40 hover:text-[#C9A34A] transition-colors p-1 cursor-pointer"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          
                          <span className="text-[9.5px] text-[#C9A34A] font-semibold block uppercase tracking-wider mt-0.5">
                            {item.saree.category}
                          </span>

                          <div className="flex flex-wrap gap-1 mt-1">
                            {isB2G1Eligible(item.saree) && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#0A1535] text-[#E2C98A] font-bold border border-[#C9A34A]/40">
                                ★ BUY 2 GET 1 FREE
                              </span>
                            )}
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#0A1535]/5 text-[#0A1535]/70 font-medium border border-[#0A1535]/10">
                              ✦ Fall &amp; Pico Included
                            </span>
                            {item.blouseStitchingOption && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#C9A34A]/10 text-[#0A1535] font-semibold border border-[#C9A34A]/25">
                                ✦ {item.blouseStitchingOption}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <span className="text-sm font-bold text-[#0A1535] tracking-tight">
                            {formatPrice(item.saree.priceINR, currentCurrency)}
                          </span>

                          {/* Minimalist Rounded Stepper */}
                          <div className="flex items-center border border-[#0A1535]/15 rounded-lg bg-[#FDFBF7]">
                            <button
                              onClick={() => onUpdateQuantity(item.saree.id, -1)}
                              className="px-2 py-1 hover:bg-[#0A1535]/5 text-[#0A1535] transition-colors cursor-pointer"
                              title="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-[#0A1535] min-w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.saree.id, 1)}
                              className="px-2 py-1 hover:bg-[#0A1535]/5 text-[#0A1535] transition-colors cursor-pointer"
                              title="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Bottom Total & Checkout (Neat & Clean) */}
              {items.length > 0 && (
                <div className="p-4 sm:p-5 bg-white border-t border-[#0A1535]/10 space-y-3 shadow-lg pb-8 sm:pb-5">
                  <div className="space-y-1.5 text-xs text-[#0A1535]/70">
                    <div className="flex justify-between">
                      <span>Bag Subtotal</span>
                      <span className="font-semibold text-[#0A1535]">{formatPrice(subtotalINR, currentCurrency)}</span>
                    </div>

                    {b2g1DiscountINR > 0 && (
                      <div className="flex justify-between text-emerald-700 font-semibold">
                        <span>Buy 2 Get 1 Free ({freeCount} Free)</span>
                        <span>−{formatPrice(b2g1DiscountINR, currentCurrency)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Insured Shipping</span>
                      <span className="font-semibold text-[#C9A34A] uppercase tracking-wider">FREE</span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-[#0A1535]/8 flex justify-between items-baseline">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0A1535]">
                      Total
                    </span>
                    <span className="text-xl font-bold text-[#0A1535] tracking-tight">
                      {formatPrice(finalTotalINR, currentCurrency)}
                    </span>
                  </div>

                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={onProceedCheckout}
                      className="w-full py-3.5 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 hover:bg-[#0E1E4A] font-bold text-xs tracking-widest uppercase rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Proceed to Secure Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={onViewCart}
                      className="w-full py-2.5 bg-white text-[#0A1535] border border-[#0A1535]/20 hover:border-[#C9A34A] hover:text-[#C9A34A] font-bold text-xs tracking-widest uppercase rounded-xl shadow-2xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>View Cart</span>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

        </aside>
      </div>
    </div>
  );
};
