import { SareeProduct } from '../types';
import { KALYANI_COTTON_IMAGES } from '../assets/images/kalyaniCottonImages';

export const KALYANI_COTTON_PRODUCTS: SareeProduct[] = KALYANI_COTTON_IMAGES.map((img, index) => {
  const num = index + 1;
  const id = `saree-kalyani-cotton-${num}`;
  return {
    id,
    name: 'Kalyani Cotton Saree',
    category: 'Kalyani Cotton Sarees',
    origin: 'Madurai, Tamil Nadu',
    originalPriceINR: 999,
    priceINR: 899,
    discountPercentage: 10,
    image: img,
    tags: ['Traditional Cotton', 'Heritage Drape', 'Temple Wear'],
    isBestseller: num <= 1,
    isNewArrival: false,
    weaveTimeHours: 55,
    fabric: '100% Traditional Crisp Kalyani Cotton',
    zariType: 'Contrast Kaddi Border with Thread Work',
    length: '5.5 meters',
    blouseDetails: '0.8 meters running cotton blouse piece included',
    careInstructions: 'Gentle hand wash. Moderate starch recommended.',
    rating: Number((4.86 + (num % 5) * 0.02).toFixed(2)),
    reviewsCount: 16 + (num % 20),
    description:
      'Traditional South Indian Kalyani cotton saree with crisp woven contrast border and breathable temple-wear heritage.',
    drapeStyleRecommendation: 'Classic Temple Drape',
    inStock: true,
    occasions: ['Puja & Rituals', 'Festive'],
    color: 'Traditional Kalyani Heritage Palette',
  };
});
