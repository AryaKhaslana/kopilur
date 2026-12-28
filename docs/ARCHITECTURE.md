# Arsitektur Sistem Frontend (`ARCHITECTURE.md`) — KOPILUR v2.0

> **Status:** `FROZEN v2.0` (28 Des 2026)  
> **Acuan Induk:** [`docs/PRD.md`](./PRD.md) · [`docs/FLOWS.md`](./FLOWS.md)  
> **Sifat Arsitektur:** **100% Frontend Statis (SPA)** — tanpa backend, tanpa database, tanpa autentikasi server, dan tanpa `.env` wajib.

---

## 1. Diagram Arsitektur Data Satu Arah

```mermaid
flowchart TB
    subgraph Data["Sumber Data Statis (Git-tracked)"]
        JSON["src/data/menu.json"]
        CFG["src/data/storeConfig.ts"]
    end

    subgraph State["State & Persistensi Client"]
        CTX["CartContext (StoredCartItem[])"]
        LS["localStorage ('kopilur_cart_v2')"]
        MEM["State Form Sementara (Memori Saja — Tanpa PII di LS)"]
        SCROLL["ScrollContext (Lenis stopScroll / startScroll)"]
    end

    subgraph Utils["Pure Logic Helpers"]
        CARTU["utils/cart.ts (recompute harga & cartKey)"]
        WAU["utils/whatsapp.ts (format pesan & cek <=1800 char)"]
        FMT["utils/format.ts (formatRupiah)"]
    end

    subgraph UI["Layer Tampilan (React Router)"]
        HOME["/ Home (Hero + HeroCup3D Lazy + CornerStory + Signature + Teaser)"]
        MENU["/menu Menu (Search, Filter, Sort)"]
        DET["/menu/:slug MenuDetail (Kustomisasi Dinamis)"]
        ABT["/tentang About (Cerita, 3 Sudut, Adopsi UMKM)"]
        NF["* NotFound (404)"]
        DRW["CartDrawer + WhatsAppPreviewModal"]
    end

    JSON --> CARTU
    JSON --> HOME
    JSON --> MENU
    JSON --> DET
    CFG --> DRW
    LS <--> CTX
    CTX --> CARTU
    CARTU --> DRW
    MEM --> DRW
    DRW --> WAU
    SCROLL <--> DRW
```

**Prinsip Utama:**
1. **`src/data/menu.json` adalah satu-satunya *source of truth* harga dan katalog.** `localStorage` hanya menyimpan `menuId`, opsi racikan, dan `qty` (`FR-05`).
2. **Data pribadi form checkout (`nama`, `alamat/jam`, `catatan`) hanya hidup di state React sementara** — hilang saat tab ditutup (`FR-08`).
3. **Tidak ada dependency runtime eksternal untuk media.** Seluruh WebP dan `.glb` di-host lokal di `public/`.

---

## 2. Tech Stack & Peran Tiap Library

| Paket | Status | Alasan Pemilihan |
| :--- | :--- | :--- |
| `react` + `react-dom` | Terpasang | UI deklaratif, komponen modular, ekosistem stabil. |
| `typescript` | Terpasang | Menjaga kontrak `MenuItem`, `StoredCartItem`, & mencegah mismatch harga/opsi. |
| `vite` | Terpasang | Dev server cepat & code splitting otomatis (`React.lazy`). |
| `tailwindcss` v4 | Terpasang | Styling berbasis token CSS (`tokens.css`) tanpa CSS bloat. |
| `react-router-dom` | Terpasang | Routing SPA (`/`, `/menu`, `/menu/:slug`, `/tentang`, `*`). |
| `gsap` (`ScrollTrigger`) | Terpasang | Koreografi scroll editorial & animasi GPU-friendly. |
| `lenis` | Terpasang | Smooth scroll desktop yang tersinkronisasi ke `gsap.ticker`. |
| `lucide-react` | Terpasang | Ikon UI konsisten & ringan (tree-shaken). |
| `three` *(+ `@react-three/fiber` / `drei` — opsional tipis)* | **Akan dipasang untuk v2.0** | Hanya untuk **1 objek `HeroCup3D` (`.glb`)**. Wajib **lazy chunk** agar halaman `/menu` & `/tentang` tidak ikut mengunduh Three.js! |

> **Rekomendasi Optimisasi Arya & Reja untuk 3D:** Pertimbangkan `three` vanilla tipis (`GLTFLoader` + `DRACOLoader` dalam 1 komponen `useRef<HTMLCanvasElement>`) daripada menarik `@react-three/fiber` + `drei` penuh — bundle jauh lebih kecil, lebih cepat di-build pada laptop i3-2350M, dan sangat mudah di-`dispose()` saat unmount! Jika memakai R3F, tetap wajib pisahkan via `manualChunks` di `vite.config.ts`.

---

## 3. Struktur Folder Target v2.0

```text
kopilur/
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   ├── space/             # Foto suasana kedai AI (.webp <= 150 KB)
│   │   └── menu/              # Cutout menu transparan AI (.webp <= 120 KB)
│   └── models/
│       └── kopilur-cup.glb    # 1 model 3D Draco-compressed (<= 2.5 MB)
├── src/
│   ├── components/
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── HeroCup3D.tsx          # Lazy-loaded Three.js + dispose()
│   │   │   ├── HeroCupFallback.tsx    # 2D WebP + GSAP ringan
│   │   │   ├── CornerStorySection.tsx # 3 sudut kedai (Café Troebel)
│   │   │   ├── SignatureShowcase.tsx  # @webforge6 lingkaran warna & hover
│   │   │   └── MenuTeaserSection.tsx  # Preview 4–6 menu terlaris
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── CartDrawer.tsx
│   │   │   └── WhatsAppPreviewModal.tsx
│   │   ├── menu/
│   │   │   └── MenuCard.tsx
│   │   └── ui/
│   │       ├── ErrorBoundary.tsx      # Penjaga crash HeroCup3D
│   │       └── SafeImage.tsx          # Wrapper img + onError fallback
│   ├── context/
│   │   ├── CartContext.tsx            # StoredCartItem[] + recompute
│   │   └── ScrollContext.tsx          # Ekspor stopScroll / startScroll Lenis
│   ├── data/
│   │   ├── menu.json                  # 12 menu sinkron docs/design.md (single source of truth)
│   │   └── storeConfig.ts             # Jam buka, alamat simulasi, WA demo, promo
│   ├── hooks/
│   │   ├── useLenisGsap.ts            # Sync Lenis <-> ScrollTrigger
│   │   └── useDocumentTitle.ts        # Dynamic <title> per route
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Menu.tsx
│   │   ├── MenuDetail.tsx
│   │   ├── About.tsx
│   │   └── NotFound.tsx
│   ├── styles/tokens.css
│   ├── types/menu.ts
│   ├── utils/
│   │   ├── cart.ts                    # buildCartKey, sanitizeCart, computeTotals
│   │   ├── format.ts                  # formatRupiah
│   │   ├── webgl.ts                   # detectWebGL()
│   │   └── whatsapp.ts                # buildMessage, buildWaUrl, MAX_WA_URL_LEN
│   ├── App.tsx
│   └── main.tsx
├── docs/
│   ├── PRD.md
│   ├── FLOWS.md
│   ├── ARCHITECTURE.md
│   └── TEAMPLAN.md
├── vercel.json                        # SPA rewrite + HTTP security headers
├── vite.config.ts                     # manualChunks (three, gsap)
├── package.json
└── README.md
```

### Peta Migrasi Bersih dari Scaffold v0.1 → v2.0
| Aksi | File |
| :--- | :--- |
| **Hapus saat migrasi** | `src/data/products.json`, `src/types/product.ts`, `src/utils/brew.ts`, `src/components/home/ExplodeStory.tsx`, `src/components/ui/CoffeePackGraphic.tsx`, `src/pages/BrewFinder.tsx` |
| **Rename / Ganti** | `Catalog.tsx` → `Menu.tsx`, `ProductCard.tsx` → `MenuCard.tsx`, `ProductDetail.tsx` → `MenuDetail.tsx` |
| **Pertahankan & Upgrade** | `Navbar.tsx`, `Footer.tsx`, `CartContext.tsx`, `CartDrawer.tsx`, `useLenisGsap.ts` (+ `ScrollContext`), `tokens.css` (palet v2.0), `format.ts`, `whatsapp.ts`, `vercel.json` (+ security headers) |

---

## 4. Strategi Optimisasi Performa (Tanggung Jawab Arya + Reja)

Target utama: **mulus di desktop & HP `360px`, aman di laptop spek rendah (Intel HD 3000 / RAM 8 GB), dan `LCP < 2,5s`.**

1. **Pemisahan Bundle (`vite.config.ts`):**
   - `HeroCup3D` **WAJIB** diimpor via `React.lazy(() => import("./HeroCup3D"))` sehingga chunk Three.js tidak menghambat *first paint*.
   - Cek ukuran build lewat `npm run build`: pastikan chunk utama (non-3D) tetap `< 200 KB` gzip.
2. **Siklus Hidup WebGL (`HeroCup3D`):**
   - Batasi `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))` agar tidak memboroskan GPU di layar Retina/4K.
   - Hentikan `requestAnimationFrame` saat tab tidak aktif (`document.hidden`) atau section hero sudah jauh keluar dari viewport (`IntersectionObserver`).
   - Wajib panggil `geometry.dispose()`, `material.dispose()`, `renderer.dispose()` pada cleanup `useEffect`.
   - Jika WebGL context hilang (`webglcontextlost`), alihkan langsung ke `HeroCupFallback`.
3. **Aset Lokal Terkompresi:**
   - Foto suasana (`public/images/space/`): `.webp`, `<= 150 KB`, atribut `width`/`height` eksplisit (zero CLS), `loading="lazy"` untuk gambar *below-the-fold*.
   - Foto cutout menu (`public/images/menu/`): `.webp` transparan, `<= 120 KB`.
   - Model 3D (`kopilur-cup.glb`): Draco-compressed, `<= 2,5 MB`, **hanya di-fetch** saat `HeroCup3D` aktif di desktop.
4. **Disiplin Motion `GSAP` + `Lenis`:**
   - Animasikan **hanya** `x`, `y`, `scale`, `rotation`, `autoAlpha`.
   - Dilarang animasi `width`, `height`, `top`, `left`, `box-shadow` besar, atau `filter: blur()` per frame.
   - Bungkus animasi scroll dengan `gsap.matchMedia()` + cleanup `mm.revert()`.
   - Hormati `prefers-reduced-motion: reduce` (matikan Lenis + 3D + scrub).
5. **Render Hygiene React:**
   - Memoisasi filter/sort di `Menu.tsx` dengan `useMemo`.
   - Hindari memasukkan state input search atau form checkout ke dalam `CartContext` (cegah re-render seluruh app tiap ketik huruf).

---

## 5. Keamanan Statis & Konfigurasi `vercel.json`

Target akhir `vercel.json` (upgrade dari versi Reja `1949434`):

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    }
  ]
}
```

Checklist hygiene frontend (tanpa bloat backend):
- Zero `dangerouslySetInnerHTML`, `innerHTML`, `eval()`.
- Harga selalu dihitung ulang dari `menu.json`.
- Data pribadi form checkout tidak disimpan di `localStorage`.
- `encodeURIComponent()` pada `wa.me` + cek panjang URL `<= 1.800` karakter + `rel="noopener noreferrer"`.
- Tidak ada nomor WA pribadi, API key, scan kartu pelajar, atau surat rekomendasi di dalam repository publik.
- Jalankan `npm audit` sebelum deploy final.
