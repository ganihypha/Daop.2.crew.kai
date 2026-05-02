// KAI Companion data — diekstrak dari hasil deep research
// Sumber: Dealls, IDN Times, Kompas, Wikipedia, Detik Finance, Traveloka, Tiket.com

export type Train = {
  id: string;
  nama: string;
  kelas: string;
  berangkat: string;
  tiba: string;
  durasiMenit: number;
  hargaMin: number;
  hargaMax: number;
  arah: 'BD-PWT' | 'PWT-BD';
  catatan?: string;
};

export const TRAINS: Train[] = [
  // Bandung -> Purwokerto (pulang)
  { id: 'serayu-bd-pwt', nama: 'Serayu', kelas: 'Ekonomi AC', berangkat: '12:40', tiba: '20:35', durasiMenit: 475, hargaMin: 63000, hargaMax: 67000, arah: 'BD-PWT', catatan: 'Lewat jalur selatan via Banjar' },
  { id: 'lodaya-pagi-bd-pwt', nama: 'Lodaya Pagi', kelas: 'Eksekutif/Bisnis', berangkat: '07:20', tiba: '13:30', durasiMenit: 370, hargaMin: 220000, hargaMax: 380000, arah: 'BD-PWT' },
  { id: 'lodaya-malam-bd-pwt', nama: 'Lodaya Malam', kelas: 'Eksekutif/Bisnis', berangkat: '20:25', tiba: '02:35', durasiMenit: 370, hargaMin: 220000, hargaMax: 380000, arah: 'BD-PWT' },
  { id: 'argowilis-bd-pwt', nama: 'Argo Wilis', kelas: 'Eksekutif', berangkat: '07:45', tiba: '12:55', durasiMenit: 310, hargaMin: 380000, hargaMax: 520000, arah: 'BD-PWT', catatan: 'Tercepat & premium' },
  { id: 'mutiara-selatan-bd-pwt', nama: 'Mutiara Selatan', kelas: 'Eksekutif/Bisnis', berangkat: '21:50', tiba: '03:30', durasiMenit: 340, hargaMin: 250000, hargaMax: 400000, arah: 'BD-PWT' },
  { id: 'kahuripan-bd-pwt', nama: 'Kahuripan', kelas: 'Ekonomi', berangkat: '23:15', tiba: '05:30', durasiMenit: 375, hargaMin: 84000, hargaMax: 110000, arah: 'BD-PWT', catatan: 'Hemat, malam hari' },

  // Purwokerto -> Bandung (balik kerja)
  { id: 'serayu-pwt-bd', nama: 'Serayu', kelas: 'Ekonomi AC', berangkat: '08:20', tiba: '16:10', durasiMenit: 470, hargaMin: 63000, hargaMax: 67000, arah: 'PWT-BD' },
  { id: 'lodaya-pagi-pwt-bd', nama: 'Lodaya Pagi', kelas: 'Eksekutif/Bisnis', berangkat: '10:40', tiba: '16:50', durasiMenit: 370, hargaMin: 220000, hargaMax: 380000, arah: 'PWT-BD' },
  { id: 'lodaya-malam-pwt-bd', nama: 'Lodaya Malam', kelas: 'Eksekutif/Bisnis', berangkat: '23:55', tiba: '06:05', durasiMenit: 370, hargaMin: 220000, hargaMax: 380000, arah: 'PWT-BD' },
  { id: 'argowilis-pwt-bd', nama: 'Argo Wilis', kelas: 'Eksekutif', berangkat: '14:35', tiba: '19:45', durasiMenit: 310, hargaMin: 380000, hargaMax: 520000, arah: 'PWT-BD', catatan: 'Tercepat & premium' },
  { id: 'mutiara-selatan-pwt-bd', nama: 'Mutiara Selatan', kelas: 'Eksekutif/Bisnis', berangkat: '00:35', tiba: '06:15', durasiMenit: 340, hargaMin: 250000, hargaMax: 400000, arah: 'PWT-BD' },
  { id: 'kahuripan-pwt-bd', nama: 'Kahuripan', kelas: 'Ekonomi', berangkat: '02:55', tiba: '09:10', durasiMenit: 375, hargaMin: 84000, hargaMax: 110000, arah: 'PWT-BD', catatan: 'Hemat, dini hari' },
];

export type Stasiun = { nama: string; kelas: 'besar' | 'menengah' | 'kecil'; kota: string };

export const STASIUN_DAOP2: Stasiun[] = [
  { nama: 'Stasiun Bandung', kelas: 'besar', kota: 'Bandung' },
  { nama: 'Stasiun Kiaracondong', kelas: 'besar', kota: 'Bandung' },
  { nama: 'Stasiun Tasikmalaya', kelas: 'besar', kota: 'Tasikmalaya' },
  { nama: 'Stasiun Padalarang', kelas: 'menengah', kota: 'Bandung Barat' },
  { nama: 'Stasiun Cipeundeuy', kelas: 'menengah', kota: 'Garut' },
  { nama: 'Stasiun Ciamis', kelas: 'menengah', kota: 'Ciamis' },
  { nama: 'Stasiun Banjar', kelas: 'menengah', kota: 'Banjar' },
  { nama: 'Stasiun Cimahi', kelas: 'kecil', kota: 'Cimahi' },
  { nama: 'Stasiun Cicalengka', kelas: 'kecil', kota: 'Bandung' },
  { nama: 'Stasiun Cibatu', kelas: 'kecil', kota: 'Garut' },
  { nama: 'Stasiun Leles', kelas: 'kecil', kota: 'Garut' },
  { nama: 'Stasiun Warungbandrek', kelas: 'kecil', kota: 'Garut' },
  { nama: 'Stasiun Bumiwaluya', kelas: 'kecil', kota: 'Garut' },
  { nama: 'Stasiun Cipeuyeum', kelas: 'kecil', kota: 'Cianjur' },
  { nama: 'Stasiun Rancaekek', kelas: 'kecil', kota: 'Bandung' },
  { nama: 'Stasiun Haurpugur', kelas: 'kecil', kota: 'Bandung' },
  { nama: 'Stasiun Nagreg', kelas: 'kecil', kota: 'Bandung' },
  { nama: 'Stasiun Lebakjero', kelas: 'kecil', kota: 'Bandung' },
  { nama: 'Stasiun Cipatat', kelas: 'kecil', kota: 'Bandung Barat' },
  { nama: 'Stasiun Sasaksaat', kelas: 'kecil', kota: 'Bandung Barat' },
  { nama: 'Stasiun Maswati', kelas: 'kecil', kota: 'Bandung Barat' },
  { nama: 'Stasiun Plered', kelas: 'kecil', kota: 'Purwakarta' },
  { nama: 'Stasiun Purwakarta', kelas: 'menengah', kota: 'Purwakarta' },
  { nama: 'Stasiun Sukatani', kelas: 'kecil', kota: 'Purwakarta' },
  { nama: 'Stasiun Ciganea', kelas: 'kecil', kota: 'Purwakarta' },
];

export type Posisi = { jabatan: string; gajiMin: number; gajiMax: number; level: string };

export const POSISI: Posisi[] = [
  // Eksekutif & Manajerial
  { jabatan: 'Executive Vice President (EVP)', gajiMin: 40000000, gajiMax: 45000000, level: 'Eksekutif' },
  { jabatan: 'General Manager Teknik', gajiMin: 27000000, gajiMax: 30000000, level: 'Eksekutif' },
  { jabatan: 'Senior Manager', gajiMin: 28400000, gajiMax: 28400000, level: 'Eksekutif' },
  { jabatan: 'Manajemen', gajiMin: 25000000, gajiMax: 30000000, level: 'Eksekutif' },
  { jabatan: 'Manajer', gajiMin: 3500000, gajiMax: 13000000, level: 'Manajerial' },
  { jabatan: 'Assistant Manager', gajiMin: 8000000, gajiMax: 10500000, level: 'Manajerial' },
  { jabatan: 'Supervisor', gajiMin: 8000000, gajiMax: 12000000, level: 'Manajerial' },
  // Awak KA
  { jabatan: 'Masinis', gajiMin: 5000000, gajiMax: 13000000, level: 'Awak KA' },
  { jabatan: 'Asisten Masinis', gajiMin: 6000000, gajiMax: 6000000, level: 'Awak KA' },
  { jabatan: 'Kondektur', gajiMin: 6500000, gajiMax: 6500000, level: 'Awak KA' },
  { jabatan: 'Pramugara/Pramugari KA', gajiMin: 4000000, gajiMax: 4000000, level: 'Awak KA' },
  { jabatan: 'Petugas PPKA', gajiMin: 2500000, gajiMax: 2500000, level: 'Awak KA' },
  { jabatan: 'Petugas Langsir KA', gajiMin: 2500000, gajiMax: 2500000, level: 'Awak KA' },
  // Teknik & IT
  { jabatan: 'Teknisi', gajiMin: 5000000, gajiMax: 8000000, level: 'Teknik & IT' },
  { jabatan: 'IT / Software Engineer', gajiMin: 7000000, gajiMax: 9000000, level: 'Teknik & IT' },
  // Pelayanan & Admin
  { jabatan: 'Staf Pelaksana / Officer', gajiMin: 5000000, gajiMax: 7000000, level: 'Staf' },
  { jabatan: 'Customer Service', gajiMin: 3000000, gajiMax: 4200000, level: 'Staf' },
  { jabatan: 'Front Liner / Ticketing', gajiMin: 2000000, gajiMax: 3000000, level: 'Staf' },
  { jabatan: 'Staf Administrasi', gajiMin: 3000000, gajiMax: 5000000, level: 'Staf' },
  { jabatan: 'Akuntansi/Keuangan', gajiMin: 3000000, gajiMax: 5000000, level: 'Staf' },
  // Keamanan
  { jabatan: 'Polsuska', gajiMin: 3000000, gajiMax: 5000000, level: 'Keamanan' },
  { jabatan: 'Petugas KPJR', gajiMin: 2500000, gajiMax: 5300000, level: 'Keamanan' },
  { jabatan: 'Security/Satpam', gajiMin: 2000000, gajiMax: 2000000, level: 'Keamanan' },
];

export const TUNJANGAN = [
  { kategori: 'Finansial', items: ['Gaji pokok', 'THR', 'Bonus kinerja tahunan', 'Uang perjalanan dinas (min Rp 375.000/bulan)', 'Uang emolumen (Rp 200rb SMA / Rp 600rb S1)', 'Uang premi awak KA'] },
  { kategori: 'Keluarga', items: ['Tunjangan pasangan + 3 anak (10% gaji pokok per orang)', 'Rumah dinas / tunjangan rumah'] },
  { kategori: 'Operasional', items: ['Tunjangan jabatan', 'Tunjangan transportasi', 'Tunjangan makan', 'Tunjangan risiko (Masinis Rp 1 jt)', 'Tunjangan kebugaran (Polsuska Rp 1 jt)', 'Tunjangan penampilan (CS)'] },
  { kategori: 'Jaminan Sosial', items: ['BPJS Kesehatan + asuransi tambahan', 'JHT, JKK, JKM, JP'] },
  { kategori: 'Lifestyle', items: ['Diskon tiket kereta untuk pegawai & keluarga', 'Tunjangan rekreasi', 'Seragam dinas', 'Cuti & pengembangan karier'] },
];

export const REKRUTMEN = {
  syaratUmum: [
    'Warga Negara Indonesia (WNI), sehat jasmani & rohani',
    'Tidak bertato, pria tidak bertindik',
    'Bebas narkoba & psikotropika',
    'Tidak pernah dipenjara / diberhentikan tidak hormat',
    'Tidak punya hubungan perkawinan dengan pegawai aktif KAI',
    'Bersedia ditempatkan di seluruh wilayah KAI',
  ],
  jenjang: [
    { level: 'SLTA', nilai: 'Min 7,0', usia: '18–25 tahun', tinggi: 'Pria 163 cm / Wanita 160 cm' },
    { level: 'D3', nilai: 'IPK ≥ 3,00', akreditasi: 'Min B (Baik Sekali)', usia: '20–27 tahun', toefl: 'Min 400 / TOEIC 345 / IELTS 4,5' },
    { level: 'D4 / S1', nilai: 'IPK ≥ 3,00', akreditasi: 'A (Unggul)', usia: '21–30 tahun', toefl: 'Min 500 / TOEIC 500 / IELTS 5,5' },
  ],
  tahapan: [
    'Pendaftaran Online via e-recruitment.kai.id',
    'Seleksi Administrasi',
    'Tes Kesehatan Awal (TB, BB, mata, gigi, telinga, tensi)',
    'Tes Psikologi (IQ, kepribadian, konsistensi)',
    'Wawancara HR & User',
    'Tes Kesehatan Akhir (EKG, darah/urin)',
    'Tes Kesamaptaan Jasmani (khusus Polsuska)',
    'Pemberkasan & Penempatan',
  ],
  formasi: ['Kondektur', 'Calon Masinis', 'Asisten PPKA', 'Polsuska', 'Pemeliharaan Sarana', 'IT Staff', 'Customer Service', 'Finance & Admin'],
  portal: 'https://recruitment.kai.id',
  ig: 'https://www.instagram.com/keretaapikita',
};

export const DAOP2_INFO = {
  nama: 'DAOP 2 Bandung',
  kantorPusat: 'Bandung',
  totalStasiun: 54,
  stasiunAktif: 42,
  wilayah: ['Bandung', 'Cimahi', 'Purwakarta', 'Garut', 'Tasikmalaya', 'Banjar', 'Pangandaran'],
  pimpinan: 'Executive Vice President (EVP)',
};

export const DIREKSI = [
  { jabatan: 'Direktur Utama', nama: 'Bobby Rasyidin' },
  { jabatan: 'Wakil Direktur Utama', nama: 'Dody Budiawan' },
  { jabatan: 'Direktur Portofolio Manajemen & TI', nama: 'I Gede Darmayusa' },
  { jabatan: 'Direktur Perencanaan Strategis & Manajemen Risiko', nama: 'Wilman Hatoguan M. Sidjabat' },
  { jabatan: 'Direktur SDM & Kelembagaan', nama: 'Atih Nurhayati' },
  { jabatan: 'Direktur Bisnis & Pengembangan Usaha', nama: 'Rafli Yandra' },
  { jabatan: 'Direktur Keuangan & Umum', nama: 'Indarto Pamoengkas' },
  { jabatan: 'Direktur Pengelola Sarana & Prasarana', nama: 'Heru Kuswanto' },
  { jabatan: 'Direktur Operasi', nama: 'Awan Hermawan Purwadinata' },
  { jabatan: 'Direktur Keselamatan & Keamanan', nama: 'Dadan Rudiansyah' },
];
