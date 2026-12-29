import { describe, expect, it } from "vitest";
import { STORE_CONFIG } from "../data/storeConfig";
import {
  MENU_ITEMS,
  addStoredItem,
  computeCartSummary,
  hydrateCart,
  loadStoredCart,
  normalizeSelection,
  updateStoredItemQty,
} from "../lib/cart";
import { clampQty, formatRupiah, sanitizeSingleLine } from "../lib/format";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatItemOptions,
  validateCheckoutForm,
} from "../lib/whatsapp";

function createMemoryStorage(initial?: Record<string, string>): Storage {
  const store = new Map(Object.entries(initial ?? {}));
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };
}

describe("format helpers", () => {
  it("formats rupiah with regular spaces and clamps invalid values", () => {
    expect(formatRupiah(25000)).toBe("Rp 25.000");
    expect(formatRupiah(-500)).toBe("Rp 0");
    expect(formatRupiah(Number.NaN)).toBe("Rp 0");
    expect(formatRupiah(19999.6)).toBe("Rp 20.000");
  });

  it("clamps quantities and strips ASCII control characters", () => {
    expect(clampQty(0)).toBe(STORE_CONFIG.limits.minQty);
    expect(clampQty(999)).toBe(STORE_CONFIG.limits.maxQty);
    expect(clampQty(Number.NaN)).toBe(STORE_CONFIG.limits.minQty);
    expect(sanitizeSingleLine("  Budi\n\tSantoso  ", 12)).toBe("Budi Santoso");
  });
});

describe("cart logic", () => {
  const kopiSusu = MENU_ITEMS.find((item) => item.slug === "kopi-susu-sedulur")!;

  it("drops iceLevel when temperature is Panas and applies defaults", () => {
    const normalized = normalizeSelection(kopiSusu, {
      sizeId: "large",
      temperature: "Panas",
      iceLevel: "Less Ice",
      sugarLevel: "Less Sugar",
    });

    expect(normalized.sizeId).toBe("large");
    expect(normalized.temperature).toBe("Panas");
    expect(normalized.iceLevel).toBeUndefined();
    expect(normalized.sugarLevel).toBe("Less Sugar");
  });

  it("adds, clamps, removes on zero qty, and ignores unknown items", () => {
    let items = addStoredItem([], kopiSusu, { sizeId: "regular" }, 18);
    expect(items).toHaveLength(1);
    expect(items[0].qty).toBe(18);

    items = addStoredItem(items, kopiSusu, { sizeId: "regular" }, 5);
    expect(items[0].qty).toBe(STORE_CONFIG.limits.maxQty);

    const fakeItem = { ...kopiSusu, id: "does-not-exist" };
    expect(addStoredItem(items, fakeItem)).toHaveLength(1);

    items = updateStoredItemQty(items, items[0].cartKey, -20);
    expect(items).toHaveLength(0);
  });

  it("computes promo discount and ignores promo when cart empty or invalid", () => {
    const stored = addStoredItem([], kopiSusu, { sizeId: "large" }, 2);
    const hydrated = hydrateCart(stored);

    const withPromo = computeCartSummary(hydrated, "sedulur10");
    expect(withPromo.subtotal).toBe(50000);
    expect(withPromo.discountAmount).toBe(5000);
    expect(withPromo.total).toBe(45000);
    expect(withPromo.promoCode).toBe(STORE_CONFIG.promo.code);

    const invalidPromo = computeCartSummary(hydrated, "SALAH");
    expect(invalidPromo.discountAmount).toBe(0);
    expect(invalidPromo.promoCode).toBeNull();

    const emptySummary = computeCartSummary([], "SEDULUR10");
    expect(emptySummary.total).toBe(0);
    expect(emptySummary.promoCode).toBeNull();
  });

  it("recovers safely from corrupt localStorage and deduplicates identical keys", () => {
    const broken = createMemoryStorage({
      [STORE_CONFIG.cartStorageKey]: "{not valid json",
    });
    expect(loadStoredCart(broken)).toEqual([]);

    const dup = createMemoryStorage({
      [STORE_CONFIG.cartStorageKey]: JSON.stringify([
        { menuId: kopiSusu.id, sizeId: "regular", qty: 2 },
        { menuId: kopiSusu.id, sizeId: "regular", qty: 3 },
        { menuId: "ghost-id", qty: 1 },
        null,
      ]),
    });
    const loaded = loadStoredCart(dup);
    expect(loaded).toHaveLength(1);
    expect(loaded[0].qty).toBe(5);
  });
});

describe("whatsapp helpers", () => {
  const kopiSusu = MENU_ITEMS.find((item) => item.slug === "kopi-susu-sedulur")!;

  it("validates checkout form fields cleanly", () => {
    const invalid = validateCheckoutForm(
      { customerName: "A", method: "delivery", address: "x" },
      0
    );
    expect(invalid.ok).toBe(false);
    if (!invalid.ok) {
      expect(invalid.errors.cart).toBeTruthy();
      expect(invalid.errors.customerName).toBeTruthy();
      expect(invalid.errors.address).toBeTruthy();
    }

    const valid = validateCheckoutForm(
      { customerName: "  Rina\nPutri ", method: "pickup", note: "  tanpa sedotan " },
      1
    );
    expect(valid.ok).toBe(true);
    if (valid.ok) {
      expect(valid.data.customerName).toBe("Rina Putri");
      expect(valid.data.note).toBe("tanpa sedotan");
    }
  });

  it("formats item options as plain text and wraps parentheses in order message", () => {
    const hydrated = hydrateCart(
      addStoredItem(
        [],
        kopiSusu,
        {
          sizeId: "large",
          temperature: "Dingin",
          iceLevel: "Less Ice",
          sugarLevel: "No Sugar",
        },
        1
      )
    );
    expect(formatItemOptions(hydrated[0])).toBe(
      "Large (350ml), Dingin, Less Ice, No Sugar"
    );

    const summary = computeCartSummary(hydrated);
    const msg = buildWhatsAppOrderMessage(hydrated, summary, {
      customerName: "Rina",
      method: "pickup",
      address: "",
      note: "",
    });
    expect(msg).toContain("(Large (350ml), Dingin, Less Ice, No Sugar)");
  });

  it("truncates overly long WhatsApp URLs to stay within maxWaUrlLen", () => {
    const longMessage = "Kopi Susu Sedulur x1 = Rp 20.000\n".repeat(120);
    const result = buildWhatsAppOrderUrl(longMessage);
    expect(result.truncated).toBe(true);
    expect(result.url.length).toBeLessThanOrEqual(STORE_CONFIG.limits.maxWaUrlLen);
  });
});
