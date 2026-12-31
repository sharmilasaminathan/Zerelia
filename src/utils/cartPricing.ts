import { CartItem, SareeProduct } from '../types';

export const B2G1_OFFER_LABEL = 'BUY 1 GET 1 FREE';

export function isB2G1Eligible(saree: SareeProduct): boolean {
  return (
    saree.offerBadge === B2G1_OFFER_LABEL ||
    saree.offerBadge === 'BUY 2 GET 1 FREE' ||
    saree.category === 'Silk Cotton Sarees'
  );
}

export interface CartPricingSummary {
  totalQuantity: number;
  subtotalINR: number;
  eligibleQty: number;
  freeCount: number;
  b2g1DiscountINR: number;
  neededForNextFree: number;
  finalTotalINR: number;
  freeItemIds: Record<string, number>;
}

export function calculateCartPricing(items: CartItem[]): CartPricingSummary {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalINR = items.reduce(
    (acc, item) => acc + item.saree.priceINR * item.quantity,
    0
  );

  // Collect every unit of B2G1-eligible sarees sorted by ascending unit price
  const eligibleUnits: { sareeId: string; priceINR: number }[] = [];
  for (const item of items) {
    if (isB2G1Eligible(item.saree)) {
      for (let i = 0; i < item.quantity; i++) {
        eligibleUnits.push({
          sareeId: item.saree.id,
          priceINR: item.saree.priceINR,
        });
      }
    }
  }

  const eligibleQty = eligibleUnits.length;
  const freeCount = Math.floor(eligibleQty / 2);
  const neededForNextFree = eligibleQty > 0 ? (2 - (eligibleQty % 2)) % 2 : 0;

  eligibleUnits.sort((a, b) => a.priceINR - b.priceINR);

  let b2g1DiscountINR = 0;
  const freeItemIds: Record<string, number> = {};
  for (let i = 0; i < freeCount; i++) {
    const firstUnit = eligibleUnits[i * 2];
    const secondUnit = eligibleUnits[i * 2 + 1];
    // 1 saree = ₹600, Buy 1 Get 1 (2 sarees) = ₹1,000 (₹200 discount per pair)
    const pairTotal = firstUnit.priceINR + secondUnit.priceINR;
    const pairDiscount = Math.max(0, pairTotal - 1000);
    b2g1DiscountINR += pairDiscount;
    freeItemIds[secondUnit.sareeId] = (freeItemIds[secondUnit.sareeId] || 0) + 1;
  }

  const finalTotalINR = Math.max(0, subtotalINR - b2g1DiscountINR);

  return {
    totalQuantity,
    subtotalINR,
    eligibleQty,
    freeCount,
    b2g1DiscountINR,
    neededForNextFree,
    finalTotalINR,
    freeItemIds,
  };
}
