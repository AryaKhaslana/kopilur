import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { MenuItem, StoredCartItem } from "../types/menu";
import {
  addStoredItem,
  computeCartSummary,
  hydrateCart,
  isValidPromoCode,
  loadStoredCart,
  removeStoredItem,
  saveStoredCart,
  updateStoredItemQty,
  type CartSelection,
  type CartSummary,
  type HydratedCartItem,
} from "../lib/cart";

export interface CartContextValue {
  items: HydratedCartItem[];
  summary: CartSummary;
  count: number;
  total: number;
  promoCode: string | null;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    menuItem: MenuItem,
    selection?: CartSelection,
    qty?: number
  ) => void;
  updateQty: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [storedItems, setStoredItems] = useState<StoredCartItem[]>(() =>
    loadStoredCart()
  );
  const [promoInput, setPromoInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    saveStoredCart(storedItems);
  }, [storedItems]);

  const items = useMemo(() => hydrateCart(storedItems), [storedItems]);

  const summary = useMemo(
    () => computeCartSummary(items, promoInput),
    [items, promoInput]
  );

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (menuItem: MenuItem, selection?: CartSelection, qty = 1) => {
      setStoredItems((prev) => addStoredItem(prev, menuItem, selection, qty));
    },
    []
  );

  const updateQty = useCallback((cartKey: string, delta: number) => {
    setStoredItems((prev) => updateStoredItemQty(prev, cartKey, delta));
  }, []);

  const removeItem = useCallback((cartKey: string) => {
    setStoredItems((prev) => removeStoredItem(prev, cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setStoredItems([]);
    setPromoInput("");
  }, []);

  const applyPromo = useCallback((code: string): boolean => {
    const normalized = code.trim().toUpperCase();
    if (!isValidPromoCode(normalized)) {
      setPromoInput("");
      return false;
    }
    setPromoInput(normalized);
    return true;
  }, []);

  const clearPromo = useCallback(() => {
    setPromoInput("");
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      summary,
      count: summary.itemCount,
      total: summary.total,
      promoCode: summary.promoCode,
      isOpen,
      openCart,
      closeCart,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      applyPromo,
      clearPromo,
    }),
    [
      items,
      summary,
      isOpen,
      openCart,
      closeCart,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      applyPromo,
      clearPromo,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}