const FAQS = [
  {
    q: "Apakah website ini menerima pembayaran langsung?",
    a: "Tidak. Pada versi demo Frontend ITC 9.0, seluruh keranjang tersimpan di localStorage dan tombol checkout menyusun ringkasan pesan WhatsApp otomatis.",
  },
  {
    q: "Apakah KOPILUR merupakan kedai kopi sungguhan?",
    a: "KOPILUR adalah studi kasus brand profile dan etalase simulasi orisinal yang dibuat khusus untuk lomba Web Development ITC 9.0.",
  },
  {
    q: "Bagaimana jika UMKM sungguhan ingin memakai situs ini?",
    a: "Cukup mengganti data pada src/data/products.json, aset gambar di public/assets, dan nomor WhatsApp tujuan tanpa perlu membangun server atau database.",
  },
];

export function About() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="font-mono-label text-ink-muted">BRAND PROFILE // KOPILUR</p>
      <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Lebih dekat dengan biji kopi &amp; petaninya.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink-muted">
        <strong className="text-ink">KOPILUR (Kopi Sedulur)</strong> dirancang sebagai etalase
        digital untuk menjembatani penikmat kopi dengan produk lokal Nusantara — menghadirkan
        cerita asal panen, profil rasa yang mudah dipahami, dan panduan seduh praktis.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <section className="rounded-2xl border border-border-soft bg-surface p-6">
          <p className="font-mono-label text-gayo">01 // VISI</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Membuat kopi Nusantara mudah dikenali, dipilih tanpa ragu, dan memberi ruang cerita yang
            layak bagi petani maupun roastery lokal.
          </p>
        </section>
        <section className="rounded-2xl border border-border-soft bg-surface p-6">
          <p className="font-mono-label text-toraja">02 // MISI</p>
          <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
            <li>• Menyajikan transparansi asal, proses, dan rasa secara visual.</li>
            <li>• Membantu pemula menyeduh dengan takaran yang tepat.</li>
            <li>• Memudahkan pemesanan langsung tanpa potongan komisi platform.</li>
          </ul>
        </section>
      </div>

      <section className="mt-12">
        <p className="font-mono-label text-ink-muted">FAQ</p>
        <h2 className="font-display mt-2 text-3xl font-bold text-ink">Pertanyaan Umum</h2>
        <div className="mt-5 space-y-3">
          {FAQS.map((item) => (
            <article
              key={item.q}
              className="rounded-2xl border border-border-soft bg-surface p-5"
            >
              <h3 className="text-sm font-bold text-ink">{item.q}</h3>
              <p className="mt-1.5 text-sm text-ink-muted">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
