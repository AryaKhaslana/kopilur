import { useEffect, useRef, type RefObject } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle, Wifi } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface IntroSectionProps {
  sectionRef?: RefObject<HTMLElement | null>;
}

const INTRO_FACTS = [
  { value: "14", label: "Menu racikan harian" },
  { value: "Rp 12rb", label: "Mulai per gelas" },
  { value: "08.00-22.00", label: "Buka setiap hari" },
] as const;

const INTRO_HIGHLIGHTS = [
  {
    icon: MessageCircle,
    title: "Pesan lewat WhatsApp",
    desc: "Atur ukuran, es, dan gula lalu ambil tanpa antre",
  },
  {
    icon: Wifi,
    title: "Ruang tenang untuk nugas",
    desc: "Teras sore, depan bar, dan meja duduk dengan Wi-Fi",
  },
] as const;

export function IntroSection({ sectionRef }: IntroSectionProps) {
  const internalRef = useRef<HTMLElement | null>(null);
  const targetRef = sectionRef ?? internalRef;

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const section = targetRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const headlineInner = section.querySelector<HTMLElement>("[data-intro-headline]");
      if (headlineInner) {
        gsap.fromTo(
          headlineInner,
          { yPercent: 105, opacity: 0.2 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            ease: "power4.out",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      const items = section.querySelectorAll<HTMLElement>("[data-intro-reveal]");
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 76%",
              once: true,
            },
          }
        );
      }

      const countTarget = section.querySelector<HTMLElement>("[data-intro-count]");
      if (countTarget) {
        const finalValue = Number(countTarget.dataset.introCount ?? "14");
        ScrollTrigger.create({
          trigger: countTarget,
          start: "top 88%",
          once: true,
          onEnter: () => {
            const counter = { val: 0 };
            gsap.to(counter, {
              val: finalValue,
              duration: 0.9,
              ease: "power2.out",
              onUpdate: () => {
                countTarget.textContent = String(Math.round(counter.val));
              },
              onComplete: () => {
                countTarget.textContent = String(finalValue);
              },
            });
          },
        });
      }

      const rules = section.querySelectorAll<HTMLElement>("[data-intro-rule]");
      if (rules.length > 0) {
        gsap.fromTo(
          rules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rules[0],
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      const accentBar = section.querySelector<HTMLElement>("[data-intro-progress]");
      if (accentBar) {
        gsap.fromTo(
          accentBar,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

      const watermark = section.querySelector<HTMLElement>("[data-intro-watermark]");
      if (watermark) {
        gsap.fromTo(
          watermark,
          { y: 40 },
          {
            y: -40,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [targetRef]);

  return (
    <section
      id="beranda-intro"
      ref={targetRef}
      data-theme="dark"
      className="relative overflow-x-clip bg-[var(--color-dark-page)] text-[var(--color-dark-text)] md:min-h-[165svh]"
    >
      <div className="flex items-center md:sticky md:top-0 md:min-h-[100svh]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 md:py-24 lg:px-8">
          <div className="grid gap-12 md:grid-cols-12 md:items-stretch">
          <div className="relative z-30 max-w-[540px] md:col-span-6">
            <div className="overflow-hidden">
              <h2
                data-intro-headline
                className="font-display text-[clamp(2.25rem,4vw,3rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-dark-text)] will-change-transform"
              >
                Seduhan jujur untuk hari yang panjang
              </h2>
            </div>
            <p
              data-intro-reveal
              className="mt-5 text-[15px] leading-relaxed text-[var(--color-dark-text-secondary)] sm:text-[16px]"
            >
              KOPILUR adalah tempat singgah bagi pelajar, mahasiswa, dan pekerja lokal
              yang mencari kopi nyaman di sudut jalan. Setiap cangkir diracik dengan harga
              bersahabat untuk menemani obrolan sore maupun jam nugas panjang. Pesan lebih
              dulu lewat WhatsApp supaya tinggal ambil saat mampir.
            </p>

            <dl
              data-intro-reveal
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {INTRO_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col-reverse rounded-[12px] border border-[rgba(239,233,222,0.08)] bg-[var(--color-dark-card)] px-4 py-3.5"
                >
                  <dt className="mt-1.5 text-[12px] leading-snug text-[var(--color-dark-text-secondary)]">
                    {fact.label}
                  </dt>
                  <dd
                    data-intro-count={fact.value === "14" ? "14" : undefined}
                    className="font-display tabular-nums whitespace-nowrap text-[clamp(1.25rem,1.6vw,1.5rem)] leading-tight font-normal text-[var(--color-dark-text)]"
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul
              data-intro-reveal
              className="mt-8"
            >
              {INTRO_HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="relative flex items-start gap-3 py-4">
                  <span
                    aria-hidden="true"
                    data-intro-rule
                    className="absolute inset-x-0 top-0 h-px origin-left bg-[rgba(239,233,222,0.12)]"
                  />
                  <Icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-terracotta-ink-dark)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14px] font-medium text-[var(--color-dark-text)]">
                      {title}
                    </p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--color-dark-text-secondary)]">
                      {desc}
                    </p>
                  </div>
                </li>
              ))}
              <li aria-hidden="true" className="relative h-px">
                <span
                  data-intro-rule
                  className="absolute inset-x-0 top-0 h-px origin-left bg-[rgba(239,233,222,0.12)]"
                />
              </li>
            </ul>

            <div data-intro-reveal className="mt-6">
              <Link
                to="/tentang"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-medium text-[var(--color-dark-text)] underline decoration-[rgba(239,233,222,0.28)] underline-offset-4 transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:text-[var(--color-terracotta-ink-dark)] hover:decoration-[var(--color-terracotta-ink-dark)]"
              >
                <span>Kenali kedai kami</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="pointer-events-none relative hidden md:col-span-6 md:flex md:flex-col md:items-end md:justify-between md:border-l md:border-[rgba(239,233,222,0.08)] md:pl-8">
            <span
              aria-hidden="true"
              data-intro-progress
              className="absolute top-0 -left-px h-full w-[2px] origin-top bg-[var(--color-terracotta-ink-dark)]"
            />
            <p
              aria-hidden="true"
              data-intro-watermark
              className="font-display select-none text-[clamp(3.5rem,7vw,6.25rem)] leading-[0.88] tracking-[-0.03em] text-[rgba(212,138,69,0.10)]"
            >
              Sedulur
            </p>
            <p className="text-[12px] tracking-[0.01em] text-[var(--color-dark-text-muted)]">
              Kopi Susu Sedulur · Racikan signature
            </p>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
