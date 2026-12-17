# Analisis Perserikatan Ambassing (2024-2026)

Website interaktif untuk menyajikan **Laporan Utama (7 Bab)** dan **25 Rapor Personal Anggota** hasil analisis kuantitatif dan kualitatif terhadap **187.735 pesan WhatsApp** (11 Oktober 2024 sampai 17 Desember 2026).

Dibangun dengan **Next.js 16 (App Router)**, **shadcn/ui**, **Recharts**, **Tailwind CSS v4**, dan **Phosphor Icons**.

## Fitur Utama

- **Laporan Utama (`/`):**
  - **Bab 01:** Analisis Dasar Grup Utuh (jam aktif 2024 vs 2025 vs 2026, peta panas 7x24, 12 domain topik, 8 klaster otomatis TF-IDF + NMF, tren topik lintas tahun, dan word key).
  - **Bab 02:** Analisis Sifat & Statistik 25 Anggota (volume bertumpuk 2024-2026, kuadran medok vs misuh dan begadang vs media, matriks tabel sortabel + pencarian, serta profil Meta AI & SawitAI).
  - **Bab 03:** Analisis Khusus Crush, Pacar & Klarifikasi False Alarm.
  - **Bab 04:** Eksplorator Word Cloud Interaktif & Cetak 300-DPI (grup utuh & per era 2024-2026) serta sidik jari emoji.
  - **Bab 05:** Graf Jejaring Sosial 25 Anggota Interaktif (Circle 1 vs Circle 2), matriks intensitas Top 16, Top 12 Best Duo, dan radar `@mention`.
  - **Bab 06:** Hidden Features: Linimasa 27 Bulan, Evolusi 5 Era, sebaran Peminatan SMA ke Kampus 2026, dan anomali 215 event sistem.
  - **Bab 07:** 5 Temuan Inti & 15 Rekor Hall of Fame.
- **Rapor Personal (`/rapor` & `/rapor/[slug]`):**
  - Direktori 25 anggota dengan pencarian, filter Circle/Kampus/Status Asmara, dan sortir metrik.
  - Halaman rapor personal masing-masing anggota: Radar DNA Persentil, ritme jam aktif vs grup, tren kuartal, topik dominan, word cloud pribadi, Top 5 Bestie, kutipan arsip, roasting tajam berbasis data, dan rekomendasi konkret.
- **Adu Statistik (Compare Modal):** Perbandingan head-to-head 2 anggota menggunakan Recharts Radar Chart.
- **Mode Terang & Gelap + Unduh 26 PDF:** Seluruh 26 file PDF (1 Laporan Utama 26 halaman + 25 Rapor Personal 2 halaman) tersedia langsung di `public/pdfs/`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Build Produksi

```bash
npm run build
npm run start
```
