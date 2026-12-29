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

  const relatedItems = useMemo(() => {
    if (!item) return [];
    return MENU_ITEMS.filter(
      (entry) => entry.id !== item.id && entry.category === item.category
    ).slice(0, 3);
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
    <main className="min-h-screen bg-[var(--bg-page)] pt-24 pb-28 text-[var(--text-primary)] sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 text-sm text-[var(--text-secondary)]"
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

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-raised)]">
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

          <div className="flex flex-col gap-6 lg:col-span-7">
            <header className="space-y-3 border-b border-[var(--border-hairline)] pb-6">
              <p className="text-sm font-medium text-[var(--text-muted)]">
                {item.category}
              </p>
              <h1 className="font-display text-3xl font-normal tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {item.name}
              </h1>
              <p className="text-2xl font-medium tabular-nums text-[var(--accent-ink)]">
                {formatRupiah(unitPrice)}
              </p>
              <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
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
                          className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-[160ms] ${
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
                          onClick={() => {
                            setSelectedTemp(temp);
                            if (temp === "Panas") {
                              setSelectedIce("Normal Ice");
                            }
                          }}
                          className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-[160ms] ${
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
                          className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-[160ms] ${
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
                          className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-[160ms] ${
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

            <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-3 sm:static sm:z-auto sm:mt-2 sm:bg-transparent sm:px-0 sm:pt-6 sm:pb-0">
              <div className="mx-auto flex max-w-6xl items-center gap-3">
                <div className="inline-flex w-fit shrink-0 items-center rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-card)]">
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
                className="text-sm font-medium text-[var(--color-positive-light)]"
              >
                Ditambahkan ke keranjang.
              </p>
            )}
          </div>
        </div>

        {relatedItems.length > 0 && (
          <section className="mt-16 border-t border-[var(--border-hairline)] pt-10">
            <h2 className="font-display text-2xl font-normal text-[var(--text-primary)]">
              Pilihan lain di {item.category}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {relatedItems.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/menu/${rel.slug}`}
                  className="cursor-pointer overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3 transition-colors duration-[160ms] hover:border-[var(--border-strong)]"
                >
                  <div className="overflow-hidden rounded-[var(--radius-control)] bg-[var(--bg-raised)]">
                    <SafeImage
                      src={rel.image}
                      alt={rel.name}
                      fallbackLabel={rel.name}
                      accentColor={rel.accentColor}
                      width={600}
                      height={450}
                      className="aspect-[4/3] h-full w-full object-contain"
                    />
                  </div>
                  <div className="px-1 pt-3 pb-1">
                    <h3 className="font-display text-lg font-normal text-[var(--text-primary)]">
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