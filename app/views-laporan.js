// Halaman Laporan: komposisi pengeluaran (donat), tren 6 bulan (batang),
// kategori terbesar, dan unduh laporan CSV.

import { loadState, monthTotals, totalsByCategory, categoryColor, transactionsIn } from './store.js';
import { MONTHS } from './data.js';
import { rupiah, rupiahShort, monthLabel, monthShort, dateLabel } from './format.js';
import { drawDonut, drawTrend } from './charts.js';

export function renderLaporan(el, month, setMonth) {
  const byCat = totalsByCategory(month, 'out');
  const totals = MONTHS.map((m) => ({ label: monthShort(m), ...monthTotals(m) }));
  const t = monthTotals(month);
  const avgExpense = Math.round(totals.reduce((a, x) => a + x.expense, 0) / totals.length);
  const biggest = byCat[0];
  const s = loadState();

  el.innerHTML = `
  <div class="page-head">
    <div><h1>Laporan keuangan</h1><p class="muted">Ke mana perginya uang keluarga, bulan demi bulan.</p></div>
    <label class="month-pick">Bulan
      <select id="lp-month">${MONTHS.map((m) => `<option value="${m}"${m === month ? ' selected' : ''}>${monthLabel(m)}</option>`).join('')}</select>
    </label>
  </div>

  <div class="cards">
    <div class="card money out"><span class="card-label">Pengeluaran ${monthLabel(month)}</span><strong>${rupiah(t.expense)}</strong><span class="card-sub">rata-rata 6 bulan: ${rupiah(avgExpense)}</span></div>
    <div class="card money"><span class="card-label">Kategori terbesar</span><strong>${biggest ? biggest.category : '—'}</strong><span class="card-sub">${biggest ? rupiah(biggest.amount) + ' bulan ini' : 'Belum ada pengeluaran'}</span></div>
    <div class="card money left"><span class="card-label">Sisa bulan ini</span><strong>${rupiah(t.left)}</strong><span class="card-sub">${t.income ? Math.round((t.left / t.income) * 100) + '% dari pemasukan' : ''}</span></div>
  </div>

  <div class="grid-2">
    <section class="panel">
      <h2>Pengeluaran per kategori — ${monthLabel(month)}</h2>
      <canvas id="lp-donut" aria-label="Diagram donat pengeluaran per kategori"></canvas>
    </section>
    <section class="panel">
      <h2>Tren 6 bulan terakhir</h2>
      <p class="muted">Juni–November 2026 · hijau pemasukan, oranye pengeluaran</p>
      <canvas id="lp-trend" aria-label="Diagram batang tren pemasukan dan pengeluaran enam bulan"></canvas>
    </section>
  </div>

  <section class="panel">
    <h2>Kategori terbesar — ${monthLabel(month)}</h2>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>Kategori</th><th class="num">Jumlah</th><th class="num">Porsi</th><th class="num">Anggaran</th><th>Status</th></tr></thead>
      <tbody>
        ${byCat.map((c) => {
          const budget = s.budgets[c.category] ?? 0;
          const over = budget && c.amount > budget;
          return `<tr><td><span class="dot" style="background:${categoryColor(c.category)}"></span> ${c.category}</td>
            <td class="num">${rupiah(c.amount)}</td>
            <td class="num">${t.expense ? Math.round((c.amount / t.expense) * 100) : 0}%</td>
            <td class="num">${rupiah(budget)}</td>
            <td>${over ? `<span class="badge bad">Melebihi ${rupiahShort(c.amount - budget)}</span>` : '<span class="badge good">Dalam batas</span>'}</td></tr>`;
        }).join('') || '<tr><td colspan="5" class="muted">Belum ada pengeluaran bulan ini.</td></tr>'}
      </tbody>
    </table></div>
    <div class="form-actions" style="margin-top:16px">
      <button class="btn primary" id="lp-csv">Unduh laporan CSV</button>
      <span class="muted">Berisi semua transaksi ${monthLabel(month)}.</span>
    </div>
    <p class="muted" id="lp-msg" role="status"></p>
  </section>`;

  el.querySelector('#lp-month').addEventListener('change', (e) => setMonth(e.target.value));
  drawDonut(el.querySelector('#lp-donut'), byCat.map((c) => ({ ...c, color: categoryColor(c.category) })));
  drawTrend(el.querySelector('#lp-trend'), totals);
  // Gambar ulang grafik bila lebar jendela berubah, supaya donat dan batang
  // tetap tajam dan legenda tetap pada tempatnya.
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (!document.contains(el.querySelector('#lp-donut'))) return;
      drawDonut(el.querySelector('#lp-donut'), byCat.map((c) => ({ ...c, color: categoryColor(c.category) })));
      drawTrend(el.querySelector('#lp-trend'), totals);
    }, 150);
  });
  el.querySelector('#lp-csv').addEventListener('click', () => {
    const rows = transactionsIn(month).slice().sort((a, b) => (a.date < b.date ? -1 : 1));
    const lines = ['Tanggal,Uraian,Kategori,Jenis,Jumlah (Rp)', ...rows.map((r) =>
      [r.date, `"${r.desc.replace(/"/g, '""')}"`, r.category, r.type === 'in' ? 'Pemasukan' : 'Pengeluaran', r.amount].join(','))];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-${month}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    el.querySelector('#lp-msg').textContent = `Laporan ${monthLabel(month)} (${rows.length} transaksi) diunduh sebagai CSV.`;
  });
}
