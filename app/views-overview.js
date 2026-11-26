// Halaman Ringkasan: kartu pemasukan-pengeluaran-sisa, batang anggaran
// per kategori, tagihan yang belum lunas, dan transaksi terbaru.

import { loadState, monthTotals, totalsByCategory, categoryColor, transactionsIn } from './store.js';
import { MONTHS } from './data.js';
import { rupiah, rupiahShort, monthLabel, dateLabel, pct } from './format.js';

export function renderOverview(el, month, setMonth) {
  const s = loadState();
  const t = monthTotals(month);
  const byCat = totalsByCategory(month, 'out');
  const unpaid = s.bills.filter((b) => !b.paid.includes(month));
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const recent = transactionsIn(month).slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0)).slice(-8).reverse();
  const budgetTotal = Object.values(s.budgets).reduce((a, b) => a + b, 0);
  const savingRate = t.income ? Math.round(((t.income - t.expense) / t.income) * 100) : 0;

  el.innerHTML = `
  <div class="page-head">
    <div>
      <h1>Ringkasan keuangan ${s.household.name}</h1>
      <p class="muted">${s.household.members} · ${s.household.city}</p>
    </div>
    <label class="month-pick">Bulan
      <select id="ov-month">${MONTHS.map((m) => `<option value="${m}"${m === month ? ' selected' : ''}>${monthLabel(m)}</option>`).join('')}</select>
    </label>
  </div>

  <div class="cards">
    <div class="card money in"><span class="card-label">Pemasukan</span><strong>${rupiah(t.income)}</strong><span class="card-sub">${monthLabel(month)}</span></div>
    <div class="card money out"><span class="card-label">Pengeluaran</span><strong>${rupiah(t.expense)}</strong><span class="card-sub">dari anggaran ${rupiahShort(budgetTotal)}</span></div>
    <div class="card money left"><span class="card-label">Sisa</span><strong>${rupiah(t.left)}</strong><span class="card-sub">tingkat tabungan ${savingRate}%</span></div>
    <div class="card money bills"><span class="card-label">Tagihan belum lunas</span><strong>${rupiah(unpaidTotal)}</strong><span class="card-sub">${unpaid.length} dari ${s.bills.length} tagihan · <a href="#/tagihan">lihat tagihan</a></span></div>
  </div>

  <div class="grid-2">
    <section class="panel">
      <h2>Anggaran vs realisasi</h2>
      <p class="muted">Lima kategori terbesar bulan ini. <a href="#/anggaran">Atur anggaran</a></p>
      ${byCat.slice(0, 5).map((c) => {
        const budget = s.budgets[c.category] ?? 0;
        const p = budget ? Math.min(100, Math.round((c.amount / budget) * 100)) : 0;
        const over = budget && c.amount > budget;
        return `<div class="bar-row">
          <div class="bar-top"><span>${c.category}</span><span>${rupiahShort(c.amount)} / ${rupiahShort(budget)}</span></div>
          <div class="bar"><span class="${over ? 'over' : ''}" style="width:${p}%;background:${categoryColor(c.category)}"></span></div>
          <span class="bar-note">${over ? 'Melebihi anggaran ' + rupiah(c.amount - budget) : 'Sisa ' + rupiah(budget - c.amount) + ' · ' + pct(c.amount, budget) + '% dari anggaran'}</span>
        </div>`;
      }).join('')}
    </section>

    <section class="panel">
      <h2>Transaksi terbaru</h2>
      <p class="muted">${monthLabel(month)} · <a href="#/transaksi">Semua transaksi</a></p>
      <ul class="tx-list">
        ${recent.map((tx) => `<li>
          <span class="dot" style="background:${categoryColor(tx.category)}"></span>
          <span class="tx-desc"><strong>${escapeHtml(tx.desc)}</strong><small>${dateLabel(tx.date)} · ${tx.category}</small></span>
          <span class="tx-amt ${tx.type}">${tx.type === 'in' ? '+' : '−'} ${rupiah(tx.amount)}</span>
        </li>`).join('') || '<li class="muted">Belum ada transaksi bulan ini.</li>'}
      </ul>
    </section>
  </div>`;

  el.querySelector('#ov-month').addEventListener('change', (e) => setMonth(e.target.value));
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
