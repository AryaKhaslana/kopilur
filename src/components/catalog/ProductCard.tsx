import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import type { Product } from "../../types/product";
import { useCart } from "../../context/CartContext";
import { formatRupiah } from "../../utils/format";
import { CoffeePackGraphic } from "../ui/CoffeePackGraphic";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const defaultWeight = product.weights[0];

  const handleQuickAdd = () => {
    // shortcut: item legacy v1 tidak ada di menu.json sehingga tidak ter-hydrate di keranjang v2, hapus saat rute legacy v1 dihapus
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: "Kopi Susu",
      shortDesc: product.origin,
      storyDesc: product.origin,
      tastingNotes: [],
      basePrice: defaultWeight.price,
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
    <article className="group flex flex-col rounded-2xl border border-border-soft bg-surface p-4 transition-colors hover:border-ink/40">
      <Link
        to={`/produk/${product.slug}`}
        className="relative flex items-center justify-center overflow-hidden rounded-xl bg-surface-warm py-6"
      >
        <div
          className="absolute h-28 w-28 rounded-full opacity-20 transition-transform duration-300 group-hover:scale-125"
          style={{ backgroundColor: product.accentColor }}
          aria-hidden="true"
        />
        {product.badge && (
          <span
            className="font-mono-label absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] text-white"
            style={{ backgroundColor: product.accentColor }}
          >
            {product.badge}
          </span>
        )}
        <CoffeePackGraphic
          name={product.name}
          regionShort={product.regionShort}
          roastLevel={product.roastLevel}
          accentColor={product.accentColor}
          className="relative h-44 w-32 transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-1"
        />
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="font-mono-label text-ink-muted">
          {product.species} · {product.roastLevel}
        </p>
        <Link
          to={`/produk/${product.slug}`}
          className="font-display mt-1 text-xl font-bold text-ink hover:underline"
        >
          {product.name}
        </Link>
        <p className="mt-1 text-xs text-ink-muted">{product.origin}</p>
        <p className="mt-2 text-xs text-ink-muted">{product.tastingNotes.join(" · ")}</p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <div>
            <p className="text-[11px] text-ink-muted">Mulai {defaultWeight.label}</p>
            <p className="text-sm font-bold text-ink">{formatRupiah(defaultWeight.price)}</p>
          </div>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-2 text-xs font-semibold text-cream transition-transform hover:scale-[1.03] active:scale-[0.97]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Keranjang</span>
          </button>
        </div>
      </div>
    </article>
  );
}
