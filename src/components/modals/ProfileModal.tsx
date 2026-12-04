import React, { useState, useEffect } from 'react';
import {
  X,
  Mail,
  Smartphone,
  CheckCircle2,
  ShieldCheck,
  LogOut,
  MessageCircle,
  ExternalLink,
  User,
  ShoppingBag,
  Clock,
  AlertCircle,
  Package,
  ArrowRight,
  RefreshCw,
  Truck,
  Copy,
  Check,
  MapPin,
  Search,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  logPatronLoginToSupabase,
  fetchPatronOrders,
  fetchOrderByOrderNumberOrPhone,
  SupabaseOrder,
  TrackingHistoryItem
} from '../../lib/supabase';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistCount?: number;
  onOpenWishlist?: () => void;
  onOpenConcierge?: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
}) => {
  // Saved patron state from localStorage
  const [savedEmail, setSavedEmail] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('zerelia_patron_email') || '';
    }
    return '';
  });

  const [savedPhone, setSavedPhone] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('zerelia_patron_phone') || '';
    }
    return '';
  });

  const [savedName, setSavedName] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('zerelia_patron_name') || '';
    }
    return '';
  });

  // Active Tab: 'orders' vs 'profile'
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');
  const [patronOrders, setPatronOrders] = useState<SupabaseOrder[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState<boolean>(false);

  // Tracking state & Direct Lookup
  const [copiedAwb, setCopiedAwb] = useState<string | null>(null);
  const [expandedTrackingOrder, setExpandedTrackingOrder] = useState<string | null>(null);
  const [trackingQuery, setTrackingQuery] = useState('');
  const [isSearchingTracking, setIsSearchingTracking] = useState(false);
  const [trackingSearchResult, setTrackingSearchResult] = useState<SupabaseOrder[] | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  const handleCopyAwb = (awb: string) => {
    navigator.clipboard.writeText(awb);
    setCopiedAwb(awb);
    setTimeout(() => setCopiedAwb(null), 2500);
  };

  const handleDirectTrackingSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingQuery.trim()) return;
    setIsSearchingTracking(true);
    setSearchError(null);
    try {
      const results = await fetchOrderByOrderNumberOrPhone(trackingQuery);
      if (results.length === 0) {
        setSearchError('No order found matching this Order # or Mobile. Please check and try again.');
        setTrackingSearchResult([]);
      } else {
        setTrackingSearchResult(results);
      }
    } catch (err) {
      setSearchError('Could not retrieve tracking details. Please try again.');
    } finally {
      setIsSearchingTracking(false);
    }
  };

  // Load orders when modal opens
  useEffect(() => {
    if (isOpen) {
      const phoneOrEmail = savedPhone || savedEmail;
      // Also always check local storage for recent orders
      let localOrders: SupabaseOrder[] = [];
      try {
        const raw = localStorage.getItem('zerelia_orders_history');
        if (raw) localOrders = JSON.parse(raw);
      } catch (e) {}

      if (phoneOrEmail) {
        setIsLoadingOrders(true);
        fetchPatronOrders(phoneOrEmail).then((orders) => {
          // If cloud has orders, use them; otherwise use localOrders
          if (orders.length > 0) {
            setPatronOrders(orders);
          } else {
            setPatronOrders(localOrders);
          }
          setIsLoadingOrders(false);
        });
      } else {
        setPatronOrders(localOrders);
      }
    }
  }, [isOpen, savedPhone, savedEmail]);

  // Form input state
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  // Atelier Support WhatsApp Link (+91 79047 57469)
  const getAtelierWhatsAppUrl = (patronName: string = '', patronPhone: string = '') => {
    const text = `Namaste ZERÈLIA Atelier,\n\nI am contacting from my patron account.\nPatron Name: ${patronName || 'Valued Patron'}\nRegistered Mobile: +91 ${patronPhone}\n\nI would like styling assistance / order support for pure handloom silk sarees.`;
    return `https://wa.me/917904757469?text=${encodeURIComponent(text)}`;
  };

  // WhatsApp link for Payment Issue (+91 79047 57469)
  const getPaymentHelpWhatsAppUrl = (order: SupabaseOrder) => {
    const text = `Namaste ZERÈLIA Atelier,\n\nI am contacting regarding my Order #${order.order_number} (Amount: ₹${order.total_amount_inr?.toLocaleString('en-IN')}).\nThe payment status shows as 'Verification Issue / Failed'.\n\nPatron Name: ${order.customer_name}\nMobile: ${order.customer_phone}\n${order.utr_number ? `Submitted UTR: ${order.utr_number}` : ''}\n\nKindly assist me in verifying my payment. Thank you!`;
    return `https://wa.me/917904757469?text=${encodeURIComponent(text)}`;
  };

  // Render Order Tracking Card (Used for both Patron Orders and Direct Tracking Searches)
  const renderOrderCard = (order: SupabaseOrder, idx: number) => {
    const isExpanded = expandedTrackingOrder === (order.id || order.order_number);
    const hasTracking = Boolean(order.tracking_number);
    const history = order.tracking_history || [];

    // Stepper determination
    const isPlaced = true;
    const isConfirmed = order.status === 'confirmed' || hasTracking || order.status === 'dispatched' || order.status === 'out_for_delivery' || order.status === 'delivered';
    const isShipped = hasTracking || order.status === 'dispatched' || order.status === 'in_transit' || order.status === 'out_for_delivery' || order.status === 'delivered';
    const isOutForDelivery = order.status === 'out_for_delivery' || order.status === 'delivered';
    const isDelivered = order.status === 'delivered';

    return (
      <div
        key={order.id || order.order_number || idx}
        className="p-4 bg-white rounded-xl border border-[#0A1535]/15 shadow-sm space-y-3"
      >
        {/* Order Header */}
        <div className="flex items-center justify-between pb-2 border-b border-[#0A1535]/10">
          <div>
            <span className="text-[10px] text-[#0A1535]/50 uppercase font-semibold block">Order ID</span>
            <span className="font-mono font-bold text-xs text-[#0A1535]">
              #{order.order_number}
            </span>
            <span className="text-[9.5px] text-[#0A1535]/50 block">
              {order.created_at ? new Date(order.created_at).toLocaleDateString() : 'Recent'}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-[#0A1535]/50 uppercase font-semibold block">Total Amount</span>
            <span className="font-bold text-xs text-[#0A1535]">
              ₹{order.total_amount_inr?.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Purchased Items */}
        <div className="text-xs text-[#0A1535]/80 space-y-1 bg-[#FDFBF7] p-2.5 rounded-lg border border-[#0A1535]/5">
          {order.items?.map((item, iIdx) => (
            <p key={iIdx} className="line-clamp-1 font-medium text-[11.5px]">
              • {item.saree?.name} (Qty: {item.quantity})
            </p>
          ))}
        </div>

        {/* Status Messages */}
        <div>
          {order.status === 'pending_verification' && (
            <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <Clock className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
                <span>Payment Under Verification</span>
              </div>
              <p className="text-[10.5px] text-amber-800 font-light">
                Our atelier team is verifying your payment with the bank. Saree is reserved for you.
              </p>
            </div>
          )}

          {order.status === 'confirmed' && !hasTracking && (
            <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>Order Confirmed · Packing in Progress</span>
              </div>
              <p className="text-[10.5px] text-emerald-800 font-light">
                Payment verified! Handloom quality check underway. Unique courier AWB will be updated once dispatched.
              </p>
            </div>
          )}

          {order.status === 'payment_failed' && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-300 text-rose-900 text-xs space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-rose-800">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Payment Verification Issue</span>
              </div>
              <p className="text-[11px] text-rose-800 leading-relaxed font-light">
                We could not verify the payment for this order. Please connect with our team on WhatsApp with your payment screenshot to confirm:
              </p>
              <a
                href={getPaymentHelpWhatsAppUrl(order)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>Connect on WhatsApp to Resolve</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        {/* ======================================================== */}
        {/* COURIER SHIPMENT TRACKING CARD */}
        {/* ======================================================== */}
        {hasTracking ? (
          <div className="p-3.5 rounded-xl bg-[#0A1535] text-[#F8F5ED] space-y-3 border border-[#C9A34A]/30 shadow-xs">
            {/* Courier Name & AWB */}
            <div className="flex items-start justify-between gap-2 border-b border-[#C9A34A]/20 pb-2.5">
              <div>
                <span className="text-[9.5px] uppercase font-bold text-[#C9A34A] tracking-wider block">
                  Courier Partner
                </span>
                <div className="font-serif font-bold text-sm text-[#F8F5ED] flex items-center gap-1.5 mt-0.5">
                  <Truck className="w-4 h-4 text-[#C9A34A]" />
                  <span>{order.courier_name || 'Local Courier'}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-mono text-xs font-bold text-[#E2C98A]">
                    AWB: {order.tracking_number}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyAwb(order.tracking_number!)}
                    className="p-1 rounded bg-[#060D20] text-[#C9A34A] hover:bg-[#C9A34A] hover:text-[#0A1535] transition-all cursor-pointer flex items-center gap-1 text-[10px] px-1.5"
                    title="Copy Tracking Number"
                  >
                    {copiedAwb === order.tracking_number ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {order.tracking_url && (
                <a
                  href={order.tracking_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#C9A34A] text-[#0A1535] font-bold text-[11px] uppercase tracking-wider hover:bg-[#D4AF37] transition-all shrink-0 shadow-xs"
                >
                  <span>Track Online</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {/* Shipment & Delivery Dates */}
            <div className="grid grid-cols-2 gap-2 text-[10.5px] text-[#D9D4C8]/80">
              <div>
                <span className="text-[9.5px] text-[#C9A34A] uppercase font-semibold block">Shipment Date</span>
                <span>{order.shipped_date || 'Dispatched'}</span>
              </div>
              <div>
                <span className="text-[9.5px] text-[#C9A34A] uppercase font-semibold block">Estimated Delivery</span>
                <span>{order.estimated_delivery_date || 'Standard Delivery (2-4 Days)'}</span>
              </div>
            </div>

            {/* Delayed / Alert Notice if present */}
            {order.status === 'delayed' && (
              <div className="p-2 rounded bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[11px] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Delivery Delayed: Courier is in transit. Our team is monitoring progress.</span>
              </div>
            )}

            {order.status === 'delivery_attempted' && (
              <div className="p-2 rounded bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[11px] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Delivery Attempted: Delivery agent attempted delivery. Reattempt scheduled.</span>
              </div>
            )}

            {/* 5-Step Visual Stepper */}
            <div className="pt-2">
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#C9A34A] block mb-2">
                Live Shipment Progress
              </span>
              <div className="grid grid-cols-5 gap-1 text-center">
                <div className="space-y-1">
                  <div className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isPlaced ? 'bg-emerald-500 text-white' : 'bg-white/20 text-white/50'
                  }`}>
                    ✓
                  </div>
                  <span className="text-[9px] text-[#D9D4C8] block leading-tight font-medium">Placed</span>
                </div>

                <div className="space-y-1">
                  <div className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isConfirmed ? 'bg-emerald-500 text-white' : 'bg-white/20 text-white/50'
                  }`}>
                    ✓
                  </div>
                  <span className="text-[9px] text-[#D9D4C8] block leading-tight font-medium">Packed</span>
                </div>

                <div className="space-y-1">
                  <div className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isShipped ? 'bg-[#C9A34A] text-[#0A1535] ring-2 ring-[#C9A34A]/50' : 'bg-white/20 text-white/50'
                  }`}>
                    <Truck className="w-3 h-3" />
                  </div>
                  <span className="text-[9px] text-[#D9D4C8] block leading-tight font-medium">Dispatched</span>
                </div>

                <div className="space-y-1">
                  <div className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isOutForDelivery ? 'bg-emerald-500 text-white animate-pulse' : 'bg-white/20 text-white/50'
                  }`}>
                    {isOutForDelivery ? '✓' : '4'}
                  </div>
                  <span className="text-[9px] text-[#D9D4C8] block leading-tight font-medium">Out for Delivery</span>
                </div>

                <div className="space-y-1">
                  <div className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isDelivered ? 'bg-emerald-500 text-white' : 'bg-white/20 text-white/50'
                  }`}>
                    {isDelivered ? '🎁' : '5'}
                  </div>
                  <span className="text-[9px] text-[#D9D4C8] block leading-tight font-medium">Delivered</span>
                </div>
              </div>
            </div>

            {/* Detailed Tracking Activity Log (Expandable) */}
            {history.length > 0 && (
              <div className="pt-2 border-t border-[#C9A34A]/20">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedTrackingOrder(
                      isExpanded ? null : (order.id || order.order_number)
                    )
                  }
                  className="w-full flex items-center justify-between text-[11px] text-[#C9A34A] hover:underline cursor-pointer py-1"
                >
                  <span className="font-semibold">
                    Detailed Movement History ({history.length} updates)
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-2 space-y-2 pt-2 border-t border-[#C9A34A]/10 max-h-48 overflow-y-auto">
                    {history
                      .slice()
                      .reverse()
                      .map((event, eIdx) => (
                        <div
                          key={event.id || eIdx}
                          className="p-2 rounded bg-[#060D20] border border-[#C9A34A]/15 text-[11px] space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#E2C98A]">
                              {event.title}
                            </span>
                            <span className="text-[9.5px] text-[#D9D4C8]/60">
                              {event.timestamp ? new Date(event.timestamp).toLocaleString() : ''}
                            </span>
                          </div>
                          {event.location && (
                            <div className="text-[10px] text-[#D9D4C8] flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#C9A34A]" />
                              <span>{event.location}</span>
                            </div>
                          )}
                          {event.description && (
                            <p className="text-[10px] text-[#D9D4C8]/70 italic">
                              {event.description}
                            </p>
                          )}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Not Shipped Yet */
          order.status !== 'payment_failed' && (
            <div className="p-3 rounded-xl bg-[#FDFBF7] border border-[#C9A34A]/20 text-[11px] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#0A1535]">
                <Package className="w-3.5 h-3.5 text-[#C9A34A]" />
                <span>Handloom Quality Inspection &amp; Cedar Packing</span>
              </div>
              <p className="text-[#0A1535]/70 text-[10.5px] font-light leading-relaxed">
                Your saree is being carefully inspected and hand-packed. As soon as the parcel is booked at the local courier office, your unique AWB tracking number and live status will appear here.
              </p>
            </div>
          )
        )}
      </div>
    );
  };
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate Email
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }

    // Validate Compulsory Mobile Number
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number (Compulsory for delivery & WhatsApp updates).');
      return;
    }

    setIsSubmitting(true);

    const displayName = name.trim() || cleanEmail.split('@')[0];

    // Save details to localStorage for checkout prefill & persistence
    localStorage.setItem('zerelia_patron_email', cleanEmail);
    localStorage.setItem('zerelia_patron_phone', cleanPhone);
    localStorage.setItem('zerelia_patron_name', displayName);

    setSavedEmail(cleanEmail);
    setSavedPhone(cleanPhone);
    setSavedName(displayName);

    // Log patron to Supabase
    logPatronLoginToSupabase(`+91 ${cleanPhone}`, `${displayName} (${cleanEmail})`);

    setIsSubmitting(false);
  };

  // Sign out / switch account
  const handleLogout = () => {
    localStorage.removeItem('zerelia_patron_email');
    localStorage.removeItem('zerelia_patron_phone');
    localStorage.removeItem('zerelia_patron_name');
    setSavedEmail('');
    setSavedPhone('');
    setSavedName('');
    setEmail('');
    setPhone('');
    setName('');
    setError(null);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity cursor-pointer"
      />

      <div className="relative bg-[#FCFAF6] text-[#0A1535] rounded-xl max-w-md w-full max-h-[90vh] overflow-hidden shadow-2xl border border-[#C9A34A]/40 z-10 flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#0A1535] text-[#F8F5ED] flex items-center justify-between border-b border-[#C9A34A]/30 shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C9A34A]" />
            <div>
              <h2 className="text-sm font-serif font-bold uppercase tracking-wider text-[#F8F5ED]">
                Patron Boutique &amp; Order Tracking
              </h2>
              <p className="text-[10px] text-[#C9A34A] tracking-wider">
                {savedEmail || savedPhone
                  ? 'Orders, Live Courier Tracking & Account'
                  : 'Track Your Order or Sign In'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#F8F5ED]/70 hover:text-[#C9A34A] transition-colors cursor-pointer rounded-lg hover:bg-white/10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Direct Order Tracking Search Bar (Available to everyone) */}
        <div className="p-3 bg-[#060D20] border-b border-[#C9A34A]/25 shrink-0">
          <form onSubmit={handleDirectTrackingSearch} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#C9A34A] absolute left-3 top-2.5" />
              <input
                type="text"
                value={trackingQuery}
                onChange={(e) => setTrackingQuery(e.target.value)}
                placeholder="Track by Order # or Mobile (e.g. 9715058175)..."
                className="w-full bg-[#0A1535] border border-[#C9A34A]/30 rounded-lg py-1.5 pl-8 pr-3 text-xs text-[#FDFBF7] placeholder:text-[#D9D4C8]/50 focus:outline-none focus:border-[#C9A34A]"
              />
            </div>
            <button
              type="submit"
              disabled={isSearchingTracking || !trackingQuery.trim()}
              className="py-1.5 px-3 bg-[#C9A34A] hover:bg-[#D4AF37] text-[#0A1535] text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer disabled:opacity-50 shrink-0"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>{isSearchingTracking ? 'Searching...' : 'Track'}</span>
            </button>
          </form>

          {searchError && (
            <p className="text-[10.5px] text-rose-400 mt-1.5 px-1">{searchError}</p>
          )}

          {trackingSearchResult && trackingSearchResult.length > 0 && (
            <div className="mt-2 flex items-center justify-between text-[10.5px] text-[#C9A34A] px-1">
              <span>Found {trackingSearchResult.length} order(s) for "{trackingQuery}"</span>
              <button
                type="button"
                onClick={() => setTrackingSearchResult(null)}
                className="hover:underline text-[10px] text-[#D9D4C8]/60 cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Top Tab Bar if Logged In */}
        {(savedEmail || savedPhone) && (
          <div className="flex border-b border-[#0A1535]/10 bg-white shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab('orders');
                setTrackingSearchResult(null);
              }}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'orders'
                  ? 'border-[#C9A34A] text-[#0A1535] bg-[#FDFBF7]'
                  : 'border-transparent text-[#0A1535]/50 hover:text-[#0A1535]'
              }`}
            >
              <Package className="w-4 h-4 text-[#C9A34A]" />
              <span>My Orders ({patronOrders.length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('profile');
                setTrackingSearchResult(null);
              }}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'profile'
                  ? 'border-[#C9A34A] text-[#0A1535] bg-[#FDFBF7]'
                  : 'border-transparent text-[#0A1535]/50 hover:text-[#0A1535]'
              }`}
            >
              <User className="w-4 h-4 text-[#C9A34A]" />
              <span>Patron Profile</span>
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {savedEmail || savedPhone ? (
            activeTab === 'orders' ? (
              /* TAB 1: ORDER HISTORY */
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-bold tracking-wider text-[#0A1535]/70">
                    Your Placed Orders
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsLoadingOrders(true);
                      fetchPatronOrders(savedPhone || savedEmail).then((orders) => {
                        setPatronOrders(orders);
                        setIsLoadingOrders(false);
                      });
                    }}
                    className="text-[11px] text-[#C9A34A] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${isLoadingOrders ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                </div>

                {isLoadingOrders ? (
                  <div className="py-12 text-center text-xs text-[#0A1535]/60">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-[#C9A34A]" />
                    <span>Loading your orders...</span>
                  </div>
                ) : patronOrders.length === 0 ? (
                  <div className="text-center py-10 px-4 bg-white rounded-xl border border-[#0A1535]/10 space-y-2">
                    <ShoppingBag className="w-10 h-10 text-[#C9A34A]/40 mx-auto" />
                    <p className="text-xs font-bold text-[#0A1535]">No orders placed yet</p>
                    <p className="text-[11px] text-[#0A1535]/60 font-light">
                      Orders placed on this device with mobile +91 {savedPhone} will show here with live dispatch updates.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* If Direct Search Active */}
                    {trackingSearchResult && trackingSearchResult.length > 0 ? (
                      <div className="space-y-3">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#C9A34A] bg-[#0A1535] p-2.5 rounded-lg text-center flex items-center justify-between">
                          <span>Search Results for "{trackingQuery}"</span>
                          <button
                            type="button"
                            onClick={() => setTrackingSearchResult(null)}
                            className="text-[10px] text-white/70 hover:text-white underline cursor-pointer"
                          >
                            Clear
                          </button>
                        </div>
                        {trackingSearchResult.map((order, idx) => renderOrderCard(order, idx))}
                      </div>
                    ) : (
                      patronOrders.map((order, idx) => renderOrderCard(order, idx))
                    )}
                  </div>
                )}
              </div>
            ) : (
              /* TAB 2: PROFILE ACCOUNT */
              <div className="text-center py-2 space-y-3.5">
                <div className="w-14 h-14 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8 text-[#C9A34A]" />
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#C9A34A] block mb-0.5">
                    Verified Patron Account
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#0A1535]">
                    {savedName || 'Valued Patron'}
                  </h3>
                  <p className="text-xs text-[#0A1535]/80 mt-1 font-mono">
                    {savedEmail}
                  </p>
                  <p className="text-xs text-[#0A1535]/65 mt-0.5">
                    Mobile: <strong>+91 {savedPhone}</strong>
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  {/* 1-Click WhatsApp Atelier Chat (+91 79047 57469) */}
                  <a
                    href={getAtelierWhatsAppUrl(savedName, savedPhone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Chat with Atelier on WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full py-2 px-4 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 text-[11px] font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                  >
                    Sign In with Another Account
                  </button>
                </div>
              </div>
            )
          ) : (
            <div className="space-y-4">
              {/* If Direct Search performed while not signed in */}
              {trackingSearchResult && trackingSearchResult.length > 0 && (
                <div className="space-y-3 pb-3 border-b border-[#0A1535]/15">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#C9A34A] bg-[#0A1535] p-2.5 rounded-lg text-center flex items-center justify-between">
                    <span>Search Results for "{trackingQuery}"</span>
                    <button
                      type="button"
                      onClick={() => setTrackingSearchResult(null)}
                      className="text-[10px] text-white/70 hover:text-white underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                  {trackingSearchResult.map((order, idx) => renderOrderCard(order, idx))}
                </div>
              )}

              {/* Registration Form: Email + Compulsory Mobile */}
              <form onSubmit={handleSignIn} className="space-y-3.5">
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  Patron Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#0A1535]/40 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarohi Deshmukh"
                    className="w-full bg-white border border-[#0A1535]/20 rounded-lg p-2.5 pl-9 text-xs font-medium text-[#0A1535] focus:outline-none focus:border-[#C9A34A]"
                  />
                </div>
              </div>

              {/* Email Address (Primary) */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#0A1535]/40 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="patron@example.com"
                    autoFocus
                    className="w-full bg-white border border-[#0A1535]/20 rounded-lg p-2.5 pl-9 text-xs font-medium text-[#0A1535] focus:outline-none focus:border-[#C9A34A]"
                  />
                </div>
                <p className="text-[10px] text-[#0A1535]/50 mt-0.5">
                  Order receipts and atelier notifications will be sent here.
                </p>
              </div>

              {/* Mobile Number (Compulsory) */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  WhatsApp Mobile Number *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs font-bold text-[#0A1535]/50">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="98765 43210"
                    className="w-full bg-white border border-[#0A1535]/20 rounded-lg p-2.5 pl-11 text-xs font-semibold text-[#0A1535] focus:outline-none focus:border-[#C9A34A]"
                  />
                </div>
                <p className="text-[10px] text-amber-800 font-medium mt-0.5">
                  Compulsory for courier dispatch &amp; WhatsApp order bills.
                </p>
              </div>

              {error && (
                <p className="text-xs text-rose-700 font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-[#0A1535] hover:bg-[#0E1E4A] text-[#C9A34A] border border-[#C9A34A]/40 font-bold text-xs uppercase tracking-widest rounded-lg transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Connecting...' : 'Sign In & Connect WhatsApp'}</span>
              </button>

              <div className="p-2.5 bg-[#0A1535]/5 rounded-lg border border-[#C9A34A]/20 flex items-center gap-2 text-[10.5px] text-[#0A1535]/70">
                <ShieldCheck className="w-4 h-4 text-[#C9A34A] shrink-0" />
                <span>Zero spam guarantee. 100% private &amp; encrypted.</span>
              </div>
            </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
