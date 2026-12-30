import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Plus } from "lucide-react";
import gsap from "gsap";
import { MENU_ITEMS } from "../../lib/cart";
import { useCart } from "../../context/CartContext";
import { formatRupiah } from "../../lib/format";
import { SafeImage } from "../ui/SafeImage";

type TasteKey = "creamy" | "strong" | "fresh" | "non-coffee";
type MomentKey = "pagi" | "sore" | "malam";

const TASTE_OPTIONS: readonly { id: TasteKey; label: string }[] = [
  { id: "creamy", label: "Creamy manis" },
  { id: "strong", label: "Kopi kuat" },
  { id: "fresh", label: "Segar & ringan" },
  { id: "non-coffee", label: "Non-kopi" },
] as const;

const MOMENT_OPTIONS: readonly { id: MomentKey; label: string }[] = [
  { id: "pagi", label: "Pagi cepat" },
  { id: "sore", label: "Sore santai" },
  { id: "malam", label: "Nugas malam" },
] as const;

const MATCH_MAP: Record<
  `${TasteKey}:${MomentKey}`,
  { drink: string; snack: string; reason: string }
> = {
  "creamy:pagi": {
    drink: "kopi-susu-sedulur",
    snack: "roti-bakar-aren",
    reason: "Gula aren lembut bikin start pagi lebih nyaman tanpa pahit berlebihan.",
  },
  "creamy:sore": {
    drink: "karamel",
    snack: "pisang-goreng-gula",
    reason: "Manis karamel hangat pas jadi teman obrolan santai di bangku teras.",
  },
  "creamy:malam": {
    drink: "caffe-latte",
    snack: "kue-lapis-kopi",
    reason: "Susu lembut dan espresso ringan cocok menemani layar sampai larut.",
  },
  "strong:pagi": {
    drink: "espresso-panas",
    snack: "roti-bakar-aren",
    reason: "Cepat, padat, dan tegas buat membangunkan fokus sebelum berangkat.",
  },
  "strong:sore": {
    drink: "kopi-tubruk",
    snack: "pisang-goreng-gula",
    reason: "Aroma kopi lokal klasik yang mantap dipadukan manisnya pisang hangat.",
  },
  "strong:malam": {
    drink: "americano",
    snack: "kue-lapis-kopi",
    reason: "Bersih tanpa susu tambahan supaya kepala tetap jernih saat kejar tugas.",
  },
  "fresh:pagi": {
    drink: "americano",
    snack: "roti-bakar-aren",
    reason: "Dingin dan ringan, gampang dibawa jalan tanpa terasa berat di perut.",
  },
  "fresh:sore": {
    drink: "black-mont",
    snack: "pisang-goreng-gula",
    reason: "Karakter segar dengan sentuhan kopi yang pas dinikmati saat udara teduh.",
  },
  "fresh:malam": {
    drink: "cappuccino",
    snack: "kue-lapis-kopi",
    reason: "Busa susu halus dengan porsi espresso seimbang untuk sesi santai malam.",
  },
  "non-coffee:pagi": {
    drink: "cokelat-hangat",
    snack: "roti-bakar-aren",
    reason: "Hangat dan menenangkan untuk kamu yang mulai hari tanpa kafein.",
  },
  "non-coffee:sore": {
    drink: "matcha",
    snack: "pisang-goreng-gula",
    reason: "Matcha lembut segar jadi favorit nongkrong sore saat lagi rehat dari kopi.",
  },
  "non-coffee:malam": {
    drink: "taro",
    snack: "kue-lapis-kopi",
    reason: "Rasa manis ringan tanpa kopi supaya tetap enak diminum sampai malam.",
  },
};

export function FlavorPickerSection() {
  const [taste, setTaste] = useState<TasteKey>("creamy");
  const [moment, setMoment] = useState<MomentKey>("sore");
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const resultRef = useRef<HTMLDivElement | null>(null);

  const match = useMemo(() => {
    const spec = MATCH_MAP[`${taste}:${moment}`];
    const drink =
      MENU_ITEMS.find((item) => item.slug === spec.drink) ?? MENU_ITEMS[0];
    const snack =
      MENU_ITEMS.find((item) => item.slug === spec.snack) ??
      MENU_ITEMS.find((item) => item.category === "Camilan") ??
      null;
    return { drink, snack, reason: spec.reason };
  }, [taste, moment]);

  useEffect(() => {
    setAdded(false);
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    if (!resultRef.current) return;
    gsap.fromTo(
      resultRef.current,
      { y: 10, opacity: 0.4 },
      { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", clearProps: "transform" }
    );
  }, [taste, moment]);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1500);
    return () => window.clearTimeout(timer);
  }, [added]);

  return (
    <section
      aria-labelledby="flavor-picker-heading"
      className="bg-[var(--color-light-page)] text-[var(--color-light-text)]"
    >
      <div className="mx-auto max-w-[1440px] border-t border-[rgba(31,27,22,0.08)] px-4 py-20 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="text-[13px] font-medium text-[var(--color-light-text-muted)]">
                Bingung pilih?
              </p>
              <h2
                id="flavor-picker-heading"
                className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-light-text)]"
              >
                Cari racikan buat hari ini
              </h2>
            </div>

            <fieldset className="space-y-2.5">
              <legend className="text-[13px] font-medium text-[var(--color-light-text-secondary)]">
                Lagi pengen rasa seperti apa
              </legend>
              <div className="flex flex-wrap gap-2">
                {TASTE_OPTIONS.map((opt) => {
                  const active = taste === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTaste(opt.id)}
                      className={`min-h-[42px] cursor-pointer rounded-[var(--radius-control)] border px-4 text-[13px] font-medium transition-colors duration-[160ms] ${
                        active
                          ? "border-[var(--color-terracotta)] bg-[var(--color-terracotta)] text-[#fdfbf7]"
                          : "border-[rgba(31,27,22,0.14)] bg-[var(--color-light-card)] text-[var(--color-light-text)] hover:bg-[var(--color-light-raised)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="space-y-2.5">
              <legend className="text-[13px] font-medium text-[var(--color-light-text-secondary)]">
                Momen minum
              </legend>
              <div className="flex flex-wrap gap-2">
                {MOMENT_OPTIONS.map((opt) => {
                  const active = moment === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMoment(opt.id)}
                      className={`min-h-[42px] cursor-pointer rounded-[var(--radius-control)] border px-4 text-[13px] font-medium transition-colors duration-[160ms] ${
                        active
                          ? "border-[var(--color-light-text)] bg-[var(--color-light-text)] text-[#fdfbf7]"
                          : "border-[rgba(31,27,22,0.14)] bg-[var(--color-light-card)] text-[var(--color-light-text)] hover:bg-[var(--color-light-raised)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div
            ref={resultRef}
            className="rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-5 sm:p-7 lg:col-span-6"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <Link
                to={`/menu/${match.drink.slug}`}
                className="aspect-[4/5] w-full shrink-0 overflow-hidden rounded-[12px] bg-[var(--color-light-raised)] sm:w-44"
              >
                <SafeImage
                  src={match.drink.image}
                  alt={match.drink.name}
                  fallbackLabel={match.drink.name}
                  accentColor={match.drink.accentColor}
                  width={240}
                  height={300}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-4">
                <div>
                  <p className="text-[12px] font-medium text-[var(--color-terracotta)]">
                    Rekomendasi buat kamu
                  </p>
                  <h3 className="font-display mt-1 text-[clamp(1.6rem,2.6vw,2.15rem)] leading-[1.1] font-normal text-[var(--color-light-text)]">
                    {match.drink.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-light-text-secondary)]">
                    {match.reason}
                  </p>
                  {match.snack && (
                    <p className="mt-3 text-[13px] text-[var(--color-light-text-muted)]">
                      Pas bareng{" "}
                      <Link
                        to={`/menu/${match.snack.slug}`}
                        className="font-medium text-[var(--color-light-text)] underline underline-offset-4 hover:text-[var(--color-terracotta)]"
                      >
                        {match.snack.name}
                      </Link>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(31,27,22,0.08)] pt-4">
                  <span className="tabular-nums text-[18px] font-medium text-[var(--color-light-text)]">
                    {formatRupiah(match.drink.basePrice)}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/menu/${match.drink.slug}`}
                      className="inline-flex h-10 items-center rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-page)] px-4 text-[13px] font-medium text-[var(--color-light-text)] hover:bg-[var(--color-light-raised)]"
                    >
                      Atur racikan
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        addItem(match.drink);
                        setAdded(true);
                      }}
                      className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-4 text-[13px] font-medium text-[#fdfbf7] transition-colors duration-[160ms] hover:bg-[var(--color-terracotta-hover)]"
                    >
                      {added ? (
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
