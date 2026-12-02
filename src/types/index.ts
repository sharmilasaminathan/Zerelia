export type CurrencyCode = 'INR' | 'USD' | 'GBP' | 'AED';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // multiplier relative to INR
  label: string;
}

export type SareeCategory = 
  | 'Fusion Semi Kanchi Silk'
  | 'Gubbara Pattu Silk Sarees'
  | 'Semi Soft Silk Material'
  | 'Royal Bridal Silk Sarees'
  | 'Elegant Handloom Silk Sarees'
  | 'Premium Designer Sarees'
  | 'Silk Cotton Sarees'
  | 'Kanchi Cotton Sarees'
  | 'Soft Jodhpuri Cotton'
  | 'Kubera Silk Fancy Design Sarees'
  | 'Viscose Silk'
  | 'Linen Cotton Sarees'
  | 'Vaira Oosi Silk Sarees'
  | 'Kalyani Cotton Sarees'
  | 'Satin Chiffon Sarees'
  | 'Crushed Georgette Sarees'
  | 'Kanjeevaram Silk' 
  | 'Banarasi Brocade' 
  | 'Chanderi Organza' 
  | 'Royal Paithani' 
  | 'Tussar & Raw Silk' 
  | 'Heritage Bridal'
  | (string & {});

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  image?: string;
  display_order?: number;
}

export type Occasion = 'Bridal' | 'Festive' | 'Reception' | 'Cocktail' | 'Puja & Rituals';

export interface SareeProduct {
  id: string;
  name: string;
  category: SareeCategory;
  origin: string; // e.g. 'Kanchipuram, Tamil Nadu'
  priceINR: number; // Actual Selling Price
  originalPriceINR?: number; // Original Price / MRP
  discountPercentage?: number; // e.g. 5 for Flat 5% Discount
  offerBadge?: string; // e.g. 'BUY 2 GET 1 FREE'
  image: string;
  secondaryImage?: string;
  tags: string[]; // e.g. ['Silk Mark Certified', 'Real Zari', 'Handloom Heirloom']
  isBestseller?: boolean;
  isNewArrival?: boolean;
  weaveTimeHours: number;
  fabric: string; // e.g. '100% Pure Mulberry Silk (Katan)'
  zariType: string; // e.g. 'Pure Silver thread dipped in 24K Gold'
  length: string; // e.g. '5.5 meters'
  blouseDetails: string; // e.g. '0.8 meters unstitched matching brocade silk blouse piece included'
  careInstructions: string;
  rating: number;
  reviewsCount: number;
  description: string;
  drapeStyleRecommendation: string;
  inStock: boolean;
  occasions: Occasion[];
  color: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  category: SareeCategory;
  tagline: string;
  description: string;
  image: string;
  pieceCount: number;
  craftHeritage: string;
}

export interface CartItem {
  saree: SareeProduct;
  quantity: number;
  customFallPico?: boolean;
  blouseStitchingOption?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  location: string;
  sareePurchased: string;
  review: string;
  rating: number;
  verifiedBride: boolean;
  event: string;
}

export interface DrapingStyle {
  id: string;
  name: string;
  region: string;
  bestFor: string;
  description: string;
  difficulty: 'Beginner' | 'Master Craftsman';
  steps: string[];
}

export interface InquiryItem {
  id: string;
  patron_name: string;
  phone: string;
  preferred_date?: string;
  preferred_time?: string;
  notes?: string;
  status: 'pending' | 'contacted' | 'completed' | 'cancelled';
  created_at?: string;
}

