import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Clock, MapPin, MessageCircle, Plug, Wifi } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STORE_CONFIG } from "../data/storeConfig";
import { SPACE_PHOTOS } from "../data/spacePhotos";
import { getStoreLiveStatus } from "../lib/storeStatus";
import { SafeImage } from "../components/ui/SafeImage";

gsap.registerPlugin(ScrollTrigger);

const CORNER_STORIES = [
  {
    photoId: "space-01",
    secondaryPhotoId: "space-02",
    title: "Teras depan",
    desc: "Bangku kayu terbuka untuk menikmati udara sore dan obrolan santai di sudut jalan. Nyaman untuk singgah sebentar sepulang sekolah atau kerja.",
  },
  {
    photoId: "space-05",
    secondaryPhotoId: "space-06",
    title: "Depan bar",
    desc: "Dekat mesin espresso dan bar seduh, cocok untuk menunggu pesanan sambil melihat langsung racikan minuman hangat maupun dingin.",
  },
  {
    photoId: "space-09",
    secondaryPhotoId: "space-10",
    title: "Ruang duduk",
    desc: "Meja tenang dekat jendela yang nyaman untuk membaca, bekerja, atau nugas sampai malam dengan dukungan Wi-Fi dan colokan listrik.",
  },
] as const;

const FACILITIES = [
  { icon: Wifi, label: "Wi-Fi gratis untuk nugas dan bekerja" },
  { icon: Plug, label: "Colokan listrik tersedia di sepanjang meja duduk" },
  { icon: Clock, label: "Pick-up cepat lewat pesanan WhatsApp" },
] as const;

const DAILY_RHYTHM = [
  {
    hours: "08.00–11.00",
    title: "Seduhan pagi",
    desc: "Mesin baru hangat, paling pas untuk ambil kopi susu atau americano sebelum berangkat kelas dan kerja.",
  },
  {
    hours: "15.00–18.00",
    title: "Teras sore",
    desc: "Cahaya mulai teduh di sudut jalan, bangku kayu luar ramai untuk obrolan ringan dan camilan hangat.",
  },
  {
    hours: "18.00–22.00",
    title: "Meja malam",
    desc: "Suasana lebih tenang dekat jendela, cocok untuk menyelesaikan tugas atau membaca santai sampai tutup.",
  },
] as const;

export function About() {
  const rootRef = useRef<HTMLElement | null>(null);
  const photosById = new Map(SPACE_PHOTOS.map((photo) => [photo.id, photo]));
  const liveStatus = getStoreLiveStatus();
  const contactWaUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Halo KOPILUR, saya ingin bertanya seputar menu atau jam buka kedai."
  )}`;

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const blocks = root.querySelectorAll<HTMLElement>("[data-about-reveal]");
      blocks.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      const rhythmItems = root.querySelectorAll<HTMLElement>("[data-rhythm-item]");
      if (rhythmItems.length > 0) {
        gsap.fromTo(
          rhythmItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: rhythmItems[0],
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const coverPhoto = photosById.get("space-03");

  return (
    <main
      ref={rootRef}
      className="overflow-x-clip bg-[var(--color-light-page)] text-[var(--color-light-text)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-20 sm:px-6 md:pt-24 md:pb-28 lg:px-8">
        <section className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-light-text-muted)]">
              Tentang KOPILUR
            </p>
            <h1 className="font-display mt-3 max-w-[18ch] text-[clamp(1.9rem,4.6vw,3.75rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-light-text)]">
              Kedai kecil untuk jeda di antara jadwalmu
            </h1>
            <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-[var(--color-light-text-secondary)] sm:text-[16px]">
              KOPILUR hadir sebagai kedai singgah bagi pelajar, mahasiswa, dan pekerja
              sekitar. Kami menyeduh untuk sesama sedulur dengan suasana hangat, racikan
              yang terjaga, dan harga yang tetap ramah untuk mampir tiap hari.
            </p>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-[rgba(31,27,22,0.08)] pt-6">
              <div>
                <dd className="font-display tabular-nums text-[24px] leading-none text-[var(--color-light-text)]">
                  3
                </dd>
                <dt className="mt-1.5 text-[12px] text-[var(--color-light-text-muted)]">
                  Sudut kedai
                </dt>
              </div>
              <div>
                <dd className="font-display tabular-nums text-[24px] leading-none text-[var(--color-light-text)]">
                  14
                </dd>
                <dt className="mt-1.5 text-[12px] text-[var(--color-light-text-muted)]">
                  Pilihan menu
                </dt>
              </div>
              <div>
                <dd className="font-display tabular-nums text-[24px] leading-none text-[var(--color-light-text)]">
                  08–22
                </dd>
                <dt className="mt-1.5 text-[12px] text-[var(--color-light-text-muted)]">
                  Jam buka
                </dt>
              </div>
            </dl>
          </div>

          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-raised)] aspect-[4/3] md:aspect-[4/5]">
              <SafeImage
                src={coverPhoto?.src ?? ""}
                alt={coverPhoto?.alt ?? "Pintu kayu menuju ruang hangat KOPILUR"}
                fallbackLabel="Suasana KOPILUR"
                accentColor="#dfd5c7"
                width={600}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section
          className="mt-20 border-t border-[rgba(31,27,22,0.08)] pt-16 md:mt-28 md:pt-20"
          aria-labelledby="sudut-kedai-heading"
        >
          <div
            data-about-reveal
            className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="text-[13px] font-medium text-[var(--color-light-text-muted)]">
                Suasana ruang
              </p>
              <h2
                id="sudut-kedai-heading"
                className="font-display mt-2 text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.1] font-normal tracking-[-0.02em] text-[var(--color-light-text)]"
              >
                Tiga sudut kedai
              </h2>
            </div>
            <Link
              to="/suasana"
              className="inline-flex min-h-[44px] items-center text-[14px] font-medium text-[var(--color-terracotta)] underline underline-offset-4 transition-colors duration-[160ms] hover:text-[var(--color-terracotta-hover)]"
            >
              Lihat galeri lengkap
            </Link>
          </div>

          <div className="mt-10 divide-y divide-[rgba(31,27,22,0.08)]">
            {CORNER_STORIES.map((story, idx) => {
              const mainPhoto = photosById.get(story.photoId);
              const subPhoto = photosById.get(story.secondaryPhotoId);
              const reverse = idx % 2 === 1;

              return (
                <article
                  key={story.photoId}
                  data-about-reveal
                  className="grid gap-8 py-10 md:grid-cols-12 md:items-center md:gap-12 md:py-14"
                >
                  <div
                    className={`grid grid-cols-12 gap-3 md:col-span-7 ${
                      reverse ? "md:order-2" : ""
                    }`}
                  >
                    <div className="col-span-8 overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-light-raised)] aspect-[4/3]">
                      <SafeImage
                        src={mainPhoto?.src ?? ""}
                        alt={mainPhoto?.alt ?? story.title}
                        fallbackLabel={story.title}
                        accentColor="#dfd5c7"
                        width={800}
                        height={600}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="col-span-4 overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-light-raised)] aspect-[3/4]">
                      <SafeImage
                        src={subPhoto?.src ?? ""}
                        alt={subPhoto?.alt ?? story.title}
                        fallbackLabel={story.title}
                        accentColor="#dfd5c7"
                        width={600}
                        height={800}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className={`space-y-3 md:col-span-5 ${reverse ? "md:order-1" : ""}`}>
                    <h3 className="font-display text-[28px] leading-[1.15] font-normal tracking-[-0.02em] text-[var(--color-light-text)]">
                      {story.title}
                    </h3>
                    <p className="max-w-[44ch] text-[15px] leading-relaxed text-[var(--color-light-text-secondary)]">
                      {story.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          data-about-reveal
          className="mt-16 border-t border-[rgba(31,27,22,0.08)] pt-14 md:mt-20 md:pt-16"
          aria-labelledby="ritme-heading"
        >
          <div className="max-w-[46ch]">
            <p className="text-[13px] font-medium text-[var(--color-light-text-muted)]">
              Sehari di kedai
            </p>
            <h2
              id="ritme-heading"
              className="font-display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-normal tracking-[-0.02em] text-[var(--color-light-text)]"
            >
              Ritme kedai dari pagi ke malam
            </h2>
          </div>

          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {DAILY_RHYTHM.map((slot) => (
              <li
                key={slot.hours}
                data-rhythm-item
                className="border-t border-[rgba(31,27,22,0.12)] pt-5"
              >
                <p className="tabular-nums text-[13px] font-medium text-[var(--color-terracotta)]">
                  {slot.hours}
                </p>
                <h3 className="mt-2 text-[17px] leading-snug font-medium text-[var(--color-light-text)]">
                  {slot.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-light-text-secondary)]">
                  {slot.desc}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section
          data-about-reveal
          className="mt-16 rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-6 sm:p-10"
          aria-labelledby="lokasi-heading"
        >
          <div className="grid gap-10 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--color-light-text-muted)]">
                <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>Kunjungi kami</span>
              </div>
              <h2
                id="lokasi-heading"
                className="font-display text-[28px] leading-[1.15] font-normal tracking-[-0.02em] text-[var(--color-light-text)]"
              >
                Lokasi dan jam buka
              </h2>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-[var(--color-light-text-secondary)]">
                Jl. Sudut Sedulur No. 12, Sidoarjo, Jawa Timur
              </p>
              <div className="flex flex-wrap items-center gap-3 text-[14px] text-[var(--color-light-text)]">
                <span className="inline-flex items-center gap-2 font-medium">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      liveStatus.isOpen
                        ? "bg-[var(--color-positive-light)]"
                        : "bg-[var(--color-light-text-muted)]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{liveStatus.label}</span>
                </span>
                <span className="text-[var(--color-light-text-muted)]">·</span>
                <span className="tabular-nums text-[var(--color-light-text-secondary)]">
                  Buka 08.00-22.00 ({liveStatus.detail})
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={STORE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kopilur-btn inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-5 text-[14px] font-medium text-[#fdfbf7]"
                >
                  Buka di Maps
                </a>
                <a
                  href={contactWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-page)] px-5 text-[14px] font-medium text-[var(--color-light-text)] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-light-raised)]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Hubungi lewat WhatsApp</span>
                </a>
                <span className="text-[12px] text-[var(--color-light-text-muted)]">
                  Nomor demo simulasi
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-4 border-t border-[rgba(31,27,22,0.08)] pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <h3 className="text-[16px] font-medium text-[var(--color-light-text)]">
                Fasilitas kedai
              </h3>
              <ul className="space-y-3">
                {FACILITIES.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 text-[14px] text-[var(--color-light-text-secondary)]"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[var(--color-light-text-muted)]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-raised)]">
            <iframe
              title="Peta area Sidoarjo, Jawa Timur"
              src="https://www.openstreetmap.org/export/embed.html?bbox=112.688%2C-7.468%2C112.748%2C-7.428&layer=mapnik&marker=-7.4478%2C112.7183"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[260px] w-full border-0 sm:h-[320px]"
            />
          </div>
          <p className="mt-3 text-[12px] text-[var(--color-light-text-muted)]">
            Parkir motor dan sepeda tersedia di sisi depan · Area duduk dalam dan teras terbuka
          </p>
        </section>
      </div>
    </main>
  );
}
