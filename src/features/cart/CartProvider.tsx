'use client';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { BurgerSelection, CartItem } from '@/types/catalog';
import {
  CART_STORAGE,
  cartTotal,
  customItem,
  productItem,
  restoreCart,
  serializeCart,
} from '@/lib/cart';
interface CartContextValue {
  items: CartItem[];
  total: number;
  count: number;
  open: boolean;
  notice: string;
  setOpen: (v: boolean) => void;
  addProduct: (id: string) => void;
  addCustom: (s: BurgerSelection) => void;
  changeQuantity: (key: string, delta: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]),
    [open, setOpen] = useState(false),
    [notice, setNotice] = useState(''),
    [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    try {
      setItems(restoreCart(localStorage.getItem(CART_STORAGE)));
    } catch {}
    setReady(true);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(CART_STORAGE, serializeCart(items));
      } catch {}
  }, [items, ready]);
  const add = useCallback((item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((x) => x.key === item.key);
      return existing
        ? prev.map((x) =>
            x.key === item.key ? { ...x, quantity: Math.min(20, x.quantity + 1) } : x,
          )
        : prev.length < 40
          ? [...prev, item]
          : prev;
    });
    setNotice(`${item.name} adicionado à sacola`);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(''), 3200);
  }, []);
  const addProduct = useCallback(
    (id: string) => {
      const item = productItem(id);
      if (item) add(item);
    },
    [add],
  );
  const addCustom = useCallback((s: BurgerSelection) => add(customItem(structuredClone(s))), [add]);
  const changeQuantity = useCallback(
    (key: string, delta: number) =>
      setItems((prev) =>
        prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(1, Math.min(20, item.quantity + delta)) }
            : item,
        ),
      ),
    [],
  );
  const remove = useCallback(
    (key: string) => setItems((prev) => prev.filter((x) => x.key !== key)),
    [],
  );
  const clear = useCallback(() => setItems([]), []);
  return (
    <CartContext.Provider
      value={{
        items,
        total: cartTotal(items),
        count: items.reduce((n, x) => n + x.quantity, 0),
        open,
        notice,
        setOpen,
        addProduct,
        addCustom,
        changeQuantity,
        remove,
        clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw Error('CartProvider ausente');
  return context;
}
