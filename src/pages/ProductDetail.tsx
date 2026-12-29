import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import rawProducts from "../data/products.json";
import type { GrindOption, Product } from "../types/product";
import { useCart } from "../context/CartContext";
import { formatRupiah } from "../utils/format";
import { calculateBrewRecipe } from "../utils/brew";
import { CoffeePackGraphic } from "../components/ui/CoffeePackGraphic";
import { ProductCard } from "../components/catalog/ProductCard";

const products = rawProducts as Product[];
const GRIND_OPTIONS: GrindOption[] = [
  "Biji Utuh",
  "Giling Kasar",
  "Giling Sedang",
  "Giling Halus",
];

function LevelBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-ink-muted">{label}</span>
        <span className="font-mono font-semibold text-ink">{value}/5</span>
      </div>
      <div className="h-2 rounded-full bg-surface-warm">
        <div
          className="h-2 rounded-full"
          style={{ width: `${(value / 5) * 100}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export function ProductDetail() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const product = products.find((p) => p.slug === slug);

  const [weightIdx, setWeightIdx] = useState(0);
  const [grind, setGrind] = useState<GrindOption>("Giling Sedang");

  if (!product) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-ink">Produk tidak ditemukan</h1>
        <Link
          to="/katalog"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke katalog</span>
        </Link>
      </main>
    );
  }

  const weight = product.weights[weightIdx] ?? product.weights[0];
  const recipe = calculateBrewRecipe(product.recommendedBrew[0], 1);
  const others = products.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    // shortcut: item legacy v1 tidak ada di menu.json sehingga tidak ter-hydrate di keranjang v2, hapus saat rute legacy v1 dihapus
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: "Kopi Susu",
      shortDesc: product.origin + " (" + grind + ")",
      storyDesc: product.origin,
      tastingNotes: [],
      basePrice: weight.price,
      isSignature: false,
      accentColor: product.accentColor,
      image: "",
      searchKeywords: [],
      customization: {
        hasIceLevel: false,
        hasSugarLevel: false,
      },
    });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        to="/katalog"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Kembali ke katalog</span>
      </Link>

      <section className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative flex items-center justify-center rounded-3xl border border-border-soft bg-surface p-10">
            <div
              className="absolute h-56 w-56 rounded-full opacity-20"
              style={{ backgroundColor: product.accentColor }}
              aria-hidden="true"
            />
            <CoffeePackGraphic
              name={product.name}
              regionShort={product.regionShort}
              roastLevel={product.roastLevel}
              accentColor={product.accentColor}
              className="relative h-80 w-60 drop-shadow-xl"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="font-mono-label" style={{ color: product.accentColor }}>
            {product.origin} · {product.altitude}
          </p>
          <h1 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
            {product.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">{product.story}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <LevelBar label="Keasaman" value={product.acidity} color={product.accentColor} />
            <LevelBar label="Body / Tebal" value={product.body} color={product.accentColor} />
            <LevelBar label="Pahit" value={product.bitterness} color={product.accentColor} />
          </div>

          <div className="mt-6">
            <p className="font-mono-label text-ink-muted">Pilih Berat</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.weights.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setWeightIdx(idx)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    weightIdx === idx
                      ? "border-ink bg-ink text-cream"
                      : "border-border-soft bg-surface text-ink hover:border-ink"
                  }`}
                >
                  {item.label} · {formatRupiah(item.price)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="font-mono-label text-ink-muted">Pilih Gilingan</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {GRIND_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setGrind(option)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    grind === option
                      ? "border-ink bg-ink text-cream"
                      : "border-border-soft bg-surface text-ink hover:border-ink"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: product.accentColor }}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Tambah · {formatRupiah(weight.price)}</span>
            </button>
            <span className="text-xs text-ink-muted">
              Cocok untuk: {product.recommendedBrew.join(", ")}
            </span>
          </div>

          <div className="mt-8 rounded-2xl border border-border-soft bg-surface p-5">
            <p className="font-mono-label text-ink-muted">Saran Seduh ({recipe.method})</p>
            <p className="mt-2 text-sm text-ink">
              <strong>{recipe.coffeeGrams}g</strong> kopi · <strong>{recipe.waterMl}ml</strong> air{" "}
              <strong>{recipe.tempCelsius}&deg;C</strong> · {recipe.duration} ({recipe.grindGuide}).
            </p>
            <p className="mt-1 text-xs text-ink-muted">{recipe.tip}</p>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <p className="font-mono-label text-ink-muted">Lapisan Transparansi</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {product.explodeLayers.map((layer) => (
            <article
              key={layer.label}
              className="rounded-2xl border border-border-soft bg-surface p-4"
            >
              <p className="font-mono-label" style={{ color: product.accentColor }}>
                {layer.label}
              </p>
              <h2 className="font-display mt-1 text-lg font-bold text-ink">{layer.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{layer.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl font-bold text-ink">Varian Lainnya</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
