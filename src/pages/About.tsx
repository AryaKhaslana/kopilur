import { Clock, Plug, Wifi } from "lucide-react";
import { STORE_CONFIG } from "../data/storeConfig";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { SafeImage } from "../components/ui/SafeImage";

const CORNERS = [
  {
    title: "Teras depan",
    desc: "Area semi terbuka dengan bangku kayu pendek untuk menikmati angin sore dan kopi dingin",
    src: "/images/space/teras-depan-01.webp",
    alt: "Teras depan kedai KOPILUR",
    tone: "#8C735B",
  },
  {
    title: "Depan bar",
    desc: "Dekat mesin espresso dan meja seduh untuk obrolan singkat atau melihat racikan dibuat",
    src: "/images/space/depan-bar-01.webp",
    alt: "Area depan bar KOPILUR",
    tone: "#5C493C",
  },
  {
    title: "Ruang duduk",
    desc: "Sudut dalam ruangan yang lebih tenang dengan meja lapang buat nugas atau baca buku",
    src: "/images/space/ruang-duduk-01.webp",
    alt: "Ruang duduk dalam KOPILUR",
    tone: "#A68F76",
  },
];

const ADOPTION_STEPS = [
  {
    step: "1. Perbarui data menu",
    desc: "Ubah daftar nama, harga, opsi racikan, dan gambar pada satu file src/data/menu.json",
  },
  {
    step: "2. Bagikan tautan di bio",
    desc: "Pasang tautan website di profil media sosial agar pelanggan melihat harga tanpa minta PDF",
  },
  {
    step: "3. Terima pesanan rapi di WhatsApp",
    desc: "Pelanggan memilih ukuran serta tingkat gula sendiri lalu mengirim ringkasan siap proses",
  },
];

export function About() {
  useDocumentTitle("Tentang");

  return (
    <main className="bg-[#F7F4EE] text-[#1F1B16]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <header className="max-w-[60ch]">
          <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#1F1B16]">
            Kedai kecil untuk jeda di antara jadwalmu
          </h1>
          <p className="mt-5 text-[15px] leading-[1.65] text-[#5E554A] sm:text-[16px]">
            KOPILUR (Kopi Sedulur) adalah konsep kedai kopi lokal yang memadukan pengalaman melihat
            suasana tempat dengan daftar menu yang jelas. Pengunjung dapat memilih racikan sebelum
            berangkat, lalu mengirim pesanan pick-up langsung ke WhatsApp tanpa mengantre lama di
            depan kasir
          </p>
        </header>

        <section className="mt-14" aria-labelledby="sudut-kedai-heading">
          <h2 id="sudut-kedai-heading" className="sr-only">
            Sudut kedai
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {CORNERS.map((corner) => (
              <article key={corner.title}>
                <SafeImage
                  src={corner.src}
                  alt={corner.alt}
                  fallbackLabel={corner.title}
                  accentColor={corner.tone}
                  width={480}
                  height={360}
                  className="aspect-[4/3] w-full rounded-[12px] object-cover"
                  fallbackClassName="aspect-[4/3] w-full rounded-[12px]"
                />
                <h3 className="mt-4 text-[18px] font-medium leading-[1.35] text-[#1F1B16]">
                  {corner.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5E554A]">{corner.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="mt-16 grid gap-8 border-t border-[rgba(31,27,22,0.08)] pt-14 md:grid-cols-2"
          aria-labelledby="lokasi-heading"
        >
          <div>
            <h2
              id="lokasi-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#1F1B16]"
            >
              Lokasi dan jam buka
            </h2>
            <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.6] text-[#5E554A]">
              {STORE_CONFIG.address}
            </p>
            <div className="mt-4 flex items-center gap-2 text-[14px] tabular-nums text-[#1F1B16]">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D48A45]"
                aria-hidden="true"
              />
              <span>Buka 08.00-22.00</span>
            </div>
            <a
              href={STORE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-[8px] bg-[#EFE9DF] px-5 text-[14px] font-medium text-[#1F1B16] border border-[rgba(31,27,22,0.08)] transition-[background-color,border-color,transform] duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(31,27,22,0.16)] hover:bg-[#E6DFD3] active:scale-[0.98]"
            >
              Buka di Maps
            </a>
          </div>

          <div>
            <p className="text-[13px] font-medium text-[#6B6257]">Fasilitas simulasi</p>
            <ul className="mt-4 divide-y divide-[rgba(31,27,22,0.08)] border-y border-[rgba(31,27,22,0.08)] text-[15px] text-[#1F1B16]">
              <li className="flex items-center gap-3 py-3.5">
                <Wifi className="h-4 w-4 shrink-0 text-[#5E554A]" strokeWidth={1.5} aria-hidden="true" />
                <span>Wi-Fi ruang duduk untuk nugas</span>
              </li>
              <li className="flex items-center gap-3 py-3.5">
                <Plug className="h-4 w-4 shrink-0 text-[#5E554A]" strokeWidth={1.5} aria-hidden="true" />
                <span>Colokan di sepanjang meja panjang</span>
              </li>
              <li className="flex items-center gap-3 py-3.5">
                <Clock className="h-4 w-4 shrink-0 text-[#5E554A]" strokeWidth={1.5} aria-hidden="true" />
                <span>Pick-up cepat lewat pratinjau pesan WhatsApp</span>
              </li>
            </ul>
          </div>
        </section>

        <section
          className="mt-16 border-t border-[rgba(31,27,22,0.08)] pt-14"
          aria-labelledby="adopsi-heading"
        >
          <h2
            id="adopsi-heading"
            className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#1F1B16]"
          >
            Cara UMKM lain memakai situs ini
          </h2>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.6] text-[#5E554A]">
            Struktur Frontend tanpa backend ini dirancang agar kedai kopi lokal lain bisa langsung
            memakainya tanpa biaya server
          </p>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {ADOPTION_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-[12px] border border-[rgba(31,27,22,0.08)] bg-[#FDFBF7] p-5"
              >
                <p className="text-[16px] font-medium text-[#1F1B16]">{item.step}</p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5E554A]">{item.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <aside
          aria-label="Catatan data simulasi"
          className="mt-14 rounded-[12px] bg-[#EFE9DF] p-4 text-[14px] leading-[1.6] text-[#5E554A]"
        >
          {STORE_CONFIG.simulationNotice} Nama KOPILUR pada proyek ini tidak berafiliasi dengan
          kedai kopi mana pun yang bernama serupa
        </aside>
      </div>
    </main>
  );
}
