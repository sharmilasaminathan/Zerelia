import React, { useState } from 'react';
import { sendSupportEmail } from '../utils/emailNotifier';
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Package,
  Award,
  QrCode,
  Truck,
  Copy,
  Check,
  Smartphone,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  ExternalLink,
  Info,
  Mail,
  User,
  Edit2,
  ArrowRight,
  AlertCircle,
  UploadCloud,
  Trash2,
  Clock,
  Printer,
  ShoppingBag,
  Sparkles,
  MapPin,
  CreditCard,
} from 'lucide-react';
import { CartItem, CurrencyCode } from '../types';
import { formatPrice } from '../data/sareesData';
import { saveOrderToSupabase } from '../lib/supabase';
import { calculateCartPricing } from '../utils/cartPricing';

interface CheckoutPageProps {
  items: CartItem[];
  currentCurrency: CurrencyCode;
  onClearCart: () => void;
  onNavigateHome: () => void;
  onNavigateCart: () => void;
  onOpenOrderHistory?: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  currentCurrency,
  onClearCart,
  onNavigateHome,
  onNavigateCart,
  onOpenOrderHistory,
}) => {
  // Store Settings (Seller UPI & WhatsApp Details)
  const SELLER_UPI_ID = 'sriramjack045-3@okaxis';
  const SELLER_WHATSAPP_NUMBER = '917904757469'; // Atelier official WhatsApp helpline

  // Form State - Auto-prefill patron details from profile sign-in if present
  const [customerName, setCustomerName] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('zerelia_patron_name') || '';
    }
    return '';
  });

  const [customerEmail, setCustomerEmail] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('zerelia_patron_email') || '';
    }
    return '';
  });

  const [phone, setPhone] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('zerelia_patron_phone') || '';
    }
    return '';
  });

  const [address, setAddress] = useState<string>('');
  const [apartment, setApartment] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [state, setState] = useState<string>('Tamil Nadu');
  const [pincode, setPincode] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [step1Error, setStep1Error] = useState<string | null>(null);
  const [step2Error, setStep2Error] = useState<string | null>(null);

  // Mobile Order Summary Accordion State
  const [isMobileSummaryOpen, setIsMobileSummaryOpen] = useState<boolean>(false);

  // Progressive Stepped Flow: 1 -> 2 -> 3
  const [currentStep, setCurrentStep] = useState<number>(1);

  const handleContinueToStep2 = () => {
    setStep1Error(null);
    if (!customerName.trim()) {
      setStep1Error('Please enter your Full Name.');
      return;
    }
    const cleanEmail = customerEmail.trim();
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setStep1Error('Please enter a valid email address for your order invoice.');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (cleanPhone.length < 10) {
      setStep1Error('Please enter a valid 10-digit WhatsApp mobile number.');
      return;
    }

    // Immediately remember patron credentials for seamless tracking & session persistence
    try {
      localStorage.setItem('zerelia_patron_email', cleanEmail);
      localStorage.setItem('zerelia_patron_phone', cleanPhone);
      localStorage.setItem('zerelia_patron_name', customerName.trim());
    } catch (e) {}

    setCurrentStep(2);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleContinueToStep3 = () => {
    setStep2Error(null);
    if (!address.trim()) {
      setStep2Error('Please enter your Flat / House No. and Street address.');
      return;
    }
    if (!city.trim()) {
      setStep2Error('Please enter your City.');
      return;
    }
    const cleanPin = pincode.replace(/\D/g, '');
    if (cleanPin.length !== 6) {
      setStep2Error('Please enter a valid 6-digit PIN code.');
      return;
    }
    setCurrentStep(3);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  // UPI Payment & Verification State
  const [isQrExpanded, setIsQrExpanded] = useState<boolean>(false);
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);
  const [utrTransactionId, setUtrTransactionId] = useState<string>('');
  const [paymentScreenshot, setPaymentScreenshot] = useState<string | null>(null);
  const [screenshotFileName, setScreenshotFileName] = useState<string | null>(null);
  const [paymentProofError, setPaymentProofError] = useState<string | null>(null);

  // Screenshot Upload Handler
  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setPaymentProofError('Screenshot file size must be less than 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setPaymentScreenshot(base64);
      setScreenshotFileName(file.name);
      setPaymentProofError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveScreenshot = () => {
    setPaymentScreenshot(null);
    setScreenshotFileName(null);
  };

  // Order Placement State
  const [orderConfirmed, setOrderConfirmed] = useState<boolean>(false);
  const [orderId, setOrderId] = useState<string>('');

  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
  const {
    subtotalINR,
    b2g1DiscountINR,
    freeCount,
    finalTotalINR,
  } = calculateCartPricing(items);
  const shippingFeeINR = Number(localStorage.getItem('zerelia_shipping_fee') || 0);
  const payableTotalINR = finalTotalINR + shippingFeeINR;

  // Copy UPI ID
  const handleCopyUpi = () => {
    navigator.clipboard.writeText(SELLER_UPI_ID);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  // Submit Order
  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setPaymentProofError(null);

    // Validate Email
    const cleanEmail = customerEmail.trim();
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setFormError('Please enter a valid email address for your order invoice.');
      window.scrollTo({ top: 120, behavior: 'smooth' });
      return;
    }

    // Validate Compulsory Mobile Number
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (cleanPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number for courier dispatch & WhatsApp bill.');
      window.scrollTo({ top: 120, behavior: 'smooth' });
      return;
    }

    // Validate Shipping Address
    if (!address.trim() || !city.trim() || !pincode.trim()) {
      setFormError('Please complete your full delivery address.');
      window.scrollTo({ top: 250, behavior: 'smooth' });
      return;
    }

    // Validate Payment Proof (Either UTR OR Screenshot is compulsory)
    const hasUtr = Boolean(utrTransactionId.trim() && utrTransactionId.trim().length >= 6);
    const hasScreenshot = Boolean(paymentScreenshot);

    if (!hasUtr && !hasScreenshot) {
      setPaymentProofError('Please enter your UPI Transaction / UTR ID OR upload your Payment Screenshot to verify.');
      return;
    }

    const newOrderId = `ZER-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(newOrderId);
    setOrderConfirmed(true);

    // Save patron details in localStorage for future orders
    localStorage.setItem('zerelia_patron_email', cleanEmail);
    localStorage.setItem('zerelia_patron_phone', cleanPhone);
    if (customerName.trim()) {
      localStorage.setItem('zerelia_patron_name', customerName.trim());
    }

    // Save order details to Supabase in real-time
    saveOrderToSupabase({
      order_number: newOrderId,
      customer_name: customerName.trim() || 'Valued Patron',
      customer_email: cleanEmail,
      customer_phone: `+91 ${cleanPhone}`,
      shipping_address: `${address.trim()}, ${apartment ? `${apartment.trim()}, ` : ''}${city.trim()}, ${state} - ${pincode.trim()}`,
      payment_method: 'UPI Prepaid',
      payment_status: 'under_review',
      utr_number: utrTransactionId.trim() || undefined,
      payment_screenshot: paymentScreenshot || undefined,
      total_amount_inr: payableTotalINR,
      items: items,
      status: 'pending_verification',
    });

    // Notify support@zerelia.shop (Gmail) + send auto-confirmation email to customer
    sendSupportEmail(
      `New Zerelia Order #${newOrderId} (₹${payableTotalINR.toLocaleString('en-IN')})`,
      {
        OrderNumber: newOrderId,
        Customer: customerName.trim() || 'Valued Patron',
        Email: cleanEmail,
        Phone: `+91 ${cleanPhone}`,
        TotalINR: `₹${payableTotalINR.toLocaleString('en-IN')}`,
        UTR: utrTransactionId.trim() || 'Not provided',
        Address: `${address.trim()}, ${city.trim()}, ${state} - ${pincode.trim()}`,
        Items: items.map((i) => `${i.saree.name} x${i.quantity}`).join(', '),
      },
      cleanEmail,
      `Namaste ${customerName.trim() || 'Valued Patron'},\n\nThank you for shopping with ZERÈLIA! Your order #${newOrderId} (₹${payableTotalINR.toLocaleString('en-IN')}) has been received and is under verification.\n\nItems: ${items.map((i) => `${i.saree.name} x${i.quantity}`).join(', ')}\n\nYou can track your live order status anytime at https://www.zerelia.shop/orders\n\nWarm regards,\nZERÈLIA Atelier\nsupport@zerelia.shop | WhatsApp: +91 79047 57469`
    );

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinish = () => {
    onClearCart();
    onNavigateHome();
  };

  // Atelier Helpline WhatsApp Order Notification Link (+91 79047 57469)
  const getWhatsAppSyncUrl = () => {
    const itemsSummary = items.map((i) => `${i.saree.name} (x${i.quantity})`).join(', ');
    const paymentProofText = utrTransactionId.trim()
      ? `UTR: ${utrTransactionId.trim()}`
      : paymentScreenshot
      ? 'Screenshot Uploaded'
      : 'UPI Transfer';
    const offerLine = b2g1DiscountINR > 0 ? `\n✦ Offer Applied: Buy 2 Get 1 Free (${freeCount} Free, -₹${b2g1DiscountINR})` : '';
    const message = `Namaste ZERÈLIA Atelier,\n\nI have placed an order on your boutique website.\n\n✦ Order ID: #${orderId}\n✦ Saree(s): ${itemsSummary}${offerLine}\n✦ Total Amount: ₹${finalTotalINR}\n✦ Payment Proof: ${paymentProofText}\n\n✦ Patron Name: ${customerName || 'Valued Patron'}\n✦ Email: ${customerEmail}\n✦ Delivery Address: ${address}, ${apartment ? `${apartment}, ` : ''}${city}, ${state} - ${pincode}\n✦ Mobile: +91 ${phone.replace(/\D/g, '').slice(-10)}\n\nPlease verify payment and confirm dispatch. Thank you!`;
    return `https://wa.me/${SELLER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  // Dynamic QR Code URL using UPI standard URI
  const upiDeepLink = `upi://pay?pa=${SELLER_UPI_ID}&pn=ZERELIA+Atelier&am=${finalTotalINR}&cu=INR&tn=Order+${orderId || 'ZERELIA'}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiDeepLink)}&bgcolor=FDFBF7&color=0A1535`;

  // 1. Order Confirmed Success Screen
  if (orderConfirmed) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] text-[#0A1535] pt-20 sm:pt-28 pb-24 px-4 sm:px-6">
        <div className="max-w-xl mx-auto bg-white rounded-2xl sm:rounded-3xl border border-[#0A1535]/10 p-5 sm:p-10 text-center shadow-sm">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
            <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9 text-[#C9A34A]" />
          </div>

          {/* Verification Status Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-300 rounded-full text-amber-800 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider mb-3">
            <Clock className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
            <span>Payment Verification in Progress</span>
          </div>

          <h1 className="text-xl sm:text-3xl font-serif font-bold text-[#0A1535] mb-1.5">
            Order Successfully Placed!
          </h1>
          <p className="text-xs text-[#0A1535]/65 mb-5 font-light">
            Order Reference: <span className="font-mono font-bold text-[#0A1535]">#{orderId}</span>
          </p>

          <div className="p-4 sm:p-5 bg-[#FDFBF7] border border-[#0A1535]/10 rounded-xl text-xs text-left space-y-2 mb-5">
            <p className="flex justify-between items-center pb-1.5 border-b border-[#0A1535]/8">
              <span className="text-[#0A1535]/60">Patron:</span>
              <strong className="text-[#0A1535]">{customerName || 'Valued Patron'}</strong>
            </p>
            <p className="flex justify-between items-center pb-1.5 border-b border-[#0A1535]/8">
              <span className="text-[#0A1535]/60">Email Receipt:</span>
              <span className="font-mono text-[#0A1535] truncate max-w-[200px]">{customerEmail}</span>
            </p>
            <p className="flex justify-between items-center pb-1.5 border-b border-[#0A1535]/8">
              <span className="text-[#0A1535]/60">WhatsApp Mobile:</span>
              <span className="font-mono font-semibold text-[#0A1535]">+91 {phone.replace(/\D/g, '').slice(-10)}</span>
            </p>
            <div className="pb-1.5 border-b border-[#0A1535]/8">
              <span className="text-[#0A1535]/60 block mb-0.5">Delivery Destination:</span>
              <span className="text-[#0A1535] font-medium leading-relaxed block">
                {address}, {apartment ? `${apartment}, ` : ''}{city}, {state} - {pincode}
              </span>
            </div>
            {b2g1DiscountINR > 0 && (
              <p className="flex justify-between items-center text-emerald-700 font-semibold">
                <span>Buy 2 Get 1 Free ({freeCount} Free):</span>
                <span>−{formatPrice(b2g1DiscountINR, currentCurrency)}</span>
              </p>
            )}
            <p className="flex justify-between items-center pt-1">
              <span className="text-[#0A1535]/70 font-semibold">Total Paid Amount:</span>
              <span className="font-bold text-sm sm:text-base text-[#0A1535]">{formatPrice(finalTotalINR, currentCurrency)}</span>
            </p>

            <div className="pt-2 border-t border-[#0A1535]/8 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-[#0A1535]/70 block">Submitted Payment Verification:</span>
              {utrTransactionId.trim() && (
                <div className="flex items-center justify-between text-[#0A1535] bg-white p-2 rounded-lg border border-[#0A1535]/10">
                  <span className="text-[11px] text-[#0A1535]/70">Bank UTR / Ref:</span>
                  <span className="font-mono font-bold text-[#C9A34A] bg-[#0A1535] px-2 py-0.5 rounded text-[11px]">
                    {utrTransactionId}
                  </span>
                </div>
              )}
              {paymentScreenshot && (
                <div className="flex items-center gap-2.5 p-2 bg-white rounded-lg border border-emerald-500/30">
                  <div className="w-10 h-10 rounded border border-[#0A1535]/20 overflow-hidden bg-white shrink-0">
                    <img src={paymentScreenshot} alt="Uploaded Proof" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800">Payment Screenshot Uploaded &amp; Attached</span>
                </div>
              )}
            </div>
          </div>

          {/* Action to Order History */}
          {onOpenOrderHistory && (
            <button
              type="button"
              onClick={() => {
                onClearCart();
                onOpenOrderHistory();
              }}
              className="w-full py-3.5 mb-2.5 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 hover:bg-[#0E1E4A] font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Clock className="w-4 h-4 text-[#C9A34A]" />
              <span>Track in Order History</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {/* Print / Save Receipt Button */}
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full py-2.5 mb-3 bg-[#FDFBF7] text-[#0A1535] border border-[#0A1535]/20 hover:bg-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#C9A34A]" />
            <span>Print / Save Order Invoice</span>
          </button>

          {/* WhatsApp Direct Connect to Atelier Support Helpline */}
          <div className="mb-5 p-3.5 sm:p-4 bg-[#0A1535]/5 border border-[#C9A34A]/40 rounded-xl text-center space-y-2.5">
            <div>
              <p className="text-xs text-[#0A1535] font-semibold flex items-center justify-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                <span>Atelier WhatsApp Support (+91 79047 57469)</span>
              </p>
              <p className="text-[11px] text-[#0A1535]/70 mt-0.5 font-light">
                Need urgent dispatch or want to share your payment proof directly with our team?
              </p>
            </div>

            <a
              href={getWhatsAppSyncUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat with Atelier on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={handleFinish}
            className="w-full py-3 bg-white text-[#0A1535] border border-[#0A1535]/20 hover:bg-[#FDFBF7] font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-xs cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // 2. Empty Cart Guard
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] text-[#0A1535] pt-28 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto bg-white rounded-2xl border border-[#0A1535]/10 p-8 sm:p-10 shadow-xs">
          <Package className="w-12 h-12 text-[#C9A34A]/50 mx-auto mb-3" />
          <h2 className="text-xl font-serif font-bold text-[#0A1535] mb-2">No items to checkout</h2>
          <p className="text-xs text-[#0A1535]/60 mb-6 font-light">Your shopping bag is currently empty.</p>
          <button
            type="button"
            onClick={onNavigateHome}
            className="px-6 py-3 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 hover:bg-[#0E1E4A] font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            Explore Sarees
          </button>
        </div>
      </div>
    );
  }

  // 3. Full Responsive Checkout Page
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#0A1535] pt-20 sm:pt-28 pb-24 sm:pb-16">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#0A1535]/60 mb-4 sm:mb-6 pb-3 border-b border-[#0A1535]/10">
          <button
            type="button"
            onClick={onNavigateCart}
            className="hover:text-[#C9A34A] transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Bag</span>
          </button>
          <div className="flex items-center gap-1.5 text-[#0A1535] font-bold">
            <Lock className="w-3.5 h-3.5 text-[#C9A34A]" />
            <span>Secure Checkout</span>
          </div>
        </div>

        {/* MOBILE COLLAPSIBLE ORDER SUMMARY ACCORDION (Top on Mobile, Hidden on lg) */}
        <div className="lg:hidden mb-5 bg-white rounded-2xl border border-[#0A1535]/10 shadow-2xs overflow-hidden">
          <button
            type="button"
            onClick={() => setIsMobileSummaryOpen(!isMobileSummaryOpen)}
            className="w-full p-3.5 sm:p-4 flex items-center justify-between bg-[#FDFBF7] hover:bg-stone-50 transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#0A1535] text-[#C9A34A] flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A1535]">
                  <span>{isMobileSummaryOpen ? 'Hide' : 'Show'} Order Summary</span>
                  {isMobileSummaryOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 text-[#C9A34A]" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-[#C9A34A]" />
                  )}
                </div>
                <p className="text-[11px] text-[#0A1535]/60 font-light">
                  {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} · Free Insured Express Delivery
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-sm font-bold text-[#0A1535]">
                {formatPrice(finalTotalINR, currentCurrency)}
              </span>
              <span className="block text-[9.5px] text-emerald-800 font-semibold uppercase tracking-wider">
                Taxes Incl.
              </span>
            </div>
          </button>

          {/* Expandable Item List on Mobile */}
          {isMobileSummaryOpen && (
            <div className="p-4 border-t border-[#0A1535]/10 bg-white space-y-3.5 animate-fadeIn">
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.saree.id} className="flex gap-3 items-center pb-3 border-b border-[#0A1535]/8 last:border-b-0 last:pb-0">
                    <div className="relative w-14 h-16 rounded-lg overflow-hidden bg-[#0A1535] shrink-0 border border-[#0A1535]/10">
                      <img
                        src={item.saree.image}
                        alt={item.saree.name}
                        className="w-full h-full object-cover object-center"
                      />
                      <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#0A1535] text-[#C9A34A] text-[9px] font-bold flex items-center justify-center border border-[#C9A34A]/40 shadow-xs">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[9px] uppercase tracking-wider text-[#C9A34A] font-semibold">
                        {item.saree.category}
                      </p>
                      <h4 className="text-xs font-serif font-bold text-[#0A1535] truncate">
                        {item.saree.name}
                      </h4>
                      <p className="text-[10px] text-[#0A1535]/50 truncate mt-0.5">
                        {item.saree.fabric} · Handcrafted
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold text-[#0A1535]">
                        {formatPrice(item.saree.priceINR * item.quantity, currentCurrency)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#0A1535]/10 space-y-1.5 text-xs text-[#0A1535]/70">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#0A1535]">{formatPrice(subtotalINR, currentCurrency)}</span>
                </div>
                {b2g1DiscountINR > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Buy 2 Get 1 Free ({freeCount} Free)</span>
                    <span>−{formatPrice(b2g1DiscountINR, currentCurrency)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-[#0A1535]/80">
                  <span className="flex items-center gap-1 text-[11px]">
                    <Truck className="w-3.5 h-3.5 text-[#C9A34A]" />
                    <span>Shipping Charge</span>
                  </span>
                  <span className="font-bold text-[11px] text-emerald-700">
                    {shippingFeeINR > 0 ? `+${formatPrice(shippingFeeINR, currentCurrency)}` : 'FREE'}
                  </span>
                </div>
                <div className="border-t border-[#0A1535]/10 pt-2 flex justify-between items-baseline">
                  <span className="font-bold text-[#0A1535]">Total Amount</span>
                  <span className="text-base font-bold text-[#0A1535]">{formatPrice(payableTotalINR, currentCurrency)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 3-STEP PROGRESS STEPPER (Mobile & Desktop) */}
        <div className="mb-5 sm:mb-8 bg-white rounded-2xl border border-[#0A1535]/10 p-3 sm:p-4 shadow-2xs">
          <div className="flex items-center justify-between">
            {/* Step 1 */}
            <button
              type="button"
              onClick={() => currentStep > 1 && setCurrentStep(1)}
              className={`flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer ${
                currentStep === 1
                  ? 'text-[#0A1535] font-bold'
                  : currentStep > 1
                  ? 'text-emerald-700 font-semibold'
                  : 'text-[#0A1535]/40'
              }`}
            >
              <div
                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  currentStep > 1
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : currentStep === 1
                    ? 'bg-[#0A1535] text-[#C9A34A] ring-2 ring-[#C9A34A]/40 shadow-xs'
                    : 'bg-stone-100 text-stone-400'
                }`}
              >
                {currentStep > 1 ? <Check className="w-3.5 h-3.5" /> : '1'}
              </div>
              <span className="text-[11px] sm:text-xs">Contact</span>
            </button>

            <div
              className={`flex-1 h-0.5 mx-2 sm:mx-3 transition-colors ${
                currentStep > 1 ? 'bg-emerald-600' : 'bg-stone-200'
              }`}
            />

            {/* Step 2 */}
            <button
              type="button"
              onClick={() => currentStep > 2 && setCurrentStep(2)}
              disabled={currentStep < 2}
              className={`flex items-center gap-1.5 sm:gap-2 transition-all ${
                currentStep === 2
                  ? 'text-[#0A1535] font-bold'
                  : currentStep > 2
                  ? 'text-emerald-700 font-semibold cursor-pointer'
                  : 'text-[#0A1535]/40 cursor-not-allowed'
              }`}
            >
              <div
                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  currentStep > 2
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : currentStep === 2
                    ? 'bg-[#0A1535] text-[#C9A34A] ring-2 ring-[#C9A34A]/40 shadow-xs'
                    : 'bg-stone-100 text-stone-400'
                }`}
              >
                {currentStep > 2 ? <Check className="w-3.5 h-3.5" /> : '2'}
              </div>
              <span className="text-[11px] sm:text-xs">Delivery</span>
            </button>

            <div
              className={`flex-1 h-0.5 mx-2 sm:mx-3 transition-colors ${
                currentStep > 2 ? 'bg-emerald-600' : 'bg-stone-200'
              }`}
            />

            {/* Step 3 */}
            <div
              className={`flex items-center gap-1.5 sm:gap-2 ${
                currentStep === 3 ? 'text-[#0A1535] font-bold' : 'text-[#0A1535]/40'
              }`}
            >
              <div
                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  currentStep === 3
                    ? 'bg-[#0A1535] text-[#C9A34A] ring-2 ring-[#C9A34A]/40 shadow-xs'
                    : 'bg-stone-100 text-stone-400'
                }`}
              >
                3
              </div>
              <span className="text-[11px] sm:text-xs">Payment</span>
            </div>
          </div>
        </div>

        {/* 2-Column Grid (Left Form / Right Summary on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: Contact, Address & Direct UPI Transfer (7 Cols) */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmitOrder} className="space-y-4 sm:space-y-6">
              
              {/* STEP 1: Patron & Contact Information */}
              <section className="bg-white rounded-2xl border border-[#0A1535]/10 p-4 sm:p-7 shadow-2xs transition-all">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm sm:text-lg font-serif font-bold text-[#0A1535] flex items-center gap-2">
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-sans font-bold flex items-center justify-center ${
                        currentStep > 1 ? 'bg-emerald-600 text-white' : 'bg-[#0A1535] text-[#C9A34A]'
                      }`}
                    >
                      {currentStep > 1 ? <Check className="w-3.5 h-3.5" /> : '1'}
                    </span>
                    <span>Patron &amp; Contact Details</span>
                  </h2>

                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="text-xs font-bold text-[#C9A34A] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  )}
                </div>

                {currentStep === 1 ? (
                  <>
                    <p className="text-[11px] sm:text-xs text-[#0A1535]/65 mb-4 font-light leading-relaxed">
                      Invoice sent to your Email, and dispatch tracking with cedar-box packing updates sent to your WhatsApp.
                    </p>

                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-[#0A1535]/40 absolute left-3 top-3.5" />
                          <input
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => {
                              setCustomerName(e.target.value);
                              if (step1Error) setStep1Error(null);
                            }}
                            placeholder="e.g. Sriram"
                            className={`w-full bg-[#FDFBF7] border rounded-xl p-3 pl-9 text-base sm:text-xs text-[#0A1535] focus:outline-none transition-colors font-medium ${
                              step1Error && !customerName.trim()
                                ? 'border-rose-500 bg-rose-50/30 ring-1 ring-rose-400'
                                : 'border-[#0A1535]/20 focus:border-[#C9A34A]'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {/* Primary Email */}
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                            Email Address *
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 text-[#0A1535]/40 absolute left-3 top-3.5" />
                            <input
                              type="email"
                              required
                              value={customerEmail}
                              onChange={(e) => {
                                setCustomerEmail(e.target.value);
                                if (step1Error) setStep1Error(null);
                              }}
                              placeholder="patron@example.com"
                              className={`w-full bg-[#FDFBF7] border rounded-xl p-3 pl-9 text-base sm:text-xs text-[#0A1535] focus:outline-none transition-colors ${
                                step1Error && (!customerEmail.trim() || !customerEmail.includes('@') || !customerEmail.includes('.'))
                                  ? 'border-rose-500 bg-rose-50/30 ring-1 ring-rose-400'
                                  : 'border-[#0A1535]/20 focus:border-[#C9A34A]'
                              }`}
                            />
                          </div>
                          <p className="text-[10px] text-[#0A1535]/50 mt-1">Official invoice &amp; receipt sent here.</p>
                        </div>

                        {/* Compulsory WhatsApp Mobile */}
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                            WhatsApp Mobile Number *
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-3 text-xs font-bold text-[#0A1535]/50">
                              +91
                            </span>
                            <input
                              type="tel"
                              required
                              maxLength={10}
                              inputMode="numeric"
                              pattern="[0-9]*"
                              value={phone}
                              onChange={(e) => {
                                setPhone(e.target.value.replace(/\D/g, ''));
                                if (step1Error) setStep1Error(null);
                              }}
                              placeholder="98765 43210"
                              className={`w-full bg-[#FDFBF7] border rounded-xl p-3 pl-11 text-base sm:text-xs font-semibold text-[#0A1535] focus:outline-none transition-colors ${
                                step1Error && phone.replace(/\D/g, '').length < 10
                                  ? 'border-rose-500 bg-rose-50/30 ring-1 ring-rose-400'
                                  : 'border-[#0A1535]/20 focus:border-[#C9A34A]'
                              }`}
                            />
                          </div>
                          <p className="text-[10px] text-emerald-800 font-medium mt-1">Instant order bill &amp; tracking updates via WhatsApp.</p>
                        </div>
                      </div>

                      {step1Error && (
                        <div className="p-3 bg-rose-50 border border-rose-300 rounded-xl text-xs text-rose-700 font-semibold flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          <span>{step1Error}</span>
                        </div>
                      )}

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={handleContinueToStep2}
                          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0A1535] to-[#12224D] text-[#C9A34A] hover:text-[#FDFBF7] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                        >
                          <span>Continue to Delivery Address</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="bg-[#FDFBF7] rounded-xl p-3 text-xs text-[#0A1535] border border-[#0A1535]/10 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-bold">{customerName || 'Valued Patron'}</span>
                    <span className="text-[#0A1535]/40">•</span>
                    <span>{customerEmail}</span>
                    <span className="text-[#0A1535]/40">•</span>
                    <span className="font-mono font-bold text-emerald-800">+91 {phone.slice(-10)}</span>
                  </div>
                )}
              </section>

              {/* STEP 2: Delivery Destination */}
              <section className="bg-white rounded-2xl border border-[#0A1535]/10 p-4 sm:p-7 shadow-2xs transition-all">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm sm:text-lg font-serif font-bold text-[#0A1535] flex items-center gap-2">
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-sans font-bold flex items-center justify-center ${
                        currentStep > 2
                          ? 'bg-emerald-600 text-white'
                          : currentStep === 2
                          ? 'bg-[#0A1535] text-[#C9A34A]'
                          : 'bg-[#0A1535]/20 text-[#0A1535]/60'
                      }`}
                    >
                      {currentStep > 2 ? <Check className="w-3.5 h-3.5" /> : '2'}
                    </span>
                    <span>Delivery Address</span>
                  </h2>

                  {currentStep > 2 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="text-xs font-bold text-[#C9A34A] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  ) : currentStep < 2 ? (
                    <span className="text-[10px] sm:text-[11px] text-[#0A1535]/50 flex items-center gap-1 font-medium">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Complete Step 1</span>
                    </span>
                  ) : null}
                </div>

                {currentStep === 2 ? (
                  <div className="space-y-3.5 pt-1">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                        Flat / House No. / Building / Street *
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          if (step2Error) setStep2Error(null);
                        }}
                        placeholder="e.g. Flat 3B, Sri Meenakshi Apartments, 4th Cross Street"
                        className={`w-full bg-[#FDFBF7] border rounded-xl p-3 text-base sm:text-xs text-[#0A1535] focus:outline-none transition-colors ${
                          step2Error && !address.trim()
                            ? 'border-rose-500 bg-rose-50/30 ring-1 ring-rose-400'
                            : 'border-[#0A1535]/20 focus:border-[#C9A34A]'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                        Area / Landmark (Optional)
                      </label>
                      <input
                        type="text"
                        value={apartment}
                        onChange={(e) => setApartment(e.target.value)}
                        placeholder="e.g. Near Temple / Opposite Park"
                        className="w-full bg-[#FDFBF7] border border-[#0A1535]/20 rounded-xl p-3 text-base sm:text-xs text-[#0A1535] focus:border-[#C9A34A] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => {
                            setCity(e.target.value);
                            if (step2Error) setStep2Error(null);
                          }}
                          placeholder="e.g. Chennai"
                          className={`w-full bg-[#FDFBF7] border rounded-xl p-3 text-base sm:text-xs text-[#0A1535] focus:outline-none transition-colors ${
                            step2Error && !city.trim()
                              ? 'border-rose-500 bg-rose-50/30 ring-1 ring-rose-400'
                              : 'border-[#0A1535]/20 focus:border-[#C9A34A]'
                          }`}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                          State *
                        </label>
                        <select
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className="w-full bg-[#FDFBF7] border border-[#0A1535]/20 rounded-xl p-3 text-base sm:text-xs text-[#0A1535] focus:border-[#C9A34A] focus:outline-none transition-colors cursor-pointer"
                        >
                          <option value="Tamil Nadu">Tamil Nadu</option>
                          <option value="Karnataka">Karnataka</option>
                          <option value="Kerala">Kerala</option>
                          <option value="Andhra Pradesh">Andhra Pradesh</option>
                          <option value="Telangana">Telangana</option>
                          <option value="Maharashtra">Maharashtra</option>
                          <option value="Delhi">Delhi</option>
                          <option value="West Bengal">West Bengal</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                          PIN Code *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={pincode}
                          onChange={(e) => {
                            setPincode(e.target.value.replace(/\D/g, ''));
                            if (step2Error) setStep2Error(null);
                          }}
                          placeholder="600028"
                          className={`w-full bg-[#FDFBF7] border rounded-xl p-3 text-base sm:text-xs text-[#0A1535] focus:outline-none transition-colors font-mono ${
                            step2Error && pincode.replace(/\D/g, '').length !== 6
                              ? 'border-rose-500 bg-rose-50/30 ring-1 ring-rose-400'
                              : 'border-[#0A1535]/20 focus:border-[#C9A34A]'
                          }`}
                        />
                      </div>
                    </div>

                    {step2Error && (
                      <div className="p-3 bg-rose-50 border border-rose-300 rounded-xl text-xs text-rose-700 font-semibold flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>{step2Error}</span>
                      </div>
                    )}

                    <div className="pt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className="px-4 py-3 rounded-xl border border-[#0A1535]/20 text-xs font-semibold text-[#0A1535] hover:bg-[#FDFBF7] transition-all cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={handleContinueToStep3}
                        className="flex-1 sm:flex-none px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0A1535] to-[#12224D] text-[#C9A34A] hover:text-[#FDFBF7] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                      >
                        <span>Continue to Payment</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : currentStep > 2 ? (
                  <div className="bg-[#FDFBF7] rounded-xl p-3 text-xs text-[#0A1535] border border-[#0A1535]/10">
                    <p className="font-medium">{address}{apartment ? `, ${apartment}` : ''}</p>
                    <p className="text-[#0A1535]/60 text-[11px] mt-0.5">{city}, {state} - <span className="font-mono font-bold text-[#0A1535]">{pincode}</span></p>
                  </div>
                ) : null}
              </section>

              {/* STEP 3: Direct UPI Payment System (No COD) */}
              <section className="bg-white rounded-2xl border border-[#0A1535]/10 p-4 sm:p-7 shadow-2xs transition-all">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#0A1535]/10">
                  <h2 className="text-sm sm:text-lg font-serif font-bold text-[#0A1535] flex items-center gap-2">
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-sans font-bold flex items-center justify-center ${
                        currentStep === 3 ? 'bg-[#0A1535] text-[#C9A34A]' : 'bg-[#0A1535]/20 text-[#0A1535]/60'
                      }`}
                    >
                      3
                    </span>
                    <span>Pay via UPI (Direct Transfer)</span>
                  </h2>

                  {currentStep < 3 ? (
                    <span className="text-[10px] sm:text-[11px] text-[#0A1535]/50 flex items-center gap-1 font-medium">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Address required</span>
                    </span>
                  ) : (
                    <span className="text-[9px] sm:text-[10px] uppercase font-bold text-[#C9A34A] bg-[#0A1535] px-2 sm:px-2.5 py-1 rounded-md">
                      Prepaid Only · No COD
                    </span>
                  )}
                </div>

                {currentStep === 3 ? (
                  <>
                    {/* Friendly Direct Payment Card */}
                    <div className="bg-[#FDFBF7] rounded-xl border border-[#0A1535]/15 p-3.5 sm:p-5 space-y-4">
                      <div>
                        <p className="text-xs text-[#0A1535]/80 font-medium">
                          Dear {customerName || 'Valued Patron'},
                        </p>
                        <p className="text-xs text-[#0A1535] font-bold mt-0.5">
                          This is our official UPI ID:
                        </p>
                      </div>

                      {/* Copyable UPI Box */}
                      <div className="flex items-center justify-between bg-white border border-[#0A1535]/20 rounded-xl p-2.5 sm:p-3 shadow-2xs gap-2">
                        <span className="font-mono font-bold text-xs sm:text-sm text-[#0A1535] select-all truncate">
                          {SELLER_UPI_ID}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyUpi}
                          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0A1535] hover:bg-[#0E1E4A] text-[#C9A34A] text-xs font-bold rounded-lg transition-colors cursor-pointer"
                          title="Copy UPI ID"
                        >
                          {copiedUpi ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#C9A34A]" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy UPI</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* 1-Tap Mobile UPI App Launchers */}
                      <div className="pt-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-2 flex items-center gap-1.5">
                          <Smartphone className="w-3.5 h-3.5 text-[#C9A34A]" />
                          <span>Tap to Pay directly in your UPI App:</span>
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          <a
                            href={upiDeepLink}
                            className="py-3 px-2 bg-white border border-[#0A1535]/20 hover:border-[#C9A34A] active:scale-95 rounded-xl text-center text-xs font-bold text-[#0A1535] shadow-2xs hover:shadow-xs transition-all flex flex-col sm:flex-row items-center justify-center gap-1"
                          >
                            <span>GPay</span>
                          </a>
                          <a
                            href={upiDeepLink}
                            className="py-3 px-2 bg-white border border-[#0A1535]/20 hover:border-[#C9A34A] active:scale-95 rounded-xl text-center text-xs font-bold text-[#0A1535] shadow-2xs hover:shadow-xs transition-all flex flex-col sm:flex-row items-center justify-center gap-1"
                          >
                            <span>PhonePe</span>
                          </a>
                          <a
                            href={upiDeepLink}
                            className="py-3 px-2 bg-white border border-[#0A1535]/20 hover:border-[#C9A34A] active:scale-95 rounded-xl text-center text-xs font-bold text-[#0A1535] shadow-2xs hover:shadow-xs transition-all flex flex-col sm:flex-row items-center justify-center gap-1"
                          >
                            <span>Paytm</span>
                          </a>
                        </div>
                      </div>

                      {/* Payment Prompt Text */}
                      <div className="text-xs text-[#0A1535]/80 space-y-1">
                        <p>
                          Send <strong className="text-[#0A1535] font-bold text-sm">{formatPrice(finalTotalINR, currentCurrency)}</strong> using any UPI app above, then enter your UTR ID or upload screenshot below.
                        </p>
                      </div>

                      {/* Collapsible QR Code Box for Desktop or 2nd Device */}
                      <div className="border border-[#0A1535]/15 rounded-xl bg-white overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setIsQrExpanded(!isQrExpanded)}
                          className="w-full p-3 flex items-center justify-between text-xs font-bold text-[#0A1535] hover:bg-stone-50 transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-2">
                            <QrCode className="w-4 h-4 text-[#C9A34A]" />
                            <span>Scan QR Code instead ({formatPrice(finalTotalINR, currentCurrency)})</span>
                          </span>
                          {isQrExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>

                        {isQrExpanded && (
                          <div className="p-4 pt-1 flex flex-col items-center justify-center border-t border-[#0A1535]/10 bg-[#FDFBF7]">
                            <img
                              src={qrCodeUrl}
                              alt="Scan to Pay via UPI"
                              className="w-44 h-44 sm:w-48 sm:h-48 rounded-xl border-2 border-[#0A1535] shadow-xs my-2"
                            />
                            <p className="text-[11px] text-[#0A1535]/70 text-center font-light">
                              Scan using GPay, PhonePe, Paytm or BHIM to pay {formatPrice(finalTotalINR, currentCurrency)}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Explanatory Note */}
                      <div className="p-2.5 sm:p-3 bg-white border border-[#0A1535]/10 rounded-xl text-[10.5px] sm:text-[11px] text-[#0A1535]/70 leading-relaxed font-light">
                        Since we operate as an exclusive artisanal boutique, we use direct UPI settlement. Your saree is 100% reserved and dispatched upon verifying your transaction.
                      </div>
                    </div>

                    {/* PAYMENT VERIFICATION PROOF (UTR OR SCREENSHOT) */}
                    <div className="mt-5 space-y-4 pt-4 border-t border-[#0A1535]/10">
                      <div>
                        <div className="flex items-center justify-between">
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1535]">
                            Payment Verification Proof *
                          </label>
                          <span className="text-[10px] uppercase font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            Any 1 Required
                          </span>
                        </div>
                        <p className="text-[11px] text-[#0A1535]/65 mt-0.5 font-light">
                          Enter your UPI 12-digit UTR ID <strong>OR</strong> upload payment screenshot.
                        </p>
                      </div>

                      {/* Option A: UPI Transaction / UTR ID */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-[#0A1535]">Option A: UPI Transaction ID / UTR</span>
                          <span className="text-[#0A1535]/50 text-[10px]">12-Digit Reference</span>
                        </div>
                        <input
                          type="text"
                          value={utrTransactionId}
                          onChange={(e) => {
                            setUtrTransactionId(e.target.value.trim());
                            if (paymentProofError) setPaymentProofError(null);
                          }}
                          placeholder="e.g. 432198765432 or Ref ID from UPI app"
                          className={`w-full bg-[#FDFBF7] border rounded-xl p-3 text-base sm:text-xs font-mono font-bold text-[#0A1535] focus:outline-none transition-colors ${
                            paymentProofError && !utrTransactionId.trim() && !paymentScreenshot
                              ? 'border-rose-400 bg-rose-50/20'
                              : 'border-[#0A1535]/20 focus:border-[#C9A34A]'
                          }`}
                        />
                      </div>

                      {/* OR Divider */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-[#0A1535]/15" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#0A1535]/60 bg-[#FDFBF7] px-2.5 py-0.5 rounded-full border border-[#0A1535]/15">
                          OR
                        </span>
                        <div className="flex-1 h-px bg-[#0A1535]/15" />
                      </div>

                      {/* Option B: Upload Payment Screenshot */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-[#0A1535]">Option B: Upload Payment Screenshot</span>
                          <span className="text-[#0A1535]/50 text-[10px]">GPay / PhonePe / Paytm</span>
                        </div>

                        {!paymentScreenshot ? (
                          <label
                            className={`block border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all hover:bg-[#FDFBF7] ${
                              paymentProofError && !utrTransactionId.trim() && !paymentScreenshot
                                ? 'border-rose-400 bg-rose-50/20'
                                : 'border-[#0A1535]/20 hover:border-[#C9A34A]'
                            }`}
                          >
                            <UploadCloud className="w-6 h-6 text-[#C9A34A] mx-auto mb-1.5" />
                            <span className="text-xs font-bold text-[#0A1535] block">
                              Tap to Upload Payment Screenshot
                            </span>
                            <span className="text-[10px] text-[#0A1535]/50 mt-0.5 block">
                              PNG, JPG, JPEG or WEBP (Max 5MB)
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleScreenshotUpload}
                            />
                          </label>
                        ) : (
                          <div className="p-3 bg-[#FDFBF7] border border-emerald-500/40 rounded-xl flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-12 h-14 rounded-lg overflow-hidden border border-[#0A1535]/15 bg-white shrink-0">
                                <img
                                  src={paymentScreenshot}
                                  alt="Payment Screenshot Preview"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold">
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>Screenshot Attached</span>
                                </div>
                                <p className="text-[10px] text-[#0A1535]/60 truncate font-mono mt-0.5">
                                  {screenshotFileName || 'payment-receipt.png'}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={handleRemoveScreenshot}
                              className="p-1.5 text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span className="text-[10px]">Remove</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {paymentProofError && (
                        <div className="p-3 bg-rose-50 border border-rose-300 rounded-xl text-xs text-rose-700 font-semibold flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          <span>{paymentProofError}</span>
                        </div>
                      )}
                    </div>

                    {/* Submit CTA inside Step 3 */}
                    <div className="pt-4 mt-5 border-t border-[#0A1535]/10">
                      <button
                        type="submit"
                        className="w-full py-4 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 hover:bg-[#0E1E4A] font-bold text-xs sm:text-sm tracking-widest uppercase rounded-xl shadow-md transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                      >
                        <Lock className="w-4 h-4" />
                        <span>Confirm Payment &amp; Place Order · {formatPrice(finalTotalINR, currentCurrency)}</span>
                      </button>

                      <p className="text-center text-[10.5px] sm:text-[11px] text-[#0A1535]/60 mt-3 flex items-center justify-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C9A34A]" />
                        <span>100% Handloom Authenticity Guarantee · Verified by ZERÈLIA Atelier</span>
                      </p>
                    </div>
                  </>
                ) : null}
              </section>

              {formError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 font-medium">
                  {formError}
                </div>
              )}

            </form>
          </div>

          {/* RIGHT COLUMN: Dedicated Product Details & Sticky Order Summary (Desktop Only, 5 Cols) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="bg-white rounded-2xl border border-[#0A1535]/10 p-5 sm:p-7 shadow-sm space-y-6">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#0A1535]/10">
                <h3 className="text-base font-serif font-bold text-[#0A1535]">
                  Order Summary ({totalQuantity})
                </h3>
                <button
                  type="button"
                  onClick={onNavigateCart}
                  className="text-xs font-semibold text-[#C9A34A] hover:underline cursor-pointer"
                >
                  Edit Bag
                </button>
              </div>

              {/* Detailed Product List on Right Side */}
              <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.saree.id}
                    className="flex gap-3.5 items-center pb-4 border-b border-[#0A1535]/8 last:border-b-0 last:pb-0"
                  >
                    <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-[#0A1535] shrink-0 border border-[#0A1535]/10">
                      <img
                        src={item.saree.image}
                        alt={item.saree.name}
                        className="w-full h-full object-cover object-center"
                      />
                      <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#0A1535] text-[#C9A34A] text-[10px] font-bold flex items-center justify-center border border-[#C9A34A]/40 shadow-xs">
                        {item.quantity}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[9.5px] uppercase tracking-wider text-[#C9A34A] font-semibold">
                        {item.saree.category}
                      </p>
                      <h4 className="text-xs sm:text-sm font-serif font-bold text-[#0A1535] truncate leading-snug">
                        {item.saree.name}
                      </h4>
                      <p className="text-[10.5px] text-[#0A1535]/50 font-light truncate mt-0.5">
                        {item.saree.fabric} · Handcrafted
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-xs sm:text-sm font-bold text-[#0A1535] tracking-tight">
                        {formatPrice(item.saree.priceINR * item.quantity, currentCurrency)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-[10px] text-[#0A1535]/45">
                          {formatPrice(item.saree.priceINR, currentCurrency)} each
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Cost Calculations */}
              <div className="pt-4 border-t border-[#0A1535]/10 space-y-2.5 text-xs text-[#0A1535]/70">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#0A1535]">
                    {formatPrice(subtotalINR, currentCurrency)}
                  </span>
                </div>
                {b2g1DiscountINR > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Buy 2 Get 1 Free ({freeCount} Free)</span>
                    <span>−{formatPrice(b2g1DiscountINR, currentCurrency)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-[#0A1535]/80">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#C9A34A]" />
                    <span>Shipping Charge</span>
                  </span>
                  <span className="font-bold text-xs text-emerald-700">
                    {shippingFeeINR > 0 ? `+${formatPrice(shippingFeeINR, currentCurrency)}` : 'FREE'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[#0A1535]/60 text-[11px]">
                  <span>Atelier Cedar Box &amp; Muslin Wrapping</span>
                  <span className="font-semibold text-emerald-800">Included</span>
                </div>
                <div className="border-t border-[#0A1535]/10 pt-3 flex justify-between items-baseline text-sm">
                  <span className="font-bold text-[#0A1535]">Total Amount</span>
                  <div className="text-right">
                    <span className="text-lg sm:text-xl font-bold text-[#0A1535]">
                      {formatPrice(payableTotalINR, currentCurrency)}
                    </span>
                    <p className="text-[10px] text-[#0A1535]/45 font-light">All GST &amp; Taxes Included</p>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="pt-2 border-t border-[#0A1535]/10 space-y-2">
                <div className="flex items-center gap-2.5 text-xs text-[#0A1535]/80">
                  <Award className="w-4 h-4 text-[#C9A34A] shrink-0" />
                  <span>100% Silk Mark Certified Pure Silk</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#0A1535]/80">
                  <Package className="w-4 h-4 text-[#C9A34A] shrink-0" />
                  <span>Handloom Pitloom Weaves from Salem &amp; Kanchipuram</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#0A1535]/80">
                  <ShieldCheck className="w-4 h-4 text-[#C9A34A] shrink-0" />
                  <span>Direct UPI Verification &amp; WhatsApp Receipt Dispatch</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
