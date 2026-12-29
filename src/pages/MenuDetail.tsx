import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { STORE_CONFIG } from "../data/storeConfig";
import { MENU_ITEMS } from "../lib/cart";
import type {
  IceLevel,
  SugarLevel,
  TemperatureOption,
} from "../types/menu";
import { useCart } from "../context/CartContext";
import { formatRupiah } from "../lib/format";
import { SafeImage } from "../components/ui/SafeImage";

const ICE_OPTIONS: IceLevel[] = ["Normal Ice", "Less Ice", "No Ice"];
const SUGAR_OPTIONS: SugarLevel[] = ["Normal Sugar", "Less Sugar", "No Sugar"];

export default function MenuDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem, openCart } = useCart();

  const item = useMemo(
    () => MENU_ITEMS.find((entry) => entry.slug === slug),
    [slug]
  );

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
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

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
    setAddedFeedback(false);
  }, [item]);

  if (!item) {
    return (
      <main className="min-h-screen bg-[var(--bg-page)] pt-28 pb-20 text-[var(--text-primary)]">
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
    setAddedFeedback(true);
    openCart();
  };

  return (
    <main className="min-h-screen bg-[var(--bg-page)] pt-12 pb-28 text-[var(--text-primary)] sm:pt-16 sm:pb-20">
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

        {/* Editorial Hero ala referensi: judul raksasa Terracotta + visual di tengah + meta kiri-kanan */}
        <header className="relative text-center">
          <h1 className="font-display mx-auto max-w-[14ch] text-[clamp(2.75rem,8.5vw,6.25rem)] leading-[0.94] font-normal tracking-[-0.03em] text-[var(--color-terracotta)]">
            {item.name}
          </h1>

          <div className="mt-6 grid grid-cols-1 items-center gap-6 md:mt-2 md:grid-cols-12">
            <div className="space-y-1 text-center md:col-span-3 md:text-left">
              <p className="text-[13px] font-medium text-[var(--text-muted)]">
                {item.category}
              </p>
              {item.tastingNotes.length > 0 && (
                <p className="text-[14px] leading-relaxed text-[var(--text-secondary)]">
                  {item.tastingNotes.join(", ")}
                </p>
              )}
            </div>

            <div className="flex justify-center md:col-span-6">
              <div className="w-[min(70vw,320px)] -rotate-[4deg] md:-mt-10">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  fallbackLabel={item.name}
                  accentColor={item.accentColor}
                  width={800}
                  height={1000}
                  priority
                  className="aspect-[4/5] h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="space-y-1 text-center md:col-span-3 md:text-right">
              <p className="text-[13px] font-medium text-[var(--text-muted)]">
                Racikan KOPILUR
              </p>
              <p className="tabular-nums text-[24px] font-medium text-[var(--text-primary)]">
                {formatRupiah(unitPrice)}
              </p>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-[54ch] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[16px]">
            {item.storyDesc}
          </p>
        </header>

        {/* Strip spesifikasi ringkas 3 kolom */}
        <dl className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 border-y border-[var(--border-hairline)] py-6 text-left sm:grid-cols-3">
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

        {/* Panel kustomisasi & pesan */}
        <section
          aria-label="Kustomisasi pesanan"
          className="mx-auto mt-10 max-w-3xl rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-8"
        >
          <div className="space-y-5">
            {sizes.length > 0 && (
              <fieldset className="space-y-2.5">
                <legend className="text-sm font-medium text-[var(--text-primary)]">
                  Ukuran gelas
                </legend>
                <div className="flex flex-wrap gap-2.5">
                  {sizes.map((size) => {
                    const active = selectedSizeId === size.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedSizeId(size.id)}
                        className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-[160ms] ${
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
                <div className="flex flex-wrap gap-2.5">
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
                <div className="flex flex-wrap gap-2.5">
                  {ICE_OPTIONS.map((ice) => {
                    const active = selectedIce === ice;
                    return (
                      <button
                        key={ice}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedIce(ice)}
                        className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-[160ms] ${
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
                <div className="flex flex-wrap gap-2.5">
                  {SUGAR_OPTIONS.map((sugar) => {
                    const active = selectedSugar === sugar;
                    return (
                      <button
                        key={sugar}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedSugar(sugar)}
                        className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-[160ms] ${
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

          <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-3 sm:static sm:z-auto sm:mt-6 sm:bg-transparent sm:px-0 sm:pt-6 sm:pb-0">
            <div className="mx-auto flex max-w-3xl items-center gap-3">
              <div className="inline-flex w-fit shrink-0 items-center rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)]">
                <button
                  type="button"
                  aria-label="Kurangi jumlah"
                  disabled={qty <= 1}
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center text-lg font-medium text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)] disabled:cursor-not-allowed disabled:opacity-40"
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
                  className="flex h-11 w-11 cursor-pointer items-center justify-center text-lg font-medium text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-5 py-3 text-sm font-medium text-[#fdfbf7] transition-[background-color,transform] duration-[160ms] hover:bg-[var(--accent-bg-hover)] active:scale-[0.98] active:bg-[var(--accent-bg-active)]"
              >
                <span>Tambah ke keranjang</span>
                <span className="tabular-nums">{formatRupiah(subtotal)}</span>
              </button>
            </div>
          </div>

          {addedFeedback && (
            <p
              role="status"
              className="mt-4 text-sm font-medium text-[var(--color-positive-light)]"
            >
              Ditambahkan ke keranjang.
            </p>
          )}
        </section>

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
                  className="group flex flex-col justify-between rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] p-4 transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:border-[var(--border-strong)] hover:bg-[#e7dfd2]"
                >
                  <div className="flex aspect-[4/5] items-center justify-center p-2">
                    <SafeImage
                      src={rel.image}
                      alt={rel.name}
                      fallbackLabel={rel.name}
                      accentColor={rel.accentColor}
                      width={400}
                      height={500}
                      className="h-full w-full object-contain"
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
