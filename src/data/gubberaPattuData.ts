import { SareeProduct } from '../types';
import { GUBBERA_IMAGES } from '../assets/images/gubberaSilksImages';

export const GUBBERA_PATTU_PRODUCTS: SareeProduct[] = GUBBERA_IMAGES.map((img, index) => {
  const num = index + 1;
  const id = `saree-gubbera-pattu-${num}`;
  return {
    id,
    name: 'Gubbera pattu saree',
    category: 'Gubbara Pattu Silk Sarees',
    origin: 'Kanchipuram, Tamil Nadu',
    originalPriceINR: 999,
    priceINR: 749,
    discountPercentage: 25,
    image: img,
    tags: ['Gubbara Pattu', 'Trending', 'Festive Special', 'Artisan Handloom'],
    isBestseller: num <= 10,
    isNewArrival: false,
    weaveTimeHours: 96,
    fabric: 'Pure Gubbara Pattu Silk',
    zariType: 'Molten Gold Tested Zari',
    length: '5.5 meters',
    blouseDetails: '0.8 meters unstitched contrast silk blouse piece included',
    careInstructions: 'Dry clean only. Store wrapped in soft muslin cloth.',
    rating: Number((4.9 + (num % 5) * 0.02).toFixed(2)),
    reviewsCount: 15 + (num % 20),
    description: 'Authentic Gubbera pattu saree featuring traditional woven motifs, rich gold zari borders, and lustrous silk drape.',
    drapeStyleRecommendation: 'Classic Royal Pleat or Traditional South Indian Drape',
    inStock: true,
    occasions: ['Festive', 'Puja & Rituals', 'Reception'],
    color: 'Rich Traditional Silk Palette',
  };
});
