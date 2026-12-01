import { SareeProduct } from '../types';
import { FUSION_SEMI_KANCHI_IMAGES } from '../assets/images/fusionSemiKanchiImages';

export const FUSION_SEMI_KANCHI_PRODUCTS: SareeProduct[] = FUSION_SEMI_KANCHI_IMAGES.map((img, index) => {
  const num = index + 1;
  const id = `saree-fusion-semi-kanchi-${num}`;
  return {
    id,
    name: 'Fusion Semi Kanchi Soft Silk Saree',
    category: 'Fusion Semi Kanchi Silk',
    origin: 'Kanchipuram, Tamil Nadu',
    originalPriceINR: 1999,
    priceINR: 1499,
    discountPercentage: 25,
    image: img,
    tags: ['Fusion Semi Kanchi', 'Soft Silk', 'Festive Special', 'Silk Mark Certified'],
    isBestseller: num <= 2,
    isNewArrival: false,
    weaveTimeHours: 120,
    fabric: 'Premium Fusion Semi Kanchi Soft Silk',
    zariType: 'Champagne Gold Tested Zari',
    length: '5.5 meters',
    blouseDetails: '0.8 meters designer embroidered & zari contrast blouse piece included',
    careInstructions: 'Dry clean only. Store wrapped in soft muslin cloth.',
    rating: Number((4.9 + (num % 5) * 0.02).toFixed(2)),
    reviewsCount: 18 + (num % 22),
    description:
      'Contemporary Fusion Semi Kanchi Soft Silk saree crafted with rich woven borders, lustrous featherweight drape, and artisanal festive tassels.',
    drapeStyleRecommendation: 'Classic Nivi Drape or Royal Pleat',
    inStock: true,
    occasions: ['Festive', 'Reception', 'Bridal'],
    color: 'Royal Heritage Kanchi Palette',
  };
});
