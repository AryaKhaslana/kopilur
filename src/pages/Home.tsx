import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import rawProducts from "../data/products.json";
import type { Product } from "../types/product";
import { ExplodeStory } from "../components/home/ExplodeStory";
import { ProductCard } from "../components/catalog/ProductCard";
import { CoffeePackGraphic } from "../components/ui/CoffeePackGraphic";

const products = rawProducts as Product[];

export function Home() {
  const featured = products.filter((p) => p.isFeatured);
  const heroProduct = products[0];

  return (
    <main>
      {/* Hero Showcase (Editorial style inspired by Video 2) */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono-label text-ink-muted">
              01 // KOPI LOKAL NUSANTARA
            </p>
            <h1 className="font-display mt-3 text-5xl leading-[1.02] font-extrabold tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Tumbas kopi asli, <span className="text-gayo">langsung</span> dari sedulur tani.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
              KOPILUR merangkum asal kebun, profil sangrai, dan takaran seduh tiap varian kopi
              Nusantara — biar kamu nggak salah pilih dan UMKM lokal nggak tenggelam di marketplace
              besar.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/racik"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Cari Kopimu</span>
              </Link>
              <Link
                to="/katalog"
                className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-warm"
              >
                <span>Lihat Katalog</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative flex flex-col items-center justify-center rounded-[2.5rem] border border-border-soft bg-surface p-8">
              <div
                className="absolute h-64 w-64 rounded-full opacity-90"
                style={{ backgroundColor: heroProduct.accentColor }}
                aria-hidden="true"
              />
              <div className="relative flex items-end justify-center -space-x-10 py-4">
                {featured.slice(1, 3).map((item, idx) => (
                  <Link
                    key={item.id}
                    to={`/produk/${item.slug}`}
                    className={`transition-transform duration-300 hover:-translate-y-2 ${
                      idx === 0 ? "-rotate-6" : "rotate-6"
                    }`}
                    aria-label={`Lihat ${item.name}`}
                  >
                    <CoffeePackGraphic
                      name={item.name}
                      regionShort={item.regionShort}
                      roastLevel={item.roastLevel}
                      accentColor={item.accentColor}
                      className="h-48 w-36 drop-shadow-md"
                    />
                  </Link>
                ))}
                <Link
                  to={`/produk/${heroProduct.slug}`}
                  className="absolute bottom-2 z-10 transition-transform duration-300 hover:-translate-y-2"
                  aria-label={`Lihat ${heroProduct.name}`}
                >
                  <CoffeePackGraphic
                    name={heroProduct.name}
                    regionShort={heroProduct.regionShort}
                    roastLevel={heroProduct.roastLevel}
                    accentColor={heroProduct.accentColor}
                    className="h-60 w-44 drop-shadow-xl"
                  />
                </Link>
              </div>
              <p className="font-mono-label relative mt-4 text-ink-muted">
                6 Single Origin · Data Simulasi ITC 9.0
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ScrollTrigger Explode Story */}
      <ExplodeStory product={heroProduct} />

      {/* Preview Catalog (Clean grid inspired by Video 1) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6" aria-labelledby="catalog-preview">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-label text-ink-muted">03 // PILIHAN TERBARU</p>
            <h2
              id="catalog-preview"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Kurasi Kopi Nusantara
            </h2>
          </div>
          <Link
            to="/katalog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:underline"
          >
            <span>Lihat semua {products.length} varian</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-ink px-6 py-10 text-cream sm:px-10 md:flex-row md:items-center">
          <div>
            <p className="font-mono-label text-cream/70">04 // PANDUAN SEDUH</p>
            <h2 className="font-display mt-2 text-3xl font-bold">
              Bingung pilih yang asam, manis, atau pahit?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-cream/80">
              Jawab 3 pertanyaan singkat — dapat rekomendasi varian + takaran air, gramasi, dan
              suhu seduh otomatis.
            </p>
          </div>
          <Link
            to="/racik"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            <span>Mulai Cari Kopimu</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
