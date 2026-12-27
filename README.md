# Anaura Massage Home Spa

Website resmi **Anaura Massage Home Spa** — layanan pijat dan home spa panggilan profesional **24 jam** untuk pria dan wanita, siap langsung ke rumah, hotel, atau apartemen Anda.

Pemesanan dilakukan langsung melalui WhatsApp tanpa menampilkan harga di website.

- **WhatsApp Resmi:** [081401610376](https://wa.me/6281401610376)
- **Jam Operasional:** Buka 24 Jam (Khusus Panggilan)
- **Terapis:** Profesional, tersedia terapis pria dan wanita

## Layanan Tersedia

1. **Body Massage** — Pijat seluruh tubuh dengan minyak aromaterapi hangat untuk meredakan pegal dan memulihkan kebugaran.
2. **Massage Lulur** — Perawatan pijat tradisional berpadu lulur herbal alami untuk membantu mengangkat sel kulit mati dan menghaluskan kulit.
3. **Massage Totok Wajah** — Pijat titik akupresur wajah yang lembut untuk membantu relaksasi otot wajah dan melancarkan peredaran darah.
4. **Deep Tissue Massage** — Teknik pijat tekanan terfokus untuk mengurai ketegangan otot bagian dalam akibat aktivitas berat atau postur kaku.
5. **Swedish Massage** — Pijat relaksasi berirama lembut dengan terapis profesional untuk pria dan wanita, tersedia 24 jam.

## Fitur Website

- Tampilan responsif dan elegan untuk desktop maupun perangkat seluler.
- Navigasi bawah bergaya aplikasi Android (Material bottom bar) khusus perangkat seluler untuk perpindahan menu yang mudah dengan satu tangan.
- Tombol WhatsApp resmi mengambang di pojok kanan bawah tanpa mengganggu navigasi seluler.
- Formulir penyusun pesan reservasi WhatsApp otomatis (memilih layanan, preferensi terapis, jenis lokasi, dan catatan area).
- Tanpa harga di seluruh halaman — setiap tombol mengarahkan langsung ke WhatsApp resmi.
- Konfigurasi `base: './'` dan workflow GitHub Actions siap deploy ke GitHub Pages.

## Menjalankan Secara Lokal

Pastikan **Node.js 22+** sudah terpasang.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Build Produksi & Pengujian

```bash
# Jalankan pengujian unit helper WhatsApp
npx tsx --test src/utils/whatsapp.test.ts

# Pemeriksaan tipe TypeScript
npm run lint

# Build produksi ke folder dist/
npm run build

# Preview hasil build
npm run preview
```

## Deploy Otomatis ke GitHub Pages

Repositori ini sudah dilengkapi file workflow `.github/workflows/deploy.yml` (termasuk menjaga file `CNAME` domain kustom bila tersedia).

1. Push seluruh file proyek ke branch `main` (atau `master`) di repositori GitHub Anda.
2. Buka tab **Settings → Pages** di repositori GitHub.
3. Pada bagian **Build and deployment → Source**, ubah dari *Deploy from a branch* menjadi **GitHub Actions**.
4. Workflow **Deploy to GitHub Pages** akan berjalan otomatis, membangun folder `dist/`, menyalin `CNAME` (jika ada), dan menayangkan website Anda secara langsung.

---

© Anaura Massage Home Spa · WhatsApp 081401610376
