# Spesifikasi Desain — KOPILUR (*Kopi Sedulur*) v2.0

> **Status:** Siap Eksekusi Developer (Baseline v2.0)  
> **Scope:** Seluruh antarmuka web KOPILUR (`/`, `/menu`, `/menu/:slug`, `/tentang`, `404`, komponen global, token, motion, dan resep aset AI)  
> **Acuan Utama:** [PRD.md](./PRD.md) v2.0 + Direction & 10 Keputusan Unslop yang sudah disetujui user  
> **Catatan Stack Aktual Repo (`package.json`):** React `19.3`, Vite `8.4`, Tailwind CSS `4.3` (`@tailwindcss/vite`), React Router `7.18`, GSAP `3.15`, Lenis `1.3`, Lucide React `1.96`. Paket `three` dan `@types/three` **belum terpasang** dan wajib ditambahkan saat implementasi Act 1–3 dimulai.  
> **Kredit Sistem:** Pola disiplin visual mengadaptasi `unslop` oleh Damir Sokolovsky (`@heydamir`, CC BY 4.0).

---

## 1. Arah Desain (*Direction*)

Lima baris pengunci karakter desain. Seluruh keputusan warna, tipografi, tata letak, dan copy wajib merujuk ke sini:

- **Product:** Website kedai kopi lokal KOPILUR bagi pelajar, mahasiswa, dan pekerja lokal untuk merasakan suasana kedai, menjelajahi 7 minuman signature, dan memesan pick-up via WhatsApp
- **Character:** Hangat, langsung, membumi
- **World:** Keramik cangkir sangrai, kertas menu krem, meja bar kayu, dan cahaya sore di sudut jalan
- **Moments:** (1) Satu cangkir kopi 3D dengan material keramik dan permukaan minuman realistis yang menuntun scroll dari Hero sampai 7 minuman signature; (2) Galeri foto editorial suasana sudut kedai dengan bingkai variatif yang melintas tenang di sekitar judul yang diam
- **Signature:** Penanda status buka kedai (titik hangat kecil + teks `Buka 08.00-22.00`) di navigasi dan footer, serta angka harga `tabular-nums` yang sejajar rapi di seluruh menu

### Batas Cakupan (Anti-Scope Drift)
Dokumen ini **hanya** mengatur kedai kopi lokal KOPILUR dan alur pesan pick-up/antar via WhatsApp. **Dilarang** memasukkan elemen, section, atau file lama berikut: `ExplodeStory`, `BrewFinder`, kalkulator seduh, toko biji roastery (`gayo`, `toraja`, `kintamani`, `flores`, `ijen`, `temanggung`), login akun, payment gateway, reservasi meja real-time, maupun CMS.

---

## 2. 10 Keputusan Unslop Wajib (Kontrak Audit)

| # | Aturan | Wajib Dipatuhi | Dilarang |
| :- | :--- | :--- | :--- |
| 1 | Kedalaman tema gelap | Tangga permukaan Dark Warm (`#12110F`, `#161513`, `#1C1A18`, `#262421`) + hairline 8% teks primer + pencahayaan studio fisik pada cup 3D | Radial glow, color wash, orb/blob, atau neon border di belakang Hero maupun section gelap |
| 2 | Satu neutral ramp + 1 aksen | Warm neutral ramp (Dark Warm untuk Act 0–3 & Footer, Light Warm untuk Act 4, `/menu`, `/menu/:slug`, `/tentang`) + 1 aksen terracotta `#B9382C` dipakai hemat untuk CTA utama dan seleksi aktif | Gradien antar-hue, teks gradien, multi-aksen chrome di tombol/label; warna kaya **hanya** hidup di material cairan 3D dan foto editorial |
| 3 | Label sentence case | Semua label, navigasi, tab, badge, dan meta ditulis *sentence case* (`Ruang kami`, `Lihat menu`, `Buka 08.00-22.00`), tracking `0` hingga `0.01em` | Uppercase wide-tracking (`01 // SUASANA`, `SIGNATURE MENU`), negative tracking pada teks `< 16px` |
| 4 | Bobot & hirarki tipografi | Heading bobot `400` dan `500` (maks `600` langka). Hirarki lewat ukuran dan kontras warna teks (`#EFE9DE` vs `#AAA398`, `#1F1B16` vs `#5E554A`) | Bobot `700–900` pada heading/label, `italic` untuk penekanan kata di tengah headline |
| 5 | Maksimal 2 keluarga font | `Plus Jakarta Sans` untuk UI, menu, paragraf, dan harga (`tabular-nums`); `Fraunces` khusus judul besar editorial (tidak untuk tombol/label) | `JetBrains Mono` (dihapus total dari CSS dan `index.html`), font ketiga, atau serif di tombol/chip |
| 6 | Copy lugas tanpa hype | Kalimat aktif, spesifik, tanpa tanda seru (`!`), tanpa hype (`terbaik`, `revolusioner`, `seamless`, `magic`), tanpa titik akhir pada headline, subhead, label, tombol, dan caption | Sapaan generik, klaim tak terverifikasi, titik akhir di judul/tombol, kata `→` ditempel sebagai teks hiasan |
| 7 | Bukan semua pill | Status jam buka berupa titik hangat kecil + teks tenang. Nested radius math di atas grid 4px: kontrol `8–10px`, kartu `12–16px`, drawer/modal `16–20px`, `inner = outer - padding >= 4px` | `rounded-full` untuk semua chip/status/kartu, radius seragam di semua elemen, nilai spacing di luar grid 4px (`mt-[13px]`, `py-[11px]`) |
| 8 | Hover & transisi tenang | Perubahan warna/permukaan + hairline dalam `120–180ms` dengan satu kurva `cubic-bezier(0.22, 1, 0.36, 1)`. Properti dibatasi: `color`, `background-color`, `border-color`, `opacity`, `transform` | `transition-all`, `hover:scale` memantul pada kartu, spring berlebihan, animasi `width`/`height`/`top`/`left`/blur besar |
| 9 | Tanpa animasi loop dekoratif | Motion hanya muncul untuk menjelaskan scroll, perubahan state, atau perpindahan halaman | Marquee teks berjalan terus, kursor partikel, uap kopi loop, `animate-pulse`/`animate-ping` pada elemen non-live |
| 10 | Disiplin aset AI | Full AI generator tanpa teks/logo/watermark di dalam gambar (logo `KOPILUR` cup 3D dari tekstur UV vektor bersih). Tepi latar cutout bersih/soft edge mask. WebP `< 120 KB` cutout, `< 150 KB` foto ruang | Prompt `film grain` / `paper grain` / `mottled texture`, teks/logo buatan AI, PNG berat tanpa kompresi |

---

## 3. Sistem Token & Foundation

Arsitektur 3 lapis: **Primitive** (nilai mentah) → **Semantic** (peran permukaan/teks di Dark Warm & Light Warm) → **Component** (radius, tinggi, durasi, layer).

### 3.1 Palet Warna & Verifikasi Kontras (WCAG 2.1 AA)

Semua rasio kontras dihitung dengan rumus luminansi relatif WCAG 2.1.

#### Tangga Dark Warm (Act 0, Act 1, Act 2, Act 3, Footer)

| Peran | Hex | Dipakai Pada | Kontras Terukur |
| :--- | :--- | :--- | :--- |
| Deepest surface | `#12110F` | Preloader (Act 0), latar dasar Hero (Act 1), Footer | Basis |
| Page background | `#161513` | Kanvas Act 2–3 | Basis |
| Card / panel | `#1C1A18` | Kartu kontrol/panel di area gelap, overlay 404 gelap | Basis |
| Raised surface | `#262421` | Hover baris, tombol sekunder gelap, input gelap | Basis |
| Hairline | `rgba(239, 233, 222, 0.08)` | Garis batas tenang 1px (`primary` 8%) | Dekoratif |
| Hairline strong | `rgba(239, 233, 222, 0.16)` | Border hover / kontrol aktif | Dekoratif |
| Primary text | `#EFE9DE` | Wordmark, judul, teks utama, tombol cream fill | `15.62:1` (`#12110F`), `15.10:1` (`#161513`), `14.36:1` (`#1C1A18`), `12.81:1` (`#262421`) |
| Secondary text | `#AAA398` | Paragraf, catatan rasa, link nav inaktif | `7.55:1` (`#12110F`), `7.30:1` (`#161513`), `6.94:1` (`#1C1A18`) |
| Muted text (base) | `#8A847A` | Meta/caption di atas `#12110F`, `#161513`, `#1C1A18` | `5.09:1` (`#12110F`), `4.92:1` (`#161513`), `4.68:1` (`#1C1A18`) |
| Muted text (raised) | `#999288` | Meta/caption di atas permukaan `#262421` (lebih terang agar tetap AA) | `5.03:1` (`#262421`) |
| Accent ink (dark) | `#E06D60` | Teks aksen kecil/indikator teks di atas tema gelap (karena `#B9382C` hanya `3.29:1` di `#12110F`) | `5.86:1` (`#12110F`), `5.67:1` (`#161513`), `5.39:1` (`#1C1A18`), `4.81:1` (`#262421`) |
| Semantic positive | `#4CC38A` | Titik status buka (hangat/tenang) atau feedback tersalin | `8.52:1` (`#12110F`), `8.24:1` (`#161513`) |
| Semantic negative | `#E5484D` | Pesan error pada permukaan gelap | `4.82:1` (`#12110F`) |

#### Tangga Light Warm (Act 4, `/menu`, `/menu/:slug`, `/tentang`, `CartDrawer`, `Modal WA`)

| Peran | Hex | Dipakai Pada | Kontras Terukur |
| :--- | :--- | :--- | :--- |
| Page background | `#F7F4EE` | Kanvas utama Act 4, `/menu`, `/menu/:slug`, `/tentang` | Basis |
| Card / panel | `#FDFBF7` | Kartu menu, drawer keranjang, modal pratinjau WA | Basis |
| Raised surface | `#EFE9DF` | Input, chip/tab inaktif, pita penutup Act 4, area foto | Basis |
| Hairline | `rgba(31, 27, 22, 0.08)` | Garis batas kartu/divider (`primary` 8%) | Dekoratif |
| Hairline strong | `rgba(31, 27, 22, 0.16)` | Border hover / fokus kontrol / garis input | Dekoratif |
| Primary text | `#1F1B16` | Judul, nama menu, harga `tabular-nums`, teks utama | `15.60:1` (`#F7F4EE`), `16.56:1` (`#FDFBF7`), `14.18:1` (`#EFE9DF`) |
| Secondary text | `#5E554A` | Deskripsi singkat, subjudul, label sekunder | `6.66:1` (`#F7F4EE`), `7.07:1` (`#FDFBF7`), `6.05:1` (`#EFE9DF`) |
| Muted text (AA) | `#6B6257` | Meta/caption kecil (pengganti `#7B7266` yang hanya `4.31:1` di `#F7F4EE` dan `3.92:1` di `#EFE9DF`) | `5.45:1` (`#F7F4EE`), `4.95:1` (`#EFE9DF`) |
| Semantic positive | `#15803D` | Feedback `Tersalin`, teks konfirmasi (`#16A34A` hanya `3.00:1`) | `4.57:1` (`#F7F4EE`), `4.85:1` (`#FDFBF7`) |
| Semantic negative | `#B91C1C` | Error validasi form checkout (`#DC2626` hanya `4.40:1`) | `5.89:1` (`#F7F4EE`), `6.26:1` (`#FDFBF7`) |

#### Aksen Tunggal Chrome (Terracotta)

| Token | Hex | Dipakai Pada | Kontras Terukur |
| :--- | :--- | :--- | :--- |
| `--color-accent` | `#B9382C` | Fill CTA utama (`Racik & pesan`, `Tambah ke keranjang`, `Buka WhatsApp`), seleksi aktif, teks aksen di Light Warm | `#FDFBF7` di `#B9382C` = `5.54:1`; `#EFE9DE` di `#B9382C` = `4.74:1`; `#B9382C` di `#F7F4EE` = `5.22:1`; di `#FDFBF7` = `5.54:1`; di `#EFE9DF` = `4.75:1` |
| `--color-accent-hover` | `#9E2C22` | State hover tombol utama terracotta | `#FDFBF7` di `#9E2C22` = `7.16:1`; `#9E2C22` di `#EFE9DF` = `6.13:1` |
| `--color-accent-active` | `#84241B` | State active/press tombol utama | `>= 8.0:1` dengan `#FDFBF7` |
| `--color-status-dot` | `#D48A45` | Titik hangat kecil `6px` di samping teks `Buka 08.00-22.00` (signature detail; **bukan** teks, hanya dot solid tanpa animasi pulse) | Non-teks dekoratif penanda status |

> **Aturan penggunaan `#B9382C` di Dark Warm:** Gunakan `#B9382C` sebagai **latar tombol** dengan teks `#FDFBF7` (`5.54:1`), atau garis indikator aktif tipis. Untuk **teks aksen** langsung di atas latar `#12110F`/`#161513`/`#1C1A18`, wajib pakai `--color-accent-ink-dark` (`#E06D60`, rasio `4.81–5.86:1`). Untuk tombol sekunder/tenang di tema gelap, boleh pakai fill `#EFE9DE` dengan teks `#12110F` (`15.62:1`).

### 3.2 Tipografi (2 Keluarga Saja)

Ganti `<link>` Google Fonts di [index.html](../index.html) menjadi berikut (`JetBrains Mono` dihapus):

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
  rel="stylesheet"
/>
```

#### Skala Tipe (Desktop 1440px → Mobile 360px)

| Peran | Keluarga | Ukuran | Line-Height | Bobot | Tracking | Catatan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Wordmark raksasa Act 1 | `Fraunces` | `clamp(4.25rem, 18vw, 15.5rem)` | `0.86` | `500` | `-0.03em` | Huruf kapital `KOPILUR` hanya sebagai identitas wordmark brand |
| Judul latar belakang varian Act 3 | `Fraunces` | `clamp(3.25rem, 11vw, 9.5rem)` | `0.90` | `400` | `-0.03em` | Di belakang cup 3D, kontras terkendali |
| Display judul section (`Ruang kami`, `/tentang`) | `Fraunces` | `clamp(2.25rem, 4.5vw, 3.75rem)` | `1.06` | `400` | `-0.02em` | Maks `18–22ch` per baris |
| Judul halaman (`/menu`, `/menu/:slug`) | `Fraunces` | `clamp(2rem, 3.2vw, 2.75rem)` | `1.10` | `400` | `-0.02em` | Sentence case, tanpa titik akhir |
| Heading kartu / subjudul editorial | `Plus Jakarta Sans` | `1.125rem` (`18px`) | `1.35` | `500` | `0` | Bukan serif agar daftar menu cepat dipindai |
| Harga utama (detail/drawer) | `Plus Jakarta Sans` | `1.5rem–1.75rem` (`24–28px`) | `1.1` | `500` | `-0.01em` | Wajib `font-variant-numeric: tabular-nums` |
| Harga kartu menu | `Plus Jakarta Sans` | `0.9375rem` (`15px`) | `1.4` | `500` | `0` | Wajib `tabular-nums`, format seragam `Rp 22.000` |
| Body / paragraf | `Plus Jakarta Sans` | `0.9375rem–1rem` (`15–16px`) | `1.6` | `400` | `0` | Maks `60ch`, input mobile minimal `16px` agar iOS tidak auto-zoom |
| Nav, tombol, tab kategori | `Plus Jakarta Sans` | `0.875rem` (`14px`) | `1.2` | `500` | `0` | Sentence case, `whitespace-nowrap` |
| Meta, label kecil, counter | `Plus Jakarta Sans` | `0.75rem–0.8125rem` (`12–13px`) | `1.4` | `400` | `0.01em` | Counter preloader `001%`–`100%` pakai `tabular-nums` |
| Wordmark navbar | `Fraunces` | `1.125rem` (`18px`) | `1` | `500` | `-0.01em` | Tanpa gradasi, tanpa ikon tile |

**Larangan keras tipografi:** tidak ada bobot `700–900`, tidak ada `italic` untuk penekanan kata, tidak ada uppercase + wide tracking pada label, tidak ada font di bawah `12px` (kecuali label aksesibel tersembunyi).

### 3.3 Spacing (Grid 4px), Layout & Breakpoint

- **Skala spacing:** `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128` px. Nudges `2px` hanya untuk perataan optis ikon di dalam tombol kecil.
- **Padding komponen:** tombol/kontrol `8px–12px` vertikal × `16px–20px` horizontal; kartu menu `16px–20px`; panel/drawer `20px–24px`; gutter halaman desktop `32px`, tablet `24px`, mobile `16px`.
- **Container maksimum:** `1440px` (`max-w-[1440px] mx-auto`), dengan lebar baca teks `60ch` dan header/navbar tinggi tetap `64px` desktop (`56px` mobile).
- **Breakpoint (Desktop-first sesuai PRD):**
  - `>= 1280px` (1440px & 1280px): layout editorial penuh, 3D Cup aktif, grid `/menu` 3–4 kolom.
  - `768px – 1279px`: grid `/menu` 2–3 kolom, ukuran tipografi `clamp()` otomatis turun, 3D Cup tetap aktif `>= 768px` jika WebGL tersedia.
  - `< 768px` (target verifikasi sampai `360px`): 3D Cup otomatis diganti gambar 2D WebP, link navbar masuk ke sheet menu mobile, grid `/menu` 1 kolom (atau 2 kolom kompak bila `>= 420px`), CTA `/menu/:slug` menempel (*sticky*) di bawah layar dengan `padding-bottom: env(safe-area-inset-bottom)`. Horizontal overflow wajib `0px` di `360px`, `768px`, `1280px`, dan `1440px`.

### 3.4 Nested Radius Math

| Elemen | Token Radius | Nilai | Contoh Anak di Dalamnya |
| :--- | :--- | :--- | :--- |
| Keycap, tag kecil, badge angka | `--radius-xs` | `6px` | — |
| Tombol, input, tab aktif, kontrol stepper | `--radius-control` | `8px` (opsional `10px` pada tombol hero `48px`) | Ikon `16px` tanpa bingkai |
| Kartu menu, blok info, panel kustomisasi | `--radius-card` | `16px` | Padding `12px` → slot gambar cutout `radius = max(4, 16 - 12) = 4px` (atau padding `8px` → `radius = 8px`) |
| `CartDrawer` & `Modal Preview WA` | `--radius-panel` | `20px` (drawer: sisi kiri `rounded-l-[20px]`, mobile sheet atas `rounded-t-[20px]`) | Padding `12px` → baris item `radius = 8px` |
| Bingkai foto editorial Act 4 | Khusus `Act 4` | Variatif sesuai koreografi Café Troebel: persegi panjang `4px`, rounded vertical `16px`, oval/pil `999px` (tinggi > lebar), lingkaran `999px` (1:1) | Foto `object-cover` tanpa caption di bawahnya |

### 3.5 Depth, Z-Index & Motion Tokens

- **Depth:**
  - Dark Warm: tangga permukaan + hairline 8% saja (tanpa drop shadow). Tombol gelap sekunder dapat memakai `inset 0 1px 0 rgba(239, 233, 222, 0.10)`.
  - Light Warm: kartu datar dengan hairline 8% (`0 1px 2px rgba(31, 27, 22, 0.05)` hanya saat kartu terangkat/dropdown); drawer/modal memakai `0 12px 32px rgba(31, 27, 22, 0.12)`.
- **Z-Index Scale:**

| Layer | Nilai | Penggunaan |
| :--- | :--- | :--- |
| Base canvas | `0` | Latar Dark Warm / Light Warm |
| Behind-cup editorial type | `10` | Wordmark `KOPILUR` Act 1 & judul varian Act 3 di belakang cup 3D |
| 3D Canvas / Fallback 2D | `20` | Layer WebGL tetap (`position: fixed` **hanya** selama Act 1–3, di-unmount/unpin sebelum Act 4) |
| Foreground copy & CTA | `30` | Sub-tagline Hero, manifesto Act 2, info rasa/harga/CTA Act 3, teks sticky Act 4 |
| Pita penutup & Footer | `40` | Act 4 transisi ke Footer |
| Navbar | `50` | Header global fixed |
| Sticky Mobile CTA (`/menu/:slug`) | `60` | Bar tambah keranjang di mobile |
| Drawer backdrop | `70` | Backdrop gelap `rgba(18, 17, 15, 0.56)` |
| `CartDrawer` & Menu Mobile | `80` | Panel slide-in kanan / sheet |
| Modal Preview WA | `90` | Dialog pratinjau pesan di atas drawer |
| Preloader (Act 0) | `100` | Aktif saat load pertama, hilang dari DOM/pointer-events setelah 100% |

- **Motion Tokens (satu kurva di seluruh app):**
  - Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-kopilur`).
  - Hover / press / toggle: `120–180ms` (standar `160ms`). Press scale: `0.98`.
  - Menu / popover / toast feedback: `160–220ms` (standar `200ms`).
  - Entrance / drawer / modal: `300–450ms` (rise `8px` pada enter).
  - Scroll scrub (GSAP + Lenis): hanya menganimasikan `x`, `y`, `scale`, `rotation`, dan `autoAlpha`.
  - **`prefers-reduced-motion: reduce`:** matikan Lenis, lewati Preloader instan, nonaktifkan scrub & rotasi 3D, tampilkan gambar 2D WebP diam dan seluruh konten langsung terbaca.

### 3.6 Token CSS Siap Tempel (`src/styles/tokens.css`)

Mengganti total file lama [tokens.css](../src/styles/tokens.css) (menghapus token roastery dan `JetBrains Mono`):

```css
@import "tailwindcss";

@theme {
  /* === PRIMITIVE: Warm Neutral Ramp (Dark) === */
  --color-dark-deepest: #12110f;
  --color-dark-page: #161513;
  --color-dark-card: #1c1a18;
  --color-dark-raised: #262421;
  --color-dark-text: #efe9de;
  --color-dark-text-secondary: #aaa398;
  --color-dark-text-muted: #8a847a;
  --color-dark-text-muted-raised: #999288;

  /* === PRIMITIVE: Warm Neutral Ramp (Light) === */
  --color-light-page: #f7f4ee;
  --color-light-card: #fdfbf7;
  --color-light-raised: #efe9df;
  --color-light-text: #1f1b16;
  --color-light-text-secondary: #5e554a;
  --color-light-text-muted: #6b6257;

  /* === PRIMITIVE: Brand Accent (Terracotta) & Semantic === */
  --color-terracotta: #b9382c;
  --color-terracotta-hover: #9e2c22;
  --color-terracotta-active: #84241b;
  --color-terracotta-ink-dark: #e06d60;
  --color-status-warm: #d48a45;

  --color-positive-dark: #4cc38a;
  --color-negative-dark: #e5484d;
  --color-positive-light: #15803d;
  --color-negative-light: #b91c1c;

  /* === TYPOGRAPHY (maks 2 keluarga) === */
  --font-display: "Fraunces", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;

  /* === RADIUS === */
  --radius-xs: 0.375rem;      /* 6px */
  --radius-control: 0.5rem;   /* 8px */
  --radius-control-lg: 0.625rem; /* 10px */
  --radius-card: 1rem;        /* 16px */
  --radius-panel: 1.25rem;    /* 20px */

  /* === MOTION === */
  --ease-kopilur: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 160ms;
  --duration-mid: 200ms;
  --duration-enter: 400ms;
}

:root {
  /* Semantic default (Light Warm — /menu, /menu/:slug, /tentang, Act 4) */
  --bg-page: var(--color-light-page);
  --bg-card: var(--color-light-card);
  --bg-raised: var(--color-light-raised);
  --text-primary: var(--color-light-text);
  --text-secondary: var(--color-light-text-secondary);
  --text-muted: var(--color-light-text-muted);
  --border-hairline: rgba(31, 27, 22, 0.08);
  --border-strong: rgba(31, 27, 22, 0.16);
  --accent-bg: var(--color-terracotta);
  --accent-bg-hover: var(--color-terracotta-hover);
  --accent-bg-active: var(--color-terracotta-active);
  --accent-ink: var(--color-terracotta);
  --shadow-floating: 0 12px 32px rgba(31, 27, 22, 0.12);
  --shadow-subtle: 0 1px 2px rgba(31, 27, 22, 0.05);
}

[data-theme="dark"] {
  /* Semantic Dark Warm — Act 0-3 & Footer */
  --bg-page: var(--color-dark-page);
  --bg-card: var(--color-dark-card);
  --bg-raised: var(--color-dark-raised);
  --text-primary: var(--color-dark-text);
  --text-secondary: var(--color-dark-text-secondary);
  --text-muted: var(--color-dark-text-muted);
  --border-hairline: rgba(239, 233, 222, 0.08);
  --border-strong: rgba(239, 233, 222, 0.16);
  --accent-ink: var(--color-terracotta-ink-dark);
  --shadow-floating: none;
  --shadow-subtle: none;
}

@layer base {
  html {
    background-color: var(--color-dark-deepest);
    color: var(--text-primary);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  body {
    overflow-x: clip;
  }

  /* Fokus keyboard selalu jelas di tema terang maupun gelap */
  :focus-visible {
    outline: 2px solid var(--color-terracotta);
    outline-offset: 2px;
  }
}

.font-display {
  font-family: var(--font-display);
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}

/* Smooth scrolling Lenis */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

/* Respect prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 4. Koreografi 5 Act Beranda (`/`)

Aliran vertikal Beranda berpindah dari **Dark Warm (Act 0–3)** ke **Light Warm (Act 4)**, lalu ditutup **Footer Dark Warm**. Tidak ada radial glow atau color wash di belakang Hero maupun Act 2–3.

```
[Act 0: Preloader #12110F] -> [Act 1: Hero + 3D Cup jatuh]
  -> [Act 2: Manifesto kiri + Cup 3D berputar ke kanan]
  -> [Act 3: Showcase 7 Varian (Cup 3D kembali ke tengah) -> HARD STOP & UNPIN]
  -> [Act 4: Ruang kami (Light Warm #F7F4EE, teks diam + 12 foto parallax)]
  -> [Pita penutup lengkung #EFE9DF -> Footer #12110F]
```

### Act 0 — Preloader (KVART)
- **Latar:** solid `#12110F` (`z-index: 100`), memenuhi `100svh`.
- **Visual:** wordmark `KOPILUR` (`Fraunces`, `500`, outline `1px solid rgba(239,233,222,0.28)`) yang terisi krem `#EFE9DE` dari bawah ke atas (atau kiri ke kanan) memakai `clip-path: inset(...)` yang mengikuti progres muat aset.
- **Counter:** kanan bawah (`bottom: 24px`, `right: 32px` desktop; `16px` mobile), `Plus Jakarta Sans` `14px` `tabular-nums`, format `001%` → `100%`, warna `#AAA398`.
- **Durasi & keluar:** maksimal `1.4s` (jangan tahan user bila aset sudah siap). Saat mencapai `100%`, layar geser/fade (`autoAlpha: 0`, `y: -24px`, `400ms`, `--ease-kopilur`) lalu di-unmount agar tidak memakan pointer events.
- **Reduced motion & route sekunder:** dilewati instan pada `prefers-reduced-motion: reduce` dan hanya dijalankan sekali per kunjungan awal di `/`.

### Act 1 — Hero (KVART + 3D Cup Jatuh)
- **Latar:** solid `#12110F`, tinggi `100svh` (tanpa dead empty band). Pencahayaan hanya berasal dari *key light* studio hangat dan *rim light* netral di dalam scene Three.js untuk membentuk siluet cup.
- **Komposisi lapisan:**
  1. `z-10`: Wordmark `KOPILUR` lebar penuh (`Fraunces`, `#EFE9DE`, bobot `500`, `-0.03em`) di tengah optis layar.
  2. `z-20`: Cup 3D (`HeroCup3D`) jatuh dari `y: -18vh` ke posisi tengah dengan *ease-out* tenang (`--ease-kopilur`, **bukan** bounce kartun), berinteraksi kedalaman dengan wordmark raksasa. Cursor tilt halus opsional di desktop (maks `±6°`).
  3. `z-30`: Sub-tagline kiri bawah (`Kopi lokal hangat dari sudut jalan, siap diambil sebelum aktivitasmu mulai` — `Plus Jakarta Sans`, `15px`, `#AAA398`, maks `32ch`), 2 aksi ringan (`Lihat menu` terracotta `#B9382C` + `Jelajahi suasana` sekunder garis `#EFE9DE/16%`), dan petunjuk scroll tenang di kanan bawah / tengah bawah (`Scroll untuk jelajah`, `13px`, `#8A847A`, ikon panah `16px` statis — **bukan** memantul loop).
- **Performa:** teks wordmark dan CTA harus terbaca `< 0.5s` (tidak menunggu `.glb` selesai); selama `.glb` belum siap, tampilkan placeholder WebP `kopi-susu-sedulur.webp` di posisi yang sama agar tidak terjadi lonjakan layout (CLS `= 0`).

### Act 2 — Intro & Rotasi 3D ke Kanan (KVART)
- **Latar:** `#161513` (transisi mulus dari `#12110F` lewat blok latar solid). Tinggi `100svh–130svh` untuk ruang scrub yang tenang.
- **Koreografi GSAP ScrollTrigger (`scrub: 1`):**
  - Cup 3D bergerak turun dan bergeser dari tengah ke sisi kanan (`x: +26%` desktop).
  - Cup berputar dan miring (`rotationX: ~38°`, `rotationY: ~25°`) memperlihatkan bagian atas minuman (latte art / crema / es).
- **Konten sisi kiri (`max-w-[440px]`, `z-30`):**
  - Label kecil sentence case: `Tentang KOPILUR` (`13px`, `#E06D60` atau `#AAA398`).
  - Headline `Fraunces` (`400`, `40–48px`): `Seduhan jujur untuk hari yang panjang`
  - Paragraf ringkas (2–3 kalimat, `#AAA398`, `15–16px`): menjelaskan KOPILUR sebagai tempat singgah pelajar, mahasiswa, dan pekerja lokal dengan harga bersahabat dan pemesanan cepat tanpa antre via WhatsApp.
  - Tanpa kartu berlapis atau ikon dekoratif.

### Act 3 — Showcase 7 Varian Signature & Best Seller (KVART → `@webforge6`)
- **Arsitektur 3D — Opsi 1 (Shared 3D Cup):**
  - Cukup **1–2 mesh `.glb` terkompresi Draco (`< 2 MB` total)** yang dipakai ulang di Act 1–3.
  - Saat scroll melewati tiap varian, ganti material warna/tekstur permukaan cairan, derajat `roughness`/`metalness`, visibilitas es (jika relevan), dan tekstur label UV secara halus. Tidak pernah memuat 7 file `.glb` terpisah.
- **Tata letak per varian (scroll parallax editorial):**
  - Cup 3D bergerak kembali ke tengah viewport (`x: 0`).
  - **Kiri / tengah belakang (`z-10`):** Judul varian besar `Fraunces` (`400`, `clamp(3.25rem, 11vw, 9.5rem)`, warna `#EFE9DE` di opacity `0.14–0.22` atau kontras tegas di belakang cup tanpa memotong keterbacaan cup).
  - **Panel info kanan / bawah (`z-30`, maks `320px`):** indikator posisi tenang (`1 / 7` `tabular-nums`, tanpa pill), nama varian (`Fraunces` `28px` `#EFE9DE`), deskripsi rasa 1 baris (`#AAA398`), harga (`Plus Jakarta Sans` `20px` `500` `tabular-nums` `#EFE9DE`), dan CTA `Racik & pesan` (fill `#B9382C` atau link menuju `/menu/:slug`).
  - **Switcher manual:** daftar ringkas 7 nama varian (vertikal di tepi kiri desktop atau horizontal tergulir di tablet/mobile) dengan garis/titik indikator warna varian aktif (`2px` atau titik `6px`) agar pengunjung dapat langsung melompat ke varian pilihan tanpa scroll panjang.

#### Urutan Wajib 7 Varian Signature & Best Seller

| # | Nama Varian | Slug | Harga Acuan (Simulasi) | Warna Cairan / Material 3D | Aksen Indikator Varian* | Catatan Rasa Singkat |
| :- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Kopi Susu Sedulur | `kopi-susu-sedulur` | `Rp 20.000` | Cokelat karamel susu hangat (`#9C6B43`) | `#B9382C` (Terracotta) | Gula aren lembut, espresso seimbang |
| 2 | Matcha | `matcha` | `Rp 24.000` | Hijau matcha susu matte (`#567D56`) | `#2E5A44` (`#EFE9DE` `6.53:1`) | Pahit teh hijau halus, creamy |
| 3 | Taro | `taro` | `Rp 22.000` | Ungu susu lembut (`#8B729E`) | `#4F3B63` (`#EFE9DE` `8.13:1`) | Manis lembut talas, tekstur ringan |
| 4 | Americano | `americano` | `Rp 16.000` | Hitam amber tembus cahaya (`#26150E`) | `#5C4332` | Espresso bersih, akhir sedikit pahit |
| 5 | Karamel | `karamel` | `Rp 24.000` | Cokelat keemasan + swirl (`#B0723A`) | `#9A5218` (`#EFE9DE` `4.84:1`) | Manis karamel panggang, body sedang |
| 6 | Black Mont | `black-mont` | `Rp 25.000` | Gelap espresso dengan buih tipis krem (`#2D1C14` + `#D8C7B2`) | `#463228` | Dingin segar, aroma kopi kuat |
| 7 | Kopi Tubruk | `kopi-tubruk` | `Rp 12.000` | Hitam pekat + ampas/crema tipis (`#1B1410`) | `#3C3028` | Seduhan tradisional, bold tanpa susu |

*\*Aksen varian **hanya** hidup di material/tekstur cup 3D dan penanda kecil switcher aktif; seluruh tombol chrome tetap memakai `#B9382C` atau `#EFE9DE`.*  
*Catatan sinkronisasi: daftar contoh 4 varian pada [PRD.md](./PRD.md) bagian 7.1 perlu disesuaikan ke 7 varian di atas saat implementasi `src/data/menu.json`.*

#### Hard Stop & Unpin Bersih (Wajib)
- Pada `onLeave` dari ScrollTrigger terakhir Act 3 (varian ke-7, `Kopi Tubruk`), layer canvas 3D **wajib**:
  1. Berhenti merender loop `requestAnimationFrame` aktif (hemat GPU/baterai).
  2. Melepas posisi `fixed`/`pin` (berubah ke `position: absolute` di dasar wrapper Act 3 atau fade `autoAlpha: 0` lalu `display: none`).
  3. Menonaktifkan `pointer-events: none` sehingga **tidak pernah bocor** atau menutupi Act 4 dan Footer.
- Saat user scroll kembali ke atas (`onEnterBack`), layer 3D diaktifkan ulang dengan state varian ke-7.

#### Guardrail & Fallback 2D Otomatis
Aktifkan fallback gambar 2D WebP (tanpa memuat bundle `three`) apabila salah satu kondisi terpenuhi:
1. Lebar viewport `< 768px`.
2. `window.matchMedia('(prefers-reduced-motion: reduce)').matches` bernilai `true`.
3. Browser tidak mendukung WebGL, terjadi `webglcontextlost`, atau `.glb` gagal dimuat (`ErrorBoundary`).

Fallback memakai gambar cutout `/images/menu/<slug>.webp` dengan animasi `autoAlpha` dan `y` ringan (`<= 12px`) via GSAP (atau diam total pada reduced motion).

### Act 4 — Ruang Kami (Café Troebel)
- **Transisi:** batas tegas bersih dari `#161513` (Act 3) ke kanvas terang **Light Warm `#F7F4EE`** (tanpa gradien pelangi antar-section; cukup garis batas halus atau perubahan bidang langsung). Navbar otomatis berpindah ke mode Light Warm.
- **Teks tengah `sticky` / pinned:**
  - Container tinggi `~260–320vh` desktop (`auto` stacked pada mobile `< 768px` agar tidak terasa panjang berlebihan).
  - Blok teks berada di tengah layar (`max-w-[460px]`, `text-center`, `z-30`, dengan latar scrim tipis optis `#F7F4EE/85%` hanya bila ada foto melintas dekat):
    - Label kecil sentence case: `Ruang kami` (`13px`, `#6B6257`).
    - Judul `Fraunces` (`400`, `clamp(2.25rem, 4.5vw, 3.75rem)`, `#1F1B16`): `Di sudut jalan, dekat sedulur`
    - Deskripsi 2 baris (`15–16px`, `#5E554A`): `Teras untuk udara sore, depan bar untuk obrolan singkat, dan ruang duduk yang tenang buat nugas sampai malam`
- **12 foto editorial AI dengan bingkai variatif:**
  - Meluncur parallax halus (`y` scrub berbeda kecepatan, tanpa `rotation` liar) di sisi kiri dan kanan mengelilingi teks diam, tidak menutupi keterbacaan judul.
  - Campuran 4 bentuk bingkai: **persegi panjang (`radius 4px`)**, **rounded vertical (`radius 16px`, rasio `3:4`)**, **oval/pil vertikal (`radius 999px`, rasio `3:4`)**, dan **lingkaran (`radius 999px`, rasio `1:1`)**.
  - **Tanpa caption atau deskripsi di bawah foto** (cukup `alt` yang akurat untuk aksesibilitas).
- **Pita lengkung penutup & Footer:**
  - Di bawah Act 4, pita lengkung hangat lembut (`#EFE9DF` dengan kurva SVG tunggal bersih ke `#12110F`) memuat info jadwal dan akses cepat: `Buka setiap hari 08.00-22.00`, 1 baris deskripsi singkat, dan tombol utama `Lihat semua menu` (`#B9382C` → `/menu`).
  - Dilanjutkan `Footer` Dark Warm `#12110F`.

---

## 5. Spesifikasi Halaman Sekunder & Komponen Global

### 5.1 Halaman `/menu` (FreshMart dalam Light Warm Ramp)
- **Tema:** Light Warm (`#F7F4EE` page, `#FDFBF7` card, `#EFE9DF` raised).
- **Header ringkas:** judul `Menu kami` (`Fraunces` `400`, `36–44px`), subjudul 1 baris (`Pilih minuman, atur racikan, lalu kirim pesan ke WhatsApp`), dan penghitung hasil kanan (`12 menu` `tabular-nums`, `#6B6257`).
- **Bar filter & pencarian (1 baris desktop, tumpuk rapi mobile):**
  - Search bar (`height: 44px`, bg `#FDFBF7`, hairline `#1F1B16/16%`, radius `8px`, ikon `Search` `16px` stroke `1.5`, placeholder `Cari menu atau rasa`).
  - Tab kategori sentence case (`Semua`, `Kopi Susu`, `Espresso`, `Non-Kopi`, `Camilan`): aktif = fill `#1F1B16` teks `#FDFBF7` (atau border bawah `#B9382C` 2px); inaktif = `#EFE9DF` teks `#5E554A`. Radius `8px` (bukan pill).
  - Dropdown sort harga (`Populer`, `Termurah`, `Termahal`), tinggi `44px`, radius `8px`.
- **Grid kartu menu:**
  - `4` kolom di `1440px`, `3` kolom di `1280px`, `2` kolom di `768px`, `1` kolom di `360px` (gap `20px` desktop, `16px` mobile).
  - Struktur kartu (`bg: #FDFBF7`, `border: 1px solid var(--border-hairline)`, `radius: 16px`, `padding: 12px`, `inner media radius: 8px` dengan latar `#EFE9DF` dan rasio `4:5` / `1:1` konsisten):
    - Gambar cutout WebP (`object-contain`, padding `12px`, hover **hanya** warna border/surface, tanpa `hover:scale` kartu).
    - Nama menu (`Plus Jakarta Sans` `500` `16px` `#1F1B16`) + harga sejajar kanan (`tabular-nums` `15px` `500`).
    - Deskripsi rasa 1–2 baris (`13px` `#5E554A`, tinggi seragam).
    - 2 aksi sejajar bawah: `Pilih racikan` (link/tombol sekunder menuju `/menu/:slug`, tinggi `40px`) dan `+ Tambah` (tombol utama `#B9382C`, tinggi `40px`, lebar minimum `96px`, `aria-label` menyebut nama menu).
- **Empty state (`0` hasil):** ikon `SearchX` `24px` `#6B6257`, teks `Tidak ada menu yang cocok dengan pencarian ini`, saran kata kunci tenang (`Kopi susu`, `Matcha`, `Taro`), dan tombol `Reset filter` (sekunder `#EFE9DF`).

### 5.2 Halaman `/menu/:slug` (Detail & Kustomisasi Dinamis)
- **Tema:** Light Warm (`#F7F4EE`).
- **Breadcrumb:** `Beranda / Menu / Kopi Susu Sedulur` (`13px`, `#6B6257`, separator `/` tipis — tanpa titik tengah berlebih).
- **Layout desktop (2 kolom asimetris `5:7` atau `1:1`, gap `48px`):**
  - **Kiri:** area visual `#EFE9DF` (`radius: 16px`, `padding: 32px`, `aspect-[4/5]`) menampilkan cutout WebP besar dan tajam dengan bayangan kontak netral tipis.
  - **Kanan:** judul `Fraunces` (`400`, `36–44px`), harga besar `tabular-nums` (`24–28px`, `500`), deskripsi rasa & komposisi (`15px`, `#5E554A`, maks `56ch`), daftar catatan rasa sebagai teks biasa dipisah koma (tanpa deretan pill).
  - **Panel kustomisasi** (`bg: #FDFBF7`, hairline 8%, `radius: 16px`, `padding: 20px`):
    - Pilihan `Ukuran` (`Regular 250ml` / `Large 350ml` dengan delta harga `+Rp 5.000`).
    - Pilihan `Suhu` (`Dingin` / `Panas`).
    - Pilihan `Tingkat es` (`Normal ice`, `Less ice`, `No ice`) — **otomatis disembunyikan dan di-reset** saat `Suhu = Panas`.
    - Pilihan `Tingkat gula` (`Normal sugar`, `Less sugar`, `No sugar`).
    - Untuk kategori `Camilan`: opsi es dan gula disembunyikan seluruhnya.
    - Setiap tombol opsi memakai radius `8px`, tinggi `44px`, border aktif `1px solid #B9382C` + latar tint tipis `#B9382C/8%` atau fill `#1F1B16` teks `#FDFBF7` (pilih satu pola konsisten).
  - **Bar aksi bawah panel (desktop):** stepper jumlah `-/+` (`1–20`, tinggi `48px`, `tabular-nums`) + tombol utama `Tambah ke keranjang` dengan harga `Rp 25.000` sejajar kanan di dalam tombol flex (`justify-between`, fill `#B9382C`, tinggi `48px`, `tabular-nums`).
- **Mobile (`< 768px`):** bar aksi `sticky bottom-0` (`bg: #FDFBF7`, `border-t`, `padding: 12px 16px calc(12px + env(safe-area-inset-bottom))`, tombol `>= 44px`).
- **Menu lainnya:** baris 3 kartu standar `/menu` di bagian bawah halaman (`gap: 20px`).

### 5.3 Halaman `/tentang`
- **Tema:** Light Warm (`#F7F4EE`).
- **Blok berurutan:**
  1. **Pembuka:** judul `Fraunces` (`400`, `40–52px`) `Kedai kecil untuk jeda di antara jadwalmu`, paragraf cerita KOPILUR (maks `60ch`).
  2. **3 sudut kedai:** grid 3 kolom (`Teras depan`, `Depan bar`, `Ruang duduk`) dengan foto `aspect-[4/3]` (`radius: 12px`), judul `18px`, deskripsi 2 baris. Tanpa emoji dan tanpa nomor `01 //`.
  3. **Lokasi & jam buka:** 2 kolom — alamat simulasi, jam buka `Buka 08.00-22.00` (dengan signature dot hangat), fasilitas (Wi-Fi, colokan, pick-up cepat dalam daftar baris biasa ber-ikon `lucide` `16px`), tombol `Buka di Maps` (`https://`, `rel="noopener noreferrer"`).
  4. **Model adopsi UMKM (3 langkah):** daftar bernomor karena memang urutan langkah (`1. Perbarui data menu`, `2. Bagikan tautan di bio`, `3. Terima pesanan rapi di WhatsApp`).
  5. **Disclaimer simulasi:** kotak tenang `#EFE9DF` (`radius: 12px`, `padding: 16px`) menyatakan KOPILUR adalah studi kasus orisinal tim untuk lomba ITC 9.0.

### 5.4 Halaman `404` (`NotFound`)
- **Tema:** Light Warm (`#F7F4EE`) agar selaras dengan halaman navigasi utama.
- **Konten rata tengah:** angka `404` (`Fraunces` `400`, `clamp(4rem, 10vw, 7rem)`, `#1F1B16`), judul `Halaman tidak ditemukan`, keterangan 1 baris (`Tautan mungkin sudah berubah atau menu tidak tersedia`), dan 2 tombol: `Kembali ke beranda` (`#B9382C`) dan `Lihat menu` (sekunder `#EFE9DF`).

### 5.5 Komponen Global

#### `Navbar`
- **Tinggi:** `64px` desktop, `56px` mobile, `z-index: 50`.
- **Mode adaptif:** Dark Warm transparan solid (`#12110F/92%` dengan hairline bawah `8%` setelah scroll) saat di Act 0–3; Light Warm (`#F7F4EE/94%` dengan hairline bawah `8%`) saat masuk Act 4, `/menu`, `/menu/:slug`, `/tentang`, dan `404`.
- **Elemen kiri → kanan (1 baris tenang):**
  - Kiri: wordmark `KOPILUR` (`Fraunces`, `18px`, `500`).
  - Tengah-kiri (desktop): penanda status signature — titik hangat `6px` (`#D48A45`, statis tanpa pulse) + teks `Buka 08.00-22.00` (`13px`, `tabular-nums`, warna sekunder).
  - Kanan (desktop): link `Tentang`, link `Menu`, dan tombol `Keranjang` (`radius: 8px`, tinggi `36px`, hairline 16%, menampilkan ikon `ShoppingBag` `16px` + teks `Keranjang` + hitungan `tabular-nums` dalam teks tenang, bukan pill menyala).
  - Mobile (`< 768px`): wordmark kiri, tombol `Keranjang` + tombol ikon `Menu` (`44×44px`) kanan. Status jam buka ikut ditampilkan di bagian bawah sheet menu mobile dan di Footer.

#### `CartDrawer`
- **Wadah:** panel kanan `max-w-[440px]` `w-full` (`rounded-l-[20px]` desktop, full-height mobile) + backdrop `rgba(18, 17, 15, 0.56)` (`z-70`/`z-80`), tema Light Warm (`#FDFBF7`).
- **Kontrol scroll:** wajib panggil `lenis.stop()` saat buka dan `lenis.start()` saat tutup; beri atribut `data-lenis-prevent` pada area daftar item; tutup via tombol `X`, klik backdrop, atau tombol `Escape`.
- **Isi:**
  - Header (`Keranjang`, jumlah item, tombol tutup `40×40px` `aria-label="Tutup keranjang"`).
  - Daftar item (`radius: 8px`, padding `12px`, hairline): thumbnail cutout `56×56px` (`bg: #EFE9DF`, `radius: 6px`), nama, detail racikan (`Large, Dingin, Less ice, Less sugar`), stepper `-/+` (`1–20`, tombol `32×32px` desktop / `36×36px` mobile), tombol hapus teks/ikon, harga baris `tabular-nums` (dihitung ulang dari `menu.json`).
  - Tombol teks `Kosongkan keranjang` saat item `> 0`.
  - Form checkout (validasi inline `#B91C1C`, font input minimal `16px` di mobile, disimpan di state memori saja — **bukan** `localStorage`): `Nama` (`max 60`), `Tipe pesanan` (`Ambil di kedai` / `Antar lokal`), `Jam ambil` atau `Alamat antar` (`max 160`), `Catatan` (`max 120`, opsional).
  - Ringkasan bawah (`border-t`): `Subtotal` dan `Total` (`tabular-nums`, `18px` `500`), tombol penuh `Pratinjau pesan WhatsApp` (`#B9382C`, tinggi `48px`, `radius: 8px`).
  - Empty state: ikon `ShoppingBag` `24px`, teks `Keranjang masih kosong`, tombol `Lihat menu`.

#### `Modal Preview WhatsApp`
- **Wadah:** dialog terpusat `max-w-[520px]` (`radius: 20px`, `bg: #FDFBF7`, `padding: 24px`, `z-90`), `role="dialog"`, `aria-modal="true"`.
- **Isi:**
  - Judul `Pratinjau pesan WhatsApp` (`Fraunces` `24px` `400`).
  - Baris peringatan tenang (`bg: #EFE9DF`, `radius: 8px`, `padding: 10px 12px`): `Nomor simulasi demo untuk studi kasus ITC 9.0`.
  - Kotak teks pesan (`bg: #F7F4EE`, `border: 1px solid var(--border-hairline)`, `radius: 8px`, `padding: 16px`, `Plus Jakarta Sans` `14px`, `white-space: pre-wrap`, `max-h-[260px] overflow-y-auto`, `data-lenis-prevent`).
  - Jika panjang URL `wa.me` melebihi `1.800` karakter: tampilkan catatan ramah `#B91C1C` untuk memakai tombol `Salin pesan`.
  - Dua tombol bawah: `Salin pesan` (sekunder `#EFE9DF`, berubah ke `Tersalin` selama `2s` dengan warna teks `#15803D`) dan `Buka WhatsApp` (`<a>` tag `https://wa.me/...`, `rel="noopener noreferrer"`, fill `#B9382C`).

#### `Footer`
- **Tema:** Dark Warm `#12110F`, `border-t: 1px solid rgba(239, 233, 222, 0.08)`, padding `64px 0 32px`.
- **Grid 4 kolom desktop (`1` kolom mobile, gap `32px`):**
  1. Brand: wordmark `KOPILUR` (`Fraunces` `20px`), tagline 1 kalimat `#AAA398`, penanda status `Buka 08.00-22.00` (dot hangat `#D48A45`).
  2. Navigasi: `Beranda`, `Menu`, `Tentang`.
  3. Lokasi & kontak simulasi: alamat simulasi (jalan & kawasan saja), nomor WhatsApp simulasi, email `.example`.
  4. Keterangan proyek: `Studi kasus brand simulasi untuk Web Development ITC 9.0`, tautan repository GitHub (`https://`, `rel="noopener noreferrer"`).
- **Baris hak cipta bawah:** hairline atas 8%, teks `#8A847A` `13px` — tanpa dekorasi berlebih.

---

## 6. Tabel State Komponen

Semua transisi memakai `var(--duration-fast)` (`160ms`) dan `var(--ease-kopilur)`. **Tidak ada `transition-all`**.

| Komponen | Default | Hover | Active / Press | Focus-visible | Disabled | Empty | Error |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Tombol utama (Terracotta) | bg `#B9382C`, teks `#FDFBF7` | bg `#9E2C22` | bg `#84241B`, `scale(0.98)` | `outline 2px #B9382C`, offset `2px` | bg `#EFE9DF` (light) / `#262421` (dark), teks muted, `cursor-not-allowed` | — | — |
| Tombol utama gelap (Cream) | bg `#EFE9DE`, teks `#12110F` | bg `#E4DDD0` | `scale(0.98)` | `outline 2px #EFE9DE`, offset `2px` | bg `#262421`, teks `#8A847A` | — | — |
| Tombol sekunder (Light) | bg `#EFE9DF`, teks `#1F1B16`, border hairline | bg `#E6DFD3`, border strong | `scale(0.98)` | `outline 2px #B9382C`, offset `2px` | opacity `0.5`, `cursor-not-allowed` | — | — |
| Tombol sekunder (Dark) | bg `#262421`, teks `#EFE9DE`, border hairline | bg `#2F2C28`, border strong | `scale(0.98)` | `outline 2px #EFE9DE`, offset `2px` | opacity `0.5`, `cursor-not-allowed` | — | — |
| Input / Search bar | bg `#FDFBF7`, border `16%`, teks `#1F1B16`, placeholder `#6B6257` | border `28%` | border `#B9382C` | `outline 2px #B9382C`, offset `0` | bg `#EFE9DF`, teks `#6B6257` | Placeholder singkat (`Cari menu`) | border `#B91C1C`, pesan error `13px` `#B91C1C` tepat di bawah input |
| Tab kategori | bg `#EFE9DF`, teks `#5E554A` | bg `#E6DFD3`, teks `#1F1B16` | bg `#1F1B16`, teks `#FDFBF7` | `outline 2px #B9382C`, offset `2px` | — | — | — |
| Kartu menu (`/menu`) | bg `#FDFBF7`, border `8%`, radius `16px` | border `16%`, bg `#FFFFFF` (tanpa scale) | — | `outline 2px #B9382C`, offset `2px` pada link/tombol di dalamnya | — | Empty state global `0` hasil + tombol `Reset filter` | Fallback gambar placeholder `#EFE9DF` jika gagal load |
| Stepper `-/+` | bg `#EFE9DF`, teks `#1F1B16`, `tabular-nums` | bg `#E6DFD3` | `scale(0.96)` | `outline 2px #B9382C`, offset `2px` | tombol `+` nonaktif di qty `20`, teks `#6B6257` | Qty `0` menghapus baris di keranjang | — |
| Link Navbar | teks `#AAA398` (dark) / `#5E554A` (light) | teks primary | teks primary | `outline 2px` accent, offset `4px` | — | — | — |
| Opsi racikan (`/menu/:slug`) | bg `#FDFBF7`, border `16%`, teks `#1F1B16` | border `28%`, bg `#EFE9DF/50%` | bg `#B9382C/8%`, border `#B9382C`, teks `#1F1B16` | `outline 2px #B9382C`, offset `2px` | Opsi `Es` disembunyikan saat `Panas` | — | — |

---

## 7. Daftar Aset AI & Resep Prompt (Full AI Generator)

### Aturan Global Prompt Aset AI
1. **Dilarang keras:** menulis kata `text`, `logo`, `label`, `watermark`, `brand name`, `typography`, `film grain`, `paper grain`, `noise`, `vintage grain`, `mottled texture`.
2. **Logo KOPILUR pada cup 3D:** **bukan** dibuat oleh AI generator; buat file tekstur UV bersih (`2048×1024px`, latar transparan/krem `#EFE9DE`, wordmark `KOPILUR` `Fraunces` `#1F1B16`) di Figma/SVG lalu tempel ke material mesh `.glb`.
3. **Cutout menu:** generate dengan latar polos seragam (`#EFE9DF` atau putih bersih), hapus latar dengan tepi halus (*soft edge mask* agar pinggiran gelas bening dan es tidak bergerigi), ekspor **WebP transparan `< 120 KB/file`**, resolusi `800×1000px` (`4:5`, 2× ukuran tampil).
4. **Foto ruang:** pencahayaan *warm daylight / golden hour*, sudut pandang natural setinggi mata, ekspor **WebP `< 150 KB/file`**, sisi panjang `1200px` (2× ukuran tampil). Semua file disimpan lokal di `public/`.

### 7.1 Aset 3D & Tekstur UV (`public/models/` & `public/textures/`)

| File | Spesifikasi | Resep Prompt / Instruksi Pembuatan |
| :--- | :--- | :--- |
| `kopilur-cup.glb` (Mesh utama) | Draco-compressed, `< 1.4 MB`, maks `15k` tris, UV unwrapped rapi pada area badan gelas & permukaan atas cairan sebagai **material slot terpisah** (`cup_body`, `cup_label_uv`, `drink_surface`, `ice_layer`, `cup_rim`) | Prompt Meshy/Tripo3D: *"Single minimalist ceramic and clear coffee shop tumbler cup, clean cylindrical slight taper silhouette, smooth surface, separate inner liquid top disc, no lid, studio product modeling, neutral matte clay render, clean topology, centered origin. No text, no logo, no letters, no watermark."* |
| `kopilur-ceramic-cup.glb` *(Opsional mesh ke-2)* | Draco-compressed, `< 0.6 MB`, khusus varian panas / `Kopi Tubruk` (total gabungan tetap `< 2 MB`) | Prompt Meshy/Tripo3D: *"Single low handleless artisanal dark stoneware coffee cup with thick rim, subtle handmade curve, flat base, clean inner liquid disc, smooth matte ceramic geometry, centered origin. No text, no logo, no watermark."* |
| `cup-label-uv.webp` | `2048×1024px`, `< 80 KB`, dibuat manual di Figma/SVG (bukan AI) | Latar transparan/krem `#EFE9DE`, wordmark `KOPILUR` tipis (`Fraunces` `500`), hairline atas-bawah halus, nama varian dinamis dapat ditempel via canvas texture opsional. |
| `env-studio.hdr` *(opsional ringan)* | `< 200 KB` (atau ganti dengan `RoomEnvironment` bawaan Three.js untuk `0 KB` tambahan) | Rekomendasi: pakai `RoomEnvironment` + 1 `DirectionalLight` hangat (`#FFF1DC`) + 1 `RimLight` netral dingin tipis agar cup 3D tajam tanpa glow latar belakang. |

### 7.2 Cutout WebP Menu (`public/images/menu/*.webp`, `< 120 KB`)

Semua prompt memakai sufiks tetap ini (dilarang menambah kata grain/teks/logo):
> `Studio product photography, eye-level slight 12-degree elevated angle, single subject centered with generous margin, crisp natural side lighting, soft realistic contact shadow, plain uniform light warm cream #EFE9DF background, clean sharp glass edges, photographic realism. No text, no letters, no logo, no straw wrapper, no watermark.`

| # | File WebP | Peran | Deskripsi Subjek Prompt (di depan sufiks tetap) |
| :- | :--- | :--- | :--- |
| 1 | `kopi-susu-sedulur.webp` | Signature 1 + fallback Hero | *"Single iced palm sugar milk coffee in a clear minimalist glass cup, distinct layered amber espresso floating over creamy ivory milk and subtle caramel palm sugar swirl at bottom, clear ice cubes"* |
| 2 | `matcha.webp` | Signature 2 | *"Single iced matcha latte in a clear minimalist glass cup, vivid earthy sage green whisked matcha layered cleanly over creamy off-white milk, clear ice cubes"* |
| 3 | `taro.webp` | Signature 3 | *"Single iced taro milk latte in a clear minimalist glass cup, muted soft dusty purple taro cream blending gently into ivory milk, clear ice cubes"* |
| 4 | `americano.webp` | Signature 4 | *"Single iced americano in a clear minimalist glass cup, deep dark amber translucent espresso coffee with thin golden crema on top, crisp ice cubes"* |
| 5 | `karamel.webp` | Signature 5 | *"Single iced caramel latte in a clear minimalist glass cup, golden caramel drizzle on inner glass walls, layered espresso and warm milk, clear ice cubes"* |
| 6 | `black-mont.webp` | Signature 6 | *"Single cold espresso tonic signature drink in a clear minimalist glass cup, dark roasted coffee layered cleanly over sparkling clear base topped with silky light beige microfoam"* |
| 7 | `kopi-tubruk.webp` | Signature 7 | *"Single traditional Indonesian hot black coffee in a matte dark charcoal stoneware handleless cup, dark rich coffee surface with fine golden crema ring"* |
| 8 | `espresso-panas.webp` | Katalog `Espresso` | *"Single hot espresso shot in a small thick-rimmed warm beige ceramic demitasse cup with saucer, velvety hazelnut crema"* |
| 9 | `cokelat-hangat.webp` | Katalog `Non-Kopi` | *"Single hot dark chocolate drink in a matte warm stoneware mug, glossy rich cocoa surface with subtle thin milk foam"* |
| 10 | `roti-bakar-aren.webp` | Katalog `Camilan` | *"Single stack of thick golden-brown toasted brioche bread brushed with warm palm sugar glaze on a plain matte cream ceramic plate"* |
| 11 | `pisang-goreng-gula.webp` | Katalog `Camilan` | *"Three crisp golden fried banana fritters arranged neatly on a small minimalist cream stoneware plate, clean simple presentation"* |
| 12 | `kue-lapis-kopi.webp` | Katalog `Camilan` | *"One neat rectangular slice of coffee-tinted Indonesian layered cake on a flat matte off-white ceramic plate"* |

### 7.3 12 Foto Editorial Ruang Café Troebel (`public/images/space/*.webp`, `< 150 KB`)

Semua foto memakai sufiks tetap (tanpa teks/logo/grain):
> `Candid editorial architectural photography of a cozy modern Indonesian neighborhood coffee shop, warm afternoon golden hour sunlight, natural wood bar counter, matte ceramic cups, cream plaster walls, subtle dark walnut accents, crisp realistic shadows, clean natural tones. No text, no signage, no menus with letters, no logos, no watermark.`

| # | File WebP | Sudut | Bentuk Bingkai Act 4 | Rasio | Deskripsi Subjek Prompt (di depan sufiks tetap) |
| :- | :--- | :--- | :--- | :--- | :--- |
| 1 | `space-01-teras-pagi.webp` | Teras depan | Persegi panjang (`r-4`) | `4:3` | *"Small outdoor sidewalk wooden bench and two metal folding chairs outside a quiet coffee shop corner facade in soft morning light, potted green monstera"* |
| 2 | `space-02-teras-sore.webp` | Teras depan | Rounded vertical (`r-16`) | `3:4` | *"Close architectural view of sunlight shadows across a textured plaster storefront wall and wooden window ledge with an empty ceramic cup"* |
| 3 | `space-03-teras-pintu.webp` | Teras depan | Oval/pil vertikal (`r-999`) | `3:4` | *"Open dark timber doorway of a corner coffee shop framing warm wood interior seating and afternoon street light"* |
| 4 | `space-04-teras-jalan.webp` | Teras depan | Lingkaran (`r-999`) | `1:1` | *"Two iced coffee glasses resting on a narrow outdoor wooden ledge beside dappled tree shadows on concrete"* |
| 5 | `space-05-bar-tuang.webp` | Depan bar | Rounded vertical (`r-16`) | `3:4` | *"Barista hands pouring steamed milk smoothly into a matte stoneware cup at a walnut coffee bar, calm crisp indoor atmosphere"* |
| 6 | `space-06-bar-mesin.webp` | Depan bar | Persegi panjang (`r-4`) | `16:10` | *"Clean brushed steel espresso machine and wooden tamper resting on a tidy dark timber counter in warm directional side light"* |
| 7 | `space-07-bar-cangkir.webp` | Depan bar | Lingkaran (`r-999`) | `1:1` | *"Neat row of handmade matte beige and charcoal ceramic coffee cups stacked on a warm wooden bar shelf"* |
| 8 | `space-08-bar-saring.webp` | Depan bar | Oval/pil vertikal (`r-999`) | `3:4` | *"Clear glass pour-over server catching dark amber coffee drip beside a matte black gooseneck kettle on a wooden counter"* |
| 9 | `space-09-duduk-jendela.webp` | Ruang duduk | Persegi panjang (`r-4`) | `4:3` | *"Quiet indoor corner table next to tall window with sheer cream curtain, open notebook, laptop edge, and a ceramic coffee cup"* |
| 10 | `space-10-duduk-nugas.webp` | Ruang duduk | Rounded vertical (`r-16`) | `3:4` | *"Overhead angled view of a clean walnut cafe table with iced coffee, folded plain notebook, and soft window light stripes"* |
| 11 | `space-11-duduk-bangku.webp` | Ruang duduk | Persegi panjang (`r-4`) | `3:2` | *"Minimalist wooden benches and small round tables along a cream plaster wall inside a calm neighborhood cafe, soft indirect afternoon light"* |
| 12 | `space-12-duduk-sudut.webp` | Ruang duduk | Lingkaran (`r-999`) | `1:1` | *"Cozy quiet wooden stool beside a small floor lamp casting warm soft light against a neutral plaster corner wall"* |

---

## 8. Checklist Verifikasi Developer (Sebelum Merge)

- [ ] `JetBrains Mono` dan token roastery (`gayo`, `toraja`, `kintamani`, `flores`, `ijen`, `temanggung`) tidak tersisa di `index.html`, `tokens.css`, maupun `src/`.
- [ ] Hanya 2 keluarga font aktif (`Plus Jakarta Sans` & `Fraunces`); `tabular-nums` aktif pada seluruh harga, counter `001%–100%`, indikator `1 / 7`, qty keranjang, dan subtotal/total.
- [ ] Tidak ada radial glow, color wash, gradient text, `transition-all`, `hover:scale` kartu, animasi loop dekoratif, tanda seru (`!`), maupun uppercase wide-tracking label.
- [ ] Act 0–3 berada di Dark Warm (`#12110F`–`#161513`), Act 4 & `/menu` berada di Light Warm (`#F7F4EE`/`#FDFBF7`), Footer kembali ke Dark Warm (`#12110F`).
- [ ] Di akhir Act 3 (setelah `Kopi Tubruk`), layer 3D berhenti render, lepas `pin`/`fixed`, dan tidak bocor ke Act 4.
- [ ] Fallback 2D WebP otomatis berjalan pada viewport `< 768px`, `prefers-reduced-motion: reduce`, dan simulasi `webglcontextlost` tanpa crash.
- [ ] `CartDrawer` memanggil `lenis.stop()` saat buka / `lenis.start()` saat tutup, mendukung tombol `Escape`, dan menghitung ulang harga dari `src/data/menu.json`.
- [ ] Modal Preview WA menampilkan label nomor simulasi, tombol `Salin pesan`, tombol `Buka WhatsApp`, dan peringatan bila URL `> 1.800` karakter.
- [ ] `0px` horizontal overflow pada lebar `360px`, `768px`, `1280px`, dan `1440px`.
- [ ] Semua gambar WebP lokal berada dalam budget (`< 120 KB` cutout, `< 150 KB` foto ruang) dan `.glb` Draco `< 2 MB`.
- [ ] Seluruh kontras teks memenuhi WCAG AA `>= 4.5:1` (termasuk `#6B6257` di Light Warm, `#999288` di `#262421`, dan `#E06D60` untuk teks aksen di Dark Warm).
