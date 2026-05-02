# KAI Companion — DAOP 2 Bandung ↔ Purwokerto

## Project Overview
- **Name**: KAI Companion (webapp)
- **Goal**: Web app pendamping pegawai PT Kereta Api Indonesia yang ditempatkan di **DAOP 2 Bandung** dan pulang seminggu sekali ke **Purwokerto** menggunakan kereta api.
- **Stack**: Hono + TypeScript (JSX) + TailwindCSS (CDN) + Cloudflare Pages
- **Storage**: localStorage (profil pegawai & trip planner)

## Currently Completed Features
1. **🏠 Dashboard** — Ringkasan DAOP 2, kereta berikutnya, profil pegawai (disimpan lokal)
2. **🚉 Jadwal Kereta** — Daftar 12 kereta (Serayu, Lodaya Pagi, Lodaya Malam, Argo Wilis, Mutiara Selatan, Kahuripan) untuk 2 arah BD↔PWT, lengkap jam, durasi, harga
3. **📅 Trip Planner Mingguan** — Tambah/hapus trip pulang & balik, simpan ke localStorage, total estimasi biaya
4. **💰 Kalkulator Biaya Bulanan** — Hitung biaya berdasar pilihan kereta, jumlah trip, diskon pegawai → output bulanan + tahunan
5. **💼 Karier KAI** — Daftar gaji 23 jabatan dikelompokkan per level (Eksekutif, Manajerial, Awak KA, Teknik & IT, Staf, Keamanan) + tunjangan & fasilitas
6. **📋 Rekrutmen** — Syarat umum, tahapan seleksi, pendidikan/IPK/usia, formasi yang sering dibuka, link portal resmi
7. **🗺️ Wilayah DAOP 2** — 25+ stasiun (besar/menengah/kecil), wilayah cakupan, dewan direksi PT KAI 2025
8. **⏰ Countdown Kereta Berikutnya** — Real-time hitung mundur (hari/jam/menit/detik) ke jadwal terdekat + 5 jadwal selanjutnya

## Functional Entry URIs
| Path | Method | Deskripsi |
|---|---|---|
| `/` | GET | Halaman utama (semua tab) |
| `/api/health` | GET | Status app |
| `/api/trains?arah=BD-PWT\|PWT-BD` | GET | Daftar kereta (filter arah opsional) |
| `/api/stasiun` | GET | Daftar stasiun DAOP 2 Bandung |
| `/api/posisi` | GET | Daftar posisi & range gaji |
| `/api/tunjangan` | GET | Tunjangan & fasilitas (5 kategori) |
| `/api/rekrutmen` | GET | Syarat, tahapan, jenjang, formasi |
| `/api/daop2` | GET | Info DAOP 2 + direksi PT KAI |

## Data Architecture
- **Sumber data**: Hasil deep research publik (Wikipedia, Dealls.com, IDN Times, Kompas, Detik Finance, Traveloka, Tiket.com)
- **Model**:
  - `Train`: id, nama, kelas, berangkat, tiba, durasiMenit, hargaMin/Max, arah, catatan
  - `Stasiun`: nama, kelas (besar/menengah/kecil), kota
  - `Posisi`: jabatan, gajiMin/Max, level
  - `Tunjangan`: kategori + items[]
  - `Rekrutmen`: syaratUmum, jenjang, tahapan, formasi, portal, ig
- **Penyimpanan client**: localStorage
  - `kai_companion_profile_v1`: profil pegawai
  - `kai_companion_plan_v1`: list trips mingguan

## User Guide
1. Buka halaman utama → tab **Dashboard**, isi profil pegawai (nama, jabatan, stasiun) — disimpan otomatis di browser.
2. Tab **Jadwal Kereta** → toggle arah BD→PWT atau PWT→BD untuk lihat semua kereta.
3. Tab **Trip Planner** → tambahkan jadwal pulang & balik per minggu, biaya estimasi otomatis muncul.
4. Tab **Biaya Bulanan** → pilih kereta favorit + jumlah trip + persen diskon pegawai → keluar total bulanan & tahunan.
5. Tab **Karier** → cek estimasi gaji per posisi & semua tunjangan KAI.
6. Tab **Rekrutmen** → blueprint lengkap cara masuk KAI.
7. Tab **Wilayah DAOP 2** → daftar stasiun & direksi.
8. Tab **Countdown** → timer real-time ke kereta berikutnya.

## Features Not Yet Implemented
- Integrasi langsung ke API KAI Access (booking real)
- Notifikasi push 1 jam sebelum keberangkatan
- Sync multi-device (butuh Cloudflare D1)
- Peta interaktif jalur kereta
- Login pegawai dengan SSO

## Recommended Next Steps
1. Tambahkan Cloudflare D1 untuk sync trip planner antar device
2. Integrasi PWA + service worker untuk akses offline
3. Tambahkan grafik tren biaya bulanan (Chart.js)
4. Notifikasi browser untuk countdown < 1 jam
5. Tambahkan rute selain BD↔PWT (misal BD↔YK, BD↔Jakarta)

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ Running locally (sandbox)
- **Tech Stack**: Hono 4.x + TypeScript + TailwindCSS (CDN) + FontAwesome (CDN)
- **Last Updated**: 2026-05-02
