import { products } from '../data/catalog.ts';
import { burgerPrice, describeBurger, normalizeSelection, selectionKey } from './pricing.ts';
import type { CartEntry, CartItem, BurgerSelection } from '../types/catalog.ts';
export const CART_STORAGE = 'brasa47-cart-v1';
export function productItem(id: string): CartItem | null {
  const p = products.find((p) => p.id === id);
  return p
    ? {
        key: `product:${id}`,
        productId: id,
        quantity: 1,
        name: p.name,
        description: p.description,
        image: p.image,
        price: p.price,
      }
    : null;
}
export function customItem(selection: BurgerSelection): CartItem {
  return {
    key: selectionKey(selection),
    selection,
    quantity: 1,
    name: 'Seu Brasa',
    description: describeBurger(selection),
    image: '/brand/symbol-light.svg',
    price: burgerPrice(selection),
  };
}
export function restoreCart(raw: string | null): CartItem[] {
  try {
    const data = JSON.parse(raw ?? 'null');
    if (!data || data.version !== 1 || !Array.isArray(data.items)) return [];
    const result: CartItem[] = [];
    for (const entry of data.items.slice(0, 40)) {
      if (
        !entry ||
        typeof entry !== 'object' ||
        !Number.isInteger(entry.quantity) ||
        entry.quantity < 1 ||
        entry.quantity > 20
      )
        continue;
      let item: CartItem | null = null;
      if (typeof entry.productId === 'string') item = productItem(entry.productId);
      else {
        const s = normalizeSelection(entry.selection);
        if (s) item = customItem(s);
      }
      if (item) {
        const existing = result.find((x) => x.key === item.key);
        if (existing) existing.quantity = Math.min(20, existing.quantity + entry.quantity);
        else result.push({ ...item, quantity: entry.quantity });
      }
    }
    return result;
  } catch {
    return [];
  }
}
export function serializeCart(items: CartItem[]): string {
  return JSON.stringify({
    version: 1,
    items: items.map(
      ({ productId, selection, quantity }) =>
        ({ productId, selection, quantity }) satisfies Omit<CartEntry, 'key'>,
    ),
  });
}
export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
