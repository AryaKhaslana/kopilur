import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { JOURNAL_ENTRIES, getJournalBySlug } from "../data/journal";
import { MENU_ITEMS } from "../lib/cart";
import { formatRupiah } from "../lib/format";
import { SafeImage } from "../components/ui/SafeImage";

export function JournalDetail() {
  const { slug } = useParams<{ slug: string }>();
  const entry = slug ? getJournalBySlug(slug) : undefined;

  useEffect(() => {
    document.title = entry
      ? `${entry.title} - KOPILUR`
      : "Tulisan tidak ditemukan - KOPILUR";
  }, [entry]);

  if (!entry) {
    return (
      <main className="min-h-[100svh] bg-[var(--color-light-page)] pt-24 pb-20 text-[var(--color-light-text)]">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h1 className="font-display text-3xl font-normal">
            Tulisan tidak ditemukan
          </h1>
          <p className="mt-3 text-[15px] text-[var(--color-light-text-secondary)]">
            Tautan catatan yang kamu buka sudah tidak tersedia.
          </p>
          <Link
            to="/kabar"
            className="mt-6 inline-flex h-11 items-center rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-5 text-[14px] font-medium text-[#fdfbf7] hover:bg-[var(--color-terracotta-hover)]"
          >
            Kembali ke kabar
          </Link>
        </div>
      </main>
    );
  }

  const relatedMenu = entry.relatedMenuSlug
    ? MENU_ITEMS.find((item) => item.slug === entry.relatedMenuSlug)
    : undefined;
  const moreEntries = JOURNAL_ENTRIES.filter((item) => item.slug !== entry.slug).slice(
    0,
    3
  );

  return (
    <main className="min-h-[100svh] bg-[var(--color-light-page)] pt-12 pb-20 text-[var(--color-light-text)] sm:pt-16 md:pb-28">
      <article className="mx-auto max-w-[780px] px-4 sm:px-6">
        <Link
          to="/kabar"
          className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[var(--color-light-text-secondary)] transition-colors duration-[160ms] hover:text-[var(--color-light-text)]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>Kembali ke kabar</span>
        </Link>

        <header className="mt-6 space-y-4">
          <p className="text-[13px] font-medium text-[var(--color-terracotta)]">
            {entry.category} · {entry.readTime} · {entry.dateLabel}
          </p>
          <h1 className="font-display text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-light-text)]">
            {entry.title}
          </h1>
          <p className="text-[16px] leading-relaxed text-[var(--color-light-text-secondary)] sm:text-[17px]">
            {entry.excerpt}
          </p>
        </header>

        <div className="mt-8 overflow-hidden rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-raised)] aspect-[16/10]">
          <SafeImage
            src={entry.coverImage}
            alt={entry.coverAlt}
            fallbackLabel={entry.title}
            accentColor="#dfd5c7"
            width={960}
            height={600}
            priority
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="mt-10 space-y-6 text-[16px] leading-[1.8] text-[var(--color-light-text-secondary)]">
          {entry.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {relatedMenu && (
          <div className="mt-12 flex flex-col gap-4 rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="h-20 w-16 shrink-0 overflow-hidden rounded-[8px] bg-[var(--color-light-raised)]">
                <SafeImage
                  src={relatedMenu.image}
                  alt={relatedMenu.name}
                  fallbackLabel={relatedMenu.name}
                  accentColor={relatedMenu.accentColor}
                  width={128}
                  height={160}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-[12px] text-[var(--color-light-text-muted)]">
                  Dibahas dalam catatan ini
                </p>
                <p className="font-display text-[20px] font-normal text-[var(--color-light-text)]">
                  {relatedMenu.name}
                </p>
                <p className="tabular-nums text-[14px] text-[var(--color-light-text-secondary)]">
                  {formatRupiah(relatedMenu.basePrice)}
                </p>
              </div>
            </div>
            <Link
              to={`/menu/${relatedMenu.slug}`}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-5 text-[14px] font-medium text-[#fdfbf7] transition-colors duration-[160ms] hover:bg-[var(--color-terracotta-hover)]"
            >
              Atur racikan
            </Link>
          </div>
        )}
      </article>

      {moreEntries.length > 0 && (
        <section className="mx-auto mt-20 max-w-[1440px] border-t border-[rgba(31,27,22,0.08)] px-4 pt-14 sm:px-6 lg:px-8">
          <h2 className="font-display text-[28px] font-normal text-[var(--color-light-text)]">
            Catatan lainnya
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {moreEntries.map((item) => (
              <Link
                key={item.slug}
                to={`/kabar/${item.slug}`}
                className="group rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-4 transition-colors duration-[180ms] hover:border-[rgba(31,27,22,0.2)]"
              >
                <p className="text-[12px] font-medium text-[var(--color-terracotta)]">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="font-display mt-2 text-[20px] leading-snug font-normal text-[var(--color-light-text)] group-hover:text-[var(--color-terracotta)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] text-[var(--color-light-text-muted)]">
                  {item.dateLabel}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
