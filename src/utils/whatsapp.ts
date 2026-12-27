import type { CartItem } from "../types/product";
import { formatRupiah } from "./format";
import { getCartTotal } from "./cart";

// Placeholder simulation number for ITC 9.0 frontend demo.
export const DEMO_WHATSAPP_NUMBER = "6281234567890";

export interface CheckoutCustomer {
  name: string;
  address: string;
  note?: string;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  customer: CheckoutCustomer
): string {
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.weightLabel}, ${item.grind}) x${item.qty} — ${formatRupiah(
        item.unitPrice * item.qty
      )}`
  );

  const noteLine = customer.note?.trim() ? `\nCatatan: ${customer.note.trim()}` : "";

  return [
    "Halo KOPILUR, saya mau pesan kopi (Demo Simulasi ITC 9.0):",
    "",
    ...lines,
    "",
    `Total: ${formatRupiah(getCartTotal(items))}`,
    `Nama: ${customer.name.trim()}`,
    `Alamat: ${customer.address.trim()}${noteLine}`,
  ].join("\n");
}

export function buildWhatsAppUrl(
  items: CartItem[],
  customer: CheckoutCustomer
): string {
  const message = buildWhatsAppOrderMessage(items, customer);
  return `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
