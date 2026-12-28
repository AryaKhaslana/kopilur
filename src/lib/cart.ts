import menuRaw from "../data/menu.json";
import { STORE_CONFIG } from "../data/storeConfig";
import type {
  IceLevel,
  MenuItem,
  StoredCartItem,
  SugarLevel,
  TemperatureOption,
} from "../types/menu";
import { clampQty } from "./format";

export const MENU_ITEMS: readonly MenuItem[] = menuRaw as MenuItem[];

const MENU_BY_ID: ReadonlyMap<string, MenuItem> = new Map(
  MENU_ITEMS.map((item) => [item.id, item])
);

const VALID_ICE_LEVELS: readonly IceLevel[] = ["Normal Ice", "Less Ice", "No Ice"];
const VALID_SUGAR_LEVELS: readonly SugarLevel[] = [
  "Normal Sugar",
  "Less Sugar",
  "No Sugar",
];

export interface CartSelection {
  sizeId?: "regular" | "large";
  temperature?: TemperatureOption;
  iceLevel?: IceLevel;
  sugarLevel?: SugarLevel;
}

export interface HydratedCartItem {
  cartKey: string;
  menuItem: MenuItem;
  sizeId?: "regular" | "large";
  sizeLabel?: string;
  temperature?: TemperatureOption;
  iceLevel?: IceLevel;
  sugarLevel?: SugarLevel;
  qty: number;
  unitPrice: number;
  lineTotal: number;
}

export interface CartSummary {
  itemCount: number;
  subtotal: number;
  promoCode: string | null;
  discountAmount: number;
  total: number;
}

export function getMenuById(menuId: string): MenuItem | undefined {
  return MENU_BY_ID.get(menuId);
}

export function getMenuBySlug(slug: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.slug === slug);
}

export function normalizeSelection(
  menuItem: MenuItem,
  selection?: CartSelection
): CartSelection {
  const customization = menuItem?.customization;
  if (!customization) {
    return {};
  }

  const { sizes, temperatures, hasIceLevel, hasSugarLevel } = customization;

  let sizeId: "regular" | "large" | undefined;
  if (sizes && sizes.length > 0) {
    const matchedSize = sizes.find((s) => s.id === selection?.sizeId);
    sizeId = matchedSize ? matchedSize.id : sizes[0].id;
  }

  let temperature: TemperatureOption | undefined;
  if (temperatures && temperatures.length > 0) {
    temperature =
      selection?.temperature && temperatures.includes(selection.temperature)
        ? selection.temperature
        : temperatures[0];
  }

  let iceLevel: IceLevel | undefined;
  if (hasIceLevel && temperature !== "Panas") {
    iceLevel =
      selection?.iceLevel && VALID_ICE_LEVELS.includes(selection.iceLevel)
        ? selection.iceLevel
        : "Normal Ice";
  }

  let sugarLevel: SugarLevel | undefined;
  if (hasSugarLevel) {
    sugarLevel =
      selection?.sugarLevel && VALID_SUGAR_LEVELS.includes(selection.sugarLevel)
        ? selection.sugarLevel
        : "Normal Sugar";
  }

  return { sizeId, temperature, iceLevel, sugarLevel };
}

export function buildCartKey(menuId: string, selection: CartSelection): string {
  return [
    menuId,
    selection.sizeId ?? "-",
    selection.temperature ?? "-",
    selection.iceLevel ?? "-",
    selection.sugarLevel ?? "-",
  ].join("|");
}

export function computeUnitPrice(
  menuItem: MenuItem,
  sizeId?: "regular" | "large"
): number {
  const delta =
    menuItem?.customization?.sizes?.find((s) => s.id === sizeId)?.priceDelta ?? 0;
  return Math.max(0, (menuItem?.basePrice ?? 0) + delta);
}

export function hydrateCart(
  stored: readonly StoredCartItem[]
): HydratedCartItem[] {
  const result: HydratedCartItem[] = [];

  for (const entry of stored) {
    const menuItem = MENU_BY_ID.get(entry.menuId);
    if (!menuItem) continue;

    const normalized = normalizeSelection(menuItem, entry);
    const qty = clampQty(entry.qty);
    const unitPrice = computeUnitPrice(menuItem, normalized.sizeId);
    const sizeLabel = menuItem.customization?.sizes?.find(
      (s) => s.id === normalized.sizeId
    )?.label;

    result.push({
      cartKey: buildCartKey(menuItem.id, normalized),
      menuItem,
      sizeId: normalized.sizeId,
      sizeLabel,
      temperature: normalized.temperature,
      iceLevel: normalized.iceLevel,
      sugarLevel: normalized.sugarLevel,
      qty,
      unitPrice,
      lineTotal: unitPrice * qty,
    });
  }

  return result;
}

export function addStoredItem(
  items: readonly StoredCartItem[],
  menuItem: MenuItem,
  selection?: CartSelection,
  qty = 1
): StoredCartItem[] {
  // Tolak payload non-v2 (misal komponen legacy) agar state keranjang tidak rusak.
  const canonicalItem =
    menuItem && typeof menuItem.id === "string"
      ? MENU_BY_ID.get(menuItem.id)
      : undefined;
  if (!canonicalItem) {
    return [...items];
  }

  const normalized = normalizeSelection(canonicalItem, selection);
  const cartKey = buildCartKey(canonicalItem.id, normalized);
  const safeAdd = clampQty(qty);

  const existingIndex = items.findIndex((item) => item.cartKey === cartKey);
  if (existingIndex === -1) {
    return [
      ...items,
      {
        cartKey,
        menuId: canonicalItem.id,
        ...normalized,
        qty: safeAdd,
      },
    ];
  }

  return items.map((item, idx) =>
    idx === existingIndex
      ? { ...item, qty: clampQty(item.qty + safeAdd) }
      : item
  );
}

export function updateStoredItemQty(
  items: readonly StoredCartItem[],
  cartKey: string,
  delta: number
): StoredCartItem[] {
  const { minQty, maxQty } = STORE_CONFIG.limits;
  if (!Number.isFinite(delta)) return [...items];

  const next: StoredCartItem[] = [];
  for (const item of items) {
    if (item.cartKey !== cartKey) {
      next.push(item);
      continue;
    }
    const nextQty = Math.trunc(item.qty + delta);
    if (nextQty >= minQty) {
      next.push({ ...item, qty: Math.min(maxQty, nextQty) });
    }
  }
  return next;
}

export function removeStoredItem(
  items: readonly StoredCartItem[],
  cartKey: string
): StoredCartItem[] {
  return items.filter((item) => item.cartKey !== cartKey);
}

export function isValidPromoCode(code: string): boolean {
  return code.trim().toUpperCase() === STORE_CONFIG.promo.code;
}

export function computeCartSummary(
  items: readonly HydratedCartItem[],
  promoCodeInput = ""
): CartSummary {
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const promoApplied = subtotal > 0 && isValidPromoCode(promoCodeInput);
  const discountAmount = promoApplied
    ? Math.round((subtotal * STORE_CONFIG.promo.discountPercent) / 100)
    : 0;

  return {
    itemCount,
    subtotal,
    promoCode: promoApplied ? STORE_CONFIG.promo.code : null,
    discountAmount,
    total: Math.max(0, subtotal - discountAmount),
  };
}

function getSafeStorage(storage?: Storage): Storage | null {
  if (storage) return storage;
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function loadStoredCart(storage?: Storage): StoredCartItem[] {
  const target = getSafeStorage(storage);
  if (!target) return [];

  try {
    const raw = target.getItem(STORE_CONFIG.cartStorageKey);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const deduped = new Map<string, StoredCartItem>();
    for (const row of parsed) {
      if (!row || typeof row !== "object") continue;
      const candidate = row as Partial<StoredCartItem>;
      if (typeof candidate.menuId !== "string") continue;

      const menuItem = MENU_BY_ID.get(candidate.menuId);
      if (!menuItem) continue;

      const normalized = normalizeSelection(menuItem, candidate);
      const cartKey = buildCartKey(menuItem.id, normalized);
      const qty = clampQty(typeof candidate.qty === "number" ? candidate.qty : 1);

      const existing = deduped.get(cartKey);
      if (existing) {
        deduped.set(cartKey, {
          ...existing,
          qty: clampQty(existing.qty + qty),
        });
      } else {
        deduped.set(cartKey, {
          cartKey,
          menuId: menuItem.id,
          ...normalized,
          qty,
        });
      }
    }

    return Array.from(deduped.values());
  } catch {
    return [];
  }
}

export function saveStoredCart(
  items: readonly StoredCartItem[],
  storage?: Storage
): void {
  const target = getSafeStorage(storage);
  if (!target) return;

  try {
    target.setItem(STORE_CONFIG.cartStorageKey, JSON.stringify(items));
  } catch {
    // Abaikan QuotaExceededError atau mode privasi agar UI tetap berjalan.
  }
}