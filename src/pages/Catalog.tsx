import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import rawProducts from "../data/products.json";
import type { CoffeeSpecies, Product, RoastLevel } from "../types/product";
import { ProductCard } from "../components/catalog/ProductCard";

const products = rawProducts as Product[];
const SPECIES_OPTIONS: ("Semua" | CoffeeSpecies)[] = ["Semua", ...Array.from(new Set(products.map((p) => p.species)))];
const ROAST_OPTIONS: ("Semua" | RoastLevel)[] = ["Semua", "Light", "Medium", "Dark"];

export function Catalog() {
  const [query, setQuery] = useState("");
  const [species, setSpecies] = useState<"Semua" | CoffeeSpecies>("Semua");
  const [roast, setRoast] = useState<"Semua" | RoastLevel>("Semua");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((item) => {
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.tastingNotes.some((n) => n.toLowerCase().includes(q));
      const matchSpecies = species === "Semua" || item.species === species;
      const matchRoast = roast === "Semua" || item.roastLevel === roast;
      return matchQuery && matchSpecies && matchRoast;
    });
  }, [query, species, roast]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="font-mono-label text-ink-muted">KATALOG // KOPILUR</p>
      <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Semua Varian Kopi
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-ink-muted">
        Filter berdasarkan jenis biji, tingkat sangrai, atau cari nama daerah dan catatan rasa.
      </p>

      <div className="mt-8 grid gap-4 rounded-2xl border border-border-soft bg-surface p-4 md:grid-cols-12">
        <label className="relative flex items-center md:col-span-5">
          <Search className="absolute left-3 h-4 w-4 text-ink-muted" />
          <input
            type="search"
            aria-label="Cari varian kopi"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari Gayo, sitrus, cokelat..."
            className="w-full rounded-xl border border-border-soft bg-cream py-2.5 pr-3 pl-9 text-sm text-ink outline-none focus:border-ink"
          />
        </label>

        <div className="flex flex-wrap items-center gap-1.5 md:col-span-4">
          {SPECIES_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              aria-pressed={species === opt}
              onClick={() => setSpecies(opt)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                species === opt
                  ? "bg-ink text-cream"
                  : "bg-surface-warm text-ink-muted hover:text-ink"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 md:col-span-3 md:justify-end">
          {ROAST_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              aria-pressed={roast === opt}
              onClick={() => setRoast(opt)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                roast === opt
                  ? "bg-ink text-cream"
                  : "bg-surface-warm text-ink-muted hover:text-ink"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border-soft bg-surface p-10 text-center">
          <p className="font-display text-xl font-bold text-ink">Tidak ada varian yang cocok.</p>
          <p className="mt-1 text-sm text-ink-muted">Coba ubah kata kunci atau reset filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSpecies("Semua");
              setRoast("Semua");
            }}
            className="mt-4 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-cream"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
