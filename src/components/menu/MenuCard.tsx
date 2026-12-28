import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Plus } from "lucide-react";
import type { MenuItem } from "../../types/menu";
import { useCart } from "../../context/CartContext";
import { SafeImage } from "../ui/SafeImage";

const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export interface MenuCardProps {
  item: MenuItem;
  variant?: "default" | "featured";
  priorityImage?: boolean;
}

export function MenuCard({
  item,
  variant = "default",
  priorityImage = false,
}: MenuCardProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 1200);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const handleQuickAdd = () => {
    addItem(item);
    setJustAdded(true);
  };

  const isFeatured = variant === "featured";

  return (
    <article
      className={`group overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-card)] transition-colors duration-[160ms] hover:border-[var(--border-strong)] ${
        isFeatured ? "grid md:grid-cols-12" : "flex flex-col"
      }`}
    >
      <Link
        to={`/menu/${item.slug}`}
        className={`block cursor-pointer overflow-hidden bg-[var(--bg-raised)] ${
          isFeatured ? "md:col-span-6" : ""
        }`}
      >
        <SafeImage
          src={item.image}
          alt={item.name}
          fallbackLabel={item.name}
          accentColor={item.accentColor}
          width={480}
          height={360}
          priority={priorityImage}
          className="aspect-[4/3] h-full w-full object-cover transition-transform duration-[200ms] ease-[var(--ease-kopilur)] group-hover:scale-[1.02]"
        />
      </Link>

      <div
        className={`flex flex-1 flex-col justify-between gap-4 ${
          isFeatured ? "p-6 md:col-span-6 md:p-8" : "p-5"
        }`}
      >
        <div>
          <p className="text-xs font-medium text-[var(--text-muted)]">
            {item.category}
            {item.isSignature ? " · Signature" : ""}
          </p>
          <h3
            className={`font-display mt-1.5 font-semibold tracking-tight text-[var(--text-primary)] ${
              isFeatured ? "text-2xl sm:text-3xl" : "text-xl"
            }`}
          >
            <Link
              to={`/menu/${item.slug}`}
              className="cursor-pointer transition-colors duration-[160ms] hover:text-[var(--accent-ink)]"
            >
              {item.name}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {item.shortDesc}
          </p>
          {isFeatured && item.tastingNotes.length > 0 && (
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Catatan rasa: {item.tastingNotes.join(", ")}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
          <span className="tabular-nums text-base font-semibold text-[var(--text-primary)]">
            {idrFormatter.format(item.basePrice)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Tambah ${item.name} ke keranjang`}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-[160ms] hover:bg-[var(--accent-bg-hover)] active:bg-[var(--accent-bg-active)]"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Ditambahkan</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Tambah</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}