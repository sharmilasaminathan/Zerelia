import React, { useState } from 'react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';
import { CartItem, CurrencyCode } from '../types';
import { formatPrice } from '../data/sareesData';
import { calculateCartPricing, isB2G1Eligible } from '../utils/cartPricing';

interface CartPageProps {
  items: CartItem[];
  currentCurrency: CurrencyCode;
  onUpdateQuantity: (sareeId: string, delta: number) => void;
  onRemoveItem: (sareeId: string) => void;
  onClearCart: () => void;
  onNavigateHome: () => void;
  onNavigateProducts: () => void;
  onProceedCheckout: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  items,
  currentCurrency,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigateHome,
  onNavigateProducts,
  onProceedCheckout,
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  // Checkout form fields
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');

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
    onNavigateHome();
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#0A1535] pt-16 sm:pt-24 pb-28 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#0A1535]/60 mb-3 sm:mb-6">
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-[#C9A34A] transition-colors cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-[#0A1535] font-bold">Shopping Bag</span>
        </nav>

        {/* Page Title */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 sm:pb-6 border-b border-[#0A1535]/10 mb-5 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#0A1535] tracking-tight">
              Your Shopping Bag
            </h1>
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#C9A34A] font-semibold mt-1">
              {totalQuantity} {totalQuantity === 1 ? 'Heirloom Piece' : 'Heirloom Pieces'} Selected
            </p>
          </div>

          {items.length > 0 && !orderConfirmed && (
            <button
              type="button"
              onClick={onNavigateProducts}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0A1535] hover:text-[#C9A34A] transition-colors cursor-pointer mt-1 sm:mt-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Continue Shopping</span>
            </button>
          )}
        </div>

        {orderConfirmed ? (
          /* Order Confirmation Screen */
          <div className="max-w-xl mx-auto bg-white rounded-2xl border border-[#0A1535]/10 p-8 sm:p-10 text-center shadow-sm">
            <div className="w-16 h-16 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
              <CheckCircle2 className="w-9 h-9 text-[#C9A34A]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0A1535] mb-2">
              Royal Order Placed
            </h2>
            <p className="text-xs text-[#0A1535]/65 mb-6 font-light">
              Order ID: <span className="font-mono font-bold text-[#0A1535]">#VRN-{Math.floor(100000 + Math.random() * 900000)}</span>
            </p>
            <div className="p-5 bg-[#FDFBF7] border border-[#0A1535]/10 rounded-xl text-xs text-left space-y-2.5 mb-6">
              <p><strong>Patron:</strong> {customerName || 'Valued Patron'}</p>
              <p><strong>Contact:</strong> {customerPhone || '+91 98765 43210'}</p>
              <p><strong>Shipping to:</strong> {shippingAddress || 'Royal Suite, Residence'}</p>
              <p><strong>Payment Mode:</strong> {paymentMethod.toUpperCase()}</p>
              <p><strong>Total Amount:</strong> <span className="font-bold text-[#0A1535]">{formatPrice(finalTotalINR, currentCurrency)}</span></p>
            </div>
            <p className="text-xs text-[#0A1535]/80 font-medium mb-6">
              Your heirloom saree is being inspected by master weavers and prepared with cedar keepsake box wrapping.
            </p>
            <button
              type="button"
              onClick={handleFinish}
              className="w-full py-4 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 hover:bg-[#0E1E4A] font-bold text-xs tracking-widest uppercase rounded-xl transition-all shadow-xs cursor-pointer"
            >
              Return to Boutique
            </button>
          </div>
        ) : items.length === 0 ? (
          /* Empty Bag State */
          <div className="bg-white rounded-2xl border border-[#0A1535]/10 p-12 sm:p-16 text-center max-w-lg mx-auto shadow-xs">
            <ShoppingBag className="w-16 h-16 text-[#C9A34A]/40 mx-auto mb-4" />
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0A1535] mb-2">
              Your shopping bag is empty
            </h2>
            <p className="text-xs sm:text-sm text-[#0A1535]/60 mb-6 font-light">
              Discover our master-crafted pure silk heirlooms and add your chosen treasures.
            </p>
            <button
              type="button"
              onClick={onNavigateProducts}
              className="px-8 py-3.5 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 hover:bg-[#0E1E4A] font-bold text-xs tracking-widest uppercase rounded-xl transition-all shadow-xs cursor-pointer inline-flex items-center gap-2"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : isCheckingOut ? (
          /* Checkout Details Screen */
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#0A1535]/10 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-[#0A1535]/10 mb-6">
              <h2 className="text-xl font-serif font-bold text-[#0A1535]">
                Insured Delivery &amp; Patron Details
              </h2>
              <button
                type="button"
                onClick={() => setIsCheckingOut(false)}
                className="text-xs font-semibold text-[#C9A34A] hover:underline cursor-pointer"
              >
                ← Back to Items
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
                  className="w-full bg-[#FDFBF7] border border-[#0A1535]/20 rounded-xl p-3 text-xs text-[#0A1535] focus:border-[#C9A34A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  Phone / WhatsApp (For Delivery Updates) *
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#FDFBF7] border border-[#0A1535]/20 rounded-xl p-3 text-xs text-[#0A1535] focus:border-[#C9A34A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  Complete Delivery Address *
                </label>
                <textarea
                  required
                  rows={3}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Villa / Suite, Street, Landmark, City, State, Pincode"
                  className="w-full bg-[#FDFBF7] border border-[#0A1535]/20 rounded-xl p-3 text-xs text-[#0A1535] focus:border-[#C9A34A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-2">
                  Payment Mode
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`py-3 px-2 rounded-xl border text-center text-xs font-semibold cursor-pointer transition-all ${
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
                    className={`py-3 px-2 rounded-xl border text-center text-xs font-semibold cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-[#0A1535] bg-[#0A1535] text-[#C9A34A]'
                        : 'border-[#0A1535]/15 bg-white text-[#0A1535]'
                    }`}
                  >
                    Credit / Debit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`py-3 px-2 rounded-xl border text-center text-xs font-semibold cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-[#0A1535] bg-[#0A1535] text-[#C9A34A]'
                        : 'border-[#0A1535]/15 bg-white text-[#0A1535]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>

              <div className="p-3.5 bg-[#FDFBF7] border border-[#0A1535]/10 rounded-xl text-xs text-[#0A1535]/80 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#C9A34A] shrink-0" />
                <span>Complimentary transit insurance and Silk Mark verification certificate included.</span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 hover:bg-[#0E1E4A] font-bold text-xs tracking-widest uppercase rounded-xl shadow-xs cursor-pointer transition-all flex items-center justify-center gap-2"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Confirm &amp; Place Order ({formatPrice(finalTotalINR, currentCurrency)})</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Full 2-Column Cart Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Cart Items (8 Cols) */}
            <div className="lg:col-span-8 space-y-3 sm:space-y-4">
              {eligibleQty > 0 && (
                <div
                  className={`p-3.5 sm:p-4 rounded-2xl border text-xs sm:text-sm ${
                    freeCount > 0
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-[#0A1535]/5 border-[#C9A34A]/45 text-[#0A1535]'
                  }`}
                >
                  {freeCount > 0 ? (
                    <p className="font-semibold leading-snug">
                      ✦ Buy 2 Get 1 Free Offer Applied! You unlocked <strong>{freeCount} Silk Cotton {freeCount === 1 ? 'saree' : 'sarees'} FREE</strong> (−{formatPrice(b2g1DiscountINR, currentCurrency)}).
                      {neededForNextFree > 0 && (
                        <span className="block text-xs font-normal mt-0.5 text-emerald-800">
                          Add {neededForNextFree} more Silk Cotton saree to get another saree FREE!
                        </span>
                      )}
                    </p>
                  ) : (
                    <p className="font-semibold leading-snug">
                      ✦ Silk Cotton Offer: Add <strong>{neededForNextFree} more Silk Cotton {neededForNextFree === 1 ? 'saree' : 'sarees'}</strong> to get <strong>1 FREE</strong> (3 sarees for ₹1,200)!
                    </p>
                  )}
                </div>
              )}

              {items.map((item) => (
                <article
                  key={item.saree.id}
                  className="bg-white rounded-2xl border border-[#0A1535]/10 p-3 sm:p-5 shadow-2xs flex flex-row gap-3 sm:gap-5 items-center"
                >
                  <img
                    src={item.saree.image}
                    alt={item.saree.name}
                    className="w-20 h-24 sm:w-28 sm:h-36 object-cover rounded-xl bg-[#0A1535] shrink-0"
                  />

                  <div className="flex-1 flex flex-col justify-between self-stretch py-0.5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C9A34A] font-semibold mb-0.5 sm:mb-1">
                            {item.saree.category}
                          </p>
                          <h2 className="text-sm sm:text-lg font-serif font-bold text-[#0A1535] leading-snug line-clamp-1 sm:line-clamp-2">
                            {item.saree.name}
                          </h2>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.saree.id)}
                          className="text-[#0A1535]/40 hover:text-[#C9A34A] transition-colors p-1 cursor-pointer shrink-0"
                          title="Remove saree"
                          aria-label={`Remove ${item.saree.name} from bag`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-[11px] sm:text-xs text-[#0A1535]/60 mt-0.5 font-light line-clamp-1">
                        {item.saree.fabric} · Certified Handloom
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {isB2G1Eligible(item.saree) && (
                          <span className="text-[9.5px] px-2 py-0.5 rounded bg-[#0A1535] text-[#E2C98A] font-bold border border-[#C9A34A]/40">
                            ★ BUY 2 GET 1 FREE
                          </span>
                        )}
                        <span className="text-[9.5px] px-2 py-0.5 rounded bg-[#0A1535]/5 text-[#0A1535]/70 font-medium border border-[#0A1535]/10">
                          ✦ Complimentary Fall &amp; Pico
                        </span>
                        {item.blouseStitchingOption && (
                          <span className="text-[9.5px] px-2 py-0.5 rounded bg-[#C9A34A]/10 text-[#0A1535] font-semibold border border-[#C9A34A]/25">
                            ✦ {item.blouseStitchingOption}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 sm:pt-4 mt-2 sm:mt-4 border-t border-[#0A1535]/8">
                      <div>
                        <span className="text-[10px] text-[#0A1535]/50 block uppercase tracking-wider hidden sm:block">Unit Price</span>
                        <span className="text-sm sm:text-base font-bold text-[#0A1535] tracking-tight">
                          {formatPrice(item.saree.priceINR, currentCurrency)}
                        </span>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-[#0A1535]/15 rounded-lg sm:rounded-xl bg-[#FDFBF7] px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.saree.id, -1)}
                          className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-[#0A1535]/5 text-[#0A1535] transition-colors rounded-lg cursor-pointer"
                          title="Decrease quantity"
                        >
                          <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </button>
                        <span className="w-6 sm:w-8 text-center text-xs font-bold text-[#0A1535]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.saree.id, 1)}
                          className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-[#0A1535]/5 text-[#0A1535] transition-colors rounded-lg cursor-pointer"
                          title="Increase quantity"
                        >
                          <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={onNavigateProducts}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A1535] hover:text-[#C9A34A] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Explore More Sarees</span>
                </button>

                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs text-[#0A1535]/50 hover:text-[#C9A34A] underline transition-colors cursor-pointer"
                >
                  Clear Bag
                </button>
              </div>
            </div>

            {/* Right Column: Order Summary (5 Cols) */}
            <div className="lg:col-span-4 sticky top-28">
              <div className="bg-white rounded-2xl border border-[#0A1535]/10 p-6 shadow-sm space-y-4">
                <h3 className="text-base font-serif font-bold text-[#0A1535] pb-3 border-b border-[#0A1535]/10">
                  Order Summary
                </h3>

                <div className="space-y-2.5 text-xs text-[#0A1535]/70">
                  <div className="flex justify-between">
                    <span>Bag Subtotal ({totalQuantity} items)</span>
                    <span className="font-semibold text-[#0A1535]">{formatPrice(subtotalINR, currentCurrency)}</span>
                  </div>

                  {b2g1DiscountINR > 0 && (
                    <div className="flex justify-between items-center text-emerald-700 font-semibold">
                      <span>Buy 2 Get 1 Free ({freeCount} Free)</span>
                      <span>−{formatPrice(b2g1DiscountINR, currentCurrency)}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C9A34A]" />
                      <span>Complimentary Insured Shipping</span>
                    </span>
                    <span className="font-bold text-[#C9A34A] uppercase tracking-wider">FREE</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#0A1535]/10 flex justify-between items-baseline">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0A1535] block">
                      Total Amount
                    </span>
                    <span className="text-[10px] text-[#0A1535]/50 font-light">Taxes Included</span>
                  </div>
                  <span className="text-2xl font-bold text-[#0A1535] tracking-tight">
                    {formatPrice(finalTotalINR, currentCurrency)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onProceedCheckout}
                  className="w-full py-4 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 hover:bg-[#0E1E4A] font-bold text-xs tracking-widest uppercase rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Secure Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="pt-2 text-center text-[10.5px] text-[#0A1535]/60 flex items-center justify-center gap-1.5">
                  <Lock className="w-3 h-3 text-[#C9A34A]" />
                  <span>256-bit Encrypted Secure Gateway</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
