import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import gsap from "gsap";
import { useCart } from "../context/CartContext";
import { STORE_CONFIG } from "../data/storeConfig";
import { formatRupiah } from "../lib/format";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatItemOptions,
  validateCheckoutForm,
  type CheckoutFieldErrorKey,
  type OrderMethod,
} from "../lib/whatsapp";
import { SafeImage } from "../components/ui/SafeImage";
import { WhatsAppPreviewModal } from "../components/layout/WhatsAppPreviewModal";

interface PreviewState {
  message: string;
  url: string;
  truncated: boolean;
}

export function Cart() {
  const {
    items,
    summary,
    promoCode,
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
  const [confirmClear, setConfirmClear] = useState(false);
  const [preview, setPreview] = useState<PreviewState | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const addressInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    document.title = "Keranjang - KOPILUR";
  }, []);

  useEffect(() => {
    if (
      items.length === 0 ||
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const list = listRef.current;
    if (!list) return;

    const ctx = gsap.context(() => {
      const rows = list.querySelectorAll<HTMLElement>("[data-cart-row]");
      if (rows.length === 0) return;
      gsap.fromTo(
        rows,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, list);

    return () => ctx.revert();
  }, [items.length]);

  const totalCount = items.reduce((acc, item) => acc + item.qty, 0);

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
      if (result.errors.customerName) {
        nameInputRef.current?.focus();
      } else if (result.errors.address) {
        addressInputRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});
    const message = buildWhatsAppOrderMessage(items, summary, result.data);
    const { url, truncated } = buildWhatsAppOrderUrl(message);
    setPreview({ message, url, truncated });
  };

  return (
    <main className="min-h-[100svh] bg-[var(--color-light-page)] pt-12 pb-20 text-[var(--color-light-text)] sm:pt-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-3 border-b border-[rgba(31,27,22,0.08)] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[13px] font-medium text-[var(--color-light-text-muted)]">
              Pesanan pick-up & antar lokal
            </p>
            <h1 className="font-display mt-2 text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--color-light-text)]">
              Keranjang
            </h1>
          </div>
          {items.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <p className="tabular-nums text-[14px] text-[var(--color-light-text-secondary)]">
                {totalCount} item dipilih
              </p>
              {confirmClear ? (
                <div className="inline-flex items-center gap-2 text-[13px]">
                  <span className="text-[var(--color-light-text-secondary)]">
                    Hapus semua?
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setPromoError(null);
                      setConfirmClear(false);
                    }}
                    className="min-h-[44px] cursor-pointer px-2 font-medium text-[var(--color-terracotta)] underline underline-offset-4"
                  >
                    Ya
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="min-h-[44px] cursor-pointer px-2 font-medium text-[var(--color-light-text-secondary)] hover:text-[var(--color-light-text)]"
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="min-h-[44px] cursor-pointer px-1 text-[13px] font-medium text-[var(--color-light-text-muted)] underline underline-offset-4 transition-colors duration-[160ms] hover:text-[var(--color-terracotta)]"
                >
                  Kosongkan
                </button>
              )}
            </div>
          )}
        </header>

        {items.length === 0 ? (
          <section className="mx-auto flex max-w-lg flex-col items-center py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-[16px] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] text-[var(--color-light-text-muted)]">
              <ShoppingBag className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h2 className="font-display mt-6 text-[28px] font-normal text-[var(--color-light-text)]">
              Keranjang masih kosong
            </h2>
            <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-[var(--color-light-text-secondary)]">
              Pilih kopi susu, non-kopi, atau camilan hangat dari menu untuk mulai menyusun pesananmu.
            </p>
            <Link
              to="/menu"
              className="kopilur-btn group mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-6 text-[14px] font-medium text-[#fdfbf7]"
            >
              <span>Jelajahi menu</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-[180ms] ease-[var(--ease-kopilur)] group-hover:translate-x-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </section>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Kolom kiri: daftar pesanan + promo */}
            <div className="space-y-8 lg:col-span-7">
              <ul ref={listRef} role="list" className="divide-y divide-[rgba(31,27,22,0.08)] border-b border-[rgba(31,27,22,0.08)]">
                {items.map((item) => {
                  const optionsLabel = formatItemOptions(item);
                  return (
                    <li
                      key={item.cartKey}
                      data-cart-row
                      className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-5 sm:py-6"
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:items-center sm:gap-5">
                        <Link
                          to={`/menu/${item.menuItem.slug}`}
                          className="h-20 w-16 shrink-0 overflow-hidden rounded-[10px] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-raised)] sm:h-28 sm:w-24 sm:rounded-[12px]"
                        >
                          <SafeImage
                            src={item.menuItem.image}
                            alt={item.menuItem.name}
                            fallbackLabel={item.menuItem.name}
                            accentColor={item.menuItem.accentColor}
                            width={192}
                            height={240}
                            className="h-full w-full object-cover object-center"
                          />
                        </Link>

                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="text-[12px] text-[var(--color-light-text-muted)]">
                            {item.menuItem.category}
                          </p>
                          <Link
                            to={`/menu/${item.menuItem.slug}`}
                            className="font-display block text-[19px] leading-snug font-normal text-[var(--color-light-text)] hover:text-[var(--color-terracotta)] sm:text-[20px]"
                          >
                            {item.menuItem.name}
                          </Link>
                          {optionsLabel && (
                            <p className="text-[13px] leading-snug text-[var(--color-light-text-secondary)]">
                              {optionsLabel}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
                        <span className="tabular-nums text-[16px] font-medium text-[var(--color-light-text)]">
                          {formatRupiah(item.lineTotal)}
                        </span>

                        <div className="flex items-center gap-2">
                          <div className="inline-flex items-center rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.14)] bg-[var(--color-light-card)]">
                            <button
                              type="button"
                              onClick={() => updateQty(item.cartKey, -1)}
                              aria-label={`Kurangi jumlah ${item.menuItem.name}`}
                              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--color-light-text)] transition-colors duration-[160ms] hover:bg-[var(--color-light-raised)]"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="tabular-nums min-w-[2rem] text-center text-[14px] font-medium text-[var(--color-light-text)]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.cartKey, 1)}
                              disabled={item.qty >= STORE_CONFIG.limits.maxQty}
                              aria-label={`Tambah jumlah ${item.menuItem.name}`}
                              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--color-light-text)] transition-colors duration-[160ms] hover:bg-[var(--color-light-raised)] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.cartKey)}
                            aria-label={`Hapus ${item.menuItem.name}`}
                            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.08)] text-[var(--color-light-text-muted)] transition-colors duration-[160ms] hover:bg-[var(--color-light-raised)] hover:text-[var(--color-terracotta)]"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  to="/menu"
                  className="text-[14px] font-medium text-[var(--color-light-text-secondary)] underline underline-offset-4 hover:text-[var(--color-light-text)]"
                >
                  Tambah menu lain
                </Link>
              </div>
            </div>

            {/* Kolom kanan: sticky ringkasan + form WhatsApp */}
            <aside className="rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-6 sm:p-7 lg:sticky lg:top-24 lg:col-span-5">
              <h2 className="font-display text-[22px] font-normal text-[var(--color-light-text)]">
                Ringkasan pesanan
              </h2>

              <div className="mt-5 space-y-4">
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    handleApplyPromo();
                  }}
                  className="space-y-1.5"
                >
                  <label
                    htmlFor="page-cart-promo"
                    className="block text-[13px] font-medium text-[var(--color-light-text-secondary)]"
                  >
                    Kode promo
                  </label>
                  {promoCode ? (
                    <div className="flex items-center justify-between gap-2 rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-raised)] px-3.5 py-2.5 text-[13px]">
                      <span className="font-medium text-[var(--color-light-text)]">
                        Promo aktif: {promoCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          clearPromo();
                          setPromoInput("");
                          setPromoError(null);
                        }}
                        className="cursor-pointer font-medium text-[var(--color-terracotta)] hover:underline"
                      >
                        Hapus
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        id="page-cart-promo"
                        type="text"
                        value={promoInput}
                        onChange={(event) => {
                          setPromoInput(event.target.value);
                          if (promoError) setPromoError(null);
                        }}
                        placeholder="Contoh: SEDULUR10"
                        className="min-h-[44px] flex-1 rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-page)] px-3 text-base text-[var(--color-light-text)] placeholder:text-[var(--color-light-text-muted)] sm:text-sm"
                      />
                      <button
                        type="submit"
                        className="min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-page)] px-4 text-sm font-medium text-[var(--color-light-text)] transition-colors duration-[160ms] hover:bg-[var(--color-light-raised)]"
                      >
                        Pakai
                      </button>
                    </div>
                  )}
                  {promoError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[var(--color-negative-light)]"
                    >
                      {promoError}
                    </p>
                  )}
                </form>

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    handleCheckout();
                  }}
                  noValidate
                  className="space-y-4"
                >
                <div className="space-y-1.5">
                  <span className="block text-[13px] font-medium text-[var(--color-light-text-secondary)]">
                    Metode pesanan
                  </span>
                  <div
                    role="group"
                    aria-label="Pilih metode pesanan"
                    className="grid grid-cols-2 gap-1 rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-raised)] p-1"
                  >
                    <button
                      type="button"
                      aria-pressed={method === "pickup"}
                      onClick={() => {
                        setMethod("pickup");
                        setFieldErrors((prev) => ({ ...prev, address: undefined }));
                      }}
                      className={`min-h-[42px] cursor-pointer rounded-[var(--radius-xs)] text-[13px] font-medium transition-colors duration-[160ms] ${
                        method === "pickup"
                          ? "bg-[var(--color-light-card)] text-[var(--color-light-text)] shadow-[var(--shadow-subtle)]"
                          : "text-[var(--color-light-text-secondary)] hover:text-[var(--color-light-text)]"
                      }`}
                    >
                      Ambil di tempat
                    </button>
                    <button
                      type="button"
                      aria-pressed={method === "delivery"}
                      onClick={() => setMethod("delivery")}
                      className={`min-h-[42px] cursor-pointer rounded-[var(--radius-xs)] text-[13px] font-medium transition-colors duration-[160ms] ${
                        method === "delivery"
                          ? "bg-[var(--color-light-card)] text-[var(--color-light-text)] shadow-[var(--shadow-subtle)]"
                          : "text-[var(--color-light-text-secondary)] hover:text-[var(--color-light-text)]"
                      }`}
                    >
                      Antar lokal
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="page-cart-name"
                    className="block text-[13px] font-medium text-[var(--color-light-text-secondary)]"
                  >
                    Nama pemesan
                  </label>
                  <input
                    ref={nameInputRef}
                    id="page-cart-name"
                    type="text"
                    value={customerName}
                    maxLength={STORE_CONFIG.limits.maxNameLen}
                    onChange={(event) => {
                      setCustomerName(event.target.value);
                      if (fieldErrors.customerName) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          customerName: undefined,
                        }));
                      }
                    }}
                    placeholder="Nama lengkap"
                    className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-page)] px-3 text-base text-[var(--color-light-text)] placeholder:text-[var(--color-light-text-muted)] sm:text-sm"
                  />
                  {fieldErrors.customerName && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[var(--color-negative-light)]"
                    >
                      {fieldErrors.customerName}
                    </p>
                  )}
                </div>

                {method === "delivery" && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="page-cart-address"
                      className="block text-[13px] font-medium text-[var(--color-light-text-secondary)]"
                    >
                      Alamat antar
                    </label>
                    <textarea
                      ref={addressInputRef}
                      id="page-cart-address"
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
                      className="w-full rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-page)] px-3 py-2 text-base text-[var(--color-light-text)] placeholder:text-[var(--color-light-text-muted)] sm:text-sm"
                    />
                    {fieldErrors.address && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-[var(--color-negative-light)]"
                      >
                        {fieldErrors.address}
                      </p>
                    )}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="page-cart-note"
                    className="block text-[13px] font-medium text-[var(--color-light-text-secondary)]"
                  >
                    Catatan (opsional)
                  </label>
                  <input
                    id="page-cart-note"
                    type="text"
                    value={note}
                    maxLength={STORE_CONFIG.limits.maxNoteLen}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Misal: tanpa sedotan, pisah es"
                    className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-page)] px-3 text-base text-[var(--color-light-text)] placeholder:text-[var(--color-light-text-muted)] sm:text-sm"
                  />
                </div>

              <dl className="mt-6 space-y-2 border-t border-[rgba(31,27,22,0.08)] pt-4 text-[14px]">
                <div className="flex justify-between text-[var(--color-light-text-secondary)]">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">{formatRupiah(summary.subtotal)}</dd>
                </div>
                {summary.promoCode && summary.discountAmount > 0 && (
                  <div className="flex justify-between text-[var(--color-positive-light)]">
                    <dt>Diskon ({summary.promoCode})</dt>
                    <dd className="tabular-nums">
                      -{formatRupiah(summary.discountAmount)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-[rgba(31,27,22,0.08)] pt-3 text-[17px] font-medium text-[var(--color-light-text)]">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatRupiah(summary.total)}</dd>
                </div>
              </dl>

              {fieldErrors.cart && (
                <p
                  role="alert"
                  className="mt-3 text-xs font-medium text-[var(--color-negative-light)]"
                >
                  {fieldErrors.cart}
                </p>
              )}

              <button
                type="submit"
                className="kopilur-btn mt-5 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-5 text-[14px] font-medium text-[#fdfbf7]"
              >
                Pratinjau pesan WhatsApp
              </button>
              </form>
              </div>
            </aside>
          </div>
        )}
      </div>

      <WhatsAppPreviewModal
        isOpen={preview !== null}
        message={preview?.message ?? ""}
        whatsappUrl={preview?.url ?? "#"}
        truncated={preview?.truncated ?? false}
        onClose={() => setPreview(null)}
      />
    </main>
  );
}
