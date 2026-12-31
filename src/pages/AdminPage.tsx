import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  MessageSquare,
  Database,
  Plus,
  Search,
  ArrowLeft,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Clock,
  ExternalLink,
  Edit2,
  Trash2,
  Eye,
  RefreshCw,
  Copy,
  Check,
  Phone,
  MapPin,
  Calendar,
  X,
  Printer,
  ShieldCheck,
  AlertCircle,
  Lock,
  Unlock,
  KeyRound,
  LogOut,
  EyeOff,
  MessageCircle,
  ImageIcon,
  ZoomIn,
  CheckCircle,
  XCircle,
  Truck,
  Send,
  Navigation,
  FileText,
} from 'lucide-react';
import { SareeProduct, CategoryItem, SareeCategory } from '../types';
import {
  DEFAULT_CATEGORIES,
  fetchOrdersFromSupabase,
  updateOrderStatusInSupabase,
  updateOrderShipmentInSupabase,
  saveSareeToSupabase,
  deleteSareeFromSupabase,
  fetchInquiriesFromSupabase,
  updateInquiryStatusInSupabase,
  saveCategoryToSupabase,
  checkSupabaseHealth,
  SupabaseOrder,
  TrackingHistoryItem
} from '../lib/supabase';
import { formatPrice } from '../data/sareesData';

interface AdminPageProps {
  sarees: SareeProduct[];
  onUpdateSarees: (sarees: SareeProduct[]) => void;
  onNavigateHome: () => void;
}

type TabType = 'overview' | 'sarees' | 'daily-drops' | 'categories' | 'orders' | 'inquiries' | 'database';

export const AdminPage: React.FC<AdminPageProps> = ({
  sarees,
  onUpdateSarees,
  onNavigateHome,
}) => {
  const ADMIN_EMAIL = 'sitaram0316@gmail.com';
  const ADMIN_PASSWORD = 'admin@123';

  // Master Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('zerelia_admin_auth') === 'true';
  });
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);

    setTimeout(() => {
      if (
        loginEmail.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
        loginPassword === ADMIN_PASSWORD
      ) {
        sessionStorage.setItem('zerelia_admin_auth', 'true');
        setIsAuthenticated(true);
        showNotification('Welcome, Master Artisan Admin!');
      } else {
        setLoginError('Invalid credentials! Please verify email and password.');
      }
      setIsLoggingIn(false);
    }, 300);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('zerelia_admin_auth');
    setIsAuthenticated(false);
    setLoginPassword('');
    showNotification('Securely logged out from Atelier Portal.');
  };

  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Supabase Status State
  const [dbStatus, setDbStatus] = useState<{ online: boolean; message: string }>({
    online: false,
    message: 'Checking Supabase health...'
  });
  const [isCheckingDb, setIsCheckingDb] = useState(false);

  // Categories State
  const [categories, setCategories] = useState<CategoryItem[]>(DEFAULT_CATEGORIES);

  // Orders State
  const [orders, setOrders] = useState<SupabaseOrder[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<SupabaseOrder | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Manual Courier Dispatch State
  const COURIER_PRESETS = [
    { name: 'ST Courier', url: 'https://stcourier.com/track' },
    { name: 'The Professional Couriers', url: 'https://www.tpcindia.com/' },
    { name: 'India Post Speed Post', url: 'https://www.indiapost.gov.in/_layouts/15/dpt.cpt.tracking/trackconsignment.aspx' },
    { name: 'DTDC Courier', url: 'https://www.dtdc.in/tracking.asp' },
    { name: 'Franch Express', url: 'https://www.franchexpress.com/' },
    { name: 'Shree Maruti Courier', url: 'https://www.shreemaruti.com/track-your-shipment' },
    { name: 'Delhivery', url: 'https://www.delhivery.com/tracking' },
    { name: 'Blue Dart', url: 'https://www.bluedart.com/tracking' },
    { name: 'Other Local Courier', url: '' }
  ];

  const [courierName, setCourierName] = useState('ST Courier');
  const [customCourier, setCustomCourier] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingUrl, setTrackingUrl] = useState('https://stcourier.com/track');
  const [shippedDate, setShippedDate] = useState('');
  const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState('');
  const [isEditingShipment, setIsEditingShipment] = useState(false);
  const [isSavingShipment, setIsSavingShipment] = useState(false);

  // Manual Tracking Update State
  const [newEventStatus, setNewEventStatus] = useState<
    'in_transit' | 'out_for_delivery' | 'delivered' | 'delayed' | 'delivery_attempted' | 'returned_to_sender'
  >('in_transit');
  const [newEventLocation, setNewEventLocation] = useState('');
  const [newEventDescription, setNewEventDescription] = useState('');

  // Sync state whenever selectedOrder changes
  useEffect(() => {
    if (selectedOrder) {
      const existingCourier = selectedOrder.courier_name || 'ST Courier';
      const isKnownPreset = COURIER_PRESETS.some((p) => p.name === existingCourier);
      if (isKnownPreset) {
        setCourierName(existingCourier);
        setCustomCourier('');
      } else if (existingCourier) {
        setCourierName('Other Local Courier');
        setCustomCourier(existingCourier);
      } else {
        setCourierName('ST Courier');
        setCustomCourier('');
      }

      setTrackingNumber(selectedOrder.tracking_number || '');
      setTrackingUrl(selectedOrder.tracking_url || 'https://stcourier.com/track');
      setShippedDate(selectedOrder.shipped_date || new Date().toISOString().slice(0, 10));
      setEstimatedDeliveryDate(selectedOrder.estimated_delivery_date || '');
      setIsEditingShipment(!selectedOrder.tracking_number);
      setNewEventLocation('');
      setNewEventDescription('');
    }
  }, [selectedOrder]);

  // Inquiries State
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [isLoadingInquiries, setIsLoadingInquiries] = useState(false);

  // Filter & Search
  const [sareeSearch, setSareeSearch] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');

  // Modals
  const [isAddSareeModalOpen, setIsAddSareeModalOpen] = useState(false);
  const [editingSaree, setEditingSaree] = useState<SareeProduct | null>(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);

  // Notification Toast
  const [toast, setToast] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  const showNotification = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // Check Supabase Health on Mount
  const runHealthCheck = async () => {
    setIsCheckingDb(true);
    const health = await checkSupabaseHealth();
    setDbStatus(health);
    setIsCheckingDb(false);
  };

  // Load Orders & Inquiries
  const loadData = async () => {
    setIsLoadingOrders(true);
    setIsLoadingInquiries(true);

    const [fetchedOrders, fetchedInquiries] = await Promise.all([
      fetchOrdersFromSupabase(),
      fetchInquiriesFromSupabase()
    ]);

    setOrders(fetchedOrders);
    setInquiries(fetchedInquiries);
    setIsLoadingOrders(false);
    setIsLoadingInquiries(false);
  };

  useEffect(() => {
    runHealthCheck();
    loadData();
  }, []);

  // Form State for Add/Edit Saree
  const [sareeForm, setSareeForm] = useState({
    name: '',
    category: 'Fusion Semi Kanchi Silk' as SareeCategory,
    origin: 'Kanchipuram, Tamil Nadu',
    originalPriceINR: 1000,
    discountPercentage: 5,
    priceINR: 950,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: '',
    fabric: 'Pure Semi Kanchi Silk',
    zariType: '24K Gold Tested Zari',
    color: 'Royal Navy & Sandal Gold',
    description: '',
    inStock: true,
    isBestseller: false,
    isNewArrival: false,
    weaveTimeHours: 120
  });

  const handleOriginalPriceChange = (originalPrice: number) => {
    const discount = sareeForm.discountPercentage ?? 5;
    const actualPrice = Math.round(originalPrice - (originalPrice * discount) / 100);
    setSareeForm((prev) => ({
      ...prev,
      originalPriceINR: originalPrice,
      priceINR: actualPrice,
    }));
  };

  const handleDiscountChange = (discount: number) => {
    const originalPrice = sareeForm.originalPriceINR || 1000;
    const actualPrice = Math.round(originalPrice - (originalPrice * discount) / 100);
    setSareeForm((prev) => ({
      ...prev,
      discountPercentage: discount,
      priceINR: actualPrice,
    }));
  };

  const handleActualPriceChange = (actualPrice: number) => {
    const originalPrice = sareeForm.originalPriceINR || 1000;
    const discount = originalPrice > 0 ? Math.round(((originalPrice - actualPrice) / originalPrice) * 100) : 0;
    setSareeForm((prev) => ({
      ...prev,
      priceINR: actualPrice,
      discountPercentage: Math.max(discount, 0),
    }));
  };

  // Form State for Category
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    slug: '',
    tagline: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    display_order: categories.length + 1
  });

  const handleOpenAddSaree = (isDailyDrop: boolean = false) => {
    setEditingSaree(null);
    setSareeForm({
      name: '',
      category: categories[0]?.name as SareeCategory || 'Fusion Semi Kanchi Silk',
      origin: 'Kanchipuram, Tamil Nadu',
      originalPriceINR: 1000,
      discountPercentage: 5,
      priceINR: 950,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
      secondaryImage: '',
      fabric: 'Pure Semi Kanchi Silk',
      zariType: '24K Gold Tested Zari',
      color: 'Royal Navy & Sandal Gold',
      description: isDailyDrop
        ? "Special Today's Drop: Exquisite master weave dropped today featuring royal temple border and pure silk luster."
        : 'Handcrafted master weave featuring royal zari pallu and rich silk luster.',
      inStock: true,
      isBestseller: false,
      isNewArrival: isDailyDrop,
      weaveTimeHours: 120
    });
    setIsAddSareeModalOpen(true);
  };

  const handleToggleDailyDrop = async (saree: SareeProduct) => {
    const isNowDailyDrop = !saree.isNewArrival && !saree.tags?.includes("Today's Drop");
    let updatedTags = saree.tags || [];
    if (isNowDailyDrop) {
      if (!updatedTags.includes("Today's Drop")) {
        updatedTags = ["Today's Drop", ...updatedTags];
      }
    } else {
      updatedTags = updatedTags.filter((t) => t !== "Today's Drop");
    }

    const updatedSaree: SareeProduct = {
      ...saree,
      isNewArrival: isNowDailyDrop,
      tags: updatedTags
    };

    const updatedList = sarees.map((s) => (s.id === saree.id ? updatedSaree : s));
    onUpdateSarees(updatedList);

    const newRegCount = updatedList.filter((s) => !s.isNewArrival && !s.tags?.includes("Today's Drop")).length;
    const newDropCount = updatedList.filter((s) => s.isNewArrival || s.tags?.includes("Today's Drop")).length;

    showNotification(
      isNowDailyDrop
        ? `✨ Moved "${saree.name}" to Daily Drops (${newDropCount})! (Sarees Catalog: ${newRegCount})`
        : `📦 Moved "${saree.name}" to All Sarees / Products (${newRegCount})! (Daily Drops: ${newDropCount})`
    );
    const res = await saveSareeToSupabase(updatedSaree);
    if (!res.success) {
      showNotification(`Cloud DB save failed: ${res.error || 'Check Supabase sarees RLS policy'}`);
    }
  };

  const handleOpenEditSaree = (saree: SareeProduct) => {
    setEditingSaree(saree);
    const origPrice = saree.originalPriceINR || 1000;
    const actPrice = saree.priceINR || 950;
    const discount = saree.discountPercentage !== undefined
      ? saree.discountPercentage
      : (origPrice > 0 ? Math.round(((origPrice - actPrice) / origPrice) * 100) : 5);

    setSareeForm({
      name: saree.name,
      category: saree.category,
      origin: saree.origin,
      originalPriceINR: origPrice,
      discountPercentage: discount,
      priceINR: actPrice,
      image: saree.image,
      secondaryImage: saree.secondaryImage || '',
      fabric: saree.fabric,
      zariType: saree.zariType,
      color: saree.color,
      description: saree.description,
      inStock: saree.inStock,
      isBestseller: !!saree.isBestseller,
      isNewArrival: !!saree.isNewArrival,
      weaveTimeHours: saree.weaveTimeHours
    });
    setIsAddSareeModalOpen(true);
  };

  const handleSaveSaree = async (e: React.FormEvent) => {
    e.preventDefault();

    // Constraint validation: price strictly between ₹500 and ₹2000
    if (sareeForm.priceINR < 500 || sareeForm.priceINR > 2000) {
      alert('Price must be between ₹500 and ₹2,000 as per ZERÈLIA royal luxury standards.');
      return;
    }

    const sareeId = editingSaree ? editingSaree.id : `saree-${Date.now()}`;
    let tags = editingSaree?.tags ? [...editingSaree.tags] : ['100% Silk Mark Certified', 'Handloom Heritage'];
    if (sareeForm.isNewArrival) {
      if (!tags.includes("Today's Drop")) tags.unshift("Today's Drop");
    } else {
      tags = tags.filter((t) => t !== "Today's Drop");
    }

    const newSaree: SareeProduct = {
      id: sareeId,
      name: sareeForm.name.trim(),
      category: sareeForm.category,
      origin: sareeForm.origin.trim(),
      priceINR: Number(sareeForm.priceINR),
      originalPriceINR: Number(sareeForm.originalPriceINR) || 1000,
      discountPercentage: Number(sareeForm.discountPercentage) ?? 5,
      image: sareeForm.image.trim(),
      secondaryImage: sareeForm.secondaryImage.trim() || undefined,
      tags: tags,
      isBestseller: sareeForm.isBestseller,
      isNewArrival: sareeForm.isNewArrival,
      weaveTimeHours: Number(sareeForm.weaveTimeHours) || 120,
      fabric: sareeForm.fabric.trim(),
      zariType: sareeForm.zariType.trim(),
      length: '5.5 meters',
      blouseDetails: '0.8 meters unstitched matching brocade silk blouse piece included',
      careInstructions: 'Dry Clean Only',
      rating: editingSaree?.rating || 4.9,
      reviewsCount: editingSaree?.reviewsCount || 28,
      description: sareeForm.description.trim(),
      drapeStyleRecommendation: 'Classic Nivi Royal Drape',
      inStock: sareeForm.inStock,
      occasions: ['Bridal', 'Festive'],
      color: sareeForm.color.trim()
    };

    let updatedList: SareeProduct[];
    if (editingSaree) {
      updatedList = sarees.map((s) => (s.id === editingSaree.id ? newSaree : s));
    } else {
      updatedList = [newSaree, ...sarees];
    }

    onUpdateSarees(updatedList);
    setIsAddSareeModalOpen(false);
    showNotification(editingSaree ? 'Saree updated successfully!' : 'New Saree added to collection!');

    // Sync to Supabase
    const res = await saveSareeToSupabase(newSaree);
    if (!res.success) {
      console.warn('[Admin] Local state updated, Supabase sync message:', res.error);
    }
  };

  const handleDeleteSaree = async (saree: SareeProduct) => {
    if (window.confirm(`Are you sure you want to remove "${saree.name}" from the boutique collection?`)) {
      try {
        const deletedRaw = localStorage.getItem('zerelia_deleted_sarees');
        const deletedIds: string[] = deletedRaw ? JSON.parse(deletedRaw) : [];
        if (!deletedIds.includes(saree.id)) {
          deletedIds.push(saree.id);
          localStorage.setItem('zerelia_deleted_sarees', JSON.stringify(deletedIds));
        }
      } catch {}
      const updated = sarees.filter((s) => s.id !== saree.id);
      onUpdateSarees(updated);
      showNotification('Saree removed.');
      await deleteSareeFromSupabase(saree.id);
    }
  };

  const handleToggleStock = async (saree: SareeProduct) => {
    const updatedSaree = { ...saree, inStock: !saree.inStock };
    const updatedList = sarees.map((s) => (s.id === saree.id ? updatedSaree : s));
    onUpdateSarees(updatedList);
    showNotification(`Stock marked as ${updatedSaree.inStock ? 'Available' : 'Sold Out'}.`);
    const res = await saveSareeToSupabase(updatedSaree);
    if (!res.success) {
      showNotification(`Cloud DB save failed: ${res.error || 'Check Supabase sarees RLS policy'}`);
    }
  };

  const handleUpdateOrderStatus = async (
    orderIdOrNumber: string,
    newStatus: string,
    newPaymentStatus?: string
  ) => {
    const updated = orders.map((o) =>
      o.id === orderIdOrNumber || o.order_number === orderIdOrNumber
        ? {
            ...o,
            status: newStatus,
            ...(newPaymentStatus ? { payment_status: newPaymentStatus } : {})
          }
        : o
    );
    setOrders(updated);
    if (
      selectedOrder &&
      (selectedOrder.id === orderIdOrNumber || selectedOrder.order_number === orderIdOrNumber)
    ) {
      setSelectedOrder({
        ...selectedOrder,
        status: newStatus,
        ...(newPaymentStatus ? { payment_status: newPaymentStatus } : {})
      });
    }
    const ok = await updateOrderStatusInSupabase(orderIdOrNumber, newStatus, newPaymentStatus);
    if (ok) {
      showNotification(`Order status updated to "${newStatus.replace('_', ' ').toUpperCase()}".`);
    } else {
      showNotification('Cloud DB update blocked (check Supabase RLS UPDATE policy on orders table).');
    }
  };

  const handleSaveShipmentDetails = async () => {
    if (!selectedOrder) return;
    if (!trackingNumber.trim()) {
      showNotification('Please enter a valid Tracking / AWB Consignment number.');
      return;
    }
    const finalCourier =
      courierName === 'Other Local Courier' ? customCourier.trim() || 'Local Courier' : courierName;
    setIsSavingShipment(true);

    const isFirstDispatch = !selectedOrder.tracking_number;
    const nextStatus =
      selectedOrder.status === 'confirmed' || selectedOrder.status === 'pending_verification'
        ? 'dispatched'
        : selectedOrder.status;

    const result = await updateOrderShipmentInSupabase(selectedOrder.id || selectedOrder.order_number, {
      courier_name: finalCourier,
      tracking_number: trackingNumber.trim(),
      tracking_url: trackingUrl.trim() || undefined,
      shipped_date: shippedDate || new Date().toISOString().slice(0, 10),
      estimated_delivery_date: estimatedDeliveryDate || undefined,
      status: nextStatus,
      new_event: isFirstDispatch
        ? {
            status: 'shipped',
            title: `Handed over to ${finalCourier}`,
            description: `Parcel booked at local courier office. Tracking / AWB: ${trackingNumber.trim()}`,
            location: 'Tamil Nadu Atelier Dispatch Office'
          }
        : {
            status: 'shipped',
            title: `AWB Updated: ${finalCourier}`,
            description: `Courier Tracking / AWB updated to ${trackingNumber.trim()}`,
            location: 'Tamil Nadu Atelier Dispatch Office'
          }
    });

    if (result.order) {
      setSelectedOrder(result.order);
      setOrders(orders.map((o) => (o.order_number === result.order!.order_number ? result.order! : o)));
    }
    setIsSavingShipment(false);
    setIsEditingShipment(false);
    showNotification('Courier dispatch details updated successfully!');
  };

  const handleAddTrackingEvent = async () => {
    if (!selectedOrder) return;
    if (!newEventStatus) return;

    const statusTitles: Record<string, string> = {
      in_transit: 'In Transit',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered Successfully',
      delayed: 'Delivery Delayed',
      delivery_attempted: 'Delivery Attempted',
      returned_to_sender: 'Returned to Sender'
    };

    const nextOrderStatus =
      newEventStatus === 'delivered'
        ? 'delivered'
        : newEventStatus === 'out_for_delivery'
        ? 'out_for_delivery'
        : newEventStatus === 'in_transit'
        ? 'dispatched'
        : selectedOrder.status;

    setIsSavingShipment(true);
    const result = await updateOrderShipmentInSupabase(selectedOrder.id || selectedOrder.order_number, {
      status: nextOrderStatus,
      new_event: {
        status: newEventStatus,
        title: statusTitles[newEventStatus] || 'Shipment Progress Update',
        description: newEventDescription.trim() || undefined,
        location: newEventLocation.trim() || undefined
      }
    });

    if (result.order) {
      setSelectedOrder(result.order);
      setOrders(orders.map((o) => (o.order_number === result.order!.order_number ? result.order! : o)));
    }
    setNewEventDescription('');
    setNewEventLocation('');
    setIsSavingShipment(false);
    showNotification(`New shipment status "${statusTitles[newEventStatus]}" posted!`);
  };

  // Sarees grouped into Daily Drops vs Main Catalog
  const dailyDropsSarees = sarees.filter((s) => s.isNewArrival || s.tags?.includes("Today's Drop"));
  const regularSarees = sarees.filter((s) => !s.isNewArrival && !s.tags?.includes("Today's Drop"));

  // Filtered Sarees for Sarees Catalog tab (strictly showing main catalog sarees)
  const filteredSarees = regularSarees.filter((s) => {
    const matchesCategory =
      selectedCategoryFilter === 'All' || s.category === selectedCategoryFilter;
    const matchesSearch =
      s.name.toLowerCase().includes(sareeSearch.toLowerCase()) ||
      s.category.toLowerCase().includes(sareeSearch.toLowerCase()) ||
      s.origin.toLowerCase().includes(sareeSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total_amount_inr || 0), 0);
  const totalSareesCount = sarees.length;
  const inStockCount = sarees.filter((s) => s.inStock).length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'confirmed').length;

  // If not authenticated, render Royal Login Gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#060D20] text-[#FDFBF7] flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden select-none">
        {/* Subtle royal background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#C9A34A]/10 rounded-full blur-[140px] pointer-events-none" />

        {/* Back to Boutique button */}
        <button
          onClick={onNavigateHome}
          className="absolute top-6 left-6 flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0A1535]/80 hover:bg-[#C9A34A]/20 border border-[#C9A34A]/30 text-xs text-[#E2C98A] tracking-wider uppercase transition-all cursor-pointer group shadow-lg"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Return to Boutique</span>
        </button>

        {/* Login Card */}
        <div className="relative max-w-md w-full bg-[#0A1535]/95 backdrop-blur-xl border border-[#C9A34A]/40 rounded-2xl p-8 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.7)] text-center animate-in fade-in zoom-in-95 duration-300">
          {/* Logo & Crest */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl bg-[#C9A34A]/15 border border-[#C9A34A]/40 flex items-center justify-center text-[#C9A34A] shadow-[0_0_25px_rgba(201,163,74,0.3)]">
              <Lock className="w-7 h-7 stroke-[2]" />
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[10px] tracking-[0.28em] uppercase font-bold text-[#C9A34A] mb-1">
            <Sparkles className="w-3 h-3" />
            <span>Master Atelier Security</span>
            <Sparkles className="w-3 h-3" />
          </div>

          <h2 className="font-serif text-2xl font-bold tracking-wider text-[#FDFBF7]">
            ZERÈLIA ATELIER PORTAL
          </h2>
          <p className="text-xs text-[#D9D4C8]/75 mt-1 font-light">
            Authorized Master Craftsman & Admin Access
          </p>

          {loginError && (
            <div className="mt-5 p-3 rounded-lg bg-rose-950/70 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 text-left animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4 text-left">
            <div>
              <label className="block text-[11px] font-semibold text-[#C9A34A] uppercase tracking-wider mb-1.5">
                Admin Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="sitaram0316@gmail.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#060D20] text-xs text-[#FDFBF7] border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#C9A34A] uppercase tracking-wider mb-1.5">
                Master Security Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-4 pr-10 py-2.5 rounded-lg bg-[#060D20] text-xs text-[#FDFBF7] border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D9D4C8]/50 hover:text-[#C9A34A] transition-colors cursor-pointer"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full mt-2 py-3 rounded-lg bg-[#C9A34A] hover:bg-[#D4AF37] text-[#0A1535] font-bold text-xs uppercase tracking-widest transition-all shadow-[0_5px_20px_rgba(201,163,74,0.35)] flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoggingIn ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4 stroke-[2.2]" />
                  <span>Unlock Atelier Portal</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#C9A34A]/20 flex items-center justify-center gap-2 text-[10px] text-[#D9D4C8]/50">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C9A34A]" />
            <span>256-Bit Encrypted Session • Authorized Access Only</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060D20] text-[#FDFBF7] flex flex-col font-sans select-none antialiased">
      {/* Top Royal Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-[#C9A34A] text-[#0A1535] px-5 py-3 rounded-lg shadow-2xl font-medium text-xs tracking-wide flex items-center gap-2.5 animate-bounce">
          <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Luxury Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#0A1535]/95 backdrop-blur-md border-b border-[#C9A34A]/25 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <button
            onClick={onNavigateHome}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#FDFBF7]/5 hover:bg-[#C9A34A]/20 border border-[#C9A34A]/30 text-xs text-[#E2C98A] tracking-wider uppercase transition-all cursor-pointer group"
            title="Return to Boutique Storefront"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span className="hidden sm:inline">Return to Boutique</span>
          </button>

          <div className="h-4 w-px bg-[#C9A34A]/30 hidden sm:block" />

          <div className="flex items-center gap-2">
            <span className="font-serif text-lg sm:text-xl font-bold tracking-[0.2em] text-[#FDFBF7]">
              ZERÈLIA
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-widest font-bold bg-[#C9A34A]/20 text-[#C9A34A] border border-[#C9A34A]/40">
              Atelier Portal
            </span>
          </div>
        </div>

        {/* Database Live Status Indicator */}
        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-medium border ${
              dbStatus.online
                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                : 'bg-amber-950/60 text-amber-300 border-amber-500/40'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                dbStatus.online ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span className="hidden md:inline">
              {dbStatus.online ? 'Supabase Live Connected' : 'Local Fallback Active'}
            </span>
            <button
              onClick={runHealthCheck}
              disabled={isCheckingDb}
              title="Refresh connection status"
              className="hover:rotate-180 transition-transform duration-500 text-xs"
            >
              <RefreshCw className={`w-3 h-3 ${isCheckingDb ? 'animate-spin' : ''}`} />
            </button>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/30 text-xs text-rose-300 tracking-wider uppercase transition-all cursor-pointer"
            title="Lock Atelier Portal"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Admin Layout: Sidebar + Content */}
      <div className="flex-1 flex flex-col md:flex-row max-w-[1600px] w-full mx-auto">
        {/* Left Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-[#0A1535]/80 border-b md:border-b-0 md:border-r border-[#C9A34A]/20 p-4 shrink-0 flex flex-row md:flex-col gap-1 overflow-x-auto">
          <div className="text-[10px] uppercase tracking-[0.25em] text-[#C9A34A] font-semibold px-3 py-2 hidden md:block">
            Management Suite
          </div>

          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-[#C9A34A] text-[#0A1535] font-bold shadow-md'
                : 'text-[#D9D4C8] hover:bg-[#FDFBF7]/5 hover:text-[#C9A34A]'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('sarees')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'sarees'
                ? 'bg-[#C9A34A] text-[#0A1535] font-bold shadow-md'
                : 'text-[#D9D4C8] hover:bg-[#FDFBF7]/5 hover:text-[#C9A34A]'
            }`}
          >
            <Package className="w-4 h-4 shrink-0" />
            <span>Sarees Catalog ({regularSarees.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('daily-drops')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'daily-drops'
                ? 'bg-[#C9A34A] text-[#0A1535] font-bold shadow-md'
                : 'text-[#D9D4C8] hover:bg-[#FDFBF7]/5 hover:text-[#C9A34A]'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0 text-[#E2C98A]" />
            <span>Daily Drops ({dailyDropsSarees.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'categories'
                ? 'bg-[#C9A34A] text-[#0A1535] font-bold shadow-md'
                : 'text-[#D9D4C8] hover:bg-[#FDFBF7]/5 hover:text-[#C9A34A]'
            }`}
          >
            <FolderTree className="w-4 h-4 shrink-0" />
            <span>16 Categories</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#C9A34A] text-[#0A1535] font-bold shadow-md'
                : 'text-[#D9D4C8] hover:bg-[#FDFBF7]/5 hover:text-[#C9A34A]'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>Orders ({orders.length})</span>
            {pendingOrdersCount > 0 && (
              <span className="ml-auto bg-amber-500/20 text-amber-300 text-[10px] px-1.5 py-0.5 rounded-full border border-amber-500/30">
                {pendingOrdersCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'inquiries'
                ? 'bg-[#C9A34A] text-[#0A1535] font-bold shadow-md'
                : 'text-[#D9D4C8] hover:bg-[#FDFBF7]/5 hover:text-[#C9A34A]'
            }`}
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>VIP Styling ({inquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('database')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'database'
                ? 'bg-[#C9A34A] text-[#0A1535] font-bold shadow-md'
                : 'text-[#D9D4C8] hover:bg-[#FDFBF7]/5 hover:text-[#C9A34A]'
            }`}
          >
            <Database className="w-4 h-4 shrink-0" />
            <span>Supabase Sync</span>
          </button>
        </aside>

        {/* Right Content Area */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7] tracking-wide">
                  Atelier Dashboard Overview
                </h1>
                <p className="text-xs text-[#D9D4C8]/70 mt-1">
                  Real-time inventory metrics, order volume, and artisan catalog statistics.
                </p>
              </div>

              {/* 4 Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <div className="p-5 rounded-xl bg-[#0A1535]/90 border border-[#C9A34A]/30 shadow-lg relative overflow-hidden group">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-[#C9A34A] font-semibold">
                      Total Revenue
                    </span>
                    <TrendingUp className="w-4 h-4 text-[#C9A34A]" />
                  </div>
                  <div className="text-2xl font-serif font-bold text-[#FDFBF7] mt-3">
                    ₹{totalRevenue.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                    <span>100% Prepaid UPI Verified</span>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#0A1535]/90 border border-[#C9A34A]/30 shadow-lg relative overflow-hidden group">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-[#C9A34A] font-semibold">
                      Total Sarees In Stock
                    </span>
                    <Package className="w-4 h-4 text-[#C9A34A]" />
                  </div>
                  <div className="text-2xl font-serif font-bold text-[#FDFBF7] mt-3">
                    {inStockCount} / {totalSareesCount}
                  </div>
                  <div className="text-[10px] text-[#D9D4C8]/70 mt-1">
                    {regularSarees.length} in Main Catalog • {dailyDropsSarees.length} in Daily Drops
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#0A1535]/90 border border-[#C9A34A]/30 shadow-lg relative overflow-hidden group">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-[#C9A34A] font-semibold">
                      Customer Orders
                    </span>
                    <ShoppingBag className="w-4 h-4 text-[#C9A34A]" />
                  </div>
                  <div className="text-2xl font-serif font-bold text-[#FDFBF7] mt-3">
                    {orders.length}
                  </div>
                  <div className="text-[10px] text-amber-400 mt-1">
                    {pendingOrdersCount} awaiting dispatch
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#0A1535]/90 border border-[#C9A34A]/30 shadow-lg relative overflow-hidden group">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-[#C9A34A] font-semibold">
                      Categories
                    </span>
                    <FolderTree className="w-4 h-4 text-[#C9A34A]" />
                  </div>
                  <div className="text-2xl font-serif font-bold text-[#FDFBF7] mt-3">
                    16
                  </div>
                  <div className="text-[10px] text-[#D9D4C8]/70 mt-1">
                    Exact match to master notebook
                  </div>
                </div>
              </div>

              {/* Quick Actions & Recent Orders Banner */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 rounded-xl bg-[#0A1535]/70 border border-[#C9A34A]/25">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-lg font-bold text-[#FDFBF7]">
                      Recent Customer Orders
                    </h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs text-[#C9A34A] hover:underline cursor-pointer"
                    >
                      View all orders →
                    </button>
                  </div>

                  {orders.length === 0 ? (
                    <div className="text-center py-8 text-xs text-[#D9D4C8]/60">
                      No customer orders recorded yet. Orders placed on the storefront will appear here instantly!
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {orders.slice(0, 4).map((order, idx) => (
                        <div
                          key={order.id || idx}
                          onClick={() => setSelectedOrder(order)}
                          className="p-3.5 rounded-lg bg-[#060D20]/70 border border-[#C9A34A]/20 hover:border-[#C9A34A] flex items-center justify-between cursor-pointer transition-all"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[#C9A34A]">
                                {order.order_number}
                              </span>
                              <span className="text-xs text-[#FDFBF7]">
                                • {order.customer_name}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#D9D4C8]/70 mt-0.5">
                              {order.customer_phone} • {order.items?.length || 1} item(s)
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-bold text-[#FDFBF7]">
                              ₹{order.total_amount_inr?.toLocaleString('en-IN')}
                            </div>
                            <span className="inline-block mt-1 px-2 py-0.5 text-[9px] uppercase font-bold tracking-wider rounded bg-[#C9A34A]/20 text-[#C9A34A] border border-[#C9A34A]/30">
                              {order.status || 'Confirmed'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Shortcuts */}
                <div className="p-6 rounded-xl bg-[#0A1535]/70 border border-[#C9A34A]/25 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#FDFBF7] mb-2">
                      Quick Inventory Actions
                    </h3>
                    <p className="text-xs text-[#D9D4C8]/70 leading-relaxed mb-4">
                      Add custom weaves, update pricing (strictly ₹500–₹2,000), or toggle stock availability instantly.
                    </p>

                    <div className="space-y-2.5">
                      <button
                        onClick={handleOpenAddSaree}
                        className="w-full py-2.5 px-4 rounded-lg bg-[#C9A34A] text-[#0A1535] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:bg-[#D4AF37] transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                        <span>Add New Saree</span>
                      </button>

                      <button
                        onClick={() => setActiveTab('sarees')}
                        className="w-full py-2.5 px-4 rounded-lg bg-[#FDFBF7]/5 hover:bg-[#FDFBF7]/10 border border-[#C9A34A]/30 text-[#FDFBF7] text-xs font-medium tracking-wide flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        <Package className="w-4 h-4 text-[#C9A34A]" />
                        <span>Manage Sarees Catalog</span>
                      </button>

                      <button
                        onClick={() => setActiveTab('database')}
                        className="w-full py-2.5 px-4 rounded-lg bg-[#FDFBF7]/5 hover:bg-[#FDFBF7]/10 border border-[#C9A34A]/30 text-[#FDFBF7] text-xs font-medium tracking-wide flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        <Database className="w-4 h-4 text-[#C9A34A]" />
                        <span>Check Supabase Database Status</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C9A34A]/20 text-[10px] text-[#D9D4C8]/60 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C9A34A]" />
                    <span>ZERÈLIA Royal Security & RLS Active</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SAREES CATALOG */}
          {activeTab === 'sarees' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7]">
                    Sarees Inventory Catalog
                  </h1>
                  <p className="text-xs text-[#D9D4C8]/70 mt-1">
                    Showing {filteredSarees.length} of {regularSarees.length} sarees in Main Collection (Total {sarees.length} across boutique).
                  </p>
                </div>

                <button
                  onClick={handleOpenAddSaree}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C9A34A] text-[#0A1535] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] transition-all shadow-md cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>Add Royal Saree</span>
                </button>
              </div>

              {/* Search & Category Filter Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-[#0A1535]/80 border border-[#C9A34A]/25">
                <div className="sm:col-span-2 relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#D9D4C8]/50" />
                  <input
                    type="text"
                    value={sareeSearch}
                    onChange={(e) => setSareeSearch(e.target.value)}
                    placeholder="Search by saree name, fabric, origin, or category..."
                    className="w-full pl-10 pr-4 py-2 bg-[#060D20] text-xs text-[#FDFBF7] rounded-lg border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A]"
                  />
                </div>

                <div>
                  <select
                    value={selectedCategoryFilter}
                    onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                    className="w-full px-3 py-2 bg-[#060D20] text-xs text-[#FDFBF7] rounded-lg border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A]"
                  >
                    <option value="All">All Categories ({sarees.length})</option>
                    {Array.from(new Set([...categories.map((c) => c.name), ...sarees.map((s) => s.category)])).map(
                      (catName) => (
                        <option key={catName} value={catName}>
                          {catName}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              {/* Sarees Table */}
              <div className="rounded-xl bg-[#0A1535]/90 border border-[#C9A34A]/25 overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#060D20] text-[#C9A34A] uppercase text-[10px] tracking-wider border-b border-[#C9A34A]/20">
                        <th className="py-3 px-4">Saree</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Price (₹)</th>
                        <th className="py-3 px-4">Origin / Fabric</th>
                        <th className="py-3 px-4">Stock Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#C9A34A]/10 text-[#D9D4C8]">
                      {filteredSarees.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="text-center py-8 text-xs text-[#D9D4C8]/60">
                            No sarees match your current search or filter.
                          </td>
                        </tr>
                      ) : (
                        filteredSarees.map((saree) => (
                          <tr key={saree.id} className="hover:bg-[#FDFBF7]/5 transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={saree.image}
                                  alt={saree.name}
                                  className="w-12 h-14 object-cover rounded border border-[#C9A34A]/30 shrink-0"
                                />
                                <div>
                                  <div className="font-semibold text-xs text-[#FDFBF7] line-clamp-1">
                                    {saree.name}
                                  </div>
                                  <div className="text-[10px] text-[#D9D4C8]/60 line-clamp-1">
                                    {saree.color || 'Royal Palette'}
                                  </div>
                                  {saree.isBestseller && (
                                    <span className="inline-block px-1.5 py-0.2 text-[8px] uppercase tracking-wider font-bold bg-[#C9A34A]/30 text-[#E2C98A] rounded mt-0.5">
                                      Bestseller
                                    </span>
                                  )}
                                </div>
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <span className="px-2 py-1 rounded bg-[#060D20] border border-[#C9A34A]/20 text-[11px] text-[#E2C98A]">
                                {saree.category}
                              </span>
                            </td>

                            <td className="py-3 px-4">
                              <div className="font-bold text-emerald-400 text-xs">
                                ₹{saree.priceINR.toLocaleString('en-IN')}
                                <span className="text-[9px] text-emerald-400/80 font-normal ml-1">Actual</span>
                              </div>
                              {saree.originalPriceINR && (
                                <div className="text-[10px] text-[#D9D4C8]/50 line-through">
                                  ₹{saree.originalPriceINR.toLocaleString('en-IN')}
                                </div>
                              )}
                              <div className="text-[10px] text-[#C9A34A] font-semibold">
                                ({saree.discountPercentage || 5}% OFF)
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <div className="text-xs text-[#FDFBF7]">{saree.origin}</div>
                              <div className="text-[10px] text-[#D9D4C8]/60 line-clamp-1">{saree.fabric}</div>
                            </td>

                            <td className="py-3 px-4">
                              <div className="flex flex-col gap-1.5 items-start">
                                <button
                                  onClick={() => handleToggleStock(saree)}
                                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border cursor-pointer transition-all ${
                                    saree.inStock
                                      ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/60'
                                      : 'bg-rose-950/60 text-rose-300 border-rose-500/40 hover:bg-rose-900/60'
                                  }`}
                                >
                                  {saree.inStock ? '● In Stock' : '○ Sold Out'}
                                </button>
                                <button
                                  onClick={() => handleToggleDailyDrop(saree)}
                                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase border cursor-pointer transition-all flex items-center gap-1 ${
                                    saree.isNewArrival || saree.tags?.includes("Today's Drop")
                                      ? 'bg-[#C9A34A]/25 text-[#E2C98A] border-[#C9A34A] hover:bg-rose-500/20 hover:text-rose-200'
                                      : 'bg-[#060D20] text-[#D9D4C8]/60 border-[#C9A34A]/30 hover:border-[#C9A34A] hover:text-[#C9A34A]'
                                  }`}
                                  title="Click to move between Daily Drops and All Sarees"
                                >
                                  {saree.isNewArrival || saree.tags?.includes("Today's Drop") ? (
                                    <>
                                      <Sparkles className="w-3 h-3 text-[#C9A34A]" />
                                      <span>In Daily Drops (Click to Move to All Sarees)</span>
                                    </>
                                  ) : (
                                    <>
                                      <Plus className="w-3 h-3 text-[#C9A34A]" />
                                      <span>+ Move to Daily Drops</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </td>

                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => handleOpenEditSaree(saree)}
                                  className="p-1.5 rounded bg-[#060D20] hover:bg-[#C9A34A] text-[#D9D4C8] hover:text-[#0A1535] transition-all cursor-pointer"
                                  title="Edit Saree"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteSaree(saree)}
                                  className="p-1.5 rounded bg-[#060D20] hover:bg-rose-600 text-[#D9D4C8] hover:text-white transition-all cursor-pointer"
                                  title="Delete Saree"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB: DAILY DROPS / DAILY COLLECTION MANAGER */}
          {activeTab === 'daily-drops' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-[#C9A34A]" />
                    <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7]">
                      Daily Drops / Daily Collection
                    </h1>
                  </div>
                  <p className="text-xs text-[#D9D4C8]/70 mt-1">
                    Manage the exclusive weaves showcased on the live customer-facing <strong>/daily-update</strong> page. Total Active: <span className="text-[#C9A34A] font-bold">{dailyDropsSarees.length} Weaves</span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveTab('sarees')}
                    className="px-3.5 py-2 rounded-lg bg-[#060D20] text-[#D9D4C8] hover:text-[#C9A34A] border border-[#C9A34A]/30 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                    title="Switch to All Sarees Inventory Catalog"
                  >
                    <Package className="w-3.5 h-3.5 text-[#C9A34A]" />
                    <span>View Sarees Catalog ({regularSarees.length})</span>
                  </button>

                  <a
                    href="/daily-update"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#060D20] text-[#D9D4C8] hover:text-[#C9A34A] border border-[#C9A34A]/30 text-xs font-semibold flex items-center gap-1.5 transition-all"
                  >
                    <span>View Public Page</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => handleOpenAddSaree(true)}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#C9A34A] to-[#E2C98A] text-[#0A1535] font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-[#C9A34A]/20"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Add Saree to Daily Drops</span>
                  </button>
                </div>
              </div>

              {/* Informational Callout */}
              <div className="p-4 rounded-xl bg-[#0A1535]/80 border border-[#C9A34A]/30 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#C9A34A] shrink-0 mt-0.5" />
                <div className="text-xs text-[#D9D4C8] leading-relaxed">
                  <span className="font-bold text-[#FDFBF7]">How Daily Drops Work:</span> Sarees marked with <span className="text-[#E2C98A] font-semibold">✨ Daily Drop: ON</span> automatically appear on the storefront under <strong>DAILY UPDATE</strong>. Regular customers only have viewing & ordering access. Only you (Admin) can add, edit, or remove sarees from this drop.
                </div>
              </div>

              {/* Table of Daily Drops */}
              <div className="rounded-xl border border-[#C9A34A]/25 bg-[#0A1535]/60 backdrop-blur-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#060D20] text-[#C9A34A] uppercase text-[10px] tracking-wider border-b border-[#C9A34A]/25 font-semibold">
                      <tr>
                        <th className="py-3 px-4">Saree Weave</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Price</th>
                        <th className="py-3 px-4">Origin / Fabric</th>
                        <th className="py-3 px-4 text-center">Daily Drop Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#C9A34A]/15 text-[#D9D4C8]">
                      {dailyDropsSarees.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="text-center py-12 text-[#D9D4C8]/60">
                            <Sparkles className="w-8 h-8 text-[#C9A34A]/40 mx-auto mb-2" />
                            <p className="font-serif text-sm">No sarees currently featured in Daily Drops.</p>
                            <p className="text-[11px] mt-1 text-[#D9D4C8]/40">Click "+ Add Saree to Daily Drops" or toggle any saree from the Sarees Catalog.</p>
                          </td>
                        </tr>
                      ) : (
                        dailyDropsSarees.map((saree) => (
                          <tr key={saree.id} className="hover:bg-[#060D20]/50 transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={saree.image || (saree as any).images?.[0] || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80'}
                                  alt={saree.name}
                                  className="w-12 h-14 object-cover rounded border border-[#C9A34A]/30 shrink-0"
                                />
                                <div>
                                  <div className="font-serif font-bold text-[#FDFBF7] text-sm line-clamp-1">
                                    {saree.name}
                                  </div>
                                  <div className="text-[10px] text-[#C9A34A] mt-0.5">
                                    ID: {saree.id}
                                  </div>
                                </div>
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded-full bg-[#060D20] border border-[#C9A34A]/30 text-[10px] text-[#D9D4C8]">
                                {saree.category}
                              </span>
                            </td>

                            <td className="py-3 px-4">
                              <div className="font-bold text-emerald-400 text-xs">
                                ₹{(saree.priceINR ?? (saree as any).price ?? 0).toLocaleString('en-IN')}
                                <span className="text-[9px] text-emerald-400/80 font-normal ml-1">Actual</span>
                              </div>
                              {saree.originalPriceINR && (
                                <div className="text-[10px] text-[#D9D4C8]/50 line-through">
                                  ₹{saree.originalPriceINR.toLocaleString('en-IN')}
                                </div>
                              )}
                              <div className="text-[10px] text-[#C9A34A] font-semibold">
                                ({saree.discountPercentage || 5}% OFF)
                              </div>
                            </td>

                            <td className="py-3 px-4 text-[11px]">
                              <div>{saree.origin || 'Salem / Kanchipuram'}</div>
                              <div className="text-[#C9A34A]/80 text-[10px]">{saree.fabric}</div>
                            </td>

                            <td className="py-3 px-4 text-center">
                              <button
                                onClick={() => handleToggleDailyDrop(saree)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold border border-[#C9A34A]/40 bg-[#060D20] text-[#E2C98A] hover:bg-[#C9A34A] hover:text-[#0A1535] transition-all cursor-pointer shadow-xs"
                                title="Move this saree out of Daily Drops and into the permanent All Sarees collection"
                              >
                                <Package className="w-3.5 h-3.5" />
                                <span>📦 Move to All Sarees</span>
                              </button>
                            </td>

                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => handleOpenEditSaree(saree)}
                                  className="p-1.5 rounded bg-[#060D20] hover:bg-[#C9A34A] text-[#D9D4C8] hover:text-[#0A1535] transition-all cursor-pointer"
                                  title="Edit Saree Details"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteSaree(saree)}
                                  className="p-1.5 rounded bg-[#060D20] hover:bg-rose-600 text-[#D9D4C8] hover:text-white transition-all cursor-pointer"
                                  title="Delete Saree"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 16 CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7]">
                    16 Master Weave Categories
                  </h1>
                  <p className="text-xs text-[#D9D4C8]/70 mt-1">
                    Faithfully curated from your handwritten notebook.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {categories.map((cat, idx) => {
                  const count = sarees.filter((s) => s.category === cat.name).length;
                  return (
                    <div
                      key={cat.id || idx}
                      className="p-4 rounded-xl bg-[#0A1535]/80 border border-[#C9A34A]/25 hover:border-[#C9A34A] transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-[#C9A34A] font-semibold mb-2">
                          <span>#{idx + 1}</span>
                          <span className="px-2 py-0.5 rounded bg-[#060D20] border border-[#C9A34A]/20">
                            {count} Saree{count !== 1 ? 's' : ''}
                          </span>
                        </div>
                        <h4 className="font-serif text-sm font-bold text-[#FDFBF7] line-clamp-1">
                          {cat.name}
                        </h4>
                        <div className="text-[10px] font-mono text-[#D9D4C8]/50 mt-1 line-clamp-1">
                          /{cat.slug}
                        </div>
                        {cat.tagline && (
                          <p className="text-[11px] text-[#D9D4C8]/70 mt-2 line-clamp-2">
                            {cat.tagline}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#C9A34A]/15 flex items-center justify-between text-[10px] text-[#C9A34A]">
                        <span>Display Order: {cat.display_order || idx + 1}</span>
                        <span className="text-emerald-400">● Active</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7]">
                    Customer Orders Management
                  </h1>
                  <p className="text-xs text-[#D9D4C8]/70 mt-1">
                    Review incoming orders, verify UPI UTR numbers, and update dispatch status.
                  </p>
                </div>

                <button
                  onClick={loadData}
                  disabled={isLoadingOrders}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0A1535] border border-[#C9A34A]/40 text-xs text-[#C9A34A] hover:bg-[#C9A34A]/10 transition-all cursor-pointer shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingOrders ? 'animate-spin' : ''}`} />
                  <span>Refresh Orders</span>
                </button>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-16 p-8 rounded-xl bg-[#0A1535]/50 border border-[#C9A34A]/20 text-xs text-[#D9D4C8]/60">
                  <ShoppingBag className="w-10 h-10 mx-auto text-[#C9A34A]/40 mb-3" />
                  <p className="text-sm font-serif font-bold text-[#FDFBF7]">No orders in database yet</p>
                  <p className="mt-1">When customers place orders via the checkout page, they will appear here in real-time.</p>
                </div>
              ) : (
                <div className="rounded-xl bg-[#0A1535]/90 border border-[#C9A34A]/25 overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-[#060D20] text-[#C9A34A] uppercase text-[10px] tracking-wider border-b border-[#C9A34A]/20">
                          <th className="py-3 px-4">Order ID & Date</th>
                          <th className="py-3 px-4">Customer Details</th>
                          <th className="py-3 px-4">Items</th>
                          <th className="py-3 px-4">Courier & AWB</th>
                          <th className="py-3 px-4">Payment & UTR</th>
                          <th className="py-3 px-4">Amount (₹)</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">View</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#C9A34A]/10 text-[#D9D4C8]">
                        {orders.map((order, idx) => (
                          <tr key={order.id || idx} className="hover:bg-[#FDFBF7]/5 transition-colors">
                            <td className="py-3 px-4">
                              <div className="font-mono font-bold text-[#C9A34A] text-xs">
                                {order.order_number}
                              </div>
                              <div className="text-[10px] text-[#D9D4C8]/50 mt-0.5">
                                {order.created_at ? new Date(order.created_at).toLocaleDateString() : 'Today'}
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <div className="font-semibold text-xs text-[#FDFBF7]">
                                {order.customer_name}
                              </div>
                              <div className="text-[10px] text-[#D9D4C8]/70 flex items-center gap-1 mt-0.5">
                                <Phone className="w-3 h-3 text-[#C9A34A]" />
                                {order.customer_phone}
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <div className="text-xs text-[#FDFBF7]">
                                {order.items?.length || 1} saree piece(s)
                              </div>
                              <div className="text-[10px] text-[#D9D4C8]/50 line-clamp-1">
                                {order.items?.[0]?.saree?.name || 'Handloom Saree'}
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              {order.tracking_number ? (
                                <div>
                                  <div className="font-semibold text-xs text-[#FDFBF7] flex items-center gap-1">
                                    <Truck className="w-3 h-3 text-[#C9A34A]" />
                                    <span>{order.courier_name || 'Local Courier'}</span>
                                  </div>
                                  <div className="font-mono text-[10.5px] text-[#C9A34A] mt-0.5 font-bold">
                                    {order.tracking_number}
                                  </div>
                                  {order.shipped_date && (
                                    <div className="text-[9.5px] text-[#D9D4C8]/50 mt-0.5">
                                      {order.shipped_date}
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <div className="text-[10px] text-amber-400/80 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded inline-block">
                                  In Packing / Not Dispatched
                                </div>
                              )}
                            </td>

                            <td className="py-3 px-4">
                              <div className="text-xs text-emerald-400 font-medium">
                                {order.payment_method}
                              </div>
                              <div className="space-y-1 mt-1">
                                {order.utr_number ? (
                                  <div className="text-[10px] font-mono text-[#E2C98A] flex items-center gap-1">
                                    <span>UTR: {order.utr_number}</span>
                                  </div>
                                ) : null}
                                {order.payment_screenshot ? (
                                  <button
                                    type="button"
                                    onClick={() => setPreviewImage(order.payment_screenshot!)}
                                    className="inline-flex items-center gap-1 text-[10px] text-[#C9A34A] hover:underline bg-[#C9A34A]/10 px-1.5 py-0.5 rounded border border-[#C9A34A]/30 cursor-pointer"
                                  >
                                    <ImageIcon className="w-3 h-3 text-[#C9A34A]" />
                                    <span>View Screenshot</span>
                                  </button>
                                ) : null}
                                {!order.utr_number && !order.payment_screenshot && (
                                  <div className="text-[10px] text-[#D9D4C8]/40">No Proof</div>
                                )}
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <div className="font-bold text-xs text-[#FDFBF7]">
                                ₹{order.total_amount_inr?.toLocaleString('en-IN')}
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <div className="flex flex-col gap-1.5">
                                {(!order.status || order.status === 'pending_verification') && (
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => handleUpdateOrderStatus(order.id || order.order_number, 'confirmed', 'paid')}
                                      className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                                    >
                                      ✓ Confirm
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleUpdateOrderStatus(order.id || order.order_number, 'payment_failed', 'failed')}
                                      className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                                    >
                                      ✕ Failure
                                    </button>
                                  </div>
                                )}
                                <select
                                  value={order.status || 'pending_verification'}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    const paymentStatus = val === 'confirmed' ? 'paid' : val === 'payment_failed' ? 'failed' : 'under_review';
                                    handleUpdateOrderStatus(order.id || order.order_number, val, paymentStatus);
                                  }}
                                  className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-[#060D20] border cursor-pointer ${
                                    order.status === 'confirmed'
                                      ? 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10'
                                      : order.status === 'pending_verification'
                                      ? 'text-amber-400 border-amber-400/50 bg-amber-500/10'
                                      : order.status === 'payment_failed'
                                      ? 'text-rose-400 border-rose-500/50 bg-rose-500/10'
                                      : order.status === 'delivered'
                                      ? 'text-emerald-400 border-emerald-500/40'
                                      : order.status === 'dispatched'
                                      ? 'text-blue-400 border-blue-500/40'
                                      : 'text-[#C9A34A] border-[#C9A34A]/40'
                                  }`}
                                >
                                  <option value="pending_verification">⏳ Pending Verification</option>
                                  <option value="confirmed">✓ Confirmed (Approved)</option>
                                  <option value="payment_failed">✕ Payment Failed (Reject)</option>
                                  <option value="dispatched">🚚 Dispatched</option>
                                  <option value="delivered">🎁 Delivered</option>
                                  <option value="cancelled">Cancelled</option>
                                </select>
                              </div>
                            </td>

                            <td className="py-3 px-4 text-right">
                              <button
                                onClick={() => setSelectedOrder(order)}
                                className="p-1.5 rounded bg-[#060D20] hover:bg-[#C9A34A] text-[#D9D4C8] hover:text-[#0A1535] transition-all cursor-pointer"
                                title="View Order Receipt"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: VIP CONCIERGE & INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7]">
                    VIP Concierge Appointments
                  </h1>
                  <p className="text-xs text-[#D9D4C8]/70 mt-1">
                    Personal saree styling appointments and video concierge requests.
                  </p>
                </div>

                <button
                  onClick={loadData}
                  disabled={isLoadingInquiries}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0A1535] border border-[#C9A34A]/40 text-xs text-[#C9A34A] hover:bg-[#C9A34A]/10 transition-all cursor-pointer shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingInquiries ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              </div>

              {inquiries.length === 0 ? (
                <div className="text-center py-16 p-8 rounded-xl bg-[#0A1535]/50 border border-[#C9A34A]/20 text-xs text-[#D9D4C8]/60">
                  <MessageSquare className="w-10 h-10 mx-auto text-[#C9A34A]/40 mb-3" />
                  <p className="text-sm font-serif font-bold text-[#FDFBF7]">No concierge inquiries yet</p>
                  <p className="mt-1">When customers request video appointments, they will appear here with one-click WhatsApp chat!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {inquiries.map((inq, idx) => (
                    <div
                      key={inq.id || idx}
                      className="p-5 rounded-xl bg-[#0A1535]/90 border border-[#C9A34A]/25 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-serif font-bold text-sm text-[#FDFBF7]">
                            {inq.patron_name}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-bold bg-[#C9A34A]/20 text-[#C9A34A]">
                            {inq.status || 'Pending'}
                          </span>
                        </div>

                        <div className="space-y-1.5 text-xs text-[#D9D4C8]/80 mt-3">
                          <div className="flex items-center gap-2">
                            <Phone className="w-3.5 h-3.5 text-[#C9A34A]" />
                            <span>{inq.phone}</span>
                          </div>
                          {(inq.preferred_date || inq.preferred_time) && (
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3.5 h-3.5 text-[#C9A34A]" />
                              <span>
                                {inq.preferred_date || 'Any Date'} at {inq.preferred_time || 'Any Time'}
                              </span>
                            </div>
                          )}
                          {inq.notes && (
                            <p className="text-[11px] text-[#D9D4C8]/60 italic mt-2 p-2 rounded bg-[#060D20] border border-[#C9A34A]/10">
                              "{inq.notes}"
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#C9A34A]/20 flex items-center justify-between gap-2">
                        <a
                          href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}?text=Namaste%20${encodeURIComponent(inq.patron_name)},%20this%20is%20ZERELIA%20Royal%20Silk%20Atelier%20regarding%20your%20appointment.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-1.5 px-3 rounded bg-[#25D366] text-white font-bold text-[11px] text-center hover:opacity-90 transition-opacity"
                        >
                          Chat on WhatsApp
                        </a>

                        <button
                          onClick={async () => {
                            const newStatus = inq.status === 'completed' ? 'pending' : 'completed';
                            await updateInquiryStatusInSupabase(inq.id, newStatus);
                            setInquiries(
                              inquiries.map((i) => (i.id === inq.id ? { ...i, status: newStatus } : i))
                            );
                            showNotification(`Inquiry marked as ${newStatus}.`);
                          }}
                          className="py-1.5 px-2.5 rounded bg-[#060D20] text-[#D9D4C8] hover:text-[#C9A34A] text-[10px] border border-[#C9A34A]/20 cursor-pointer"
                        >
                          {inq.status === 'completed' ? 'Reopen' : 'Done'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: SUPABASE DATABASE SYNC & SQL */}
          {activeTab === 'database' && (
            <div className="space-y-6 animate-fadeIn max-w-4xl">
              <div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7]">
                  Supabase Live Connection & SQL Status
                </h1>
                <p className="text-xs text-[#D9D4C8]/70 mt-1">
                  Database project credentials and table synchronization.
                </p>
              </div>

              {/* Status Box */}
              <div className="p-6 rounded-xl bg-[#0A1535]/90 border border-[#C9A34A]/30 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-3.5 h-3.5 rounded-full ${
                        dbStatus.online ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                      }`}
                    />
                    <div>
                      <div className="font-serif font-bold text-base text-[#FDFBF7]">
                        {dbStatus.online ? 'Supabase Database Online' : 'Local Fallback Mode Active'}
                      </div>
                      <div className="text-xs text-[#D9D4C8]/70 mt-0.5">
                        {dbStatus.message}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={runHealthCheck}
                    disabled={isCheckingDb}
                    className="px-4 py-2 rounded-lg bg-[#C9A34A] text-[#0A1535] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isCheckingDb ? 'animate-spin' : ''}`} />
                    <span>Test Connection</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#C9A34A]/20 text-xs">
                  <div>
                    <span className="text-[#C9A34A] uppercase text-[10px] font-semibold block">
                      Supabase Project URL:
                    </span>
                    <span className="font-mono text-[#D9D4C8]">
                      https://jpchoxvdcncselggolnq.supabase.co
                    </span>
                  </div>
                  <div>
                    <span className="text-[#C9A34A] uppercase text-[10px] font-semibold block">
                      Tables Configured:
                    </span>
                    <span className="text-[#D9D4C8]">
                      categories, sarees, orders, inquiries
                    </span>
                  </div>
                </div>
              </div>

              {/* Schema SQL Script Box */}
              <div className="p-6 rounded-xl bg-[#0A1535]/70 border border-[#C9A34A]/25 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-base text-[#FDFBF7]">
                      Database Setup Script (supabase_schema.sql)
                    </h3>
                    <p className="text-xs text-[#D9D4C8]/70">
                      Contains the 16 categories, 16 saree products, and full Row-Level Security policies.
                    </p>
                  </div>

                  <a
                    href="https://supabase.com/dashboard/project/jpchoxvdcncselggolnq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FDFBF7]/5 hover:bg-[#FDFBF7]/10 border border-[#C9A34A]/30 text-xs text-[#C9A34A] transition-all"
                  >
                    <span>Open Supabase Dashboard</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="p-4 rounded-lg bg-[#060D20] border border-[#C9A34A]/20 text-xs font-mono text-[#D9D4C8] space-y-1">
                  <div>-- Script Location: d:\project\zarelia\supabase_schema.sql</div>
                  <div>-- Total Categories: 16 Handwritten Categories</div>
                  <div>-- Total Seeded Products: 1 Saree Per Category (16 Sarees)</div>
                  <div>-- Pricing Rule: ₹500 to ₹2,000 Range strictly enforced</div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================================= */}
      {/* MODAL 1: ADD / EDIT SAREE MODAL */}
      {/* ========================================================================= */}
      {isAddSareeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative bg-[#0A1535] text-[#FDFBF7] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#C9A34A]/40 shadow-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#C9A34A]/25">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#C9A34A]" />
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#FDFBF7]">
                  {editingSaree ? 'Edit Royal Saree' : 'Add New Royal Saree'}
                </h3>
              </div>
              <button
                onClick={() => setIsAddSareeModalOpen(false)}
                className="p-1 rounded text-[#D9D4C8]/70 hover:text-[#C9A34A] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSaree} className="space-y-4 mt-5 text-xs">
              {/* Saree Name */}
              <div>
                <label className="block text-[11px] font-semibold text-[#C9A34A] uppercase tracking-wider mb-1">
                  Saree Title / Model Name *
                </label>
                <input
                  type="text"
                  required
                  value={sareeForm.name}
                  onChange={(e) => setSareeForm({ ...sareeForm, name: e.target.value })}
                  placeholder="e.g. Aadhya Fusion Semi Kanchi Silk Saree"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#060D20] text-xs text-[#FDFBF7] border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A]"
                />
              </div>

              {/* Category & Origin */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-[#C9A34A] uppercase tracking-wider mb-1">
                    Category (16 Notebook Weaves) *
                  </label>
                  <select
                    value={sareeForm.category}
                    onChange={(e) =>
                      setSareeForm({ ...sareeForm, category: e.target.value as SareeCategory })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#060D20] text-xs text-[#FDFBF7] border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#C9A34A] uppercase tracking-wider mb-1">
                    Weaving Cluster / Origin *
                  </label>
                  <input
                    type="text"
                    required
                    value={sareeForm.origin}
                    onChange={(e) => setSareeForm({ ...sareeForm, origin: e.target.value })}
                    placeholder="e.g. Kanchipuram, Tamil Nadu"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#060D20] text-xs text-[#FDFBF7] border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A]"
                  />
                </div>
              </div>

              {/* Pricing Suite: Original Price, Discount %, and Actual Price */}
              <div className="p-3.5 rounded-xl bg-[#060D20] border border-[#C9A34A]/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#C9A34A] uppercase tracking-wider">
                    Pricing & Discount Structure
                  </span>
                  <span className="text-[10px] text-emerald-400 font-semibold">
                    ({sareeForm.discountPercentage || 5}% OFF)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-[#D9D4C8] uppercase tracking-wider mb-1">
                      Original Price (₹) *
                    </label>
                    <input
                      type="number"
                      min="500"
                      required
                      value={sareeForm.originalPriceINR}
                      onChange={(e) => handleOriginalPriceChange(Number(e.target.value))}
                      placeholder="e.g. 1000"
                      className="w-full px-3 py-2 rounded-lg bg-[#0A1535] text-xs font-bold text-[#FDFBF7] border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-[#D9D4C8] uppercase tracking-wider mb-1">
                      Discount (%) *
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="90"
                      required
                      value={sareeForm.discountPercentage}
                      onChange={(e) => handleDiscountChange(Number(e.target.value))}
                      placeholder="e.g. 5"
                      className="w-full px-3 py-2 rounded-lg bg-[#0A1535] text-xs font-bold text-[#E2C98A] border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-[#C9A34A] uppercase tracking-wider mb-1">
                      Actual Price (₹) (₹500–₹2,000) *
                    </label>
                    <input
                      type="number"
                      min="500"
                      max="2000"
                      required
                      value={sareeForm.priceINR}
                      onChange={(e) => handleActualPriceChange(Number(e.target.value))}
                      placeholder="e.g. 950"
                      className="w-full px-3 py-2 rounded-lg bg-[#0A1535] text-xs font-bold text-emerald-400 border border-emerald-500/40 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-[#D9D4C8]/70 pt-1 border-t border-[#C9A34A]/15 font-mono">
                  <span>Formula: ₹{sareeForm.originalPriceINR || 0} (Original)</span>
                  <span>- {sareeForm.discountPercentage || 0}%</span>
                  <span className="text-emerald-400 font-bold">= ₹{sareeForm.priceINR || 0} (Actual Price)</span>
                </div>
              </div>

              {/* Fabric, Zari, Color */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-semibold text-[#C9A34A] uppercase mb-1">
                    Fabric
                  </label>
                  <input
                    type="text"
                    value={sareeForm.fabric}
                    onChange={(e) => setSareeForm({ ...sareeForm, fabric: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#060D20] text-xs text-[#FDFBF7] border border-[#C9A34A]/30"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-[#C9A34A] uppercase mb-1">
                    Zari Type
                  </label>
                  <input
                    type="text"
                    value={sareeForm.zariType}
                    onChange={(e) => setSareeForm({ ...sareeForm, zariType: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#060D20] text-xs text-[#FDFBF7] border border-[#C9A34A]/30"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-[#C9A34A] uppercase mb-1">
                    Color
                  </label>
                  <input
                    type="text"
                    value={sareeForm.color}
                    onChange={(e) => setSareeForm({ ...sareeForm, color: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#060D20] text-xs text-[#FDFBF7] border border-[#C9A34A]/30"
                  />
                </div>
              </div>

              {/* Image URL & Preview */}
              <div>
                <label className="block text-[11px] font-semibold text-[#C9A34A] uppercase tracking-wider mb-1">
                  Primary Image URL *
                </label>
                <div className="flex gap-3">
                  <input
                    type="url"
                    required
                    value={sareeForm.image}
                    onChange={(e) => setSareeForm({ ...sareeForm, image: e.target.value })}
                    placeholder="https://..."
                    className="flex-1 px-3.5 py-2.5 rounded-lg bg-[#060D20] text-xs text-[#FDFBF7] border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A]"
                  />
                  {sareeForm.image && (
                    <img
                      src={sareeForm.image}
                      alt="Preview"
                      className="w-11 h-11 object-cover rounded border border-[#C9A34A]/40 shrink-0"
                    />
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[11px] font-semibold text-[#C9A34A] uppercase tracking-wider mb-1">
                  Artisanal Description
                </label>
                <textarea
                  rows={3}
                  value={sareeForm.description}
                  onChange={(e) => setSareeForm({ ...sareeForm, description: e.target.value })}
                  placeholder="Detail the weave motifs, pallu craftsmanship, and drape..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#060D20] text-xs text-[#FDFBF7] border border-[#C9A34A]/30 focus:outline-none focus:border-[#C9A34A]"
                />
              </div>

              {/* Stock & Toggles */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sareeForm.inStock}
                      onChange={(e) => setSareeForm({ ...sareeForm, inStock: e.target.checked })}
                      className="w-4 h-4 accent-[#C9A34A]"
                    />
                    <span className="text-xs text-[#FDFBF7]">Available In Stock</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sareeForm.isBestseller}
                      onChange={(e) => setSareeForm({ ...sareeForm, isBestseller: e.target.checked })}
                      className="w-4 h-4 accent-[#C9A34A]"
                    />
                    <span className="text-xs text-[#FDFBF7]">Highlight as Bestseller</span>
                  </label>
                </div>

                {/* Prominent Daily Drop Toggle */}
                <label className="flex items-center gap-2.5 cursor-pointer bg-[#C9A34A]/10 hover:bg-[#C9A34A]/15 border border-[#C9A34A]/35 p-2.5 rounded-lg transition-colors">
                  <input
                    type="checkbox"
                    checked={sareeForm.isNewArrival}
                    onChange={(e) => setSareeForm({ ...sareeForm, isNewArrival: e.target.checked })}
                    className="w-4 h-4 accent-[#C9A34A]"
                  />
                  <span className="text-xs font-bold text-[#E2C98A] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C9A34A]" />
                    <span>Feature in Daily Collection Drops (/daily-update)</span>
                  </span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#C9A34A]/25 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddSareeModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-[#060D20] text-[#D9D4C8] hover:text-[#FDFBF7] border border-[#C9A34A]/20 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-lg bg-[#C9A34A] text-[#0A1535] font-bold uppercase tracking-wider text-xs hover:bg-[#D4AF37] transition-all cursor-pointer shadow-lg"
                >
                  {editingSaree ? 'Save Changes' : 'Create Saree'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: ORDER RECEIPT MODAL */}
      {/* ========================================================================= */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
          <div className="relative bg-[#0A1535] text-[#FDFBF7] rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-[#C9A34A]/40 shadow-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#C9A34A]/25">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#C9A34A] tracking-widest">
                  Order Invoice
                </span>
                <h3 className="font-mono text-base font-bold text-[#FDFBF7]">
                  {selectedOrder.order_number}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 rounded text-[#D9D4C8]/70 hover:text-[#C9A34A] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 my-5 text-xs">
              {/* Customer Info */}
              <div className="p-3.5 rounded-lg bg-[#060D20] border border-[#C9A34A]/20 space-y-1.5">
                <div className="text-[10px] text-[#C9A34A] uppercase font-semibold">
                  Customer & Delivery Details
                </div>
                <div className="font-bold text-[#FDFBF7] text-sm">
                  {selectedOrder.customer_name}
                </div>
                <div className="text-[#D9D4C8]/80 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#C9A34A]" />
                  <span>{selectedOrder.customer_phone}</span>
                </div>
                <div className="text-[#D9D4C8]/80 flex items-start gap-1.5 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A34A] shrink-0 mt-0.5" />
                  <span>{selectedOrder.shipping_address}</span>
                </div>
              </div>

              {/* Payment Details */}
              <div className="p-3.5 rounded-lg bg-[#060D20] border border-[#C9A34A]/20 space-y-2.5">
                <div className="text-[10px] text-[#C9A34A] uppercase font-semibold flex items-center justify-between">
                  <span>Payment Verification</span>
                  <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold uppercase ${
                    selectedOrder.status === 'confirmed'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : selectedOrder.status === 'pending_verification'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : selectedOrder.status === 'payment_failed'
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : 'bg-[#C9A34A]/20 text-[#C9A34A]'
                  }`}>
                    {selectedOrder.status?.replace('_', ' ')}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#D9D4C8]/70">Method:</span>
                  <span className="text-emerald-400 font-bold">{selectedOrder.payment_method}</span>
                </div>

                {selectedOrder.utr_number && (
                  <div className="flex items-center justify-between pt-1 border-t border-[#C9A34A]/10">
                    <span className="text-[#D9D4C8]/70">Bank UTR / Ref ID:</span>
                    <span className="font-mono text-[#E2C98A] font-bold bg-[#0A1535] px-2 py-0.5 rounded border border-[#C9A34A]/20">
                      {selectedOrder.utr_number}
                    </span>
                  </div>
                )}

                {selectedOrder.payment_screenshot && (
                  <div className="pt-2 border-t border-[#C9A34A]/10 space-y-1.5">
                    <span className="text-[#D9D4C8]/70 text-[11px] block">Uploaded Payment Screenshot:</span>
                    <div className="flex items-center gap-3 bg-[#0A1535] p-2 rounded-lg border border-[#C9A34A]/20">
                      <div className="w-14 h-16 rounded overflow-hidden bg-black/40 shrink-0 border border-[#C9A34A]/30">
                        <img
                          src={selectedOrder.payment_screenshot}
                          alt="Screenshot Proof"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold text-[#FDFBF7]">UPI Transaction Receipt</p>
                        <button
                          type="button"
                          onClick={() => setPreviewImage(selectedOrder.payment_screenshot!)}
                          className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#C9A34A] hover:underline bg-[#C9A34A]/10 px-2 py-1 rounded cursor-pointer"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>View Full Screenshot</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Admin Verification Decision Buttons */}
                <div className="pt-2 border-t border-[#C9A34A]/15 space-y-2">
                  <span className="text-[10px] text-[#C9A34A] uppercase font-bold tracking-wider block">
                    Admin Verification Decision
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleUpdateOrderStatus(selectedOrder.id || selectedOrder.order_number, 'confirmed', 'paid')}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm ${
                        selectedOrder.status === 'confirmed'
                          ? 'bg-emerald-600 text-white ring-2 ring-emerald-400'
                          : 'bg-emerald-700/80 hover:bg-emerald-600 text-white'
                      }`}
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>✓ Confirm Order</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleUpdateOrderStatus(selectedOrder.id || selectedOrder.order_number, 'payment_failed', 'failed')}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm ${
                        selectedOrder.status === 'payment_failed'
                          ? 'bg-rose-600 text-white ring-2 ring-rose-400'
                          : 'bg-rose-700/80 hover:bg-rose-600 text-white'
                      }`}
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>✕ Payment Failed</span>
                    </button>
                  </div>
                </div>

                {/* WhatsApp Status Alert */}
                {selectedOrder.status === 'payment_failed' && (
                  <div className="p-2.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300 text-[11px] space-y-1.5">
                    <p className="font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                      <span>Payment Failed Alert</span>
                    </p>
                    <p className="text-[10.5px] text-[#D9D4C8]/70">
                      Payment could not be verified. Click below to contact patron on WhatsApp and request proof.
                    </p>
                  </div>
                )}
              </div>

              {/* COURIER DISPATCH & MANUAL TRACKING MANAGEMENT */}
              <div className="p-4 rounded-xl bg-[#060D20] border border-[#C9A34A]/30 space-y-4">
                <div className="flex items-center justify-between border-b border-[#C9A34A]/20 pb-2.5">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#C9A34A]" />
                    <span className="text-xs font-serif font-bold text-[#FDFBF7] uppercase tracking-wider">
                      Courier Dispatch &amp; Tracking Management
                    </span>
                  </div>
                  {selectedOrder.tracking_number && !isEditingShipment && (
                    <button
                      type="button"
                      onClick={() => setIsEditingShipment(true)}
                      className="text-[10.5px] text-[#C9A34A] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Edit2 className="w-3 h-3" />
                      <span>Edit AWB / Courier</span>
                    </button>
                  )}
                </div>

                {/* Dispatch Info Form or Active Details */}
                {!selectedOrder.tracking_number || isEditingShipment ? (
                  <div className="space-y-3 bg-[#0A1535]/80 p-3.5 rounded-lg border border-[#C9A34A]/20">
                    <div className="text-[10px] text-[#C9A34A] font-bold uppercase tracking-wider">
                      {selectedOrder.tracking_number
                        ? 'Edit Courier / AWB Details'
                        : 'Dispatch Parcel & Enter Tracking Details'}
                    </div>

                    {/* Courier Preset Selection */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[10px] text-[#D9D4C8]/80 uppercase font-semibold mb-1">
                          Courier Company *
                        </label>
                        <select
                          value={courierName}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCourierName(val);
                            const found = COURIER_PRESETS.find((p) => p.name === val);
                            if (found && found.url) {
                              setTrackingUrl(found.url);
                            }
                          }}
                          className="w-full bg-[#060D20] border border-[#C9A34A]/30 rounded-lg p-2 text-xs text-[#FDFBF7] focus:outline-none focus:border-[#C9A34A]"
                        >
                          {COURIER_PRESETS.map((preset) => (
                            <option
                              key={preset.name}
                              value={preset.name}
                              className="bg-[#060D20] text-white"
                            >
                              {preset.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {courierName === 'Other Local Courier' ? (
                        <div>
                          <label className="block text-[10px] text-[#D9D4C8]/80 uppercase font-semibold mb-1">
                            Specify Courier Name *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. KPN Speed Parcel, VRL"
                            value={customCourier}
                            onChange={(e) => setCustomCourier(e.target.value)}
                            className="w-full bg-[#060D20] border border-[#C9A34A]/30 rounded-lg p-2 text-xs text-[#FDFBF7] focus:outline-none focus:border-[#C9A34A]"
                          />
                        </div>
                      ) : (
                        <div>
                          <label className="block text-[10px] text-[#D9D4C8]/80 uppercase font-semibold mb-1">
                            Tracking Number / AWB Consignment # *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. ST789456123TN"
                            value={trackingNumber}
                            onChange={(e) => setTrackingNumber(e.target.value)}
                            className="w-full bg-[#060D20] border border-[#C9A34A]/30 rounded-lg p-2 font-mono text-xs text-[#E2C98A] font-bold focus:outline-none focus:border-[#C9A34A]"
                          />
                        </div>
                      )}
                    </div>

                    {courierName === 'Other Local Courier' && (
                      <div>
                        <label className="block text-[10px] text-[#D9D4C8]/80 uppercase font-semibold mb-1">
                          Tracking Number / AWB Consignment # *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. AWB12345678"
                          value={trackingNumber}
                          onChange={(e) => setTrackingNumber(e.target.value)}
                          className="w-full bg-[#060D20] border border-[#C9A34A]/30 rounded-lg p-2 font-mono text-xs text-[#E2C98A] font-bold focus:outline-none focus:border-[#C9A34A]"
                        />
                      </div>
                    )}

                    {/* Tracking URL */}
                    <div>
                      <label className="block text-[10px] text-[#D9D4C8]/80 uppercase font-semibold mb-1">
                        Courier Tracking Portal URL (Optional)
                      </label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={trackingUrl}
                        onChange={(e) => setTrackingUrl(e.target.value)}
                        className="w-full bg-[#060D20] border border-[#C9A34A]/30 rounded-lg p-2 text-xs text-[#D9D4C8] focus:outline-none focus:border-[#C9A34A]"
                      />
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[10px] text-[#D9D4C8]/80 uppercase font-semibold mb-1">
                          Shipment / Booking Date
                        </label>
                        <input
                          type="date"
                          value={shippedDate}
                          onChange={(e) => setShippedDate(e.target.value)}
                          className="w-full bg-[#060D20] border border-[#C9A34A]/30 rounded-lg p-2 text-xs text-[#FDFBF7] focus:outline-none focus:border-[#C9A34A]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-[#D9D4C8]/80 uppercase font-semibold mb-1">
                          Estimated Delivery Date (Optional)
                        </label>
                        <input
                          type="date"
                          value={estimatedDeliveryDate}
                          onChange={(e) => setEstimatedDeliveryDate(e.target.value)}
                          className="w-full bg-[#060D20] border border-[#C9A34A]/30 rounded-lg p-2 text-xs text-[#FDFBF7] focus:outline-none focus:border-[#C9A34A]"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleSaveShipmentDetails}
                        disabled={isSavingShipment}
                        className="flex-1 py-2 px-3 rounded-lg bg-[#C9A34A] text-[#0A1535] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>{isSavingShipment ? 'Saving...' : 'Save Dispatch & AWB Number'}</span>
                      </button>
                      {selectedOrder.tracking_number && (
                        <button
                          type="button"
                          onClick={() => setIsEditingShipment(false)}
                          className="py-2 px-3 rounded-lg bg-[#060D20] text-[#D9D4C8] hover:text-white text-xs border border-[#C9A34A]/20 cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Display active shipment card */
                  <div className="p-3.5 rounded-lg bg-[#0A1535]/90 border border-[#C9A34A]/30 space-y-2.5">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[9.5px] uppercase font-bold text-[#C9A34A] tracking-wider block">
                          Assigned Courier &amp; AWB Number
                        </span>
                        <div className="font-serif font-bold text-sm text-[#FDFBF7] mt-0.5">
                          {selectedOrder.courier_name || 'Local Courier'}
                        </div>
                        <div className="font-mono text-sm text-[#E2C98A] font-bold tracking-wider mt-0.5">
                          {selectedOrder.tracking_number}
                        </div>
                      </div>
                      {selectedOrder.tracking_url && (
                        <a
                          href={selectedOrder.tracking_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#C9A34A]/15 border border-[#C9A34A]/40 text-[#C9A34A] hover:bg-[#C9A34A]/25 text-[11px] font-semibold transition-all"
                        >
                          <span>Track on Courier Site</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#C9A34A]/15 text-[11px]">
                      <div>
                        <span className="text-[#D9D4C8]/60 text-[10px] block">Shipment Date:</span>
                        <span className="text-[#FDFBF7] font-medium">
                          {selectedOrder.shipped_date || 'Today'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#D9D4C8]/60 text-[10px] block">Estimated Delivery:</span>
                        <span className="text-[#FDFBF7] font-medium">
                          {selectedOrder.estimated_delivery_date || 'Standard Courier (2-4 Days)'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Manual Tracking Status Update Section */}
                {selectedOrder.tracking_number && (
                  <div className="space-y-3 pt-2 border-t border-[#C9A34A]/20">
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] uppercase font-bold tracking-wider text-[#C9A34A]">
                        Log Manual Shipment Movement
                      </span>
                      <span className="text-[9.5px] text-[#D9D4C8]/60">
                        Admin manual update (No API required)
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-[#D9D4C8]/70 uppercase font-semibold mb-1">
                          Shipment Status
                        </label>
                        <select
                          value={newEventStatus}
                          onChange={(e: any) => setNewEventStatus(e.target.value)}
                          className="w-full bg-[#0A1535] border border-[#C9A34A]/30 rounded-lg p-2 text-xs text-[#FDFBF7] focus:outline-none focus:border-[#C9A34A]"
                        >
                          <option value="in_transit">In Transit (Moving to Destination)</option>
                          <option value="out_for_delivery">Out for Delivery (With Delivery Agent)</option>
                          <option value="delivered">Delivered (Handed over to Customer)</option>
                          <option value="delayed">Delayed (Transit / Weather Note)</option>
                          <option value="delivery_attempted">
                            Delivery Attempted (Door Locked / Unreachable)
                          </option>
                          <option value="returned_to_sender">Returned to Sender</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] text-[#D9D4C8]/70 uppercase font-semibold mb-1">
                          Current Location / Transit Hub
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Madurai Sorting Hub / Chennai Depot"
                          value={newEventLocation}
                          onChange={(e) => setNewEventLocation(e.target.value)}
                          className="w-full bg-[#0A1535] border border-[#C9A34A]/30 rounded-lg p-2 text-xs text-[#FDFBF7] focus:outline-none focus:border-[#C9A34A]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-[#D9D4C8]/70 uppercase font-semibold mb-1">
                        Activity Note / Remarks
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Parcel received at distribution hub, loaded onto delivery van"
                        value={newEventDescription}
                        onChange={(e) => setNewEventDescription(e.target.value)}
                        className="w-full bg-[#0A1535] border border-[#C9A34A]/30 rounded-lg p-2 text-xs text-[#FDFBF7] focus:outline-none focus:border-[#C9A34A]"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleAddTrackingEvent}
                      disabled={isSavingShipment}
                      className="w-full py-2 px-3 rounded-lg bg-[#060D20] hover:bg-[#C9A34A] text-[#C9A34A] hover:text-[#0A1535] border border-[#C9A34A]/40 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isSavingShipment ? 'Posting...' : 'Post Manual Tracking Update'}</span>
                    </button>
                  </div>
                )}

                {/* Chronological Tracking History Timeline */}
                <div className="space-y-2 pt-2 border-t border-[#C9A34A]/20">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#C9A34A] block">
                    Shipment Timeline Log ({selectedOrder.tracking_history?.length || 0} events)
                  </span>

                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {(selectedOrder.tracking_history || [])
                      .slice()
                      .reverse()
                      .map((event, idx) => (
                        <div
                          key={event.id || idx}
                          className="p-2.5 rounded-lg bg-[#0A1535]/70 border border-[#C9A34A]/15 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`px-2 py-0.5 rounded text-[9.5px] font-bold uppercase ${
                                event.status === 'delivered'
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                  : event.status === 'delayed' || event.status === 'delivery_attempted'
                                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                  : event.status === 'returned_to_sender'
                                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                                  : 'bg-[#C9A34A]/20 text-[#C9A34A]'
                              }`}
                            >
                              {event.title}
                            </span>
                            <span className="text-[9.5px] text-[#D9D4C8]/50">
                              {event.timestamp ? new Date(event.timestamp).toLocaleString() : ''}
                            </span>
                          </div>
                          {event.location && (
                            <div className="text-[10.5px] text-[#E2C98A] flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#C9A34A]" />
                              <span>{event.location}</span>
                            </div>
                          )}
                          {event.description && (
                            <p className="text-[10.5px] text-[#D9D4C8]/80 italic">
                              {event.description}
                            </p>
                          )}
                        </div>
                      ))}
                  </div>
                </div>

                {/* WhatsApp Dispatch Direct Notification */}
                {selectedOrder.tracking_number && (
                  <div className="pt-2 border-t border-[#C9A34A]/20">
                    <a
                      href={`https://wa.me/${selectedOrder.customer_phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        `Namaste ${selectedOrder.customer_name},\n\nYour ZERÈLIA Handloom Silk Order #${selectedOrder.order_number} has been dispatched!\n\nCourier: ${selectedOrder.courier_name || 'Local Courier'}\nTracking / AWB Number: ${selectedOrder.tracking_number}\n${selectedOrder.tracking_url ? `Online Tracking: ${selectedOrder.tracking_url}\n` : ''}${selectedOrder.estimated_delivery_date ? `Estimated Delivery: ${selectedOrder.estimated_delivery_date}\n` : ''}\nYour pure silk saree has passed atelier quality inspection and is packed in our signature cedar box. For any queries, contact our helpline at +91 79047 57469.\n\nThank you for choosing ZERÈLIA Atelier!`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-3 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span>Send WhatsApp Dispatch Notification to Patron</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Items List */}
              <div className="space-y-2">
                <div className="text-[10px] text-[#C9A34A] uppercase font-semibold">
                  Purchased Items ({selectedOrder.items?.length || 1})
                </div>
                {selectedOrder.items?.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded bg-[#060D20] border border-[#C9A34A]/15 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold text-xs text-[#FDFBF7]">
                        {item.saree?.name}
                      </div>
                      <div className="text-[10px] text-[#D9D4C8]/60">
                        Qty: {item.quantity} {item.customFallPico ? '• Custom Fall & Pico Included' : ''}
                      </div>
                    </div>
                    <div className="font-bold text-xs text-[#FDFBF7]">
                      ₹{((item.saree?.priceINR || 0) * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              {/* Total Amount */}
              <div className="p-3.5 rounded-lg bg-[#C9A34A]/10 border border-[#C9A34A]/40 flex items-center justify-between">
                <span className="font-serif font-bold text-sm text-[#FDFBF7]">
                  Total Order Amount:
                </span>
                <span className="text-base font-bold text-[#C9A34A]">
                  ₹{selectedOrder.total_amount_inr?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#C9A34A]/25 flex items-center justify-between gap-3">
              {selectedOrder.status === 'payment_failed' ? (
                <a
                  href={`https://wa.me/${selectedOrder.customer_phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `Namaste ${selectedOrder.customer_name}, this is ZERÈLIA Royal Silk Atelier (+91 79047 57469) regarding Order #${selectedOrder.order_number} (₹${selectedOrder.total_amount_inr?.toLocaleString('en-IN')}). We could not verify your payment proof. Kindly reply here with your valid payment screenshot or UPI UTR so we can confirm your order. Thank you!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#25D366] text-white font-bold text-xs flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>Connect on WhatsApp (Payment Issue)</span>
                </a>
              ) : (
                <a
                  href={`https://wa.me/${selectedOrder.customer_phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `Namaste ${selectedOrder.customer_name}, this is ZERÈLIA Royal Silk Atelier (+91 79047 57469). Your payment for Order #${selectedOrder.order_number} has been verified and confirmed! Your heirloom saree is being inspected and packed in our signature cedar box for air express dispatch. Thank you for choosing ZERÈLIA Atelier!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#25D366] text-white font-bold text-xs flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>Notify Patron on WhatsApp</span>
                </a>
              )}

              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-lg bg-[#C9A34A] text-[#0A1535] font-bold text-xs flex items-center gap-1.5 hover:bg-[#D4AF37] transition-all cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Invoice</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN SCREENSHOT PREVIEW MODAL */}
      {previewImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-2xl w-full max-h-[90vh] bg-[#0A1535] rounded-2xl border border-[#C9A34A]/40 p-4 flex flex-col items-center shadow-2xl">
            <div className="w-full flex items-center justify-between pb-3 border-b border-[#C9A34A]/20 mb-3">
              <span className="text-xs font-bold text-[#C9A34A] uppercase tracking-wider flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4" />
                <span>Payment Screenshot Proof</span>
              </span>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto max-h-[75vh] w-full flex items-center justify-center rounded-xl bg-black/50 p-2">
              <img
                src={previewImage}
                alt="Payment Screenshot Full Preview"
                className="max-h-[70vh] max-w-full object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
