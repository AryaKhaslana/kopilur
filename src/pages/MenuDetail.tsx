import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import gsap from "gsap";
import { STORE_CONFIG } from "../data/storeConfig";
import { MENU_ITEMS } from "../lib/cart";
import type {
  IceLevel,
  SugarLevel,
  TemperatureOption,
} from "../types/menu";
import { useCart } from "../context/CartContext";
import { useSharedTransition } from "../context/SharedTransitionContext";
import { formatRupiah } from "../lib/format";
import { SafeImage } from "../components/ui/SafeImage";

const ICE_OPTIONS: IceLevel[] = ["Normal Ice", "Less Ice", "No Ice"];
const SUGAR_OPTIONS: SugarLevel[] = ["Normal Sugar", "Less Sugar", "No Sugar"];

export default function MenuDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { completeTransition } = useSharedTransition();
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const detailColRef = useRef<HTMLDivElement | null>(null);

  const item = useMemo(
    () => MENU_ITEMS.find((entry) => entry.slug === slug),
    [slug]
  );

  // Pasangan praktis: minuman disarankan camilan, camilan disarankan minuman.
  const pairingItem = useMemo(() => {
    if (!item) return null;
    if (item.category === "Camilan") {
      return (
        MENU_ITEMS.find((entry) => entry.slug === "kopi-susu-sedulur") ??
        MENU_ITEMS.find((entry) => entry.category !== "Camilan") ??
        null
      );
    }
    return (
      MENU_ITEMS.find(
        (entry) =>
          entry.category === "Camilan" &&
          (item.category === "Non-Kopi"
            ? entry.slug === "pisang-goreng-gula"
            : entry.slug === "roti-bakar-aren")
      ) ??
      MENU_ITEMS.find((entry) => entry.category === "Camilan") ??
      null
    );
  }, [item]);

  // Isi tepat 4 produk lain: utamakan satu kategori lalu lengkapi dari menu lain.
  const otherItems = useMemo(() => {
    if (!item) return [];
    const sameCategory = MENU_ITEMS.filter(
      (entry) => entry.id !== item.id && entry.category === item.category
    );
    const rest = MENU_ITEMS.filter(
      (entry) => entry.id !== item.id && entry.category !== item.category
    );
    return [...sameCategory, ...rest].slice(0, 4);
  }, [item]);

  const sizes = item?.customization.sizes ?? [];
  const temperatures = item?.customization.temperatures ?? [];
  const hasIceLevel = item?.customization.hasIceLevel ?? false;
  const hasSugarLevel = item?.customization.hasSugarLevel ?? false;

  const [selectedSizeId, setSelectedSizeId] = useState<
    "regular" | "large" | undefined
  >(sizes[0]?.id);
  const [selectedTemp, setSelectedTemp] = useState<
    TemperatureOption | undefined
  >(temperatures[0]);
  const [selectedIce, setSelectedIce] = useState<IceLevel>("Normal Ice");
  const [selectedSugar, setSelectedSugar] =
    useState<SugarLevel>("Normal Sugar");
  const [qty, setQty] = useState<number>(1);

  useEffect(() => {
    document.title = item
      ? `${item.name} - KOPILUR`
      : "Menu Tidak Ditemukan - KOPILUR";
  }, [item]);

  useEffect(() => {
    if (!item) return;
    setSelectedSizeId(item.customization.sizes?.[0]?.id);
    setSelectedTemp(item.customization.temperatures?.[0]);
    setSelectedIce("Normal Ice");
    setSelectedSugar("Normal Sugar");
    setQty(1);
  }, [item]);

  useLayoutEffect(() => {
    if (!item) return;
    const fromShared = completeTransition(item.slug, mediaRef.current);
    const reduceMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fromShared || reduceMotion || !detailColRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        detailColRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.36, ease: "power3.out" }
      );
    }, detailColRef);

    return () => ctx.revert();
  }, [item, completeTransition]);

  if (!item) {
    return (
      <main className="min-h-[100svh] bg-[var(--bg-page)] pt-28 pb-20 text-[var(--text-primary)]">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h1 className="font-display text-3xl font-normal text-[var(--text-primary)]">
            Menu tidak ditemukan
          </h1>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Tautan yang kamu buka tidak cocok dengan daftar menu KOPILUR saat ini.
          </p>
          <Link
            to="/menu"
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-5 py-2.5 text-sm font-medium text-[#fdfbf7] transition-colors duration-[160ms] hover:bg-[var(--accent-bg-hover)]"
          >
            Kembali ke daftar menu
          </Link>
        </div>
      </main>
    );
  }

  const showIceSelector = hasIceLevel && selectedTemp !== "Panas";
  const selectedSize = sizes.find((s) => s.id === selectedSizeId);
  const unitPrice = item.basePrice + (selectedSize?.priceDelta ?? 0);
  const subtotal = unitPrice * qty;

  const handleAddToCart = () => {
    addItem(
      item,
      {
        sizeId: sizes.length > 0 ? selectedSizeId : undefined,
        temperature: temperatures.length > 0 ? selectedTemp : undefined,
        iceLevel: showIceSelector ? selectedIce : undefined,
        sugarLevel: hasSugarLevel ? selectedSugar : undefined,
      },
      qty
    );
    navigate("/keranjang");
  };

  const activeSelectionParts = [
    selectedSize?.label,
    temperatures.length > 0 ? selectedTemp : undefined,
    showIceSelector ? selectedIce : undefined,
    hasSugarLevel ? selectedSugar : undefined,
  ].filter(Boolean);

  return (
    <main className="min-h-[100svh] bg-[var(--bg-page)] pt-10 pb-28 text-[var(--text-primary)] sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 text-sm text-[var(--text-secondary)]"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                to="/menu"
                className="cursor-pointer underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
              >
                Menu
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[var(--text-primary)]">{item.name}</li>
          </ol>
        </nav>

        {/* Layout 2 kolom lebar: foto sticky di kiri + detail & kustomisasi 2x2 di kanan */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              ref={mediaRef}
              data-shared-media={item.slug}
              className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-raised)]"
            >
              <SafeImage
                src={item.image}
                alt={item.name}
                fallbackLabel={item.name}
                accentColor={item.accentColor}
                width={800}
                height={1000}
                priority
                className="aspect-[4/5] h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <div ref={detailColRef} className="space-y-8 lg:col-span-7">
            <header className="space-y-4">
              <p className="text-[13px] font-medium text-[var(--text-muted)]">
                {item.category}
                {item.isSignature ? " · Signature" : ""}
              </p>
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.04] font-normal tracking-[-0.025em] text-[var(--text-primary)]">
                  {item.name}
                </h1>
                <p className="tabular-nums text-[28px] font-medium text-[var(--text-primary)]">
                  {formatRupiah(unitPrice)}
                </p>
              </div>
              <p className="max-w-[60ch] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[16px]">
                {item.storyDesc}
              </p>

              <dl className="grid grid-cols-1 gap-4 border-y border-[var(--border-hairline)] py-5 text-left sm:grid-cols-3">
                <div>
                  <dt className="text-[12px] font-medium text-[var(--text-muted)]">
                    Penyajian
                  </dt>
                  <dd className="mt-1 text-[14px] text-[var(--text-primary)]">
                    {temperatures.length > 0 ? temperatures.join(" / ") : "Siap santap"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-[var(--text-muted)]">
                    Karakter rasa
                  </dt>
                  <dd className="mt-1 text-[14px] text-[var(--text-primary)]">
                    {item.tastingNotes.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-[var(--text-muted)]">
                    Pilihan ukuran
                  </dt>
                  <dd className="mt-1 text-[14px] text-[var(--text-primary)]">
                    {sizes.length > 0
                      ? sizes.map((s) => s.label).join(", ")
                      : "Porsi standar"}
                  </dd>
                </div>
              </dl>
            </header>

            <section
              aria-label="Kustomisasi pesanan"
              className="rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-7"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                {sizes.length > 0 && (
                  <fieldset className="space-y-2.5">
                    <legend className="text-sm font-medium text-[var(--text-primary)]">
                      Ukuran gelas
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {sizes.map((size) => {
                        const active = selectedSizeId === size.id;
                        return (
                          <button
                            key={size.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedSizeId(size.id)}
                            className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-3.5 py-2 text-sm font-medium transition-colors duration-[160ms] ${
                              active
                                ? "border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[#fdfbf7]"
                                : "border-[var(--border-strong)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                            }`}
                          >
                            {size.label}
                            {size.priceDelta > 0 && (
                              <span className="ml-1.5 tabular-nums opacity-90">
                                (+{formatRupiah(size.priceDelta)})
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {temperatures.length > 0 && (
                  <fieldset className="space-y-2.5">
                    <legend className="text-sm font-medium text-[var(--text-primary)]">
                      Penyajian
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {temperatures.map((temp) => {
                        const active = selectedTemp === temp;
                        return (
                          <button
                            key={temp}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              setSelectedTemp(temp);
                              if (temp === "Panas") {
                                setSelectedIce("Normal Ice");
                              }
                            }}
                            className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-[160ms] ${
                              active
                                ? "border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[#fdfbf7]"
                                : "border-[var(--border-strong)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                            }`}
                          >
                            {temp}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {showIceSelector && (
                  <fieldset className="space-y-2.5">
                    <legend className="text-sm font-medium text-[var(--text-primary)]">
                      Takaran es
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {ICE_OPTIONS.map((ice) => {
                        const active = selectedIce === ice;
                        return (
                          <button
                            key={ice}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedIce(ice)}
                            className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-3.5 py-2 text-sm font-medium transition-colors duration-[160ms] ${
                              active
                                ? "border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[#fdfbf7]"
                                : "border-[var(--border-strong)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                            }`}
                          >
                            {ice}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {hasSugarLevel && (
                  <fieldset className="space-y-2.5">
                    <legend className="text-sm font-medium text-[var(--text-primary)]">
                      Tingkat manis
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {SUGAR_OPTIONS.map((sugar) => {
                        const active = selectedSugar === sugar;
                        return (
                          <button
                            key={sugar}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedSugar(sugar)}
                            className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-3.5 py-2 text-sm font-medium transition-colors duration-[160ms] ${
                              active
                                ? "border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[#fdfbf7]"
                                : "border-[var(--border-strong)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                            }`}
                          >
                            {sugar}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}
              </div>

              {activeSelectionParts.length > 0 && (
                <p className="mt-6 border-t border-[var(--border-hairline)] pt-4 text-sm text-[var(--text-secondary)]">
                  Racikan dipilih:{" "}
                  <span className="font-medium text-[var(--text-primary)]">
                    {activeSelectionParts.join(" · ")}
                  </span>
                </p>
              )}

              <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-3 sm:static sm:z-auto sm:mt-5 sm:border-t-0 sm:bg-transparent sm:px-0 sm:pt-0 sm:pb-0">
                <div className="mx-auto flex max-w-3xl items-center gap-3 sm:max-w-none">
                  <div className="inline-flex w-fit shrink-0 items-center rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)]">
                    <button
                      type="button"
                      aria-label="Kurangi jumlah"
                      disabled={qty <= 1}
                      onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                      className="flex h-12 w-12 cursor-pointer items-center justify-center text-lg font-medium text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      -
                    </button>
                    <span
                      aria-live="polite"
                      className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums text-[var(--text-primary)]"
                    >
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label="Tambah jumlah"
                      disabled={qty >= STORE_CONFIG.limits.maxQty}
                      onClick={() =>
                        setQty((prev) =>
                          Math.min(STORE_CONFIG.limits.maxQty, prev + 1)
                        )
                      }
                      className="flex h-12 w-12 cursor-pointer items-center justify-center text-lg font-medium text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="kopilur-btn inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-5 py-3 text-sm font-medium text-[#fdfbf7]"
                  >
                    <span>Tambah ke keranjang</span>
                    <span className="tabular-nums">{formatRupiah(subtotal)}</span>
                  </button>
                </div>
              </div>
            </section>

            {pairingItem && (
              <div className="flex items-center justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4">
                <div className="flex items-center gap-3">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-[8px] bg-[var(--bg-raised)]">
                    <SafeImage
                      src={pairingItem.image}
                      alt={pairingItem.name}
                      fallbackLabel={pairingItem.name}
                      accentColor={pairingItem.accentColor}
                      width={112}
                      height={140}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[12px] text-[var(--text-muted)]">
                      Pasangan pas
                    </p>
                    <Link
                      to={`/menu/${pairingItem.slug}`}
                      className="text-[15px] font-medium text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                    >
                      {pairingItem.name}
                    </Link>
                    <p className="tabular-nums text-[13px] text-[var(--text-secondary)]">
                      {formatRupiah(pairingItem.basePrice)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addItem(pairingItem);
                    navigate("/keranjang");
                  }}
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)]"
                >
                  + Tambah
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Section "Menu lainnya" 4 kolom berdampingan ala frame 00:08-00:09 */}
        {otherItems.length > 0 && (
          <section className="mt-20 border-t border-[var(--border-hairline)] pt-14">
            <h2 className="font-display text-center text-[clamp(2.25rem,5.5vw,4rem)] leading-[0.98] font-normal tracking-[-0.02em] text-[var(--color-terracotta)]">
              Menu lainnya
            </h2>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {otherItems.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/menu/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3 transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:border-[var(--border-strong)]"
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-[8px] bg-[var(--bg-raised)]">
                    <SafeImage
                      src={rel.image}
                      alt={rel.name}
                      fallbackLabel={rel.name}
                      accentColor={rel.accentColor}
                      width={400}
                      height={500}
                      className="h-full w-full object-cover object-center transition-transform duration-[320ms] ease-[var(--ease-kopilur)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 text-center">
                    <h3 className="font-display text-[17px] leading-snug font-normal text-[var(--text-primary)]">
                      {rel.name}
                    </h3>
                    <p className="mt-1 text-[13px] tabular-nums text-[var(--text-secondary)]">
                      {formatRupiah(rel.basePrice)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
