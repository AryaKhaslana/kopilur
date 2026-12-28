import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import rawMenu from "../../data/menu.json";
import type { MenuItem } from "../../types/menu";
import { MenuCard } from "../menu/MenuCard";

const allMenuItems = rawMenu as MenuItem[];
const defaultSignatureItems = allMenuItems
  .filter((item) => item.isSignature)
  .slice(0, 4);

export interface MenuTeaserSectionProps {
  items?: MenuItem[];
}

export function MenuTeaserSection({
  items = defaultSignatureItems,
}: MenuTeaserSectionProps) {
  const [leadItem, ...restItems] = items;

  return (
    <section
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6"
      aria-labelledby="menu-teaser-heading"
    >
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="menu-teaser-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Racikan Signature KOPILUR
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Empat menu andalan yang bisa langsung dipesan atau disesuaikan takarannya.
          </p>
        </div>

        <Link
          to="/menu"
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors duration-[160ms] hover:underline"
        >
          <span>Lihat semua {allMenuItems.length} menu</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {!leadItem ? (
        <div
          role="status"
          className="rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-6 py-10 text-center text-sm text-[var(--text-secondary)]"
        >
          Belum ada menu signature yang tersedia saat ini.
        </div>
      ) : (
        <>
          <MenuCard item={leadItem} variant="featured" />

          {restItems.length > 0 && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {restItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}