import type { RefObject } from "react";
import { Link } from "react-router-dom";
import { SIGNATURE_VARIANTS } from "../../data/signatureModels";
import { formatRupiah } from "../../lib/format";

export function resolveVariantIndexFromProgress(
  progress: number,
  total: number
): number {
  if (total <= 0) return 0;
  const clamped = Math.min(1, Math.max(0, progress));
  return Math.min(total - 1, Math.floor(clamped * total));
}

export interface SignatureShowcaseProps {
  sectionRef?: RefObject<HTMLElement | null>;
  activeIndex: number;
  onSelectVariant: (index: number) => void;
}

export function SignatureShowcase({
  sectionRef,
  activeIndex,
  onSelectVariant,
}: SignatureShowcaseProps) {
  const safeIndex = Math.min(
    Math.max(activeIndex, 0),
    SIGNATURE_VARIANTS.length - 1
  );
  const variant = SIGNATURE_VARIANTS[safeIndex];
  const shortNote = variant.shortNote.replace(/\.$/, "");

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      aria-label="Menu signature KOPILUR"
      className="relative bg-[var(--color-dark-page)] text-[var(--color-dark-text)] md:min-h-[480vh]"
    >
      <div className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip px-4 py-12 sm:px-6 md:sticky md:top-0 md:h-[100svh] md:min-h-0 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4"
        >
          <p className="font-display select-none text-center text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.9] font-normal tracking-[-0.03em] text-[rgba(239,233,222,0.16)]">
            {variant.name}
          </p>
        </div>

        <div className="relative z-30 mx-auto w-full max-w-[1440px]">
          <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-dark-text-secondary)]">
            Menu signature
          </p>
        </div>

        <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div
            role="group"
            aria-label="Pilih varian signature"
            className="flex items-center gap-2 overflow-x-auto pb-1 md:flex-col md:items-start md:gap-1.5 md:overflow-visible md:pb-0"
          >
            {SIGNATURE_VARIANTS.map((item) => {
              const isActive = item.index === safeIndex;
              return (
                <button
                  key={item.slug}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectVariant(item.index)}
                  className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2.5 rounded-[var(--radius-control)] border px-3 text-[13px] font-medium whitespace-nowrap transition-colors duration-[160ms] ease-[var(--ease-kopilur)] md:min-h-[36px] ${
                    isActive
                      ? "border-[rgba(239,233,222,0.16)] bg-[var(--color-dark-raised)] text-[var(--color-dark-text)]"
                      : "border-transparent bg-transparent text-[var(--color-dark-text-secondary)] hover:bg-[rgba(38,36,33,0.6)] hover:text-[var(--color-dark-text)]"
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: isActive
                        ? item.accentIndicator
                        : "rgba(239, 233, 222, 0.24)",
                    }}
                    aria-hidden="true"
                  />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          <div className="w-full max-w-[320px] space-y-2.5">
            <p className="tabular-nums text-[13px] text-[var(--color-dark-text-muted)]">
              {safeIndex + 1} / {SIGNATURE_VARIANTS.length}
            </p>
            <h2 className="font-display text-[28px] leading-[1.15] font-normal tracking-[-0.02em] text-[var(--color-dark-text)]">
              {variant.name}
            </h2>
            <p className="text-[14px] leading-relaxed text-[var(--color-dark-text-secondary)]">
              {shortNote}
            </p>
            <p className="tabular-nums pt-1 text-[20px] font-medium text-[var(--color-dark-text)]">
              {formatRupiah(variant.price)}
            </p>
            <div className="pt-1">
              <Link
                to={`/menu/${variant.slug}`}
                className="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-5 text-[14px] font-medium text-[#fdfbf7] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-terracotta-hover)] active:bg-[var(--color-terracotta-active)]"
              >
                Racik & pesan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
