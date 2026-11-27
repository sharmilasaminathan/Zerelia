-- =========================================================================
-- ZERÈLIA ROYAL SILK ATELIER — SUPABASE COMPLETE DATABASE SCHEMA
-- =========================================================================
-- Instructions:
-- 1. Open your Supabase Dashboard: https://supabase.com/dashboard/project/jpchoxvdcncselggolnq
-- 2. Go to "SQL Editor" in the left sidebar.
-- 3. Click "New query", paste this entire script, and click "Run".
-- =========================================================================

-- 1. Categories Table (16 பிரிவுகளுக்கான டேபிள்)
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  tagline TEXT,
  description TEXT,
  image TEXT,
  display_order INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Sarees Table
CREATE TABLE IF NOT EXISTS public.sarees (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  category_id TEXT REFERENCES public.categories(id) ON DELETE SET NULL,
  origin TEXT NOT NULL,
  price_inr NUMERIC NOT NULL,
  original_price_inr NUMERIC,
  discount_percentage NUMERIC DEFAULT 5,
  image TEXT NOT NULL,
  secondary_image TEXT,
  tags JSONB DEFAULT '[]'::jsonb,
  is_bestseller BOOLEAN DEFAULT false,
  is_new_arrival BOOLEAN DEFAULT false,
  weave_time_hours INTEGER DEFAULT 120,
  fabric TEXT,
  zari_type TEXT,
  length TEXT DEFAULT '5.5 meters',
  blouse_details TEXT,
  care_instructions TEXT,
  rating NUMERIC DEFAULT 4.9,
  reviews_count INTEGER DEFAULT 48,
  description TEXT,
  drape_style_recommendation TEXT,
  in_stock BOOLEAN DEFAULT true,
  occasions JSONB DEFAULT '[]'::jsonb,
  color TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Orders Table (வாடிக்கையாளர் ஆர்டர்கள்)
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_number TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  shipping_address TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  payment_status TEXT DEFAULT 'under_review',
  utr_number TEXT,
  payment_screenshot TEXT,
  courier_name TEXT,
  tracking_number TEXT,
  tracking_url TEXT,
  shipped_date TEXT,
  estimated_delivery_date TEXT,
  tracking_history JSONB DEFAULT '[]'::jsonb,
  total_amount_inr NUMERIC NOT NULL,
  items JSONB NOT NULL,
  status TEXT DEFAULT 'pending_verification',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Migration for existing tables:
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS payment_screenshot TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS courier_name TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS tracking_number TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS tracking_url TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS shipped_date TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS estimated_delivery_date TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS tracking_history JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.orders ALTER COLUMN payment_status SET DEFAULT 'under_review';
ALTER TABLE public.orders ALTER COLUMN status SET DEFAULT 'pending_verification';

-- 4. Inquiries Table (வாடிக்கையாளர் வீடியோ ஆலோசனை / உதவி)
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patron_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  preferred_date TEXT,
  preferred_time TEXT,
  notes TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- Enable Row Level Security (RLS)
-- =========================================================================
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sarees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Set Public Access Policies
DROP POLICY IF EXISTS "Public can view categories" ON public.categories;
CREATE POLICY "Public can view categories" ON public.categories FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can manage categories" ON public.categories;
CREATE POLICY "Public can manage categories" ON public.categories FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public can view sarees" ON public.sarees;
CREATE POLICY "Public can view sarees" ON public.sarees FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can manage sarees" ON public.sarees;
CREATE POLICY "Public can manage sarees" ON public.sarees FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public can insert orders" ON public.orders;
CREATE POLICY "Public can insert orders" ON public.orders FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public can view orders" ON public.orders;
CREATE POLICY "Public can view orders" ON public.orders FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can insert inquiries" ON public.inquiries;
CREATE POLICY "Public can insert inquiries" ON public.inquiries FOR INSERT WITH CHECK (true);

-- =========================================================================
-- Seed All 16 Handwritten Categories
-- =========================================================================
INSERT INTO public.categories (id, name, slug, tagline, display_order, image) VALUES
('cat-fusion-semi-kanchi', 'Fusion Semi Kanchi Silk', 'fusion-semi-kanchi-silk', 'Modern elegance with heritage Kanchipuram weave', 1, 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'),
('cat-gubbara-pattu', 'Gubbara Pattu Silk Sarees', 'gubbara-pattu-silk-sarees', 'Rich luminous sheen and traditional grand borders', 2, 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'),
('cat-semi-soft-silk', 'Semi Soft Silk Material', 'semi-soft-silk-material', 'Lightweight feather touch silk with royal drape', 3, 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80'),
('cat-royal-bridal-silk', 'Royal Bridal Silk Sarees', 'royal-bridal-silk-sarees', 'Handcrafted muhurtham heirlooms with pure 24K zari', 4, 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80'),
('cat-elegant-handloom', 'Elegant Handloom Silk Sarees', 'elegant-handloom-silk-sarees', 'Authentic pit-loom masterpieces by master artisans', 5, 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'),
('cat-premium-designer', 'Premium Designer Sarees', 'premium-designer-sarees', 'Couture designer partywear and royal cocktail drapes', 6, 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'),
('cat-silk-cotton', 'Silk Cotton Sarees', 'silk-cotton-sarees', 'Breathable luxury with the luster of silk and ease of cotton', 7, 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80'),
('cat-kanchi-cotton', 'Kanchi Cotton Sarees', 'kanchi-cotton-sarees', 'Fine hand-spun cotton woven with traditional temple borders', 8, 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80'),
('cat-soft-jodhpuri-cotton', 'Soft Jodhpuri Cotton', 'soft-jodhpuri-cotton', 'Royal Rajasthani artisanal handblock & breathable comfort', 9, 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'),
('cat-kubera-silk-fancy', 'Kubera Silk Fancy Design Sarees', 'kubera-silk-fancy-design-sarees', 'Auspicious shimmer with ornate modern brocade motifs', 10, 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'),
('cat-viscose-silk', 'Viscose Silk', 'viscose-silk', 'Ultra-drapeable liquid silk feel with effortless elegance', 11, 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80'),
('cat-linen-cotton', 'Linen Cotton Sarees', 'linen-cotton-sarees', 'Sophisticated organic linen blend for elevated style', 12, 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'),
('cat-vaira-oosi-silk', 'Vaira Oosi Silk Sarees', 'vaira-oosi-silk-sarees', 'Legendary diamond needle fine gold pinstripe heritage weave', 13, 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80'),
('cat-kalyani-cotton', 'Kalyani Cotton Sarees', 'kalyani-cotton-sarees', 'Subtle aristocratic cottons cherished for classic grace', 14, 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'),
('cat-satin-chiffon', 'Satin Chiffon Sarees', 'satin-chiffon-sarees', 'Weightless romantic cascade with glamorous gloss', 15, 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80'),
('cat-crushed-georgette', 'Crushed Georgette Sarees', 'crushed-georgette-sarees', 'Modern pleated texture for reception and evening soirees', 16, 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  tagline = EXCLUDED.tagline,
  display_order = EXCLUDED.display_order;

-- =========================================================================
-- Exactly 1 Saree Per Category (16 Categories = 16 Saree Products)
-- =========================================================================
INSERT INTO public.sarees (
  id, name, category, category_id, origin, price_inr, original_price_inr, image,
  is_bestseller, is_new_arrival, fabric, zari_type, in_stock, color, rating, reviews_count, description
) VALUES
-- DAILY UPDATE DROP 1: Semi Soft Silk
(
  'saree-daily-sitara-semi-soft-1',
  'Sitara Starlight Shimmer Semi Soft Silk',
  'Semi Soft Silk Material',
  'cat-semi-soft-silk',
  'Salem, Tamil Nadu',
  1199,
  1699,
  'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=80',
  true,
  true,
  'Ultra-Light Semi Soft Silk',
  'Champagne Gold Tested Zari',
  true,
  'Midnight Navy & Champagne Gold',
  4.96,
  14,
  'Special Today''s Drop: Exquisite Salem semi-soft silk featuring celestial floral buttas and featherweight liquid drape.'
),
-- DAILY UPDATE DROP 2: Royal Bridal Silk
(
  'saree-daily-kalyana-bridal-korvai-1',
  'Kalyana Vaibhogam Korvai Royal Bridal Silk',
  'Royal Bridal Silk Sarees',
  'cat-royal-bridal-silk',
  'Kanchipuram, Tamil Nadu',
  1799,
  2399,
  'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1200&q=80',
  false,
  true,
  '100% Pure Mulberry Silk (Katan Silk)',
  'Certified 24K Tested Gold Korvai Zari',
  true,
  'Bridal Crimson Red & Antique Gold',
  4.98,
  22,
  'Special Today''s Drop: Hand-woven Korvai interlocked bridal masterpiece with majestic temple chariot border and auspicious peacock motifs.'
),
-- DAILY UPDATE DROP 3: Semi Soft Silk
(
  'saree-daily-meenakshi-soft-silk-3',
  'Meenakshi Royal Temple Border Soft Silk',
  'Semi Soft Silk Material',
  'cat-semi-soft-silk',
  'Salem, Tamil Nadu',
  1249,
  1749,
  'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=80',
  true,
  true,
  'Ultra-Lightweight Semi Soft Silk',
  'Delicate Silver Dipped Gold Zari',
  true,
  'Emerald Green & Sandal Gold',
  4.94,
  19,
  'Special Today''s Drop: Exquisite Salem handloom with emerald body and ornate antique gold zari temple motifs.'
),
-- DAILY UPDATE DROP 4: Premium Designer
(
  'saree-daily-roop-mahal-designer-4',
  'Roop-Mahal Royal Contemporary Designer Silk',
  'Premium Designer Sarees',
  'cat-premium-designer',
  'Bengaluru, Karnataka',
  1599,
  2099,
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=80',
  false,
  true,
  'Artisanal Designer Raw Silk Blend',
  'Rose Gold & Antique Matte Zari',
  true,
  'Midnight Wine & Rose Gold',
  4.95,
  26,
  'Special Today''s Drop: High-fashion party silhouette blending artisanal raw silk textures with exquisite floral jaal work.'
),
-- 1. Fusion Semi Kanchi Silk
(
  'saree-fusion-semi-kanchi-1',
  'Aadhya Fusion Semi Kanchi Silk Saree',
  'Fusion Semi Kanchi Silk',
  'cat-fusion-semi-kanchi',
  'Kanchipuram, Tamil Nadu',
  1299,
  1799,
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'Premium Semi Kanchi Art Silk',
  'Champagne Gold Tested Zari',
  true,
  'Royal Navy & Sandal Gold',
  4.92,
  34,
  'Contemporary designer weave fusing traditional Kanchipuram temple motifs with modern featherweight semi-silk comfort.'
),
-- 2. Gubbara Pattu Silk Sarees
(
  'saree-gubbara-pattu-1',
  'Vrindavan Grand Gubbara Pattu Brocade',
  'Gubbara Pattu Silk Sarees',
  'cat-gubbara-pattu',
  'Dharmavaram, Andhra Pradesh',
  1650,
  2199,
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'Rich Luster Gubbara Pattu Silk',
  'Traditional 24K Tested Zari Kadwa Jaal',
  true,
  'Peacock Emerald & Mustard Gold',
  4.98,
  64,
  'Distinguished by its opulent grand border and voluminous luminous pallu woven for auspicious family celebrations.'
),
-- 3. Semi Soft Silk Material
(
  'saree-semi-soft-silk-1',
  'Meenakshi Feather-Touch Semi Soft Silk',
  'Semi Soft Silk Material',
  'cat-semi-soft-silk',
  'Salem, Tamil Nadu',
  999,
  1499,
  'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'Ultra-Lightweight Semi Soft Silk',
  'Delicate Silver Dipped Gold Zari',
  true,
  'Pastel Peach & Rose Gold',
  4.91,
  28,
  'Supremely breathable semi-soft silk engineered for graceful all-day wedding guest and festive draping.'
),
-- 4. Royal Bridal Silk Sarees
(
  'saree-royal-bridal-silk-1',
  'Rajghat Imperial Korvai Royal Bridal Silk',
  'Royal Bridal Silk Sarees',
  'cat-royal-bridal-silk',
  'Kanchipuram, Tamil Nadu',
  1850,
  2499,
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  '100% Pure Mulberry Silk (Katan Silk)',
  'Certified 24K Tested Gold Korvai Zari',
  true,
  'Bridal Crimson Red & Pure Gold',
  4.99,
  82,
  'The quintessential bridal heirloom. Interlocked Korvai border with deep royal crimson and pure 24K gold zari weave.'
),
-- 5. Elegant Handloom Silk Sarees
(
  'saree-elegant-handloom-1',
  'Nandigram Pitloom Handloom Pure Silk',
  'Elegant Handloom Silk Sarees',
  'cat-elegant-handloom',
  'Arani, Tamil Nadu',
  1499,
  1999,
  'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'Handcrafted Traditional Pitloom Silk',
  'Matte Antique Gold Thread Zari',
  true,
  'Midnight Sapphire & Vintage Gold',
  4.95,
  46,
  'Artisanal handloom woven over 180 hours on authentic wooden pitlooms by certified master weavers.'
),
-- 6. Premium Designer Sarees
(
  'saree-premium-designer-1',
  'Roop-Mahal Contemporary Designer Silk',
  'Premium Designer Sarees',
  'cat-premium-designer',
  'Surat, Gujarat',
  1599,
  2199,
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'Silk Crepe with Scalloped Embroidered Border',
  'Intricate Resham & Micro Gold Zari Work',
  true,
  'Wine Plum & Antique Copper',
  4.93,
  39,
  'Contemporary haute couture silhouette featuring intricate scalloped cutwork and subtle shimmering micro-zari motifs.'
),
-- 7. Silk Cotton Sarees
(
  'saree-silk-cotton-1',
  'Maniratnam Lustrous Silk Cotton Handloom',
  'Silk Cotton Sarees',
  'cat-silk-cotton',
  'Coimbatore, Tamil Nadu',
  899,
  1299,
  'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  '60% Mulberry Silk & 40% Fine Combed Cotton',
  'Subtle Contrast Thread Zari Border',
  true,
  'Turquoise Blue & Mustard Yellow',
  4.90,
  31,
  'The perfect harmony of pure silk sheen and lightweight cotton comfort for morning pujas and office festivities.'
),
-- 8. Kanchi Cotton Sarees
(
  'saree-kanchi-cotton-1',
  'Thirubuvanam Kanchi Cotton Temple Weave',
  'Kanchi Cotton Sarees',
  'cat-kanchi-cotton',
  'Kanchipuram, Tamil Nadu',
  749,
  1099,
  'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  '100% Breathable 80s Count Kanchi Cotton',
  'Traditional Rudraksha Thread Border',
  true,
  'Maroon & Golden Amber',
  4.91,
  29,
  'Woven with heritage temple borders and fine 80s count combed cotton, offering unmatched regal dignity.'
),
-- 9. Soft Jodhpuri Cotton
(
  'saree-soft-jodhpuri-cotton-1',
  'Marwar Heritage Soft Jodhpuri Cotton',
  'Soft Jodhpuri Cotton',
  'cat-soft-jodhpuri-cotton',
  'Jodhpur, Rajasthan',
  699,
  999,
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'Handblock Malmal Soft Jodhpuri Cotton',
  'Natural Dyed Heritage Zari Border',
  true,
  'Indigo Blue & Sandalwood Beige',
  4.88,
  22,
  'Feather-light Rajasthani Mulmul hand-blocked with organic vegetable dyes and trimmed with subtle golden zari piping.'
),
-- 10. Kubera Silk Fancy Design Sarees
(
  'saree-kubera-silk-fancy-1',
  'Kubera Lakshmi Fancy Jacquard Brocade',
  'Kubera Silk Fancy Design Sarees',
  'cat-kubera-silk-fancy',
  'Surat & Kanchipuram',
  1399,
  1899,
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'Kubera Soft Silk with Fancy Jacquard Body',
  'Two-Tone Gold & Silver Dipped Zari',
  true,
  'Magenta Pink & Rich Gold',
  4.94,
  38,
  'Auspicious Kubera Lakshmi buttas woven in luminous jacquard silk for wealth, happiness, and grand gatherings.'
),
-- 11. Viscose Silk
(
  'saree-viscose-silk-1',
  'Chandrakala Liquid Drape Viscose Silk',
  'Viscose Silk',
  'cat-viscose-silk',
  'Bengaluru, Karnataka',
  849,
  1199,
  'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'High-Density Fluid Viscose Silk',
  'Micro Gold Zari Border with Handcrafted Tassels',
  true,
  'Bottle Green & Antique Gold',
  4.89,
  25,
  'Sleek, fluid liquid silk feel that cascades effortlessly and stays wrinkle-resistant throughout long evening functions.'
),
-- 12. Linen Cotton Sarees
(
  'saree-linen-cotton-1',
  'Vedic Pure Organic Linen Cotton Saree',
  'Linen Cotton Sarees',
  'cat-linen-cotton',
  'Bhagalpur, Bihar',
  799,
  1149,
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  '70% Organic Flax Linen & 30% Soft Cotton',
  'Silver & Gold Dual Tone Zari Border',
  true,
  'Natural Ash Ivory & Charcoal Gold',
  4.93,
  33,
  'Subtle minimalist luxury spun with pure European flax linen and combed Indian cotton for refined aristocratic taste.'
),
-- 13. Vaira Oosi Silk Sarees
(
  'saree-vaira-oosi-silk-1',
  'Thanjavur Vaira Oosi Diamond Needle Silk',
  'Vaira Oosi Silk Sarees',
  'cat-vaira-oosi-silk',
  'Thanjavur, Tamil Nadu',
  1799,
  2399,
  'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'Pure Handloom Silk with Needle Fine Stripes',
  '24K Tested Gold Vaira Oosi Micro Stripe Weave',
  true,
  'Royal Purple & Radiant Gold',
  4.98,
  52,
  'The legendary Vaira Oosi (diamond needle) weave, featuring parallel pinstripes of pure gold zari woven into fine silk.'
),
-- 14. Kalyani Cotton Sarees
(
  'saree-kalyani-cotton-1',
  'Dakshin Kalyani Classic Heritage Cotton',
  'Kalyani Cotton Sarees',
  'cat-kalyani-cotton',
  'Madurai, Tamil Nadu',
  650,
  950,
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  '100% Traditional Crisp Kalyani Cotton',
  'Contrast Kaddi Border with Thread Work',
  true,
  'Coral Orange & Deep Navy',
  4.87,
  20,
  'Traditional South Indian Kalyani cotton with sharp contrast pallu, known for crisp pleats and temple heritage.'
),
-- 15. Satin Chiffon Sarees
(
  'saree-satin-chiffon-1',
  'Gulmohar Shimmer Satin Chiffon Saree',
  'Satin Chiffon Sarees',
  'cat-satin-chiffon',
  'Mumbai & Surat',
  949,
  1349,
  'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'Featherweight Satin Chiffon with Silken Sheen',
  'Sleek Gold Zari Lace Piping',
  true,
  'Sunset Crimson & Rose Gold',
  4.90,
  35,
  'Glossy satin finish fused with weightless chiffon transparency, creating glamorous movement and cocktail appeal.'
),
-- 16. Crushed Georgette Sarees
(
  'saree-crushed-georgette-1',
  'Nazaakat Royal Crushed Pleated Georgette',
  'Crushed Georgette Sarees',
  'cat-crushed-georgette',
  'Jaipur, Rajasthan',
  1099,
  1599,
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
  true,
  false,
  'Pre-Pleated Texture Micro Crushed Georgette',
  'Matte Champagne Gold Sequinned Border',
  true,
  'Midnight Black & Champagne Gold',
  4.94,
  41,
  'Fashion-forward accordion micro-crush texture that requires zero ironing and hugs the body in flattering modern lines.'
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  category_id = EXCLUDED.category_id,
  price_inr = EXCLUDED.price_inr,
  original_price_inr = EXCLUDED.original_price_inr,
  fabric = EXCLUDED.fabric,
  zari_type = EXCLUDED.zari_type,
  in_stock = EXCLUDED.in_stock,
  description = EXCLUDED.description;
