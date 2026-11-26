// Halaman Anggaran: anggaran bulanan per kategori, realisasi dari transaksi,
// dan ubah nominal anggaran. Status dihitung langsung: aman, hampir habis,
// atau melebihi.

import { loadState, totalsByCategory, setBudget, totalBudget, expenseCategories, categoryColor } from './store.js';
import { MONTHS } from './data.js';
import { rupiah, rupiahShort, monthLabel, pct } from './format.js';

export function renderAnggaran(el, month, setMonth) {
  const s = loadState();
  const actual = new Map(totalsByCategory(month, 'out').map((c) => [c.category, c.amount]));
  const totalActual = [...actual.values()].reduce((a, b) => a + b, 0);
  const total = totalBudget();
  const overCats = expenseCategories().filter((c) => (actual.get(c) ?? 0) > (s.budgets[c] ?? 0));

  el.innerHTML = `
  <div class="page-head">
    <div><h1>Anggaran bulanan</h1><p class="muted">Tentukan batas tiap kategori, lalu pantau realisasinya.</p></div>
    <label class="month-pick">Bulan
      <select id="bg-month">${MONTHS.map((m) => `<option value="${m}"${m === month ? ' selected' : ''}>${monthLabel(m)}</option>`).join('')}</select>
    </label>
  </div>

  <div class="cards">
    <div class="card money"><span class="card-label">Total anggaran</span><strong>${rupiah(total)}</strong><span class="card-sub">${monthLabel(month)}</span></div>
    <div class="card money ${totalActual > total ? 'out' : 'in'}"><span class="card-label">Realisasi</span><strong>${rupiah(totalActual)}</strong><span class="card-sub">${pct(totalActual, total)}% dari anggaran</span></div>
    <div class="card money ${totalActual > total ? 'out' : 'left'}"><span class="card-label">${totalActual > total ? 'Melebihi anggaran' : 'Sisa anggaran'}</span><strong>${rupiah(Math.abs(total - totalActual))}</strong><span class="card-sub">${overCats.length ? overCats.length + ' kategori melebihi batas: ' + overCats.join(', ') : 'Semua kategori masih dalam batas'}</span></div>
  </div>

  <section class="panel">
    <h2>Per kategori</h2>
    <p class="muted">Ubah nominal lalu tekan Simpan. Realisasi dihitung dari transaksi bulan ini.</p>
    <div class="budget-list">
      ${expenseCategories().map((cat) => {
        const spent = actual.get(cat) ?? 0;
        const budget = s.budgets[cat] ?? 0;
        const p = budget ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
        const status = !budget ? 'Belum diatur' : spent > budget ? 'Melebihi ' + rupiah(spent - budget) : spent > budget * 0.85 ? 'Hampir habis · sisa ' + rupiah(budget - spent) : 'Aman · sisa ' + rupiah(budget - spent);
        return `<div class="budget-row">
          <div class="budget-info">
            <span class="dot" style="background:${categoryColor(cat)}"></span>
            <strong>${cat}</strong>
            <span class="muted">${rupiahShort(spent)} dari ${rupiahShort(budget)} · ${pct(spent, budget)}%</span>
          </div>
          <div class="bar"><span class="${spent > budget ? 'over' : ''}" style="width:${p}%;background:${categoryColor(cat)}"></span></div>
          <div class="budget-edit">
            <span class="badge ${spent > budget ? 'bad' : spent > budget * 0.85 ? 'warn' : 'good'}">${status}</span>
            <label>Anggaran <input type="number" data-budget="${cat}" value="${budget}" min="0" step="50000"> </label>
            <button class="btn small primary" data-save="${cat}">Simpan</button>
          </div>
        </div>`;
      }).join('')}
    </div>
    <p class="muted" id="bg-msg" role="status"></p>
  </section>`;

  el.querySelector('#bg-month').addEventListener('change', (e) => setMonth(e.target.value));
  el.querySelectorAll('[data-save]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.save;
      const input = el.querySelector(`[data-budget="${cat}"]`);
      const value = Math.round(Number(input.value));
      if (!(value >= 0)) {
        el.querySelector('#bg-msg').textContent = 'Nominal anggaran harus angka 0 atau lebih.';
        return;
      }
      setBudget(cat, value);
      el.querySelector('#bg-msg').textContent = `Anggaran ${cat} diubah menjadi ${rupiah(value)}.`;
      renderAnggaran(el, month, setMonth);
      el.querySelector('#bg-msg').textContent = `Anggaran ${cat} diubah menjadi ${rupiah(value)}.`;
    });
  });
}
