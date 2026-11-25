import { createClient } from '@supabase/supabase-js';
import { SareeProduct, CartItem, CategoryItem } from '../types';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://jpchoxvdcncselggolnq.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpwY2hveHZkY25jc2VsZ2dvbG5xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ0MDcxOTksImV4cCI6MjEwOTk4MzE5OX0.y9-8YQjdaaildZPBt4cuYTtzbK4w8i76FXWMvuBOSrA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface SupabaseOrder {
  id?: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  shipping_address: string;
  payment_method: string;
  payment_status: string;
  utr_number?: string;
  payment_screenshot?: string;
  total_amount_inr: number;
  items: CartItem[];
  status: string;
  created_at?: string;
}

/**
 * Fetch sarees from Supabase.
 * Returns null if table is empty or not yet created, so caller can fallback to local mock data.
 */
export async function fetchSareesFromSupabase(): Promise<SareeProduct[] | null> {
  try {
    const { data, error } = await supabase
      .from('sarees')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('[Supabase] Could not fetch sarees table, using local catalog:', error.message);
      return null;
    }

    if (!data || data.length === 0) {
      return null;
    }

    // Map database snake_case to app camelCase
    return data.map((row: any) => ({
      id: row.id,
      name: row.name,
      category: row.category,
      origin: row.origin,
      priceINR: Number(row.price_inr ?? row.priceINR ?? 0),
      originalPriceINR: row.original_price_inr ? Number(row.original_price_inr) : undefined,
      discountPercentage: row.discount_percentage !== undefined && row.discount_percentage !== null
        ? Number(row.discount_percentage)
        : (row.original_price_inr && row.price_inr
            ? Math.round(((Number(row.original_price_inr) - Number(row.price_inr)) / Number(row.original_price_inr)) * 100)
            : 5),
      image: row.image,
      secondaryImage: row.secondary_image,
      tags: Array.isArray(row.tags) ? row.tags : (row.tags ? JSON.parse(row.tags) : []),
      isBestseller: Boolean(row.is_bestseller),
      isNewArrival: Boolean(row.is_new_arrival),
      weaveTimeHours: Number(row.weave_time_hours ?? 120),
      fabric: row.fabric ?? 'Pure Silk',
      zariType: row.zari_type ?? '24K Tested Zari',
      length: row.length ?? '5.5 meters',
      blouseDetails: row.blouse_details ?? 'Matching blouse piece included',
      careInstructions: row.care_instructions ?? 'Dry Clean Only',
      rating: Number(row.rating ?? 4.9),
      reviewsCount: Number(row.reviews_count ?? 48),
      description: row.description ?? '',
      drapeStyleRecommendation: row.drape_style_recommendation ?? 'Classic Nivi Drape',
      inStock: Boolean(row.in_stock ?? true),
      occasions: Array.isArray(row.occasions) ? row.occasions : ['Bridal', 'Festive'],
      color: row.color ?? 'Navy Gold'
    }));
  } catch (err) {
    console.warn('[Supabase] Connection error, using local catalog fallback:', err);
    return null;
  }
}

/**
 * Save new order to Supabase orders table and localStorage.
 */
export async function saveOrderToSupabase(order: SupabaseOrder): Promise<{ success: boolean; data?: any; error?: string }> {
  // Always save to localStorage so patron and admin have instant offline & real-time sync
  try {
    const existing = localStorage.getItem('zerelia_orders_history');
    const ordersList: SupabaseOrder[] = existing ? JSON.parse(existing) : [];
    const updatedList = [
      {
        ...order,
        id: order.id || `local-${Date.now()}`,
        created_at: new Date().toISOString()
      },
      ...ordersList.filter((o) => o.order_number !== order.order_number)
    ];
    localStorage.setItem('zerelia_orders_history', JSON.stringify(updatedList));
  } catch (e) {
    console.warn('[Storage] Could not persist order in localStorage:', e);
  }

  try {
    // Attempt with payment_screenshot
    const { data, error } = await supabase
      .from('orders')
      .insert([
        {
          order_number: order.order_number,
          customer_name: order.customer_name,
          customer_phone: order.customer_phone,
          customer_email: order.customer_email || null,
          shipping_address: order.shipping_address,
          payment_method: order.payment_method,
          payment_status: order.payment_status || 'under_review',
          utr_number: order.utr_number || null,
          payment_screenshot: order.payment_screenshot || null,
          total_amount_inr: order.total_amount_inr,
          items: order.items,
          status: order.status || 'pending_verification'
        }
      ])
      .select();

    if (error) {
      console.warn('[Supabase] Initial order insert failed, attempting fallback without screenshot column:', error.message);
      // Fallback if payment_screenshot column hasn't been added to table yet
      const fallbackResult = await supabase
        .from('orders')
        .insert([
          {
            order_number: order.order_number,
            customer_name: order.customer_name,
            customer_phone: order.customer_phone,
            customer_email: order.customer_email || null,
            shipping_address: order.shipping_address,
            payment_method: order.payment_method,
            payment_status: order.payment_status || 'under_review',
            utr_number: order.utr_number || null,
            total_amount_inr: order.total_amount_inr,
            items: order.items,
            status: order.status || 'pending_verification'
          }
        ])
        .select();

      if (fallbackResult.error) {
        console.error('[Supabase] Fallback insert error:', fallbackResult.error.message);
        return { success: false, error: fallbackResult.error.message };
      }
      return { success: true, data: fallbackResult.data };
    }

    return { success: true, data };
  } catch (err: any) {
    console.error('[Supabase] Order network error:', err);
    return { success: false, error: err?.message || 'Network error' };
  }
}

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  { id: 'cat-fusion-semi-kanchi', name: 'Fusion Semi Kanchi Silk', slug: 'fusion-semi-kanchi-silk', display_order: 1 },
  { id: 'cat-gubbara-pattu', name: 'Gubbara Pattu Silk Sarees', slug: 'gubbara-pattu-silk-sarees', display_order: 2 },
  { id: 'cat-semi-soft-silk', name: 'Semi Soft Silk Material', slug: 'semi-soft-silk-material', display_order: 3 },
  { id: 'cat-royal-bridal-silk', name: 'Royal Bridal Silk Sarees', slug: 'royal-bridal-silk-sarees', display_order: 4 },
  { id: 'cat-elegant-handloom', name: 'Elegant Handloom Silk Sarees', slug: 'elegant-handloom-silk-sarees', display_order: 5 },
  { id: 'cat-premium-designer', name: 'Premium Designer Sarees', slug: 'premium-designer-sarees', display_order: 6 },
  { id: 'cat-silk-cotton', name: 'Silk Cotton Sarees', slug: 'silk-cotton-sarees', display_order: 7 },
  { id: 'cat-kanchi-cotton', name: 'Kanchi Cotton Sarees', slug: 'kanchi-cotton-sarees', display_order: 8 },
  { id: 'cat-soft-jodhpuri-cotton', name: 'Soft Jodhpuri Cotton', slug: 'soft-jodhpuri-cotton', display_order: 9 },
  { id: 'cat-kubera-silk-fancy', name: 'Kubera Silk Fancy Design Sarees', slug: 'kubera-silk-fancy-design-sarees', display_order: 10 },
  { id: 'cat-viscose-silk', name: 'Viscose Silk', slug: 'viscose-silk', display_order: 11 },
  { id: 'cat-linen-cotton', name: 'Linen Cotton Sarees', slug: 'linen-cotton-sarees', display_order: 12 },
  { id: 'cat-vaira-oosi-silk', name: 'Vaira Oosi Silk Sarees', slug: 'vaira-oosi-silk-sarees', display_order: 13 },
  { id: 'cat-kalyani-cotton', name: 'Kalyani Cotton Sarees', slug: 'kalyani-cotton-sarees', display_order: 14 },
  { id: 'cat-satin-chiffon', name: 'Satin Chiffon Sarees', slug: 'satin-chiffon-sarees', display_order: 15 },
  { id: 'cat-crushed-georgette', name: 'Crushed Georgette Sarees', slug: 'crushed-georgette-sarees', display_order: 16 }
];

/**
 * Fetch categories from Supabase categories table.
 * Falls back to DEFAULT_CATEGORIES if table not yet created.
 */
export async function fetchCategoriesFromSupabase(): Promise<CategoryItem[]> {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('display_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_CATEGORIES;
    }

    return data;
  } catch (err) {
    return DEFAULT_CATEGORIES;
  }
}

/**
 * Fetch all orders for Admin Panel (merges Supabase live orders with localStorage cache).
 */
export async function fetchOrdersFromSupabase(): Promise<SupabaseOrder[]> {
  let localOrders: SupabaseOrder[] = [];
  try {
    const raw = localStorage.getItem('zerelia_orders_history');
    if (raw) localOrders = JSON.parse(raw);
  } catch (e) {}

  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data) {
      console.warn('[Supabase] Could not fetch orders from cloud, using local cache:', error?.message);
      return localOrders;
    }

    const cloudOrders: SupabaseOrder[] = data.map((row: any) => ({
      id: row.id,
      order_number: row.order_number,
      customer_name: row.customer_name,
      customer_phone: row.customer_phone,
      customer_email: row.customer_email || undefined,
      shipping_address: row.shipping_address,
      payment_method: row.payment_method,
      payment_status: row.payment_status || 'under_review',
      utr_number: row.utr_number || undefined,
      payment_screenshot: row.payment_screenshot || row.screenshot_url || undefined,
      total_amount_inr: Number(row.total_amount_inr || 0),
      items: Array.isArray(row.items) ? row.items : [],
      status: row.status || 'pending_verification',
      created_at: row.created_at
    }));

    // Merge cloud orders with any local orders not yet synced
    const orderMap = new Map<string, SupabaseOrder>();
    localOrders.forEach((o) => orderMap.set(o.order_number, o));
    cloudOrders.forEach((o) => orderMap.set(o.order_number, o)); // cloud takes precedence

    const merged = Array.from(orderMap.values()).sort((a, b) => {
      const dateA = new Date(a.created_at || 0).getTime();
      const dateB = new Date(b.created_at || 0).getTime();
      return dateB - dateA;
    });

    return merged;
  } catch (err) {
    console.warn('[Supabase] Orders network error, using local fallback:', err);
    return localOrders;
  }
}

/**
 * Fetch orders for a specific patron by phone or email.
 */
export async function fetchPatronOrders(phoneOrEmail: string): Promise<SupabaseOrder[]> {
  const allOrders = await fetchOrdersFromSupabase();
  const cleanQuery = phoneOrEmail.replace(/\D/g, '').slice(-10);
  const emailQuery = phoneOrEmail.trim().toLowerCase();

  return allOrders.filter((o) => {
    const orderPhone = (o.customer_phone || '').replace(/\D/g, '').slice(-10);
    const orderEmail = (o.customer_email || '').trim().toLowerCase();
    return (
      (cleanQuery.length >= 10 && orderPhone.includes(cleanQuery)) ||
      (emailQuery.includes('@') && orderEmail === emailQuery)
    );
  });
}

/**
 * Update Order Status (pending_verification | confirmed | payment_failed | dispatched | delivered | cancelled).
 */
export async function updateOrderStatusInSupabase(
  orderIdOrNumber: string,
  status: string,
  paymentStatus?: string
): Promise<boolean> {
  // Sync to localStorage
  try {
    const raw = localStorage.getItem('zerelia_orders_history');
    if (raw) {
      const ordersList: SupabaseOrder[] = JSON.parse(raw);
      const updated = ordersList.map((o) => {
        if (o.id === orderIdOrNumber || o.order_number === orderIdOrNumber) {
          return {
            ...o,
            status,
            ...(paymentStatus ? { payment_status: paymentStatus } : {})
          };
        }
        return o;
      });
      localStorage.setItem('zerelia_orders_history', JSON.stringify(updated));
    }
  } catch (e) {
    console.warn('[Storage] Error updating local order status:', e);
  }

  // Sync to Supabase
  try {
    const payload: any = { status };
    if (paymentStatus) {
      payload.payment_status = paymentStatus;
    }

    // Try matching by id first
    let { error } = await supabase
      .from('orders')
      .update(payload)
      .eq('id', orderIdOrNumber);

    // If no match or error, try matching by order_number
    if (error || !orderIdOrNumber.includes('-')) {
      const res = await supabase
        .from('orders')
        .update(payload)
        .eq('order_number', orderIdOrNumber);
      error = res.error;
    }

    if (error) {
      console.warn('[Supabase] Error updating order status in cloud:', error.message);
      return true; // Still true since local storage updated successfully
    }
    return true;
  } catch (err) {
    console.warn('[Supabase] Failed to update order status in cloud:', err);
    return true;
  }
}

/**
 * Save / Insert / Upsert a Saree in Supabase.
 */
export async function saveSareeToSupabase(saree: SareeProduct): Promise<{ success: boolean; error?: string }> {
  try {
    const payload = {
      id: saree.id,
      name: saree.name,
      category: saree.category,
      origin: saree.origin,
      price_inr: saree.priceINR,
      original_price_inr: saree.originalPriceINR || null,
      discount_percentage: saree.discountPercentage !== undefined
        ? Number(saree.discountPercentage)
        : (saree.originalPriceINR && saree.priceINR
            ? Math.round(((saree.originalPriceINR - saree.priceINR) / saree.originalPriceINR) * 100)
            : 5),
      image: saree.image,
      secondary_image: saree.secondaryImage || null,
      tags: saree.tags || [],
      is_bestseller: Boolean(saree.isBestseller),
      is_new_arrival: Boolean(saree.isNewArrival),
      weave_time_hours: saree.weaveTimeHours || 120,
      fabric: saree.fabric || 'Pure Silk',
      zari_type: saree.zariType || '24K Tested Zari',
      length: saree.length || '5.5 meters',
      blouse_details: saree.blouseDetails || 'Matching blouse piece included',
      care_instructions: saree.careInstructions || 'Dry Clean Only',
      rating: saree.rating || 4.9,
      reviews_count: saree.reviewsCount || 48,
      description: saree.description || '',
      drape_style_recommendation: saree.drapeStyleRecommendation || 'Classic Nivi Drape',
      in_stock: Boolean(saree.inStock),
      occasions: saree.occasions || ['Festive'],
      color: saree.color || 'Navy Gold'
    };

    const { error } = await supabase
      .from('sarees')
      .upsert(payload, { onConflict: 'id' });

    if (error) {
      console.error('[Supabase] Error saving saree:', error.message);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    console.error('[Supabase] Save saree network error:', err);
    return { success: false, error: err?.message || 'Network error' };
  }
}

/**
 * Delete a Saree from Supabase.
 */
export async function deleteSareeFromSupabase(sareeId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from('sarees')
      .delete()
      .eq('id', sareeId);

    if (error) {
      console.error('[Supabase] Error deleting saree:', error.message);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    console.error('[Supabase] Delete saree network error:', err);
    return { success: false, error: err?.message || 'Network error' };
  }
}

/**
 * Fetch Concierge Inquiries.
 */
export async function fetchInquiriesFromSupabase(): Promise<any[]> {
  try {
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data) {
      return [];
    }
    return data;
  } catch (err) {
    return [];
  }
}

/**
 * Update Concierge Inquiry Status.
 */
export async function updateInquiryStatusInSupabase(inquiryId: string, status: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('inquiries')
      .update({ status })
      .eq('id', inquiryId);

    return !error;
  } catch (err) {
    return false;
  }
}

/**
 * Save Category in Supabase.
 */
export async function saveCategoryToSupabase(category: CategoryItem): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('categories')
      .upsert({
        id: category.id,
        name: category.name,
        slug: category.slug,
        tagline: category.tagline || null,
        description: category.description || null,
        image: category.image || null,
        display_order: category.display_order || 0
      }, { onConflict: 'id' });

    return !error;
  } catch (err) {
    return false;
  }
}

/**
 * Check Supabase Live Health Connection.
 */
export async function checkSupabaseHealth(): Promise<{ online: boolean; message: string }> {
  try {
    const { error } = await supabase
      .from('categories')
      .select('id', { count: 'exact', head: true });

    if (error) {
      return { online: false, message: error.message };
    }
    return { online: true, message: 'Connected to Supabase Live Database' };
  } catch (err: any) {
    return { online: false, message: err?.message || 'Network error' };
  }
}

/**
 * Send WhatsApp OTP using Supabase Auth (if WhatsApp channel is enabled in Supabase Dashboard)
 */
export async function sendSupabaseWhatsAppOtp(phone: string) {
  try {
    return await supabase.auth.signInWithOtp({
      phone,
      options: {
        channel: 'whatsapp'
      }
    });
  } catch (err: any) {
    return { data: null, error: err };
  }
}

/**
 * Log verified patron into Supabase
 */
export async function logPatronLoginToSupabase(phone: string, name: string = 'Verified Patron') {
  try {
    await supabase.from('inquiries').insert([
      {
        patron_name: name,
        phone,
        notes: 'Patron Mobile Login Verified - WhatsApp Welcome Triggered',
        status: 'completed'
      }
    ]);
  } catch (e) {
    console.warn('[Supabase] Could not log patron login:', e);
  }
}

