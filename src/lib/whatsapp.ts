import { STORE_CONFIG } from "../data/storeConfig";
import type { CartSummary, HydratedCartItem } from "./cart";
import { formatRupiah, sanitizeSingleLine } from "./format";

export type OrderMethod = "pickup" | "delivery";

export interface CheckoutFormInput {
  customerName: string;
  method: OrderMethod;
  address?: string;
  note?: string;
}

export interface SanitizedCheckoutForm {
  customerName: string;
  method: OrderMethod;
  address: string;
  note: string;
}

export type CheckoutFieldErrorKey = "customerName" | "address" | "note" | "cart";

export type CheckoutValidationResult =
  | { ok: true; data: SanitizedCheckoutForm }
  | { ok: false; errors: Partial<Record<CheckoutFieldErrorKey, string>> };

export function validateCheckoutForm(
  input: CheckoutFormInput,
  itemCount: number
): CheckoutValidationResult {
  const { limits } = STORE_CONFIG;
  const errors: Partial<Record<CheckoutFieldErrorKey, string>> = {};

  if (itemCount < 1) {
    errors.cart = "Keranjang masih kosong.";
  }

  const customerName = sanitizeSingleLine(input.customerName, limits.maxNameLen);
  if (customerName.length < limits.minNameLen) {
    errors.customerName = `Nama minimal ${limits.minNameLen} karakter.`;
  }

  const address = sanitizeSingleLine(input.address ?? "", limits.maxAddressLen);
  if (input.method === "delivery" && address.length < limits.minAddressLen) {
    errors.address = `Alamat antar minimal ${limits.minAddressLen} karakter.`;
  }

  const note = sanitizeSingleLine(input.note ?? "", limits.maxNoteLen);

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      customerName,
      method: input.method,
      address,
      note,
    },
  };
}

export function formatItemOptions(item: HydratedCartItem): string {
  return [
    item.sizeLabel,
    item.temperature,
    item.iceLevel,
    item.sugarLevel,
  ]
    .filter((part): part is string => Boolean(part))
    .join(", ");
}

export function buildWhatsAppOrderMessage(
  items: readonly HydratedCartItem[],
  summary: CartSummary,
  form: SanitizedCheckoutForm
): string {
  const lines: string[] = [
    `Halo ${STORE_CONFIG.brandName}, saya mau pesan:`,
    "",
  ];

  items.forEach((item, index) => {
    const opts = formatItemOptions(item);
    const optsSuffix = opts ? ` (${opts})` : "";
    lines.push(
      `${index + 1}. ${item.menuItem.name}${optsSuffix} x${item.qty} = ${formatRupiah(item.lineTotal)}`
    );
  });

  lines.push("");
  lines.push(`Subtotal: ${formatRupiah(summary.subtotal)}`);
  if (summary.promoCode && summary.discountAmount > 0) {
    lines.push(
      `Promo (${summary.promoCode}): -${formatRupiah(summary.discountAmount)}`
    );
  }
  lines.push(`Total: ${formatRupiah(summary.total)}`);
  lines.push("");
  lines.push(`Nama: ${form.customerName}`);
  lines.push(
    `Metode: ${form.method === "delivery" ? "Antar (Delivery)" : "Ambil di Tempat (Pickup)"}`
  );
  if (form.method === "delivery" && form.address) {
    lines.push(`Alamat: ${form.address}`);
  }
  if (form.note) {
    lines.push(`Catatan: ${form.note}`);
  }
  if (STORE_CONFIG.isSimulation) {
    lines.push("");
    lines.push("[Simulasi Pesanan Studi Kasus ITC 9.0]");
  }

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(message: string): {
  url: string;
  truncated: boolean;
} {
  const base = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=`;
  const maxLen = STORE_CONFIG.limits.maxWaUrlLen;
  const fullUrl = `${base}${encodeURIComponent(message)}`;

  if (fullUrl.length <= maxLen) {
    return { url: fullUrl, truncated: false };
  }

  const suffix = "\n...(ringkas)";
  let low = 0;
  let high = message.length;
  let best = "";

  // Binary search panjang karakter agar URL hasil encode tetap <= maxWaUrlLen.
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidate = `${message.slice(0, mid)}${suffix}`;
    if (base.length + encodeURIComponent(candidate).length <= maxLen) {
      best = candidate;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return {
    url: `${base}${encodeURIComponent(best)}`,
    truncated: true,
  };
}