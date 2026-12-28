# Ruang Jeda — Akhlak & Sabar di Ruang Layanan

[![Astro](https://img.shields.io/badge/Astro-5-ff5a03?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-22272e?logo=github)](https://pages.github.com)
[![Static](https://img.shields.io/badge/Output-100%25_Static-2e6b65)](#deploy-ke-github-pages)

> *Scrollytelling* satu halaman yang membawa pembaca melalui refleksi 3–4 menit tentang **akhlak mulia** dan **sabar** di ruang layanan klinik. Berangkat dari kajian *"Pentingnya Memiliki Akhlak Mulia serta Menerapkan Sifat Sabar"* — Klinik Rawat Inap dr. M. Suherman.

---

## Ringkasan

Ruang Jeda menyajikan pesan kajian melalui alur cerita tujuh babak, karakter ilustrasi SVG yang bereaksi terhadap teks dan pilihan pembaca, tiga skenario mikro interaktif, rujukan ayat resmi Kemenag, checklist komitmen harian, serta musik latar yang dapat dinyalakan sesuai keinginan. Seluruhnya **100% client-side statis**, tanpa backend, sehingga ringan dan siap dipublikasikan di GitHub Pages.

### Fitur utama

| Fitur | Keterangan |
| :--- | :--- |
| **7 babak *scrollytelling*** | Hero (tema kajian), Act 1–5, Closing — tata letak dua kolom berselang-seling di desktop, *sticky header* ringkas di mobile |
| **Karakter SVG berlapis** | 8 pose (`calm`, `overwhelmed`, `warm`, `breath`, `tense`, `relieved`, `nodd`, `wave`), indikator napas 4 detik, transisi `transform`/`opacity` |
| **3 skenario mikro** | *Choose-Your-Response* dengan dampak relasional, ayat pengingat, tab keyboard-accessible, dan progres tersimpan di `localStorage` |
| **Modal rujukan ayat** | Native `<dialog>` berisi teks Arab (RTL), terjemahan, dan tautan per-ayat ke `quran.kemenag.go.id` |
| **Komitmen shift harian** | Checklist 3 kebiasaan kecil dengan progres persisten di `localStorage` |
| **Musik latar** | *"Thank You Allah"* — Maher Zain, diputar melalui embed YouTube resmi (`loop`, default berhenti, *fade-in* 2 detik, bilah bawah yang tidak menutupi teks) |
| **Aksesibilitas** | `prefers-reduced-motion`, kontras teks WCAG AA, *skip link*, *focus-visible*, fallback membaca tanpa JavaScript |

---

## Tech Stack

| Layer | Teknologi |
| :--- | :--- |
| Framework | Astro 5 (`output: 'static'`) |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) + CSS kustom untuk pose & animasi |
| Interaksi | JavaScript native + `IntersectionObserver` + `localStorage` |
| Ilustrasi | Inline SVG berlapis (tanpa library animasi berat) |
| Audio | YouTube IFrame Player API (embed resmi, tanpa berkas audio di repo) |
| CI/CD | GitHub Actions (`withastro/action@v3` → `actions/deploy-pages@v4`) |

---

## Struktur Proyek

```text
.
├── .github/workflows/deploy.yml   # Auto-build & deploy ke GitHub Pages
├── public/
│   ├── audio/CREDITS.md           # Kredit & informasi hak cipta audio latar
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AudioToggle.astro      # Pill + bilah bawah pemutar YouTube
│   │   ├── CharacterStage.astro   # Karakter SVG berlapis & pose
│   │   ├── MicroScenario.astro    # 3 skenario Choose-Your-Response
│   │   └── VerseModal.astro       # Modal rujukan Al-Qur'an
│   ├── data/story.ts              # Seluruh naskah babak, ayat, skenario, komitmen
│   ├── layouts/BaseLayout.astro
│   ├── pages/index.astro          # Halaman utama + logika scroll & checklist
│   ├── styles/global.css
│   └── utils/assetUrl.ts          # Helper path aset berbasis BASE_URL
├── astro.config.mjs
├── README.md
└── package.json
```

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev       # http://localhost:4321/ruang-jeda/
npm run check     # Pemeriksaan tipe Astro & TypeScript
npm run build     # Output statis di dist/
npm run preview   # Pratinjau hasil build
```

Persyaratan: Node.js 20.19+ atau 22.12+.

## Deploy ke GitHub Pages

1. Push ke branch `main` pada repositori `ruang-jeda`.
2. Buka **Settings → Pages → Build and deployment**, pilih **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` akan otomatis membangun dan mempublikasikan `dist/` setiap kali ada push ke `main`.

`astro.config.mjs` menetapkan `site` dan `base` secara otomatis dari `GITHUB_REPOSITORY` saat CI:

- Repo proyek `username.github.io/ruang-jeda/` → `base: '/ruang-jeda'`
- Repo user/org `username.github.io` → `base: '/'`
- Lokal (tanpa `GITHUB_REPOSITORY`) → `site: 'https://username.github.io'`, `base: '/ruang-jeda'`

Override tersedia melalui variabel lingkungan `PAGES_SITE` dan `PAGES_BASE`. Semua path aset internal menggunakan `import.meta.env.BASE_URL`.

---

## Atribusi & Hak Cipta

| Elemen | Kredit |
| :--- | :--- |
| Tema & ide | Kajian *"Pentingnya Memiliki Akhlak Mulia serta Menerapkan Sifat Sabar"*, Klinik Rawat Inap dr. M. Suherman |
| Ide & pembuat | [dingga27@gmail.com](mailto:dingga27@gmail.com) |
| Rujukan Al-Qur'an | [Qur'an Kemenag](https://quran.kemenag.go.id/) (teks Arab & terjemahan) |
| Audio latar | *"Thank You Allah"* — Maher Zain / Awakening Music (© Awakening Records), diputar melalui [embed YouTube resmi](https://www.youtube.com/watch?v=RBrdl0v_anc); detail di [`public/audio/CREDITS.md`](public/audio/CREDITS.md) |

Berkas audio **tidak** diunduh atau disimpan ulang di repositori ini; pemutaran bergantung pada koneksi ke YouTube dan mematuhi kebijakan *autoplay* browser.

---

## Data Sesi Pengembangan

Dibangun dengan **OpenCode** memakai model **`hy4.1 flash free`**.

| Metrik | Nilai |
| :--- | :--- |
| Total token sesi | **194k** |
| Total token ditambahkan (142 langkah) | **205k** (puncak +26k per langkah) |
| *Cache hit* | **98,03%** |

**Rincian penggunaan konteks sesi**

| Komponen | Token | Proporsi |
| :--- | ---: | ---: |
| Code Mode | 65k | 32% |
| Files | 62k | 30% |
| Thinking | 36k | 17% |
| Shell | 23k | 11% |
| Messages | 4,7k | 2% |
| Images | 3,3k | 2% |
| **Setup & rules** | **11k** | — |
| └ Tool catalog | 6,0k | 3% |
| └ Skills | 4,5k | 2% |
| └ System | 745 | 0,4% |
| └ MCP instructions | 53 | < 0,1% |

---

*Dibuat untuk ruang refleksi di tengah hari yang sibuk.*
