import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import rawProducts from "../data/products.json";
import type { Product } from "../types/product";
import { ExplodeStory } from "../components/home/ExplodeStory";
import { CornerStorySection } from "../components/home/CornerStorySection";
import { ProductCard } from "../components/catalog/ProductCard";
import { CoffeePackGraphic } from "../components/ui/CoffeePackGraphic";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const products = rawProducts as Product[];

export function Home() {
  useDocumentTitle();
  const featured = products.filter((p) => p.isFeatured);
  const heroProduct = products[0];

  return (
    <main className="bg-[#F7F4EE] text-[#1F1B16]">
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
                to="/menu"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#B9382C] px-5 text-[14px] font-medium text-[#FDFBF7] transition-[background-color,transform] duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#9E2C22] active:scale-[0.98]"
              >
                <span>Lihat menu</span>
              </Link>
              <Link
                to="/tentang"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[rgba(31,27,22,0.16)] bg-[#EFE9DF] px-5 text-[14px] font-medium text-[#1F1B16] transition-[background-color,border-color,transform] duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#E6DFD3] active:scale-[0.98]"
              >
                <span>Tentang kedai</span>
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
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:underline"
          >
            <span>Lihat semua varian</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Act 4 — Ruang Kami (Café Troebel) */}
      <CornerStorySection />
    </main>
  );
}
