import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Plus } from "lucide-react";
import type { MenuItem } from "../../types/menu";
import { useCart } from "../../context/CartContext";
import { formatRupiah } from "../../lib/format";
import { SafeImage } from "../ui/SafeImage";

export interface MenuCardProps {
  item: MenuItem;
  priorityImage?: boolean;
}

export function MenuCard({
  item,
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

  return (
    <article className="group flex h-full flex-col text-[var(--text-primary)]">
      <Link
        to={`/menu/${item.slug}`}
        data-cursor="Lihat"
        className="relative block cursor-pointer overflow-hidden rounded-[var(--radius-card)] bg-[var(--bg-raised)]"
      >
        <SafeImage
          src={item.image}
          alt={item.name}
          fallbackLabel={item.name}
          accentColor={item.accentColor}
          width={480}
          height={600}
          priority={priorityImage}
          className="aspect-[4/5] w-full object-cover object-center transition-transform duration-[360ms] ease-[var(--ease-kopilur)] group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[19px] leading-snug font-normal tracking-[-0.01em] text-[var(--text-primary)]">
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

        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
          {item.shortDesc}
        </p>

        {item.isSignature && (
          <p className="mt-1.5 text-[12px] font-medium text-[var(--accent-ink)]">
            Signature
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <Link
            to={`/menu/${item.slug}`}
            className="kopilur-link py-3 text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-[160ms] hover:text-[var(--text-primary)] sm:py-2"
          >
            Pilih racikan
          </Link>
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Tambah ${item.name} ke keranjang`}
            className="kopilur-btn inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-4 text-[13px] font-medium text-[#fdfbf7] sm:min-h-[38px]"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Masuk</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tambah</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}