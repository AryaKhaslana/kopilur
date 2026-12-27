import { useState, type FormEvent } from "react";
import { MessageCircle, Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { getCartKey } from "../../utils/cart";
import { formatRupiah } from "../../utils/format";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

export function CartDrawer() {
  const { items, total, isOpen, closeCart, updateQty, removeItem, clearCart } = useCart();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleCheckout = (event: FormEvent) => {
    event.preventDefault();
    if (!items.length) return;
    if (!name.trim() || !address.trim()) {
      setError("Isi nama dan alamat pengiriman dulu.");
      return;
    }
    setError("");
    const url = buildWhatsAppUrl(items, { name, address, note });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang belanja"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-cream shadow-2xl" data-lenis-prevent>
        <div className="flex items-center justify-between border-b border-border-soft px-5 py-4">
          <div>
            <p className="font-mono-label text-ink-muted">Pesananmu</p>
            <h2 className="font-display text-xl font-bold text-ink">Keranjang Belanja</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-soft text-ink hover:bg-surface-warm"
            aria-label="Tutup keranjang"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border-soft bg-surface p-6 text-center">
              <p className="text-sm font-medium text-ink">Keranjang masih kosong.</p>
              <p className="mt-1 text-xs text-ink-muted">
                Pilih kopi dari katalog atau pakai fitur Cari Kopimu.
              </p>
            </div>
          ) : (
            items.map((item) => {
              const key = getCartKey(item);
              return (
                <div
                  key={key}
                  className="flex gap-3 rounded-xl border border-border-soft bg-surface p-3"
                >
                  <div
                    className="h-14 w-12 shrink-0 rounded-lg"
                    style={{ backgroundColor: item.accentColor }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
                    <p className="text-xs text-ink-muted">
                      {item.weightLabel} · {item.grind}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-1 rounded-full border border-border-soft px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQty(key, -1)}
                          className="p-0.5 text-ink hover:opacity-70"
                          aria-label={`Kurangi jumlah ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-semibold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(key, 1)}
                          className="p-0.5 text-ink hover:opacity-70"
                          aria-label={`Tambah jumlah ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-ink">
                          {formatRupiah(item.unitPrice * item.qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(key)}
                          className="text-ink-muted hover:text-toraja"
                          aria-label={`Hapus ${item.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <form
            onSubmit={handleCheckout}
            className="space-y-3 border-t border-border-soft bg-surface p-5"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-ink-muted">Total Estimasi</span>
              <span className="font-display text-xl font-bold text-ink">{formatRupiah(total)}</span>
            </div>

            <input
              type="text"
              placeholder="Nama penerima"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-border-soft bg-cream px-3 py-2 text-sm text-ink outline-none focus:border-ink"
            />
            <input
              type="text"
              placeholder="Alamat / kota pengiriman"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-lg border border-border-soft bg-cream px-3 py-2 text-sm text-ink outline-none focus:border-ink"
            />
            <input
              type="text"
              placeholder="Catatan tambahan (opsional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-lg border border-border-soft bg-cream px-3 py-2 text-sm text-ink outline-none focus:border-ink"
            />

            {error && <p className="text-xs font-medium text-toraja">{error}</p>}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gayo px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Pesan via WhatsApp (Demo)</span>
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="w-full text-center text-xs text-ink-muted hover:text-ink"
            >
              Kosongkan keranjang
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
