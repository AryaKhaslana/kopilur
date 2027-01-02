import type { MouseEvent, RefObject } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SIGNATURE_VARIANTS } from "../../data/signatureModels";
import { useSharedTransition } from "../../context/SharedTransitionContext";
import { formatRupiah } from "../../lib/format";
import { SafeImage } from "../ui/SafeImage";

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
  const { startTransition } = useSharedTransition();
  const safeIndex = Math.min(
    Math.max(activeIndex, 0),
    SIGNATURE_VARIANTS.length - 1
  );
  const variant = SIGNATURE_VARIANTS[safeIndex];

  const handleStep = (delta: number) => {
    const next =
      (safeIndex + delta + SIGNATURE_VARIANTS.length) %
      SIGNATURE_VARIANTS.length;
    onSelectVariant(next);
  };

  const handleRacikClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();

    const isDesktop = window.innerWidth >= 768;
    const cardMedia = !isDesktop
      ? document.querySelector<HTMLElement>(
          `[data-signature-card-media="${variant.slug}"]`
        )
      : null;
    const rect = cardMedia?.getBoundingClientRect();

    let fromRect: { left: number; top: number; width: number; height: number };
    let fromRadius = 16;

    if (rect && rect.width > 0 && rect.height > 0) {
      fromRect = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
      fromRadius = 8;
    } else {
      const width = isDesktop
        ? Math.min(window.innerWidth * 0.28, 300)
        : Math.min(window.innerWidth * 0.45, 220);
      const height = width * 1.25;
      fromRect = {
        left: (window.innerWidth - width) / 2,
        top: (window.innerHeight - height) / 2,
        width,
        height,
      };
      fromRadius = isDesktop ? 16 : 8;
    }

    startTransition(
      {
        slug: variant.slug,
        imageSrc: variant.fallbackImage,
        alt: variant.name,
        accentColor: variant.accentIndicator,
        fromRect,
        fromRadius,
      },
      `/menu/${variant.slug}`
    );
  };

  return (
    <section
      id="beranda-signature"
      ref={sectionRef}
      data-theme="dark"
      data-cursor="Putar"
      aria-label="Menu signature KOPILUR"
      style={{ backgroundColor: variant.stageBg }}
      className="relative text-[var(--color-dark-text)] transition-colors duration-[520ms] ease-[var(--ease-kopilur)] md:min-h-[520vh]"
    >
      <div className="relative flex flex-col justify-between gap-6 overflow-x-clip px-4 py-14 sm:px-6 md:sticky md:top-0 md:h-[100svh] md:gap-0 md:pt-14 md:pb-8 lg:px-8">
        {/* Latar lengkung editorial tenang yang berganti tone sangrai sesuai varian cup 3D */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          <div
            style={{ backgroundColor: variant.archBg }}
            className="absolute top-[22%] left-1/2 h-[78vh] w-[min(120vw,1080px)] -translate-x-1/2 rounded-t-[999px] border-t border-[rgba(239,233,222,0.1)] transition-colors duration-[520ms] ease-[var(--ease-kopilur)]"
          />
          <div className="absolute inset-x-0 top-[14%] flex flex-col items-center gap-2 overflow-hidden px-4 py-1">
            <p
              key={variant.slug}
              className="kopilur-watermark-enter font-display select-none text-center text-[clamp(3rem,10vw,8.5rem)] leading-[0.9] font-normal tracking-[-0.03em] text-[rgba(239,233,222,0.13)]"
            >
              {variant.name}
            </p>
          </div>
        </div>

        <div className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4">
          <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-dark-text-secondary)]">
            Menu signature
          </p>
          <p className="tabular-nums text-[13px] text-[var(--color-dark-text-muted)]">
            {safeIndex + 1} / {SIGNATURE_VARIANTS.length}
          </p>
        </div>

        {/* Barisan produk berdampingan versi 2D untuk mobile (<768px) */}
        <div className="relative z-30 flex gap-3 overflow-x-auto pb-2 md:hidden">
          {SIGNATURE_VARIANTS.map((item) => {
            const isActive = item.index === safeIndex;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => onSelectVariant(item.index)}
                className={`flex w-[148px] shrink-0 cursor-pointer flex-col items-center rounded-[12px] border p-2.5 text-center transition-colors duration-[160ms] ease-[var(--ease-kopilur)] ${
                  isActive
                    ? "border-[rgba(239,233,222,0.24)] bg-[var(--color-dark-raised)]"
                    : "border-[rgba(239,233,222,0.08)] bg-[var(--color-dark-card)]"
                }`}
              >
                <div
                  data-signature-card-media={item.slug}
                  className="w-full overflow-hidden rounded-[8px] aspect-[4/5] bg-[var(--color-light-raised)]"
                >
                  <SafeImage
                    src={item.fallbackImage}
                    alt={item.name}
                    fallbackLabel={item.name}
                    accentColor={item.accentIndicator}
                    width={160}
                    height={200}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="mt-2 text-[13px] font-medium text-[var(--color-dark-text)]">
                  {item.name}
                </span>
                <span className="tabular-nums mt-0.5 text-[12px] text-[var(--color-dark-text-secondary)]">
                  {formatRupiah(item.price)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-5">
          <div className="flex w-full max-w-[680px] flex-col items-center gap-3 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
            <div className="space-y-1">
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.1] font-normal tracking-[-0.02em] text-[var(--color-dark-text)]">
                {variant.name}
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <p className="tabular-nums text-[20px] font-medium text-[var(--color-dark-text)]">
                {formatRupiah(variant.price)}
              </p>
              <Link
                to={`/menu/${variant.slug}`}
                onClick={handleRacikClick}
                className="kopilur-btn group inline-flex h-11 items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-5 text-[14px] font-medium text-[#fdfbf7]"
              >
                <span>Racik & pesan</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-[180ms] ease-[var(--ease-kopilur)] group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="flex w-full items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Varian sebelumnya"
              className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-[rgba(239,233,222,0.12)] text-[var(--color-dark-text-secondary)] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-dark-raised)] hover:text-[var(--color-dark-text)] md:inline-flex"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <div
              role="group"
              aria-label="Pilih varian signature"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0"
            >
              {SIGNATURE_VARIANTS.map((item) => {
                const isActive = item.index === safeIndex;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectVariant(item.index)}
                    className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] border px-3 text-[13px] font-medium whitespace-nowrap transition-colors duration-[160ms] ease-[var(--ease-kopilur)] md:min-h-[36px] ${
                      isActive
                        ? "border-[rgba(239,233,222,0.2)] bg-[var(--color-dark-raised)] text-[var(--color-dark-text)]"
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

            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Varian berikutnya"
              className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-[rgba(239,233,222,0.12)] text-[var(--color-dark-text-secondary)] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-dark-raised)] hover:text-[var(--color-dark-text)] md:inline-flex"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
