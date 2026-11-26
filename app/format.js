// Format angka dan tanggal untuk tampilan: Rupiah tanpa desimal, tanggal
// Indonesia singkat, dan label bulan "November 2026".

export function rupiah(n) {
  const v = Math.round(Number(n) || 0);
  return 'Rp ' + v.toLocaleString('id-ID');
}

export function rupiahShort(n) {
  const v = Math.round(Number(n) || 0);
  if (Math.abs(v) >= 1000000) return 'Rp ' + (v / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (Math.abs(v) >= 1000) return 'Rp ' + Math.round(v / 1000) + ' rb';
  return 'Rp ' + v;
}

const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function monthLabel(yyyyMm) {
  const [y, m] = yyyyMm.split('-').map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

export function monthShort(yyyyMm) {
  const [, m] = yyyyMm.split('-').map(Number);
  return MONTH_NAMES[m - 1].slice(0, 3);
}

export function dateLabel(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTH_NAMES[m - 1].slice(0, 3)} ${y}`;
}

export function todayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function monthOf(iso) {
  return iso.slice(0, 7);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
