import { useEffect, useRef, type RefObject } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  "Setiap cangkir di KOPILUR diracik saat dipesan agar keseimbangan kopi, susu, dan gula aren tetap terjaga.".split(
    " "
  );

const CUP_ANATOMY_LEFT = [
  {
    title: "Bubuk kakao",
    desc: "Taburan halus di puncak foam untuk aroma hangat di tegukan awal.",
  },
  {
    title: "Susu segar dingin",
    desc: "Dituang perlahan agar tekstur lembut dan tetap ringan di tenggorokan.",
  },
  {
    title: "Gula aren asli",
    desc: "Lapisan manis alami di dasar gelas tanpa terasa lengket berlebihan.",
  },
] as const;

const CUP_ANATOMY_RIGHT = [
  {
    title: "Foam krim tipis",
    desc: "Mengunci aroma espresso di atas gelas sebelum tercampur saat diaduk.",
  },
  {
    title: "Es batu bening",
    desc: "Menjaga suhu dingin lebih lama tanpa cepat mengencerkan rasa kopi.",
  },
  {
    title: "Espresso harian",
    desc: "Ekstraksi segar saat dipesan dengan bodi seimbang dan rasa bersih.",
  },
] as const;

export interface CraftStorySectionProps {
  sectionRef?: RefObject<HTMLElement | null>;
}

export function CraftStorySection({ sectionRef }: CraftStorySectionProps) {
  const internalRef = useRef<HTMLElement | null>(null);
  const targetRef = sectionRef ?? internalRef;

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    const section = targetRef.current;
    if (!section) return;

    const words = section.querySelectorAll<HTMLElement>("[data-craft-word]");
    const beats = section.querySelectorAll<HTMLElement>("[data-craft-beat]");
    const spine = section.querySelector<HTMLElement>("[data-craft-spine]");

    const kinetic = section.querySelector<HTMLElement>("[data-kinetic-strip]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((word) => {
        word.style.opacity = "1";
      });
      beats.forEach((beat) => {
        beat.querySelectorAll<HTMLElement>("[data-beat-reveal]").forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
        beat.querySelectorAll<HTMLElement>("[data-beat-line]").forEach((el) => {
          el.style.transform = "scaleX(1)";
        });
      });
      if (spine) spine.style.transform = "scaleY(1)";
      return;
    }

    const ctx = gsap.context(() => {
      if (kinetic) {
        gsap.fromTo(
          kinetic,
          { xPercent: 4, color: "rgba(239, 233, 222, 0.24)" },
          {
            xPercent: -18,
            color: "#e06d60",
            ease: "none",
            scrollTrigger: {
              trigger: kinetic,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }
      if (spine) {
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 40%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

      const beat0 = section.querySelector<HTMLElement>("[data-craft-beat='0']");
      if (beat0 && words.length > 0) {
        const beat0CopyTl = gsap.timeline({
          scrollTrigger: {
            trigger: beat0,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
          },
        });

        beat0CopyTl.fromTo(
          words,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.015,
            ease: "none",
            duration: 0.24,
          },
          0
        );

        const anatomyItems = section.querySelectorAll<HTMLElement>("[data-anatomy-item]");
        const anatomyLines = section.querySelectorAll<HTMLElement>("[data-anatomy-line]");

        if (anatomyLines.length > 0) {
          beat0CopyTl.fromTo(
            anatomyLines,
            { scaleX: 0 },
            {
              scaleX: 1,
              stagger: 0.025,
              ease: "none",
              duration: 0.14,
            },
            0.22
          );
        }
        if (anatomyItems.length > 0) {
          beat0CopyTl
            .fromTo(
              anatomyItems,
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                stagger: 0.03,
                ease: "power2.out",
                duration: 0.18,
              },
              0.24
            )
            .to(
              anatomyItems,
              {
                y: -10,
                opacity: 0,
                stagger: 0.015,
                ease: "power2.in",
                duration: 0.14,
              },
              0.78
            );
        }
      }

      beats.forEach((beat, idx) => {
        const ghost = beat.querySelector<HTMLElement>("[data-beat-ghost]");
        if (ghost) {
          gsap.fromTo(
            ghost,
            { y: 48 },
            {
              y: -48,
              ease: "none",
              scrollTrigger: {
                trigger: beat,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.65,
              },
            }
          );
        }

        if (idx === 0) return;

        const beatTl = gsap.timeline({
          scrollTrigger: {
            trigger: beat,
            start: "top 72%",
            end: "top 26%",
            scrub: 0.45,
          },
        });

        const line = beat.querySelector<HTMLElement>("[data-beat-line]");
        if (line) {
          beatTl.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 0.6 }, 0);
        }

        const reveals = beat.querySelectorAll<HTMLElement>("[data-beat-reveal]");
        if (reveals.length > 0) {
          beatTl.fromTo(
            reveals,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.14,
              ease: "power2.out",
              duration: 0.7,
            },
            0.08
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [targetRef]);

  return (
    <section
      id="beranda-alur"
      ref={targetRef}
      data-theme="dark"
      aria-label="Cerita racikan dan alur pemesanan KOPILUR"
      className="relative overflow-x-clip bg-[var(--color-dark-deepest)] text-[var(--color-dark-text)]"
    >
      {/* Spine progres vertikal tipis di sisi kanan (tersembunyi di xl agar tak bertabrakan dengan ChapterNav) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 right-6 z-30 hidden w-px bg-[rgba(239,233,222,0.08)] lg:block xl:hidden"
      >
        <div
          data-craft-spine
          className="h-full w-full origin-top bg-[var(--color-terracotta-ink-dark)]"
          style={{ transform: "scaleY(0)" }}
        />
      </div>

      {/* Beat 0: Sticky/pinned agar pengguna berhenti melihat cup meledak kiri/kanan + baca 6 komponen, lalu menyatu */}
      <div
        data-craft-beat="0"
        className="relative md:min-h-[260vh]"
      >
        <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-start px-4 pt-20 pb-16 sm:px-6 md:sticky md:top-0 md:h-[100svh] md:pb-12 lg:px-8">
        <span
          aria-hidden="true"
          data-beat-ghost
          className="font-display pointer-events-none absolute top-[62%] left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(8rem,18vw,16rem)] leading-none font-normal tracking-[-0.04em] text-[rgba(239,233,222,0.03)] md:block"
        >
          Seduh
        </span>

        <div className="relative z-30 mx-auto max-w-[58ch] text-center">
          <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-terracotta-ink-dark)]">
            Karakter seduhan
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.35rem,2.1vw,1.9rem)] leading-[1.3] font-normal tracking-[-0.02em]">
            {STATEMENT_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                data-craft-word
                className="inline-block pr-[0.24em] text-[var(--color-dark-text)]"
                style={{ opacity: 0.2 }}
              >
                {word}
              </span>
            ))}
          </h2>
        </div>

        {/* Desktop: 3 callout kiri + ruang cup 3D tengah + 3 callout kanan */}
        <div className="relative z-30 mt-16 hidden flex-1 items-center md:grid md:grid-cols-12 md:gap-4">
          <ul className="flex flex-col justify-between gap-9 md:col-span-4">
            {CUP_ANATOMY_LEFT.map((item) => (
              <li
                key={item.title}
                data-anatomy-item
                className="flex items-center justify-end gap-4 text-right"
              >
                <div className="max-w-[26ch]">
                  <p className="font-display text-[19px] leading-snug font-normal text-[var(--color-dark-text)]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-dark-text-secondary)]">
                    {item.desc}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="flex shrink-0 items-center"
                >
                  <span
                    data-anatomy-line
                    className="block h-px w-10 origin-right bg-[rgba(239,233,222,0.22)] lg:w-14"
                  />
                  <span className="block h-1.5 w-1.5 rounded-full bg-[var(--color-terracotta-ink-dark)]" />
                </span>
              </li>
            ))}
          </ul>

          <div className="md:col-span-4" aria-hidden="true" />

          <ul className="flex flex-col justify-between gap-9 md:col-span-4">
            {CUP_ANATOMY_RIGHT.map((item) => (
              <li
                key={item.title}
                data-anatomy-item
                className="flex items-center justify-start gap-4 text-left"
              >
                <span
                  aria-hidden="true"
                  className="flex shrink-0 items-center"
                >
                  <span className="block h-1.5 w-1.5 rounded-full bg-[var(--color-terracotta-ink-dark)]" />
                  <span
                    data-anatomy-line
                    className="block h-px w-10 origin-left bg-[rgba(239,233,222,0.22)] lg:w-14"
                  />
                </span>
                <div className="max-w-[26ch]">
                  <p className="font-display text-[19px] leading-snug font-normal text-[var(--color-dark-text)]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-dark-text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile: grid 2 kolom bersih tanpa garis penunjuk */}
        <ul className="relative z-30 mt-10 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[rgba(239,233,222,0.1)] pt-8 md:hidden">
          {[...CUP_ANATOMY_LEFT, ...CUP_ANATOMY_RIGHT].map((item) => (
            <li key={item.title} className="space-y-1">
              <p className="font-display text-[16px] leading-snug font-normal text-[var(--color-dark-text)]">
                {item.title}
              </p>
              <p className="text-[12px] leading-relaxed text-[var(--color-dark-text-secondary)]">
                {item.desc}
              </p>
            </li>
          ))}
        </ul>
        </div>
      </div>

      {/* Beat 1: Langkah 01 (teks KIRI, angka ghost + gelas KANAN) */}
      <div
        data-craft-beat="1"
        className="relative mx-auto flex min-h-[102svh] max-w-[1440px] items-center border-t border-[rgba(239,233,222,0.06)] px-4 py-24 sm:px-6 lg:px-8"
      >
        <span
          aria-hidden="true"
          data-beat-ghost
          className="font-display pointer-events-none absolute top-1/2 right-[10%] z-10 hidden -translate-y-1/2 select-none text-[clamp(7rem,16vw,14rem)] leading-none font-normal tracking-[-0.04em] text-[rgba(239,233,222,0.045)] md:block"
        >
          Pilih
        </span>

        <div className="grid w-full items-center gap-10 md:grid-cols-12">
          <div className="relative z-30 space-y-5 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="text-[13px] font-medium text-[var(--color-terracotta-ink-dark)]">
                Pertama
              </span>
              <span
                aria-hidden="true"
                data-beat-line
                className="h-px flex-1 origin-left bg-[var(--color-terracotta-ink-dark)]"
                style={{ transform: "scaleX(0)" }}
              />
              <span className="tabular-nums text-[12px] text-[var(--color-dark-text-muted)]">
                Alur pemesanan
              </span>
            </div>
            <h3
              data-beat-reveal
              className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-dark-text)]"
            >
              Pilih minuman dan camilan
            </h3>
            <p
              data-beat-reveal
              className="max-w-[42ch] text-[15px] leading-relaxed text-[var(--color-dark-text-secondary)] sm:text-[16px]"
            >
              Mulai dari kopi susu harian, espresso, pilihan non-kopi seperti matcha dan
              taro, sampai camilan hangat buat menemani obrolan sore.
            </p>
            <p
              data-beat-reveal
              className="border-t border-[rgba(239,233,222,0.08)] pt-4 text-[13px] text-[var(--color-dark-text-muted)]"
            >
              Kopi susu · Espresso · Non-kopi · Camilan
            </p>
          </div>
          <div className="hidden md:col-span-7 md:block" aria-hidden="true" />
        </div>
      </div>

      {/* Beat 2: Langkah 02 (gelas + angka ghost menyeberang KIRI, teks KANAN) */}
      <div
        data-craft-beat="2"
        className="relative mx-auto flex min-h-[104svh] max-w-[1440px] items-center border-t border-[rgba(239,233,222,0.06)] px-4 py-24 sm:px-6 lg:px-8"
      >
        <span
          aria-hidden="true"
          data-beat-ghost
          className="font-display pointer-events-none absolute top-1/2 left-[8%] z-10 hidden -translate-y-1/2 select-none text-[clamp(7rem,16vw,14rem)] leading-none font-normal tracking-[-0.04em] text-[rgba(239,233,222,0.045)] md:block"
        >
          Atur
        </span>

        <div className="grid w-full items-center gap-10 md:grid-cols-12">
          <div className="hidden md:col-span-7 md:block" aria-hidden="true" />
          <div className="relative z-30 space-y-5 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="text-[13px] font-medium text-[var(--color-terracotta-ink-dark)]">
                Kedua
              </span>
              <span
                aria-hidden="true"
                data-beat-line
                className="h-px flex-1 origin-left bg-[var(--color-terracotta-ink-dark)]"
                style={{ transform: "scaleX(0)" }}
              />
              <span className="tabular-nums text-[12px] text-[var(--color-dark-text-muted)]">
                Alur pemesanan
              </span>
            </div>
            <h3
              data-beat-reveal
              className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-dark-text)]"
            >
              Atur ukuran, es, dan gula
            </h3>
            <p
              data-beat-reveal
              className="max-w-[42ch] text-[15px] leading-relaxed text-[var(--color-dark-text-secondary)] sm:text-[16px]"
            >
              Sesuaikan ukuran Regular atau Large, penyajian Dingin atau Panas, takaran
              es, dan tingkat manis sesuai seleramu langsung dari detail menu.
            </p>
            <p
              data-beat-reveal
              className="border-t border-[rgba(239,233,222,0.08)] pt-4 text-[13px] text-[var(--color-dark-text-muted)]"
            >
              Regular · Large · Es · Tingkat manis
            </p>
          </div>
        </div>
      </div>

      {/* Beat 3: Langkah 03 (gelas di TENGAH-ATAS, angka ghost di tengah, teks & CTA di TENGAH-BAWAH) */}
      <div
        data-craft-beat="3"
        className="relative mx-auto flex min-h-[112svh] max-w-[1440px] flex-col items-center justify-end border-t border-[rgba(239,233,222,0.06)] px-4 pt-24 pb-20 text-center sm:px-6 md:pb-24 lg:px-8"
      >
        <span
          aria-hidden="true"
          data-beat-ghost
          className="font-display pointer-events-none absolute top-[26%] left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(7rem,16vw,14rem)] leading-none font-normal tracking-[-0.04em] text-[rgba(239,233,222,0.04)] md:block"
        >
          Kirim
        </span>

        <div className="relative z-30 mx-auto max-w-[560px] space-y-5">
          <div className="mx-auto flex max-w-[260px] items-center gap-3">
            <span className="text-[13px] font-medium text-[var(--color-terracotta-ink-dark)]">
              Ketiga
            </span>
            <span
              aria-hidden="true"
              data-beat-line
              className="h-px flex-1 origin-left bg-[var(--color-terracotta-ink-dark)]"
              style={{ transform: "scaleX(0)" }}
            />
            <span className="tabular-nums text-[12px] text-[var(--color-dark-text-muted)]">
              Pick-up cepat
            </span>
          </div>
          <h3
            data-beat-reveal
            className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--color-dark-text)]"
          >
            Kirim ringkasan lewat WhatsApp
          </h3>
          <p
            data-beat-reveal
            className="mx-auto max-w-[46ch] text-[15px] leading-relaxed text-[var(--color-dark-text-secondary)] sm:text-[16px]"
          >
            Keranjang menyusun format pesanan otomatis lengkap dengan total harga.
            Tinggal kirim, lalu ambil di sudut jalan tanpa antre.
          </p>
          <p
            data-beat-reveal
            className="text-[13px] text-[var(--color-dark-text-muted)]"
          >
            Format pesanan otomatis · Ambil tanpa antre
          </p>
          <div data-beat-reveal className="pt-2">
            <Link
              to="/menu"
              className="kopilur-btn inline-flex h-12 items-center justify-center rounded-[var(--radius-control-lg)] bg-[var(--color-terracotta)] px-7 text-[14px] font-medium text-[#fdfbf7]"
            >
              Mulai pilih menu
            </Link>
          </div>
        </div>
      </div>

      {/* Baris teks kinetik + lengkung krem menuju #ruang-kami (overflow-x-clip agar tak bisa ter-scroll horizontal) */}
      <div
        aria-hidden="true"
        className="relative overflow-x-clip border-t border-[rgba(239,233,222,0.08)] pt-10 md:pt-14"
      >
        <p
          data-kinetic-strip
          className="font-display select-none whitespace-nowrap pb-10 text-[clamp(2rem,4.8vw,3.75rem)] leading-none font-normal tracking-[-0.02em] text-[rgba(239,233,222,0.24)] will-change-transform md:pb-14"
        >
          Seduh hangat · Teras sore · Kopi sedulur · Ambil tanpa antre · Seduh hangat · Teras sore
        </p>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="relative -mb-[2px] block h-14 w-full fill-[var(--color-light-page)] md:h-24"
      >
        <path d="M0,78 Q720,0 1440,78 L1440,98 L0,98 Z" />
      </svg>
    </section>
  );
}
