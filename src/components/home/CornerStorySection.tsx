import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SafeImage } from "../ui/SafeImage";

gsap.registerPlugin(ScrollTrigger);

interface SpaceFrame {
  id: string;
  src: string;
  alt: string;
  label: string;
  tone: string;
  shape: "rect" | "vertical" | "oval" | "circle";
  desktopClass: string;
  speed: number;
}

const SPACE_FRAMES: SpaceFrame[] = [
  {
    id: "sp-01",
    src: "/images/space/teras-depan-01.webp",
    alt: "Teras depan kedai KOPILUR terkena cahaya sore",
    label: "Teras",
    tone: "#8C735B",
    shape: "vertical",
    desktopClass: "left-[4%] top-[8%] w-[210px]",
    speed: -52,
  },
  {
    id: "sp-02",
    src: "/images/space/depan-bar-01.webp",
    alt: "Barista menyeduh espresso di balik meja bar kayu",
    label: "Bar",
    tone: "#5C493C",
    shape: "rect",
    desktopClass: "right-[5%] top-[10%] w-[240px]",
    speed: -84,
  },
  {
    id: "sp-03",
    src: "/images/space/ruang-duduk-01.webp",
    alt: "Sudut meja kayu tenang dengan cahaya jendela untuk bekerja",
    label: "Duduk",
    tone: "#A68F76",
    shape: "oval",
    desktopClass: "right-[14%] top-[34%] w-[180px]",
    speed: -40,
  },
  {
    id: "sp-04",
    src: "/images/space/detail-cangkir-01.webp",
    alt: "Cangkir kopi keramik di atas meja bar hangat",
    label: "Cangkir",
    tone: "#6F5947",
    shape: "circle",
    desktopClass: "left-[12%] top-[38%] w-[176px]",
    speed: -96,
  },
  {
    id: "sp-05",
    src: "/images/space/teras-depan-02.webp",
    alt: "Kursi kayu luar ruangan di samping tanaman hijau teduh",
    label: "Sore",
    tone: "#7A6A58",
    shape: "rect",
    desktopClass: "left-[3%] top-[62%] w-[230px]",
    speed: -60,
  },
  {
    id: "sp-06",
    src: "/images/space/depan-bar-02.webp",
    alt: "Gelas kaca es kopi susu dituang perlahan di meja bar",
    label: "Seduh",
    tone: "#4F3F34",
    shape: "vertical",
    desktopClass: "right-[4%] top-[60%] w-[205px]",
    speed: -78,
  },
  {
    id: "sp-07",
    src: "/images/space/ruang-duduk-02.webp",
    alt: "Bangku panjang kayu menghadap jendela kaca dengan cahaya alami",
    label: "Tenang",
    tone: "#9E8B75",
    shape: "circle",
    desktopClass: "left-[20%] top-[78%] w-[160px]",
    speed: -48,
  },
  {
    id: "sp-08",
    src: "/images/space/detail-cangkir-02.webp",
    alt: "Tekstur permukaan meja kayu dan tatakan keramik kopi hangat",
    label: "Meja",
    tone: "#645142",
    shape: "oval",
    desktopClass: "right-[21%] top-[80%] w-[168px]",
    speed: -68,
  },
];

function getShapeClasses(shape: SpaceFrame["shape"]) {
  switch (shape) {
    case "rect":
      return { radius: "rounded-[4px]", aspect: "aspect-[4/3]", w: 400, h: 300 };
    case "vertical":
      return { radius: "rounded-[16px]", aspect: "aspect-[3/4]", w: 300, h: 400 };
    case "oval":
      return { radius: "rounded-full", aspect: "aspect-[3/4]", w: 300, h: 400 };
    case "circle":
      return { radius: "rounded-full", aspect: "aspect-square", w: 320, h: 320 };
  }
}

export function CornerStorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (!isDesktop || reduceMotion) return;

        const nodes = gsap.utils.toArray<HTMLElement>("[data-space-frame]", root);
        nodes.forEach((node) => {
          const speed = Number(node.dataset.speed ?? "-50");
          gsap.fromTo(
            node,
            { y: -speed * 0.4 },
            {
              y: speed * 1.4,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        });
      },
      root
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-navbar-light
      aria-labelledby="ruang-kami-heading"
      className="relative bg-[#F7F4EE] text-[#1F1B16]"
    >
      {/* Desktop: sticky headline framed by gently moving editorial cutouts */}
      <div className="relative mx-auto hidden max-w-[1440px] md:block md:h-[220vh] lg:h-[240vh]">
        <div className="sticky top-0 flex h-screen items-center justify-center px-6">
          <div className="relative z-30 max-w-[460px] rounded-[16px] bg-[#F7F4EE]/85 px-6 py-8 text-center">
            <p className="text-[13px] leading-[1.4] tracking-[0.01em] text-[#6B6257]">
              Ruang kami
            </p>
            <h2
              id="ruang-kami-heading"
              className="font-display mt-3 text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#1F1B16]"
            >
              Di sudut jalan, dekat sedulur
            </h2>
            <p className="mx-auto mt-4 max-w-[38ch] text-[15px] leading-[1.6] text-[#5E554A] lg:text-[16px]">
              Teras untuk udara sore, depan bar untuk obrolan singkat, dan ruang duduk yang tenang
              buat nugas sampai malam
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 overflow-x-clip">
          {SPACE_FRAMES.map((frame) => {
            const spec = getShapeClasses(frame.shape);
            return (
              <div
                key={frame.id}
                data-space-frame
                data-speed={frame.speed}
                className={`absolute will-change-transform ${frame.desktopClass}`}
              >
                <SafeImage
                  src={frame.src}
                  alt={frame.alt}
                  fallbackLabel={frame.label}
                  accentColor={frame.tone}
                  width={spec.w}
                  height={spec.h}
                  className={`w-full object-cover ${spec.aspect} ${spec.radius}`}
                  fallbackClassName={`${spec.aspect} ${spec.radius} text-[16px]`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile: calm stacked intro + compact 2-column varied grid */}
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:hidden">
        <div className="mx-auto max-w-[38ch] text-center">
          <p className="text-[13px] leading-[1.4] tracking-[0.01em] text-[#6B6257]">Ruang kami</p>
          <h2 className="font-display mt-2 text-[clamp(2rem,8vw,2.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#1F1B16]">
            Di sudut jalan, dekat sedulur
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#5E554A]">
            Teras untuk udara sore, depan bar untuk obrolan singkat, dan ruang duduk yang tenang
            buat nugas sampai malam
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 items-center gap-4">
          {SPACE_FRAMES.slice(0, 4).map((frame) => {
            const spec = getShapeClasses(frame.shape);
            return (
              <SafeImage
                key={frame.id}
                src={frame.src}
                alt={frame.alt}
                fallbackLabel={frame.label}
                accentColor={frame.tone}
                width={spec.w}
                height={spec.h}
                className={`w-full object-cover ${spec.aspect} ${spec.radius}`}
                fallbackClassName={`${spec.aspect} ${spec.radius} text-[14px]`}
              />
            );
          })}
        </div>
      </div>

      {/* Closing band + single clean curve into Dark Warm footer */}
      <div className="relative bg-[#EFE9DF]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
          <div className="flex items-center gap-2 text-[13px] tabular-nums text-[#5E554A]">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D48A45]"
              aria-hidden="true"
            />
            <span>Buka setiap hari 08.00-22.00</span>
          </div>
          <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.6] text-[#5E554A]">
            Pilih minuman, sesuaikan es dan gula, lalu kirim rincian pesanan pick-up lewat WhatsApp
          </p>
          <Link
            to="/menu"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-[8px] bg-[#B9382C] px-6 text-[14px] font-medium leading-none text-[#FDFBF7] transition-[background-color,transform] duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#9E2C22] active:scale-[0.98] active:bg-[#84241B]"
          >
            Lihat semua menu
          </Link>
        </div>

        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-10 w-full sm:h-14"
        >
          <path d="M0,72 L0,24 Q720,88 1440,24 L1440,72 Z" fill="#12110F" />
        </svg>
      </div>
    </section>
  );
}
