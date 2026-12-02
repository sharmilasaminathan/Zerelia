import { SareeProduct } from '../types';
import { LINEN_COTTON_IMAGES } from '../assets/images/linenCottonImages';

export const LINEN_COTTON_PRODUCTS: SareeProduct[] = LINEN_COTTON_IMAGES.map((img, index) => {
  const num = index + 1;
  return {
    id: `saree-linen-cotton-${num}`,
    name: 'Linen Cotton Saree',
    category: 'Linen Cotton Sarees',
    origin: 'Bhagalpur, Bihar',
    originalPriceINR: 999,
    priceINR: 599,
    discountPercentage: 40,
    image: img,
    tags: ['Organic Linen', 'Eco Luxury', 'Breathable Elegance'],
    isBestseller: num <= 1,
    isNewArrival: false,
    weaveTimeHours: 75,
    fabric: '70% Organic Flax Linen & 30% Soft Cotton',
    zariType: 'Silver & Gold Dual Tone Zari Border',
    length: '5.5 meters',
    blouseDetails: '0.8 meters unstitched organic linen blouse piece included',
    careInstructions: 'Hand wash cold or gentle dry clean.',
    rating: Number((4.88 + (num % 5) * 0.02).toFixed(2)),
    reviewsCount: 16 + (num % 24),
    description:
      'Breathable artisanal Linen Cotton saree crafted with natural flax fibers and combed Indian cotton for effortless minimalist elegance.',
    drapeStyleRecommendation: 'Relaxed Pleat or Elegant Workwear Drape',
    inStock: true,
    occasions: ['Festive', 'Reception', 'Puja & Rituals'],
    color: 'Natural Linen & Pastel Palette',
  };
});
