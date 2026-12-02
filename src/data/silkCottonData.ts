import { SareeProduct } from '../types';
import { SILK_COTTON_IMAGES } from '../assets/images/silkCottonImages';

export const SILK_COTTON_PRODUCTS: SareeProduct[] = SILK_COTTON_IMAGES.map((img, index) => {
  const num = index + 1;
  return {
    id: `saree-silk-cotton-${num}`,
    name: 'Silk Cotton Saree',
    category: 'Silk Cotton Sarees',
    origin: 'Coimbatore, Tamil Nadu',
    priceINR: 600,
    offerBadge: 'BUY 2 GET 1 FREE',
    image: img,
    tags: ['Buy 2 Get 1 Free', 'Breathable Silk', 'Daily Luxury', 'Handloom'],
    isBestseller: num <= 2,
    isNewArrival: false,
    weaveTimeHours: 80,
    fabric: '60% Mulberry Silk & 40% Fine Combed Cotton',
    zariType: 'Subtle Contrast Thread Zari Border',
    length: '5.5 meters',
    blouseDetails: '0.8 meters running blouse piece included',
    careInstructions: 'Gentle dry wash or mild hand wash in cold water.',
    rating: Number((4.9 + (num % 4) * 0.02).toFixed(2)),
    reviewsCount: 19 + (num % 28),
    description:
      'Lustrous Silk Cotton saree blending soft mulberry sheen with lightweight cotton comfort. Special Offer: Buy any 2 for ₹1,200 & get 1 FREE (3 sarees for ₹1,200).',
    drapeStyleRecommendation: 'Classic Front Pleats',
    inStock: true,
    occasions: ['Festive', 'Puja & Rituals'],
    color: 'Festive Silk Cotton Palette',
  };
});
