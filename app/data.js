// Data awal DompetKeluarga: angka contoh yang realistis dan konsisten untuk
// satu rumah tangga Indonesia. Semua total dihitung aplikasi dari transaksi
// di bawah ini, jadi angka di kartu ringkasan, anggaran, dan laporan selalu
// cocok satu sama lain. Jumlah dalam Rupiah.

// [tanggal, uraian, kategori, jumlah] — pengeluaran, per bulan.
const EXPENSE_ROWS = {
  '2026-06': [
    [2, 'Belanja mingguan Pasar Minggu', 'Belanja Harian', 780000],
    [3, 'Bensin Pertalite', 'Transport', 150000],
    [5, 'Cicilan motor Honda Beat', 'Cicilan', 1250000],
    [7, 'Belanja bulanan supermarket', 'Belanja Harian', 1050000],
    [9, 'Makan malam keluarga', 'Makan di Luar', 290000],
    [10, 'Internet IndiHome', 'Listrik & Air', 389000],
    [10, 'BPJS Kesehatan', 'Kesehatan', 350000],
    [12, 'SPP SMA Nusa', 'Pendidikan', 2000000],
    [14, 'Belanja mingguan', 'Belanja Harian', 720000],
    [16, 'Les piano Nadia', 'Pendidikan', 600000],
    [18, 'Token listrik PLN', 'Listrik & Air', 300000],
    [20, 'Servis motor', 'Transport', 380000],
    [22, 'Belanja mingguan', 'Belanja Harian', 690000],
    [25, 'Obat & vitamin', 'Kesehatan', 150000],
    [27, 'Nonton bioskop', 'Hiburan', 230000],
    [29, 'Baju anak', 'Pakaian', 280000],
  ],
  '2026-07': [
    [1, 'SPP SMA Nusa', 'Pendidikan', 2000000],
    [2, 'Belanja mingguan Pasar Minggu', 'Belanja Harian', 820000],
    [4, 'Bensin Pertalite', 'Transport', 150000],
    [5, 'Cicilan motor Honda Beat', 'Cicilan', 1250000],
    [6, 'Makan malam keluarga', 'Makan di Luar', 310000],
    [8, 'Belanja bulanan supermarket', 'Belanja Harian', 1100000],
    [10, 'Internet IndiHome', 'Listrik & Air', 389000],
    [10, 'BPJS Kesehatan', 'Kesehatan', 350000],
    [13, 'Belanja mingguan', 'Belanja Harian', 750000],
    [15, 'Les piano Nadia', 'Pendidikan', 600000],
    [17, 'Token listrik PLN', 'Listrik & Air', 300000],
    [19, 'Tol + parkir', 'Transport', 130000],
    [21, 'Belanja mingguan', 'Belanja Harian', 800000],
    [24, 'Buku & alat tulis', 'Pendidikan', 220000],
    [26, 'Makan di luar', 'Makan di Luar', 265000],
    [28, 'Langganan streaming', 'Hiburan', 149000],
    [30, 'Iuran RT/RW + keamanan', 'Lain-lain', 250000],
  ],
  '2026-08': [
    [1, 'SPP SMA Nusa', 'Pendidikan', 2000000],
    [2, 'Belanja mingguan Pasar Minggu', 'Belanja Harian', 860000],
    [3, 'Bensin Pertalite', 'Transport', 160000],
    [5, 'Cicilan motor Honda Beat', 'Cicilan', 1250000],
    [7, 'Belanja bulanan supermarket', 'Belanja Harian', 1180000],
    [9, 'Makan malam keluarga', 'Makan di Luar', 340000],
    [10, 'Internet IndiHome', 'Listrik & Air', 389000],
    [10, 'BPJS Kesehatan', 'Kesehatan', 350000],
    [12, 'Belanja mingguan', 'Belanja Harian', 790000],
    [15, 'Les piano Nadia', 'Pendidikan', 600000],
    [16, 'Token listrik PLN', 'Listrik & Air', 300000],
    [18, 'Servis AC', 'Lain-lain', 650000],
    [20, 'Belanja mingguan', 'Belanja Harian', 830000],
    [23, 'Nonton bioskop', 'Hiburan', 260000],
    [25, 'Obat & vitamin', 'Kesehatan', 175000],
    [27, 'Beli sepatu sekolah', 'Pakaian', 450000],
    [29, 'Makan di luar', 'Makan di Luar', 280000],
  ],
  '2026-09': [
    [1, 'SPP SMA Nusa', 'Pendidikan', 2000000],
    [2, 'Belanja mingguan Pasar Minggu', 'Belanja Harian', 840000],
    [3, 'Bensin Pertalite', 'Transport', 150000],
    [5, 'Cicilan motor Honda Beat', 'Cicilan', 1250000],
    [6, 'Belanja bulanan supermarket', 'Belanja Harian', 1120000],
    [8, 'Makan malam keluarga', 'Makan di Luar', 300000],
    [10, 'Internet IndiHome', 'Listrik & Air', 389000],
    [10, 'BPJS Kesehatan', 'Kesehatan', 350000],
    [13, 'Belanja mingguan', 'Belanja Harian', 770000],
    [15, 'Les piano Nadia', 'Pendidikan', 600000],
    [16, 'Token listrik PLN', 'Listrik & Air', 300000],
    [18, 'Langganan streaming', 'Hiburan', 149000],
    [20, 'Belanja mingguan', 'Belanja Harian', 810000],
    [22, 'Tol + parkir', 'Transport', 110000],
    [24, 'Buku & alat tulis', 'Pendidikan', 180000],
    [26, 'Makan di luar', 'Makan di Luar', 290000],
    [28, 'Baju anak', 'Pakaian', 310000],
    [30, 'Iuran RT/RW + keamanan', 'Lain-lain', 250000],
  ],
  '2026-10': [
    [1, 'SPP SMA Nusa', 'Pendidikan', 2000000],
    [2, 'Belanja mingguan Pasar Minggu', 'Belanja Harian', 880000],
    [3, 'Bensin Pertalite', 'Transport', 150000],
    [4, 'Token listrik PLN', 'Listrik & Air', 300000],
    [5, 'Cicilan motor Honda Beat', 'Cicilan', 1250000],
    [6, 'Makan malam keluarga', 'Makan di Luar', 330000],
    [8, 'Belanja bulanan supermarket', 'Belanja Harian', 1150000],
    [10, 'Internet IndiHome', 'Listrik & Air', 389000],
    [10, 'BPJS Kesehatan', 'Kesehatan', 350000],
    [13, 'Belanja mingguan', 'Belanja Harian', 800000],
    [15, 'Les piano Nadia', 'Pendidikan', 600000],
    [15, 'PDAM air bersih', 'Listrik & Air', 185000],
    [17, 'Servis motor', 'Transport', 420000],
    [19, 'Belanja mingguan', 'Belanja Harian', 840000],
    [21, 'Nonton bioskop', 'Hiburan', 240000],
    [23, 'Makan di luar', 'Makan di Luar', 270000],
    [25, 'Obat & vitamin', 'Kesehatan', 190000],
    [27, 'Langganan streaming', 'Hiburan', 149000],
    [29, 'Baju anak', 'Pakaian', 300000],
    [30, 'Iuran RT/RW + keamanan', 'Lain-lain', 250000],
  ],
  '2026-11': [
    [1, 'SPP SMA Nusa', 'Pendidikan', 2000000],
    [2, 'Belanja mingguan Pasar Minggu', 'Belanja Harian', 850000],
    [3, 'Bensin Pertalite', 'Transport', 150000],
    [4, 'Token listrik PLN', 'Listrik & Air', 300000],
    [5, 'Cicilan motor Honda Beat', 'Cicilan', 1250000],
    [6, 'Makan malam keluarga', 'Makan di Luar', 320000],
    [8, 'Belanja bulanan supermarket', 'Belanja Harian', 1150000],
    [10, 'Internet IndiHome', 'Listrik & Air', 389000],
    [10, 'BPJS Kesehatan', 'Kesehatan', 350000],
    [14, 'Belanja mingguan', 'Belanja Harian', 780000],
    [15, 'Les piano Nadia', 'Pendidikan', 600000],
    [15, 'PDAM air bersih', 'Listrik & Air', 185000],
    [16, 'Tol + parkir', 'Transport', 120000],
    [18, 'Langganan streaming', 'Hiburan', 149000],
    [20, 'Belanja mingguan', 'Belanja Harian', 820000],
    [21, 'Servis motor', 'Transport', 450000],
    [22, 'Makan di luar', 'Makan di Luar', 275000],
    [24, 'Belanja mingguan', 'Belanja Harian', 760000],
    [25, 'Obat & vitamin', 'Kesehatan', 180000],
    [26, 'Arisan RT', 'Lain-lain', 500000],
    [28, 'Baju anak', 'Pakaian', 320000],
  ],
};

// Pemasukan tiap bulan: [tanggal, uraian, kategori, jumlah].
const INCOME_ROWS = {
  '2026-06': [[1, 'Gaji Budi — PT Nusantara Digital', 'Gaji', 12500000], [1, 'Gaji Sari — RS Harapan Bunda', 'Gaji', 7500000], [17, 'Freelance desain — logo UMKM', 'Freelance', 1200000]],
  '2026-07': [[1, 'Gaji Budi — PT Nusantara Digital', 'Gaji', 12500000], [1, 'Gaji Sari — RS Harapan Bunda', 'Gaji', 7500000], [16, 'Freelance desain — katalog toko', 'Freelance', 1500000]],
  '2026-08': [[1, 'Gaji Budi — PT Nusantara Digital', 'Gaji', 12500000], [1, 'Gaji Sari — RS Harapan Bunda', 'Gaji', 7500000], [18, 'Freelance desain — undangan', 'Freelance', 1350000]],
  '2026-09': [[1, 'Gaji Budi — PT Nusantara Digital', 'Gaji', 12500000], [1, 'Gaji Sari — RS Harapan Bunda', 'Gaji', 7500000], [15, 'Freelance desain — feed Instagram', 'Freelance', 1600000]],
  '2026-10': [[1, 'Gaji Budi — PT Nusantara Digital', 'Gaji', 12500000], [1, 'Gaji Sari — RS Harapan Bunda', 'Gaji', 7500000], [17, 'Freelance desain — brosur', 'Freelance', 1450000]],
  '2026-11': [[1, 'Gaji Budi — PT Nusantara Digital', 'Gaji', 12500000], [1, 'Gaji Sari — RS Harapan Bunda', 'Gaji', 7500000], [16, 'Freelance desain — logo UMKM', 'Freelance', 1500000]],
};

export const CATEGORIES = [
  { name: 'Gaji', type: 'in', color: '#1b7a4d' },
  { name: 'Freelance', type: 'in', color: '#2f9e6e' },
  { name: 'Belanja Harian', type: 'out', color: '#2e7d5b' },
  { name: 'Makan di Luar', type: 'out', color: '#d97706' },
  { name: 'Transport', type: 'out', color: '#2563eb' },
  { name: 'Listrik & Air', type: 'out', color: '#0891b2' },
  { name: 'Pendidikan', type: 'out', color: '#7c3aed' },
  { name: 'Kesehatan', type: 'out', color: '#dc2626' },
  { name: 'Hiburan', type: 'out', color: '#db2777' },
  { name: 'Cicilan', type: 'out', color: '#475569' },
  { name: 'Pakaian', type: 'out', color: '#65a30d' },
  { name: 'Lain-lain', type: 'out', color: '#94a3b8' },
];

export const MONTHS = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];

// Bulan terakhir dalam data contoh: dipakai halaman Tagihan untuk menilai
// apakah sebuah tagihan sudah lewat jatuh tempo.
export const LAST_MONTH = MONTHS[MONTHS.length - 1];

export const BUDGETS = {
  'Belanja Harian': 3500000,
  'Makan di Luar': 1000000,
  'Transport': 1500000,
  'Listrik & Air': 900000,
  'Pendidikan': 2900000,
  'Kesehatan': 700000,
  'Hiburan': 900000,
  'Cicilan': 1250000,
  'Pakaian': 500000,
  'Lain-lain': 800000,
};

// Tagihan rutin. paid adalah bulan-bulan (YYYY-MM) yang sudah lunas.
export const BILLS = [
  { id: 'tag-spp', name: 'SPP SMA Nusa', amount: 2000000, dueDay: 1, category: 'Pendidikan', paid: ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'] },
  { id: 'tag-cicilan', name: 'Cicilan motor Honda Beat', amount: 1250000, dueDay: 5, category: 'Cicilan', paid: ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'] },
  { id: 'tag-internet', name: 'Internet IndiHome', amount: 389000, dueDay: 10, category: 'Listrik & Air', paid: ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'] },
  { id: 'tag-bpjs', name: 'BPJS Kesehatan', amount: 350000, dueDay: 10, category: 'Kesehatan', paid: ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'] },
  { id: 'tag-pdam', name: 'PDAM air bersih', amount: 185000, dueDay: 15, category: 'Listrik & Air', paid: ['2026-10', '2026-11'] },
  { id: 'tag-streaming', name: 'Langganan streaming', amount: 149000, dueDay: 18, category: 'Hiburan', paid: ['2026-07', '2026-09', '2026-10'] },
  { id: 'tag-listrik', name: 'Token listrik PLN', amount: 300000, dueDay: 20, category: 'Listrik & Air', paid: ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'] },
];

export const GOALS = [
  { id: 'goal-darurat', name: 'Dana Darurat', target: 30000000, saved: 18500000, note: 'Target 6x pengeluaran bulanan' },
  { id: 'goal-liburan', name: 'Liburan Keluarga ke Yogyakarta', target: 8000000, saved: 3200000, note: 'Berangkat Juni 2027' },
  { id: 'goal-rumah', name: 'DP Rumah', target: 100000000, saved: 25000000, note: 'Disimpan di deposito' },
  { id: 'goal-kuliah', name: 'Dana Pendidikan Anak', target: 50000000, saved: 12750000, note: 'Untuk kuliah Nadia' },
];

export function buildSeedTransactions() {
  const out = [];
  let n = 0;
  for (const month of MONTHS) {
    for (const [day, desc, cat, amount] of INCOME_ROWS[month]) {
      out.push({ id: `t${++n}`, date: `${month}-${String(day).padStart(2, '0')}`, desc, category: cat, type: 'in', amount });
    }
    for (const [day, desc, cat, amount] of EXPENSE_ROWS[month]) {
      out.push({ id: `t${++n}`, date: `${month}-${String(day).padStart(2, '0')}`, desc, category: cat, type: 'out', amount });
    }
  }
  out.sort((a, b) => (a.date < b.date ? -1 : 1));
  return out;
}

export function seedState() {
  return {
    version: 1,
    household: {
      name: 'Keluarga Prasetyo',
      members: 'Budi & Sari Prasetyo, Nadia (16 th), Dimas (10 th)',
      city: 'Jakarta Selatan',
    },
    transactions: buildSeedTransactions(),
    budgets: { ...BUDGETS },
    bills: BILLS.map((b) => ({ ...b, paid: [...b.paid] })),
    goals: GOALS.map((g) => ({ ...g })),
  };
}
