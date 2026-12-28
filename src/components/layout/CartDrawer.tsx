import { useEffect, useRef, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { STORE_CONFIG } from "../../data/storeConfig";
import { formatRupiah } from "../../lib/format";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  validateCheckoutForm,
  type CheckoutFieldErrorKey,
  type OrderMethod,
} from "../../lib/whatsapp";
import { WhatsAppPreviewModal } from "./WhatsAppPreviewModal";

interface PreviewState {
  message: string;
  url: string;
  truncated: boolean;
}

export function CartDrawer() {
  const {
    items,
    summary,
    promoCode,
    isOpen,
    closeCart,
    updateQty,
    removeItem,
    clearCart,
    applyPromo,
    clearPromo,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [method, setMethod] = useState<OrderMethod>("pickup");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<CheckoutFieldErrorKey, string>>
  >({});
  const [preview, setPreview] = useState<PreviewState | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      // Saat modal pratinjau terbuka di atas drawer, biarkan modal menangani Escape lebih dulu.
      if (event.key === "Escape" && !preview) {
        closeCart();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, preview, closeCart]);

  if (!isOpen) return null;

  const handleApplyPromo = () => {
    const code = promoInput.trim();
    if (!code) {
      setPromoError("Masukkan kode promo terlebih dahulu.");
      return;
    }
    const ok = applyPromo(code);
    if (!ok) {
      setPromoError("Kode promo tidak dikenali atau belum berlaku.");
      return;
    }
    setPromoError(null);
    setPromoInput("");
  };

  const handleCheckout = () => {
    const result = validateCheckoutForm(
      {
        customerName,
        method,
        address: method === "delivery" ? address : "",
        note,
      },
      items.length
    );

    if (!result.ok) {
      setFieldErrors(result.errors);
      return;
    }

    setFieldErrors({});
    const message = buildWhatsAppOrderMessage(items, summary, result.data);
    const { url, truncated } = buildWhatsAppOrderUrl(message);
    setPreview({ message, url, truncated });
  };

  const formatOptions = (item: (typeof items)[number]) =>
    [item.sizeLabel, item.temperature, item.iceLevel, item.sugarLevel]
      .filter((part): part is string => Boolean(part))
      .join(" · ");

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeCart();
        }}
      >
        <aside
          className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-floating)]"
          data-lenis-prevent
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-4">
            <div>
              <h2
                id="cart-drawer-title"
                className="font-display text-lg font-semibold text-[var(--text-primary)]"
              >
                Keranjang
              </h2>
              <p className="tabular-nums text-xs text-[var(--text-muted)]">
                {items.reduce((acc, item) => acc + item.qty, 0)} item dipilih
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeCart}
              aria-label="Tutup keranjang"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
                <ShoppingBag
                  className="h-10 w-10 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Keranjang masih kosong
                </p>
                <p className="max-w-xs text-xs text-[var(--text-muted)]">
                  Pilih kopi atau minuman dari halaman menu untuk mulai memesan.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <ul role="list" className="space-y-3">
                  {items.map((item) => {
                    const optionsLabel = formatOptions(item);
                    return (
                      <li
                        key={item.cartKey}
                        className="flex gap-3 rounded-[var(--radius-control-lg)] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3"
                      >
                        <div
                          aria-hidden="true"
                          className="h-12 w-12 shrink-0 rounded-[var(--radius-control)]"
                          style={{ backgroundColor: item.menuItem.accentColor }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                              {item.menuItem.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => removeItem(item.cartKey)}
                              aria-label={`Hapus ${item.menuItem.name}`}
                              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-xs)] text-[var(--text-muted)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)] hover:text-[var(--accent-ink)]"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          {optionsLabel && (
                            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                              {optionsLabel}
                            </p>
                          )}

                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
                              <button
                                type="button"
                                onClick={() => updateQty(item.cartKey, -1)}
                                aria-label={`Kurangi jumlah ${item.menuItem.name}`}
                                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)]"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="tabular-nums min-w-[2rem] text-center text-sm font-medium text-[var(--text-primary)]">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.cartKey, 1)}
                                aria-label={`Tambah jumlah ${item.menuItem.name}`}
                                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)]"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="tabular-nums text-sm font-semibold text-[var(--text-primary)]">
                              {formatRupiah(item.lineTotal)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="space-y-3 border-t border-[var(--border-hairline)] pt-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="cart-promo"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Kode promo
                    </label>
                    {promoCode ? (
                      <div className="flex items-center justify-between gap-2 rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-3 py-2 text-xs">
                        <span className="font-medium text-[var(--text-primary)]">
                          Promo aktif: {promoCode}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            clearPromo();
                            setPromoInput("");
                            setPromoError(null);
                          }}
                          className="cursor-pointer font-medium text-[var(--accent-ink)] hover:underline"
                        >
                          Hapus
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          id="cart-promo"
                          type="text"
                          value={promoInput}
                          onChange={(event) => {
                            setPromoInput(event.target.value);
                            if (promoError) setPromoError(null);
                          }}
                          placeholder="Contoh: SEDULUR10"
                          className="min-h-[44px] flex-1 rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-sm text-[var(--text-primary)]"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)]"
                        >
                          Pakai
                        </button>
                      </div>
                    )}
                    {promoError && (
                      <p role="alert" className="text-xs font-medium text-[var(--color-negative-light)]">
                        {promoError}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-medium text-[var(--text-secondary)]">
                      Metode pesanan
                    </span>
                    <div
                      role="group"
                      aria-label="Pilih metode pesanan"
                      className="grid grid-cols-2 gap-1 rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-raised)] p-1"
                    >
                      <button
                        type="button"
                        aria-pressed={method === "pickup"}
                        onClick={() => {
                          setMethod("pickup");
                          setFieldErrors((prev) => ({ ...prev, address: undefined }));
                        }}
                        className={`min-h-[40px] cursor-pointer rounded-[var(--radius-xs)] text-xs font-semibold transition-colors duration-[160ms] ${
                          method === "pickup"
                            ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-subtle)]"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        Ambil di Tempat
                      </button>
                      <button
                        type="button"
                        aria-pressed={method === "delivery"}
                        onClick={() => setMethod("delivery")}
                        className={`min-h-[40px] cursor-pointer rounded-[var(--radius-xs)] text-xs font-semibold transition-colors duration-[160ms] ${
                          method === "delivery"
                            ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-subtle)]"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        Antar
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="cart-name"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Nama pemesan
                    </label>
                    <input
                      id="cart-name"
                      type="text"
                      value={customerName}
                      maxLength={STORE_CONFIG.limits.maxNameLen}
                      onChange={(event) => {
                        setCustomerName(event.target.value);
                        if (fieldErrors.customerName) {
                          setFieldErrors((prev) => ({ ...prev, customerName: undefined }));
                        }
                      }}
                      placeholder="Nama lengkap"
                      className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-sm text-[var(--text-primary)]"
                    />
                    {fieldErrors.customerName && (
                      <p role="alert" className="text-xs font-medium text-[var(--color-negative-light)]">
                        {fieldErrors.customerName}
                      </p>
                    )}
                  </div>

                  {method === "delivery" && (
                    <div className="space-y-1.5">
                      <label
                        htmlFor="cart-address"
                        className="block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        Alamat antar
                      </label>
                      <textarea
                        id="cart-address"
                        rows={2}
                        value={address}
                        maxLength={STORE_CONFIG.limits.maxAddressLen}
                        onChange={(event) => {
                          setAddress(event.target.value);
                          if (fieldErrors.address) {
                            setFieldErrors((prev) => ({ ...prev, address: undefined }));
                          }
                        }}
                        placeholder="Jalan, nomor rumah, patokan"
                        className="w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)]"
                      />
                      {fieldErrors.address && (
                        <p role="alert" className="text-xs font-medium text-[var(--color-negative-light)]">
                          {fieldErrors.address}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label
                      htmlFor="cart-note"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Catatan (opsional)
                    </label>
                    <input
                      id="cart-note"
                      type="text"
                      value={note}
                      maxLength={STORE_CONFIG.limits.maxNoteLen}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder="Misal: tanpa sedotan, pisah es"
                      className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-sm text-[var(--text-primary)]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="space-y-3 border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-4">
              {fieldErrors.cart && (
                <p role="alert" className="text-xs font-medium text-[var(--color-negative-light)]">
                  {fieldErrors.cart}
                </p>
              )}

              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">{formatRupiah(summary.subtotal)}</dd>
                </div>
                {summary.promoCode && summary.discountAmount > 0 && (
                  <div className="flex justify-between text-[var(--color-positive-light)]">
                    <dt>Diskon ({summary.promoCode})</dt>
                    <dd className="tabular-nums">-{formatRupiah(summary.discountAmount)}</dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-[var(--border-hairline)] pt-2 text-base font-semibold text-[var(--text-primary)]">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatRupiah(summary.total)}</dd>
                </div>
              </dl>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setPromoError(null);
                  }}
                  className="min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]"
                >
                  Kosongkan
                </button>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="min-h-[44px] flex-1 cursor-pointer rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-4 text-sm font-semibold text-white transition-colors duration-[160ms] hover:bg-[var(--accent-bg-hover)] active:bg-[var(--accent-bg-active)]"
                >
                  Lanjut ke Pratinjau WhatsApp
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>

      <WhatsAppPreviewModal
        isOpen={preview !== null}
        message={preview?.message ?? ""}
        whatsappUrl={preview?.url ?? "#"}
        truncated={preview?.truncated ?? false}
        onClose={() => setPreview(null)}
      />
    </>
  );
}