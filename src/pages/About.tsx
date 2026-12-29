import { Clock, Plug, Wifi } from "lucide-react";
import { STORE_CONFIG } from "../data/storeConfig";
import { SPACE_PHOTOS } from "../data/spacePhotos";
import { SafeImage } from "../components/ui/SafeImage";

const CORNER_CARDS = [
  {
    photoId: "space-01",
    title: "Teras depan",
    desc: "Bangku kayu terbuka untuk menikmati udara sore dan obrolan santai di sudut jalan.",
  },
  {
    photoId: "space-05",
    title: "Depan bar",
    desc: "Dekat mesin espresso dan bar seduh, cocok untuk singgah singkat sambil menunggu pesanan.",
  },
  {
    photoId: "space-09",
    title: "Ruang duduk",
    desc: "Meja tenang dekat jendela yang nyaman untuk membaca, bekerja, atau nugas sampai malam.",
  },
] as const;

const FACILITIES = [
  { icon: Wifi, label: "Wi-Fi gratis untuk nugas dan bekerja" },
  { icon: Plug, label: "Colokan listrik tersedia di sepanjang meja duduk" },
  { icon: Clock, label: "Pick-up cepat lewat pesanan WhatsApp" },
] as const;

const ADOPTION_STEPS = [
  {
    title: "Perbarui data menu",
    desc: "Ganti daftar minuman, harga, foto WebP, dan nomor tujuan pada berkas konfigurasi lokal tanpa backend.",
  },
  {
    title: "Bagikan tautan di bio",
    desc: "Tampilkan tautan menu di media sosial agar pelanggan bisa menjelajah racikan langsung dari ponsel.",
  },
  {
    title: "Terima pesanan rapi di WhatsApp",
    desc: "Keranjang menyusun ringkasan ukuran, suhu, es, gula, dan total otomatis siap dikirim.",
  },
] as const;

export function About() {
  const photosById = new Map(SPACE_PHOTOS.map((photo) => [photo.id, photo]));

  return (
    <main className="bg-[var(--color-light-page)] text-[var(--color-light-text)]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <section className="max-w-[60ch]">
          <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-light-text-muted)]">
            Tentang KOPILUR
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-light-text)]">
            Kedai kecil untuk jeda di antara jadwalmu
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-[var(--color-light-text-secondary)] sm:text-[16px]">
            KOPILUR lahir sebagai kedai kopi lokal sederhana bagi pelajar, mahasiswa, dan
            pekerja sekitar. Kami menjaga suasana tetap hangat dan harga tetap masuk akal,
            supaya siapa pun nyaman mampir sebentar atau duduk lebih lama.
          </p>
        </section>

        <section className="mt-16" aria-labelledby="sudut-kedai-heading">
          <h2
            id="sudut-kedai-heading"
            className="font-display text-[28px] leading-[1.15] font-normal tracking-[-0.02em] text-[var(--color-light-text)]"
          >
            Tiga sudut kedai
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {CORNER_CARDS.map((card) => {
              const photo = photosById.get(card.photoId);
              return (
                <article key={card.photoId} className="space-y-3">
                  <div className="overflow-hidden rounded-[12px] bg-[var(--color-light-raised)] aspect-[4/3]">
                    <SafeImage
                      src={photo?.src ?? ""}
                      alt={photo?.alt ?? card.title}
                      fallbackLabel={card.title}
                      accentColor="#dfd5c7"
                      width={800}
                      height={600}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="text-[18px] leading-snug font-medium text-[var(--color-light-text)]">
                    {card.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[var(--color-light-text-secondary)]">
                    {card.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="mt-16 border-t border-[rgba(31,27,22,0.08)] pt-12"
          aria-labelledby="lokasi-heading"
        >
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-4">
              <h2
                id="lokasi-heading"
                className="font-display text-[28px] leading-[1.15] font-normal tracking-[-0.02em] text-[var(--color-light-text)]"
              >
                Lokasi dan jam buka
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--color-light-text-secondary)]">
                {STORE_CONFIG.address}
              </p>
              <div className="flex items-center gap-2 text-[14px] text-[var(--color-light-text)]">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-status-warm)]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">Buka 08.00-22.00</span>
              </div>
              <div className="pt-1">
                <a
                  href={STORE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-card)] px-5 text-[14px] font-medium text-[var(--color-light-text)] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-light-raised)]"
                >
                  Buka di Maps
                </a>
              </div>
            </div>

            <div className="space-y-4">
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
        </section>

        <section
          className="mt-16 border-t border-[rgba(31,27,22,0.08)] pt-12"
          aria-labelledby="adopsi-heading"
        >
          <h2
            id="adopsi-heading"
            className="font-display text-[28px] leading-[1.15] font-normal tracking-[-0.02em] text-[var(--color-light-text)]"
          >
            Model adopsi untuk UMKM lokal
          </h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {ADOPTION_STEPS.map((step, idx) => (
              <li
                key={step.title}
                className="rounded-[12px] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-5"
              >
                <span className="tabular-nums text-[13px] font-medium text-[var(--color-light-text-muted)]">
                  {idx + 1}
                </span>
                <h3 className="mt-2 text-[16px] font-medium text-[var(--color-light-text)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-light-text-secondary)]">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16" aria-label="Keterangan data simulasi">
          <div className="rounded-[12px] bg-[var(--color-light-raised)] p-4 text-[14px] leading-relaxed text-[var(--color-light-text-secondary)]">
            <p className="font-medium text-[var(--color-light-text)]">
              Catatan studi kasus ITC 9.0
            </p>
            <p className="mt-1">
              {STORE_CONFIG.brandName} adalah studi kasus orisinal tim untuk lomba Web
              Development ITC 9.0. {STORE_CONFIG.simulationNotice}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
