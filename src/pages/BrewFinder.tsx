import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Coffee } from "lucide-react";
import rawProducts from "../data/products.json";
import type { BrewMethod, Product } from "../types/product";
import {
  calculateBrewRecipe,
  recommendProducts,
  type TastePreference,
} from "../utils/brew";
import { useCart } from "../context/CartContext";
import { formatRupiah } from "../utils/format";
import { CoffeePackGraphic } from "../components/ui/CoffeePackGraphic";

const products = rawProducts as Product[];

const TASTE_OPTIONS: { value: TastePreference; title: string; desc: string }[] = [
  { value: "segar", title: "Segar & Fruity", desc: "Asam cerah, aroma buah/bunga, ringan." },
  { value: "seimbang", title: "Seimbang & Manis", desc: "Cokelat, karamel, ramah untuk pemula." },
  { value: "pekat", title: "Pekat & Bold", desc: "Tebal, pahit mantap, cocok kopi susu." },
];

const METHOD_OPTIONS: BrewMethod[] = ["Tubruk", "V60", "Kopi Susu", "French Press"];

export function BrewFinder() {
  const { addItem } = useCart();
  const [taste, setTaste] = useState<TastePreference>("seimbang");
  const [method, setMethod] = useState<BrewMethod>("Tubruk");
  const [cups, setCups] = useState(1);

  const recipe = useMemo(() => calculateBrewRecipe(method, cups), [method, cups]);
  const topPick = useMemo(() => recommendProducts(products, taste, method)[0], [taste, method]);

  const handleAddTop = () => {
    const defaultWeight = topPick.weights[0];
    // shortcut: item legacy v1 tidak ada di menu.json sehingga tidak ter-hydrate di keranjang v2, hapus saat rute legacy v1 dihapus
    addItem({
      id: topPick.id,
      slug: topPick.slug,
      name: topPick.name,
      category: "Kopi Susu",
      shortDesc: topPick.origin + " (" + recipe.grindGuide + ")",
      storyDesc: topPick.origin,
      tastingNotes: [],
      basePrice: defaultWeight.price,
      isSignature: false,
      accentColor: topPick.accentColor,
      image: "",
      searchKeywords: [],
      customization: {
        hasIceLevel: false,
        hasSugarLevel: false,
      },
    });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="font-mono-label text-ink-muted">CARI KOPIMU // INTERAKTIF</p>
      <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Temukan varian &amp; takaran seduh.
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-ink-muted">
        Pilih selera rasa, alat seduh di rumah, dan jumlah cangkir. Hasil rekomendasi dan resep
        otomatis diperbarui.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <section className="rounded-2xl border border-border-soft bg-surface p-5">
            <p className="font-mono-label text-ink-muted">01 // Selera Rasa</p>
            <div className="mt-3 grid gap-2.5">
              {TASTE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={taste === opt.value}
                  onClick={() => setTaste(opt.value)}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    taste === opt.value
                      ? "border-ink bg-ink text-cream"
                      : "border-border-soft bg-cream text-ink hover:border-ink/40"
                  }`}
                >
                  <p className="font-semibold">{opt.title}</p>
                  <p
                    className={`mt-0.5 text-xs ${
                      taste === opt.value ? "text-cream/80" : "text-ink-muted"
                    }`}
                  >
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-border-soft bg-surface p-5">
            <p className="font-mono-label text-ink-muted">02 // Metode Seduh</p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {METHOD_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={method === item}
                  onClick={() => setMethod(item)}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                    method === item
                      ? "border-ink bg-ink text-cream"
                      : "border-border-soft bg-cream text-ink hover:border-ink/40"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-border-soft bg-surface p-5">
            <div className="flex items-center justify-between">
              <p className="font-mono-label text-ink-muted">03 // Jumlah Cangkir</p>
              <span className="font-display text-2xl font-bold text-ink">{cups} cangkir</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              value={cups}
              onChange={(e) => setCups(Number(e.target.value))}
              className="mt-4 w-full accent-[#1C1917]"
              aria-label="Jumlah cangkir"
            />
          </section>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <section className="rounded-3xl border border-border-soft bg-surface p-6">
            <p className="font-mono-label" style={{ color: topPick.accentColor }}>
              Paling Cocok Untukmu
            </p>
            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
              <CoffeePackGraphic
                name={topPick.name}
                regionShort={topPick.regionShort}
                roastLevel={topPick.roastLevel}
                accentColor={topPick.accentColor}
                className="h-44 w-32 shrink-0"
              />
              <div className="flex-1">
                <h2 className="font-display text-3xl font-bold text-ink">{topPick.name}</h2>
                <p className="mt-1 text-xs text-ink-muted">
                  {topPick.origin} · {topPick.roastLevel} Roast
                </p>
                <p className="mt-2 text-sm text-ink-muted">{topPick.story}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleAddTop}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white"
                    style={{ backgroundColor: topPick.accentColor }}
                  >
                    <Coffee className="h-3.5 w-3.5" />
                    <span>+ Keranjang ({formatRupiah(topPick.weights[0].price)})</span>
                  </button>
                  <Link
                    to={`/produk/${topPick.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-ink px-4 py-2 text-xs font-semibold text-ink hover:bg-surface-warm"
                  >
                    <span>Detail</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-ink p-6 text-cream">
            <p className="font-mono-label text-cream/70">Resep Otomatis · {recipe.method}</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/10 p-3">
                <p className="text-[11px] text-cream/70">Kopi</p>
                <p className="font-display text-2xl font-bold">{recipe.coffeeGrams}g</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <p className="text-[11px] text-cream/70">Air</p>
                <p className="font-display text-2xl font-bold">{recipe.waterMl}ml</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <p className="text-[11px] text-cream/70">Suhu</p>
                <p className="font-display text-2xl font-bold">{recipe.tempCelsius}&deg;C</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-cream/85">
              <strong>Gilingan:</strong> {recipe.grindGuide} · <strong>Durasi:</strong>{" "}
              {recipe.duration}
            </p>
            <p className="mt-1.5 text-xs text-cream/70">{recipe.tip}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
