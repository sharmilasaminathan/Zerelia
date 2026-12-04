import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  User,
  Package,
  Truck,
  Search,
  RefreshCw,
  CheckCircle2,
  Clock,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  LogOut,
  MessageCircle,
  Mail,
  Smartphone,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  logPatronLoginToSupabase,
  fetchPatronOrders,
  fetchOrderByOrderNumberOrPhone,
  SupabaseOrder,
} from '../lib/supabase';
import { sendSupportEmail } from '../utils/emailNotifier';

interface AccountPageProps {
  initialTab?: 'orders' | 'profile';
  onNavigateHome: () => void;
  onNavigateProducts: () => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({
  initialTab = 'orders',
  onNavigateHome,
  onNavigateProducts,
}) => {
  const [savedEmail, setSavedEmail] = useState<string>(() =>
    typeof window !== 'undefined' ? localStorage.getItem('zerelia_patron_email') || '' : ''
  );
  const [savedPhone, setSavedPhone] = useState<string>(() =>
    typeof window !== 'undefined' ? localStorage.getItem('zerelia_patron_phone') || '' : ''
  );
  const [savedName, setSavedName] = useState<string>(() =>
    typeof window !== 'undefined' ? localStorage.getItem('zerelia_patron_name') || '' : ''
  );

  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>(initialTab);
  const [patronOrders, setPatronOrders] = useState<SupabaseOrder[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState<boolean>(false);

  const [copiedAwb, setCopiedAwb] = useState<string | null>(null);
  const [expandedTrackingOrder, setExpandedTrackingOrder] = useState<string | null>(null);
  const [trackingQuery, setTrackingQuery] = useState('');
  const [isSearchingTracking, setIsSearchingTracking] = useState(false);
  const [trackingSearchResult, setTrackingSearchResult] = useState<SupabaseOrder[] | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Sign in form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const loadOrders = useCallback(async () => {
    const phoneOrEmail = savedPhone || savedEmail;
    let localOrders: SupabaseOrder[] = [];
    try {
      const raw = localStorage.getItem('zerelia_orders_history');
      if (raw) localOrders = JSON.parse(raw);
    } catch {}

    if (phoneOrEmail) {
      setIsLoadingOrders(true);
      const cloudOrders = await fetchPatronOrders(phoneOrEmail);
      setPatronOrders(cloudOrders.length > 0 ? cloudOrders : localOrders);
      setIsLoadingOrders(false);
    } else {
      setPatronOrders(localOrders);
    }
  }, [savedPhone, savedEmail]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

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
        setSearchError('No order found matching this Order # or Mobile number.');
        setTrackingSearchResult([]);
      } else {
        setTrackingSearchResult(results);
      }
    } catch {
      setSearchError('Could not retrieve tracking details. Please try again.');
    } finally {
      setIsSearchingTracking(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const cleanEmail = email.trim();
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    const cleanName = name.trim() || 'Valued Patron';

    if (!cleanEmail || !cleanEmail.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (cleanPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setIsSubmitting(true);
    localStorage.setItem('zerelia_patron_email', cleanEmail);
    localStorage.setItem('zerelia_patron_phone', cleanPhone);
    localStorage.setItem('zerelia_patron_name', cleanName);

    setSavedEmail(cleanEmail);
    setSavedPhone(cleanPhone);
    setSavedName(cleanName);

    await logPatronLoginToSupabase(cleanEmail, `+91 ${cleanPhone}`, cleanName);
    sendSupportEmail(`New Zerelia User Signed In: ${cleanName}`, {
      Event: 'New User Sign In / Registration',
      Name: cleanName,
      Email: cleanEmail,
      Phone: `+91 ${cleanPhone}`,
    });

    setIsSubmitting(false);
    setActiveTab('orders');
  };

  const handleSignOut = () => {
    localStorage.removeItem('zerelia_patron_email');
    localStorage.removeItem('zerelia_patron_phone');
    localStorage.removeItem('zerelia_patron_name');
    setSavedEmail('');
    setSavedPhone('');
    setSavedName('');
    setPatronOrders([]);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return { label: 'Confirmed', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200', Icon: CheckCircle2 };
      case 'dispatched':
      case 'shipped':
        return { label: 'Dispatched', cls: 'bg-blue-50 text-blue-800 border-blue-200', Icon: Truck };
      case 'delivered':
        return { label: 'Delivered', cls: 'bg-emerald-100 text-emerald-900 border-emerald-300', Icon: CheckCircle2 };
      case 'payment_failed':
      case 'cancelled':
        return { label: 'Issue / Cancelled', cls: 'bg-rose-50 text-rose-700 border-rose-200', Icon: AlertCircle };
      default:
        return { label: 'Under Verification', cls: 'bg-amber-50 text-amber-800 border-amber-200', Icon: Clock };
    }
  };

  const renderOrderCard = (order: SupabaseOrder, idx: number) => {
    const key = order.id || order.order_number || String(idx);
    const isExpanded = expandedTrackingOrder === key;
    const badge = getStatusBadge(order.status);
    const StatusIcon = badge.Icon;

    return (
      <div
        key={key}
        className="bg-white rounded-2xl border border-[#0A1535]/12 p-4 sm:p-5 shadow-2xs space-y-3"
      >
        <div
          onClick={() => setExpandedTrackingOrder(isExpanded ? null : key)}
          className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#0A1535]/8 cursor-pointer hover:opacity-85 transition-opacity"
        >
          <div>
            <p className="text-xs font-mono font-bold text-[#0A1535]">#{order.order_number}</p>
            <p className="text-[11px] text-[#0A1535]/60">
              {order.created_at ? new Date(order.created_at).toLocaleDateString('en-IN') : 'Recent Order'} · ₹{Number(order.total_amount_inr || 0).toLocaleString('en-IN')}
            </p>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${badge.cls}`}>
            <StatusIcon className="w-3.5 h-3.5" />
            <span>{badge.label}</span>
          </span>
        </div>

        <div className="space-y-2.5">
          {Array.isArray(order.items) &&
            order.items.map((it: any, i: number) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-xl bg-[#FDFBF7] border border-[#0A1535]/8">
                {it.saree?.image && (
                  <img
                    src={it.saree.image}
                    alt={it.saree?.name || 'Saree'}
                    className="w-12 h-14 rounded-lg object-cover border border-[#0A1535]/10 shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-serif font-bold text-[#0A1535] truncate">
                    {it.saree?.name || 'Saree'}
                  </p>
                  <p className="text-[11px] text-[#0A1535]/60 truncate">
                    {it.saree?.category ? `${it.saree.category} · ` : ''}Qty: {it.quantity || 1}
                  </p>
                </div>
                {it.saree?.priceINR && (
                  <p className="text-xs font-bold text-[#0A1535] shrink-0">
                    ₹{(Number(it.saree.priceINR) * Number(it.quantity || 1)).toLocaleString('en-IN')}
                  </p>
                )}
              </div>
            ))}
        </div>

        {order.tracking_number && (
          <div className="p-3 rounded-xl bg-[#0A1535] text-[#FDFBF7] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#C9A34A] block">
                {order.courier_name || 'Courier Partner'}
              </span>
              <span className="font-mono font-bold">AWB: {order.tracking_number}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopyAwb(order.tracking_number!)}
                className="px-2.5 py-1 rounded bg-white/10 hover:bg-[#C9A34A] hover:text-[#0A1535] text-[11px] font-semibold cursor-pointer flex items-center gap-1"
              >
                {copiedAwb === order.tracking_number ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedAwb === order.tracking_number ? 'Copied' : 'Copy'}</span>
              </button>
              {order.tracking_url && (
                <a
                  href={order.tracking_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded bg-[#C9A34A] text-[#0A1535] font-bold text-[11px] flex items-center gap-1"
                >
                  <span>Track</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        )}

        {order.tracking_history && order.tracking_history.length > 0 && (
          <div>
            <button
              type="button"
              onClick={() => setExpandedTrackingOrder(isExpanded ? null : key)}
              className="text-[11px] font-bold text-[#C9A34A] hover:text-[#0A1535] flex items-center gap-1 cursor-pointer"
            >
              <span>{isExpanded ? 'Hide Timeline' : 'View Order Timeline'}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
            {isExpanded && (
              <div className="mt-2.5 pl-3 border-l-2 border-[#C9A34A]/40 space-y-2 text-xs">
                {order.tracking_history.map((ev, j) => (
                  <div key={ev.id || j}>
                    <p className="font-bold text-[#0A1535]">{ev.title}</p>
                    {ev.description && <p className="text-[#0A1535]/70 text-[11px]">{ev.description}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#0A1535] pt-8 sm:pt-12 pb-28 sm:pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#0A1535]/60">
          <button type="button" onClick={onNavigateHome} className="hover:text-[#C9A34A] cursor-pointer inline-flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <span>/</span>
          <span className="text-[#0A1535] font-bold">{activeTab === 'orders' ? 'My Orders' : 'My Account'}</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#0A1535]/10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#0A1535]">
              {savedName ? `Welcome, ${savedName}` : 'Patron Account & Orders'}
            </h1>
            <p className="text-xs text-[#0A1535]/60 mt-1">
              Track live order status updated directly by the Zerelia team.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                activeTab === 'orders' ? 'bg-[#0A1535] text-[#C9A34A]' : 'bg-white border border-[#0A1535]/15 text-[#0A1535]'
              }`}
            >
              <Package className="w-3.5 h-3.5 inline mr-1.5" />
              My Orders
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                activeTab === 'profile' ? 'bg-[#0A1535] text-[#C9A34A]' : 'bg-white border border-[#0A1535]/15 text-[#0A1535]'
              }`}
            >
              <User className="w-3.5 h-3.5 inline mr-1.5" />
              Account
            </button>
          </div>
        </div>

        {/* Direct Order Lookup Box */}
        <form onSubmit={handleDirectTrackingSearch} className="bg-white rounded-2xl border border-[#0A1535]/10 p-4 flex flex-col sm:flex-row gap-2.5 shadow-2xs">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#C9A34A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={trackingQuery}
              onChange={(e) => setTrackingQuery(e.target.value)}
              placeholder="Track any order: Enter Order # (e.g. ZER-123456) or 10-digit Mobile"
              className="w-full pl-9 pr-3 py-2.5 bg-[#FDFBF7] border border-[#0A1535]/15 rounded-xl text-xs focus:border-[#C9A34A] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isSearchingTracking}
            className="px-5 py-2.5 bg-[#0A1535] text-[#C9A34A] font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#0E1E4A] cursor-pointer shrink-0"
          >
            {isSearchingTracking ? 'Searching...' : 'Track Order'}
          </button>
        </form>

        {searchError && <p className="text-xs text-rose-700 font-medium">{searchError}</p>}

        {trackingSearchResult && trackingSearchResult.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-serif font-bold text-[#0A1535]">Tracking Search Results</h2>
            {trackingSearchResult.map((o, idx) => renderOrderCard(o, idx))}
          </div>
        )}

        {activeTab === 'orders' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-serif font-bold text-[#0A1535]">Your Orders ({patronOrders.length})</h2>
              <button
                type="button"
                onClick={loadOrders}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C9A34A] hover:text-[#0A1535] cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingOrders ? 'animate-spin' : ''}`} />
                <span>Refresh Status</span>
              </button>
            </div>

            {patronOrders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#0A1535]/10 p-10 text-center space-y-3">
                <Package className="w-12 h-12 text-[#C9A34A]/40 mx-auto" />
                <p className="text-sm font-serif font-bold text-[#0A1535]">No orders found yet</p>
                <p className="text-xs text-[#0A1535]/60 max-w-sm mx-auto">
                  Sign in with your mobile/email in the Account tab or use the Track Order search box above.
                </p>
                <button
                  type="button"
                  onClick={onNavigateProducts}
                  className="px-6 py-3 bg-[#0A1535] text-[#C9A34A] font-bold text-xs uppercase tracking-wider rounded-xl inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore Sarees</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-3">{patronOrders.map((o, idx) => renderOrderCard(o, idx))}</div>
            )}
          </div>
        ) : savedEmail || savedPhone ? (
          <div className="bg-white rounded-2xl border border-[#0A1535]/10 p-6 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#0A1535]/10">
              <h2 className="text-lg font-serif font-bold text-[#0A1535]">Account Details</h2>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 hover:underline cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-[#FDFBF7] rounded-xl border border-[#0A1535]/10">
                <span className="text-[10px] uppercase tracking-wider text-[#0A1535]/60 block mb-1">Name</span>
                <strong className="text-[#0A1535]">{savedName || 'Valued Patron'}</strong>
              </div>
              <div className="p-3 bg-[#FDFBF7] rounded-xl border border-[#0A1535]/10">
                <span className="text-[10px] uppercase tracking-wider text-[#0A1535]/60 block mb-1">Email</span>
                <strong className="text-[#0A1535] break-all">{savedEmail}</strong>
              </div>
              <div className="p-3 bg-[#FDFBF7] rounded-xl border border-[#0A1535]/10">
                <span className="text-[10px] uppercase tracking-wider text-[#0A1535]/60 block mb-1">Mobile</span>
                <strong className="text-[#0A1535]">+91 {savedPhone}</strong>
              </div>
            </div>
            <a
              href="https://wa.me/917904757469"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp Support (+91 79047 57469)</span>
            </a>
          </div>
        ) : (
          <form onSubmit={handleSignIn} className="bg-white rounded-2xl border border-[#0A1535]/10 p-6 sm:p-8 space-y-4 shadow-2xs max-w-xl">
            <h2 className="text-lg font-serif font-bold text-[#0A1535]">Sign In / Create Account</h2>
            <p className="text-xs text-[#0A1535]/65">
              Enter your details once to view all your orders and receive tracking updates.
            </p>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full p-3 rounded-xl bg-[#FDFBF7] border border-[#0A1535]/20 text-xs focus:border-[#C9A34A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1">Email *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C9A34A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-9 pr-3 p-3 rounded-xl bg-[#FDFBF7] border border-[#0A1535]/20 text-xs focus:border-[#C9A34A] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1">Mobile / WhatsApp (10 digits) *</label>
              <div className="relative">
                <Smartphone className="w-4 h-4 text-[#C9A34A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="79047 57469"
                  className="w-full pl-9 pr-3 p-3 rounded-xl bg-[#FDFBF7] border border-[#0A1535]/20 text-xs focus:border-[#C9A34A] focus:outline-none"
                />
              </div>
            </div>
            {formError && <p className="text-xs text-rose-700 font-semibold">{formError}</p>}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#0A1535] text-[#C9A34A] font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#0E1E4A] cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isSubmitting ? 'Saving...' : 'Continue to My Orders'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
