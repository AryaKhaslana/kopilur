# Alur Sistem Teknis (`SYSTEM-FLOW.md`) — KOPILUR v2.0

> **Status:** `FROZEN v2.0` (28 Des 2026)  
> **Perbedaan dengan `FLOWS.md`:** [`docs/FLOWS.md`](./FLOWS.md) menjelaskan *alur dari sudut pandang pengguna (UX)*. Dokumen ini menjelaskan **alur internal sistem** — bagaimana komponen React, Context, `localStorage`, `Lenis`, `GSAP`, `Three.js`, dan `Vercel` saling berinteraksi tanpa backend.

---

## 1. Siklus First Load & Lazy Loading `HeroCup3D`

```mermaid
sequenceDiagram
    participant B as Browser
    participant V as Vercel (Static Host + Headers)
    participant R as React App (Main Chunk)
    participant L as useLenisGsap + ScrollContext
    participant E as ErrorBoundary
    participant T as Three.js Chunk (Lazy)

    B->>V: GET /
    V-->>B: index.html + security headers (nosniff, DENY, Referrer)
    B->>R: Mount <App /> + load tokens.css & menu.json
    R->>L: Cek prefers-reduced-motion
    alt Motion diizinkan
        L->>L: Init Lenis + link ScrollTrigger.update ke gsap.ticker
    else reduceMotion = true
        L->>L: Skip Lenis (pakai native scroll)
    end
    R->>B: Paint Headline Hero + HeroCupFallback (2D WebP) < 0.5s
    R->>R: Evaluasi: width >= 768 && !reduceMotion && detectWebGL()
    alt Memenuhi syarat 3D
        R->>E: Mount React.lazy(HeroCup3D) inside Suspense
        E->>T: Fetch chunk Three.js + /models/kopilur-cup.glb (Draco)
        alt Load sukses
            T-->>B: Render Canvas (pixelRatio <= 1.5), fade-in ganti 2D
        else Error load / webglcontextlost
            T-->>E: Trigger fallback
            E-->>B: Pertahankan HeroCupFallback (2D WebP, 0 crash)
        end
    else Mobile / No WebGL / Reduced Motion
        R-->>B: Tetap gunakan HeroCupFallback + animasi GSAP ringan
    end
```

### State Machine `HeroCup3D`
```mermaid
stateDiagram-v2
    [*] --> CHECK_ENV
    CHECK_ENV --> FALLBACK_2D: mobile (<768px) / no WebGL / reduced-motion
    CHECK_ENV --> LOADING_GLB: desktop + WebGL OK
    LOADING_GLB --> ACTIVE_3D: glb loaded & renderer ready
    LOADING_GLB --> FALLBACK_2D: fetch error / timeout / ErrorBoundary
    ACTIVE_3D --> PAUSED_3D: document.hidden / hero keluar viewport
    PAUSED_3D --> ACTIVE_3D: tab aktif / hero masuk viewport
    ACTIVE_3D --> FALLBACK_2D: webglcontextlost
    ACTIVE_3D --> [*]: unmount -> geometry/material/renderer.dispose()
    FALLBACK_2D --> [*]
```

---

## 2. Alur Sinkronisasi Navigasi, `Lenis`, & `GSAP ScrollTrigger`

```mermaid
sequenceDiagram
    participant U as User
    participant RR as React Router
    participant SC as ScrollContext / useLenisGsap
    participant DT as useDocumentTitle
    participant GS as GSAP ScrollTrigger

    U->>RR: Klik link (/menu atau /menu/kopi-susu-sedulur)
    RR->>SC: Tutup CartDrawer & mobile menu (ensure startScroll)
    RR->>DT: Update document.title sesuai route
    RR->>SC: Trigger effect[pathname]
    SC->>SC: lenis.scrollTo(0, immediate) atau window.scrollTo(0, 0)
    SC->>GS: requestAnimationFrame -> ScrollTrigger.refresh()
    Note over GS: Setiap komponen halaman wajib memanggil mm.revert() saat unmount
```

**Aturan sinkronisasi kunci:**
- `gsap.ticker` hanya diikat **1 kali** di root `App` (bukan di setiap halaman) supaya tidak terjadi double `requestAnimationFrame` atau memory leak.
- Saat `CartDrawer` atau `WhatsAppPreviewModal` terbuka → `stopScroll()` menghentikan `Lenis`, sehingga mouse wheel hanya meng-scroll isi drawer (`data-lenis-prevent`).
- Saat ditutup (tombol `X`, backdrop click, tombol `Escape`, atau pindah route) → `startScroll()` selalu dipanggil kembali.

---

## 3. Alur State Kustomisasi Minuman (`MenuDetail.tsx`)

```mermaid
stateDiagram-v2
    [*] --> ResolveSlug
    ResolveSlug --> NotFound404: slug tidak ada di menu.json
    ResolveSlug --> CamilanMode: hasIceLevel=false & hasSugarLevel=false & no temperatures
    ResolveSlug --> DrinkCold: default Dingin
    DrinkCold --> DrinkHot: user pilih Panas -> iceLevel = undefined (disembunyikan)
    DrinkHot --> DrinkCold: user pilih Dingin -> iceLevel = "Normal Ice"
    DrinkCold --> AddToCart: hitung harga dari menu.json + buildCartKey
    DrinkHot --> AddToCart: hitung harga dari menu.json + buildCartKey
    CamilanMode --> AddToCart: qty saja + buildCartKey
    AddToCart --> [*]
```

**Rumus `cartKey` & `unitPrice` (deterministic, tanpa harga tersimpan):**
```text
cartKey   = "${menuId}|${sizeId ?? 'std'}|${temperature ?? 'std'}|${iceLevel ?? 'none'}|${sugarLevel ?? 'none'}"
unitPrice = menuItem.basePrice + (matchedSize?.priceDelta ?? 0)
```
Dua minuman sama (`kpl-01`) dengan `Less Ice` dan `Normal Ice` menghasilkan `cartKey` berbeda → otomatis menjadi **2 baris terpisah** di keranjang.

---

## 4. Alur Persistensi, Validasi, & Pemulihan `localStorage` (`CartContext`)

```mermaid
flowchart TD
    A["App Mount: loadCart()"] --> B["try: localStorage.getItem('kopilur_cart_v2')"]
    B --> C{"Ada data & JSON valid?"}
    C -- "Tidak / Error (EC-04)" --> D["Return [] (reset aman, tanpa crash)"]
    C -- "Ya" --> E{"Array?"}
    E -- "Tidak" --> D
    E -- "Ya" --> F["Filter & Sanitize tiap item"]
    F --> G["menuId wajib ada di menu.json"]
    G --> H["sizeId wajib valid (jika tidak -> default size)"]
    H --> I["Jika temperature === 'Panas', paksa iceLevel = undefined"]
    I --> J["Clamp qty ke integer 1..20"]
    J --> K["Buang field harga mentah apa pun dari storage"]
    K --> L["Render UI: computeTotals() JOIN ulang ke menu.json"]
```

**Batas penyimpanan (Privasi `FR-08`):**
- **BOLEH masuk `localStorage`:** `cartKey`, `menuId`, `sizeId`, `temperature`, `iceLevel`, `sugarLevel`, `qty`.
- **DILARANG masuk `localStorage`:** `harga`, `total`, `nama`, `alamat`, `jamAmbil`, `catatan`, `nomorHP`. (Semua data pribadi hanya hidup di React `useState` dan otomatis hilang saat tab ditutup.)

---

## 5. Alur Checkout, Validasi Form, Modal Preview WA, & Fallback

```mermaid
sequenceDiagram
    participant U as User
    participant D as CartDrawer (Memory Form State)
    participant C as utils/cart.ts
    participant M as WhatsAppPreviewModal
    participant W as utils/whatsapp.ts
    participant CL as Clipboard API
    participant WA as wa.me (External Tab)

    U->>D: Pilih Pick-up / Antar, isi Nama, Jam/Alamat, Catatan
    U->>D: Klik "Preview Pesan WhatsApp"
    D->>D: trim() + cek batas panjang (Nama 2-60, Alamat/Jam 5-160, Catatan <=120)
    alt Form belum valid
        D-->>U: Tampilkan error inline (role="alert") — modal tidak dibuka
    else Valid
        D->>C: computeTotals(storedItems, menu.json)
        C-->>D: Hydrated items + subtotal + total akhir
        D->>W: buildWhatsAppMessage(hydratedItems, form)
        W-->>D: teks pesan + url + urlLength
        D->>M: Buka modal (tampilkan label Simulasi ITC 9.0)
        alt User klik "Salin Pesan"
            M->>CL: navigator.clipboard.writeText(message)
            alt Sukses
                CL-->>M: Tampilkan status "Tersalin!" (2 detik)
            else Ditolak / Tidak didukung (EC-10)
                M-->>U: Tampilkan textarea terseleksi + instruksi salin manual
            end
        else User klik "Buka WhatsApp"
            alt urlLength <= 1800
                M->>WA: <a href="https://wa.me/..." target="_blank" rel="noopener noreferrer">
            else urlLength > 1800 (EC-07)
                M-->>U: Tampilkan peringatan kuning + arahkan ke "Salin Pesan"
            end
        end
    end
```

---

## 6. Alur Error & Recovery Runtime (Zero Backend)

| Titik Kegagalan | Respons Sistem | State Akhir |
| :--- | :--- | :--- |
| `.glb` gagal download / 404 / korup | `ErrorBoundary` / loader catch → switch ke `HeroCupFallback` | Hero tetap tampil 2D WebP, 0 crash |
| WebGL context hilang (`webglcontextlost`) | Event listener `preventDefault()` + switch `HeroCupFallback` | Halaman tetap usable tanpa blank canvas |
| Gambar menu/suasana WebP gagal (`onError`) | `SafeImage` render blok `accentColor` + inisial nama menu | Kartu rapi tanpa ikon gambar pecah |
| `localStorage` rusak / penuh / diblokir mode privat | `try/catch` → `loadCart()` return `[]`, `saveCart()` diam-diam skip | Cart tetap jalan di memori sesi ini |
| Clipboard API ditolak | Fallback ke `<textarea readOnly>` terseleksi otomatis | User tetap bisa salin manual 1 langkah |
| URL `wa.me` > 1.800 karakter | Tampilkan banner peringatan & prioritaskan tombol `Salin Pesan` | Tidak ada pesan order terpotong diam-diam |
| Route / slug salah (`/menu/xyz`, `/asal`) | Render halaman `NotFound` (`404`) + tombol kembali | Tidak ada layar putih atau redirect membingungkan |

---

## 7. Build, Hosting, & Alur Request SPA di Vercel

```mermaid
flowchart LR
    DEV["Branch arya / fatih / reja"] --> PR["PR Kecil -> main (Review Tim)"]
    PR --> CI["Build: tsc -b && vite build"]
    CI --> CHUNK1["Main Chunk (<200 KB gzip): React, Router, GSAP, Lenis, menu.json"]
    CI --> CHUNK2["Lazy Chunk: Three.js + HeroCup3D (hanya diunduh desktop WebGL)"]
    CI --> STATIC["public/: images/*.webp, models/kopilur-cup.glb, favicon.svg"]
    CHUNK1 --> VERCEL["Vercel Static Deploy + vercel.json"]
    CHUNK2 --> VERCEL
    STATIC --> VERCEL
    VERCEL --> REQ["Request /menu/kopi-susu-sedulur -> Rewrite ke /index.html + Security Headers"]
```

**Catatan Optimisasi (Arya + Reja):**
- Jalankan `npm run build` setiap habis menambah dependency besar untuk memastikan ukuran chunk utama tetap kecil.
- Seluruh aset di `public/` di-cache browser dengan baik dan bebas hotlink pihak ketiga.
- Sebelum submit final (6 Jan), jalankan `npm run typecheck && npm run build && npm audit`.
