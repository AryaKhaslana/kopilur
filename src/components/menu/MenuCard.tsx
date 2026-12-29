import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Plus } from "lucide-react";
import type { MenuItem } from "../../types/menu";
import { useCart } from "../../context/CartContext";
import { formatRupiah } from "../../lib/format";
import { SafeImage } from "../ui/SafeImage";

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
      className={`overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3 text-[var(--text-primary)] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:border-[var(--border-strong)] ${
        isFeatured ? "grid gap-4 md:grid-cols-12 md:p-4" : "flex flex-col gap-3"
      }`}
    >
      <Link
        to={`/menu/${item.slug}`}
        className={`group block cursor-pointer overflow-hidden rounded-[var(--radius-control)] bg-[var(--bg-raised)] ${
          isFeatured ? "md:col-span-5 md:max-h-[340px]" : ""
        }`}
      >
        <SafeImage
          src={item.image}
          alt={item.name}
          fallbackLabel={item.name}
          accentColor={item.accentColor}
          width={480}
          height={600}
          priority={priorityImage}
          className={`h-full w-full object-cover object-center transition-transform duration-[320ms] ease-[var(--ease-kopilur)] group-hover:scale-[1.03] ${
            isFeatured ? "aspect-[16/10] md:aspect-auto" : "aspect-[4/5]"
          }`}
        />
      </Link>

      <div
        className={`flex flex-1 flex-col justify-between gap-4 ${
          isFeatured ? "p-2 md:col-span-7 md:p-6" : "px-2 pb-2"
        }`}
      >
        <div>
          <p className="text-xs font-medium text-[var(--text-muted)]">
            {item.category}
            {item.isSignature ? " / Signature" : ""}
          </p>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <h3
              className={`font-display font-normal tracking-tight text-[var(--text-primary)] ${
                isFeatured ? "text-2xl sm:text-3xl" : "text-lg"
              }`}
            >
              <Link
                to={`/menu/${item.slug}`}
                className="cursor-pointer transition-colors duration-[160ms] hover:text-[var(--accent-ink)]"
              >
                {item.name}
              </Link>
            </h3>
            <span className="shrink-0 tabular-nums text-[15px] font-medium text-[var(--text-primary)]">
              {formatRupiah(item.basePrice)}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {item.shortDesc}
          </p>
          {isFeatured && item.tastingNotes.length > 0 && (
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Catatan rasa: {item.tastingNotes.join(", ")}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
          <Link
            to={`/menu/${item.slug}`}
            className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-page)]"
          >
            Pilih racikan
          </Link>
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Tambah ${item.name} ke keranjang`}
            className="inline-flex min-h-[44px] min-w-[104px] cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-4 py-2 text-sm font-medium text-[#fdfbf7] transition-[background-color,transform] duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--accent-bg-hover)] active:scale-[0.98] active:bg-[var(--accent-bg-active)]"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Masuk</span>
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