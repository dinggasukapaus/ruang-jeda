# Product Requirements Document (PRD)
**Nama Proyek:** *Ruang Jeda — Akhlak & Sabar di Ruang Layanan*  
**Konteks:** Kajian *"Pentingnya Memiliki Akhlak Mulia serta Menerapkan Sifat Sabar"* (Klinik Rawat Inap dr. M. Suherman)  
**Target Platform:** Web Statis (GitHub Pages)

---

## 1. Ringkasan Produk
* **Format:** *Scrollytelling single-page web app* (statis, cepat, *mobile-first*)
* **Target Audiens:** Staf klinik (nakes, front-office, IT) & pembaca umum sebagai ruang refleksi 3–4 menit.
* **Tujuan:** Menyampaikan kajian akhlak mulia dan sabar secara membumi melalui alur cerita, 3 skenario mikro interaktif, karakter ilustrasi yang bereaksi terhadap teks, dan audio latar tenang.

---

## 2. Tech Stack (Kompatibel GitHub Pages)
Semua komponen bersifat **100% client-side static** (tanpa backend/SSR) agar *deploy* mulus di GitHub Pages.

| Layer | Pilihan Teknologi | Alasan |
| :--- | :--- | :--- |
| **Framework** | **Astro** (`output: 'static'`) + **Tailwind CSS** | Ringan, zero-JS default untuk teks statis, mudah *setup* `base` path GitHub Pages. |
| **Animasi Scroll & Karakter** | **GSAP + ScrollTrigger** (atau *CSS Transitions* + `IntersectionObserver`) | Sangat ringan, presisi mengatur transisi pose karakter saat paragraf berganti. |
| **Aset Karakter** | **Inline SVG** (atau **Lottie-web** `.json` ringan) | SVG berlapis (kepala, tangan, ekspresi) bisa dianimasikan langsung via GSAP tanpa file besar; *vector* tajam di semua layar. |
| **Audio Player** | **HTML5 `<audio>` API** + *fade-in/out* JS | *Loop* mulus, tanpa library berat, kompatibel penuh di browser mobile. |
| **State Lokal** | **`localStorage`** | Menyimpan progres *checklist* komitmen harian & preferensi *mute/unmute*. |
| **CI/CD Hosting** | **GitHub Actions** (`withastro/action@v3` → `actions/deploy-pages@v4`) | *Auto-build* dan *deploy* setiap push ke `main`. |

> **Catatan GitHub Pages:** Jika memakai URL repositori (`username.github.io/ruang-jeda/`), set `base: '/ruang-jeda'` di `astro.config.mjs` dan pastikan semua path aset audio/gambar memakai awalan `import.meta.env.BASE_URL`.

---

## 3. Arsitektur Storytelling & Layout (Split-Screen / Alternating)
Di **desktop**, gunakan tata letak 2 kolom (*sticky* karakter di kanan/kiri, teks cerita mengalir di sisi lain). Di **mobile**, karakter menjadi *header sticky* ringkas di atas kartu teks.

| Babak (Act) | Judul Layar | Pesan Inti & Rujukan | Pose / Animasi Karakter |
| :--- | :--- | :--- | :--- |
| **Hero** | *Tenang Saat Ruang Tunggu Penuh* | Pengantar 1 kalimat, tombol **"Mulai Refleksi"**, dan *toggle* musik tenang (default *muted* sampai diklik). | Duduk tenang, napas naik-turun halus (*breathing loop*). |
| **Act 1** | *Di Balik Antrean & Layar* | Realitas tekanan kerja di klinik (antrean panjang, pasien cemas, *bridging* macet). | Tangan menempel di dahi / bahu sedikit naik, gestur kewalahan ringan. |
| **Act 2** | *Adab yang Bertahan* | **QS. Al-Qalam [68]: 4** & **QS. Ali 'Imran [3]: 159** — kelembutan sebagai standar profesional, bukan formalitas. | Duduk tegak, ekspresi hangat, satu tangan terbuka memberi isyarat tenang. |
| **Act 3** | *Sabar sebagai Jeda* | **QS. Al-Baqarah [2]: 153 & 155–156** — sabar adalah daya tahan aktif, bukan pasrah. | Pose menarik napas dalam (indikator visual lingkaran mengembang 4 detik). |
| **Act 4** | *3 Skenario Mikro* | Simulasi *Choose-Your-Response* (detail di Bagian 4). | Ekspresi berubah dinamis sesuai pilihan user (tegang → lega/senyum). |
| **Act 5** | *Komitmen Shift Hari Ini* | **QS. Ali 'Imran [3]: 200** — *checklist* 3 kebiasaan kecil yang disimpan di `localStorage`. | Mengangguk lembut, pose penuh energi positif. |
| **Closing** | *Catatan & Verifikasi* | Doa penutup singkat + tautan resmi ke `quran.kemenag.go.id`. | Berdiri santai, melambai kecil / salam. |

---

## 4. Spesifikasi 3 Skenario Mikro Interaktif (*Choose-Your-Response*)
Setiap skenario menampilkan **1 konteks singkat**, **2 pilihan respons**, **dampak relasional**, dan **1 ayat pengingat**.

1. **Skenario 1 — Pasien / Keluarga Mulai Meninggi**
   * *Konteks:* Antrean ruang tunggu padat, keluarga pasien mengeluh dengan nada tinggi soal lamanya waktu tunggu.
   * *Pilihan A (Reaktif):* "Mohon sabar ya, Bu, di sini semua juga antre!" → *Dampak:* Eskalasi emosi, pasien merasa disalahkan.
   * *Pilihan B (Berakhlak & Sabar):* Tarik napas 4 detik, dengarkan tanpa memotong, akui ketidaknyamanan, lalu beri estimasi waktu jelas. → *Dampak:* Nada suara turun, kepercayaan tetap terjaga.
   * *Rujukan:* **QS. Ali 'Imran [3]: 159** (kelembutan hati).

2. **Skenario 2 — Rekan Kerja Terlambat Serah Terima Shift**
   * *Konteks:* Shift Anda sudah hampir selesai, namun rekan pengganti terlambat 20 menit tanpa kabar jelas.
   * *Pilihan A (Sinis):* Sindir di grup WhatsApp atau pergi begitu saja tanpa *briefing*. → *Dampak:* Miskomunikasi data pasien & retaknya kekompakan tim.
   * *Pilihan B (Dewasa & Terukur):* Pastikan serah terima inti tetap rapi, lalu konfirmasi pribadi dengan tenang setelah situasi kondusif. → *Dampak:* Keselamatan pasien terjaga, rekan lebih terbuka.
   * *Rujukan:* **QS. Ali 'Imran [3]: 200** (*ṣābirū* — saling menguatkan dalam kesabaran).

3. **Skenario 3 — Sistem / Bridging Mendadak Bermasalah**
   * *Konteks:* Saat jam sibuk pagi, koneksi *bridging* atau aplikasi mendadak melambat dan keluhan berdatangan dari beberapa meja.
   * *Pilihan A (Panik):* Terburu-buru menyalahkan vendor/tim lain dan bekerja tanpa urutan prioritas. → *Dampak:* Risiko salah *input* atau konfigurasi makin besar.
   * *Pilihan B (Tenang & Bertahap):* Jeda sejenak, isolasi masalah utama, komunikasikan estimasi transparan, lalu eksekusi perbaikan satu per satu. → *Dampak:* Masalah lebih cepat terurai, suasana kerja tetap terkendali.
   * *Rujukan:* **QS. Al-Baqarah [2]: 153** (memohon pertolongan dengan sabar dan salat).

---

## 5. Spesifikasi Audio Tenang (*Ambient Soundscape*)
* **Format File:** `.mp3` atau `.ogg` (kompresi 64–96 kbps mono/stereo, durasi *loop* 1–2 menit, ukuran target **< 1,5 MB** agar cepat dimuat dari GitHub Pages).
* **Perilaku Browser:**
  * Wajib **default muted/paused** (mematuhi kebijakan *autoplay* Chrome/Safari).
  * Munculkan tombol mengambang (*floating pill*) di pojok kanan bawah: `Putar Suasana` / `Jeda`.
  * Terapkan *fade-in* volume (0 → 0.25 dalam 2 detik) agar tidak mengagetkan saat tombol diklik.
* **Konten Audio:** Instrumen ambient lembut bebas vokal (*warm pad* atau petikan lembut *royalty-free*).

---

## 6. Struktur Folder Repositori
```text
ruang-jeda/
├── .github/workflows/deploy.yml   # GitHub Actions untuk GitHub Pages
├── public/
│   ├── audio/ambient.mp3          # Loop audio tenang (<1.5 MB)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CharacterStage.astro   # Sticky SVG character + state pose
│   │   ├── MicroScenario.astro    # Komponen interaktif 3 skenario
│   │   ├── AudioToggle.astro      # Floating player + fade volume
│   │   └── VerseModal.astro       # Drawer/modal rujukan Qur'an Kemenag
│   ├── data/
│   │   └── story.ts               # Data teks babak, ayat, dan 3 skenario
│   ├── layouts/BaseLayout.astro
│   └── pages/index.astro
└── astro.config.mjs               # Konfigurasi site & base path
```

---

## 7. Kriteria Penerimaan (Acceptance Criteria)
1. **Performa:** Waktu muat awal < 2 detik di jaringan 4G; animasi berjalan mulus 60fps tanpa memicu *jank*.
2. **Responsivitas:** Tampilan rapi di layar mobile (`360px`+) maupun desktop (`1280px`+).
3. **Aksesibilitas:** Mendukung `prefers-reduced-motion` (mematikan transisi berat otomatis jika user mengaktifkannya) dan kontras teks minimal WCAG AA.
4. **Deploy:** Berhasil di-*build* via `npm run build` dan aktif di GitHub Pages tanpa *broken path* pada audio maupun SVG.