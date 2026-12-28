import { STORE_CONFIG } from "../data/storeConfig";

const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return idrFormatter.format(safeAmount).replace(/\u00A0/g, " ");
}

export function clampQty(qty: number): number {
  const { minQty, maxQty } = STORE_CONFIG.limits;
  if (!Number.isFinite(qty)) return minQty;
  return Math.min(maxQty, Math.max(minQty, Math.trunc(qty)));
}

export function sanitizeSingleLine(input: string, maxLen: number): string {
  // Hapus karakter kontrol ASCII agar pesan WhatsApp tidak bisa disisipi baris baru liar.
  const cleaned = input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.slice(0, Math.max(0, maxLen));
}