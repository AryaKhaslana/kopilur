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

const PROMO_STORAGE_KEY = "kopilur_promo_v1";

function loadStoredPromo(): string {
  try {
    const raw =
      typeof window !== "undefined"
        ? window.localStorage.getItem(PROMO_STORAGE_KEY)
        : null;
    if (!raw) return "";
    const normalized = raw.trim().toUpperCase();
    return isValidPromoCode(normalized) ? normalized : "";
  } catch {
    return "";
  }
}

function saveStoredPromo(code: string): void {
  try {
    if (typeof window === "undefined") return;
    if (code) {
      window.localStorage.setItem(PROMO_STORAGE_KEY, code);
    } else {
      window.localStorage.removeItem(PROMO_STORAGE_KEY);
    }
  } catch {
    // Abaikan QuotaExceededError atau mode privasi.
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [storedItems, setStoredItems] = useState<StoredCartItem[]>(() =>
    loadStoredCart()
  );
  const [promoInput, setPromoInput] = useState<string>(() => loadStoredPromo());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    saveStoredCart(storedItems);
  }, [storedItems]);

  useEffect(() => {
    saveStoredPromo(promoInput);
  }, [promoInput]);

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