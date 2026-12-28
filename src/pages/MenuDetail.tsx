import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import menuData from "../data/menu.json";
import type {
  IceLevel,
  MenuItem,
  SugarLevel,
  TemperatureOption,
} from "../types/menu";
import { useCart } from "../context/CartContext";
import { formatRupiah } from "../lib/format";
import { SafeImage } from "../components/ui/SafeImage";

const MENU_ITEMS = menuData as MenuItem[];
const ICE_OPTIONS: IceLevel[] = ["Normal Ice", "Less Ice", "No Ice"];
const SUGAR_OPTIONS: SugarLevel[] = ["Normal Sugar", "Less Sugar", "No Sugar"];

export default function MenuDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem, openCart } = useCart();

  const item = useMemo(
    () => MENU_ITEMS.find((entry) => entry.slug === slug),
    [slug]
  );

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
      <main className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-medium text-[var(--text-primary)]">
          Menu tidak ditemukan
        </h1>
        <p className="mt-3 text-base text-[var(--text-secondary)]">
          Tautan yang kamu buka tidak cocok dengan daftar menu KOPILUR saat ini.
        </p>
        <Link
          to="/menu"
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-5 py-2.5 text-sm font-medium text-[#fdfbf7] transition-colors duration-150 hover:bg-[var(--accent-bg-hover)]"
        >
          Kembali ke daftar menu
        </Link>
      </main>
    );
  }

  const showIceSelector = hasIceLevel && selectedTemp !== "Panas";
  const selectedSize = sizes.find((s) => s.id === selectedSizeId);
  const unitPrice = item.basePrice + (selectedSize?.priceDelta ?? 0);
  const subtotal = unitPrice * qty;

  const relatedItems = useMemo(() => {
    return MENU_ITEMS.filter(
      (entry) => entry.id !== item.id && entry.category === item.category
    ).slice(0, 3);
  }, [item.id, item.category]);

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
    <main className="bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[var(--text-secondary)]">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                to="/menu"
                className="underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
              >
                Menu
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[var(--text-primary)]">{item.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              <SafeImage
                src={item.image}
                alt={item.name}
                fallbackLabel={item.name}
                width={800}
                height={1000}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7">
            <header className="space-y-3 border-b border-[var(--border-hairline)] pb-6">
              <p className="text-sm font-medium text-[var(--text-muted)]">
                {item.category}
              </p>
              <h1 className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {item.name}
              </h1>
              <p className="text-2xl font-semibold tabular-nums text-[var(--accent-ink)]">
                {formatRupiah(unitPrice)}
              </p>
              <p className="max-w-[65ch] text-base leading-relaxed text-[var(--text-secondary)]">
                {item.storyDesc}
              </p>
              {item.tastingNotes.length > 0 && (
                <p className="text-sm text-[var(--text-muted)]">
                  Catatan rasa: {item.tastingNotes.join(", ")}
                </p>
              )}
            </header>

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
                          className={`min-h-[44px] rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                            active
                              ? "border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[#fdfbf7]"
                              : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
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
                          onClick={() => setSelectedTemp(temp)}
                          className={`min-h-[44px] rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                            active
                              ? "border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[#fdfbf7]"
                              : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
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
                          className={`min-h-[44px] rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                            active
                              ? "border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[#fdfbf7]"
                              : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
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
                          className={`min-h-[44px] rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                            active
                              ? "border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[#fdfbf7]"
                              : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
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

            <div className="mt-2 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center">
              <div className="inline-flex w-fit items-center rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-card)]">
                <button
                  type="button"
                  aria-label="Kurangi jumlah"
                  disabled={qty <= 1}
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  className="flex h-11 w-11 items-center justify-center text-lg font-medium text-[var(--text-primary)] disabled:opacity-40"
                >
                  -
                </button>
                <span
                  aria-live="polite"
                  className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums"
                >
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Tambah jumlah"
                  disabled={qty >= 20}
                  onClick={() => setQty((prev) => Math.min(20, prev + 1))}
                  className="flex h-11 w-11 items-center justify-center text-lg font-medium text-[var(--text-primary)] disabled:opacity-40"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-6 py-3 text-sm font-semibold text-[#fdfbf7] transition-colors duration-150 hover:bg-[var(--accent-bg-hover)] active:bg-[var(--accent-bg-active)]"
              >
                Tambah ke keranjang ({formatRupiah(subtotal)})
              </button>
            </div>

            {addedFeedback && (
              <p role="status" className="text-sm text-[var(--color-positive-light)]">
                Ditambahkan ke keranjang.
              </p>
            )}
          </div>
        </div>

        {relatedItems.length > 0 && (
          <section className="mt-16 border-t border-[var(--border-hairline)] pt-10">
            <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
              Pilihan lain di {item.category}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {relatedItems.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/menu/${rel.slug}`}
                  className="group overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-card)] transition-colors duration-150 hover:border-[var(--border-strong)]"
                >
                  <SafeImage
                    src={rel.image}
                    alt={rel.name}
                    fallbackLabel={rel.name}
                    width={600}
                    height={450}
                    className="h-full w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-display text-lg font-medium text-[var(--text-primary)]">
                      {rel.name}
                    </h3>
                    <p className="mt-1 text-sm tabular-nums text-[var(--accent-ink)]">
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