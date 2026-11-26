// Halaman Tagihan: tagihan rutin tiap bulan, jatuh tempo, dan tandai lunas.
// Status lunas disimpan per bulan, jadi bulan depan tagihan kembali terbuka.

import { loadState, toggleBillPaid, addBill, expenseCategories } from './store.js';
import { MONTHS, LAST_MONTH } from './data.js';
import { rupiah, monthLabel } from './format.js';

export function renderTagihan(el, month, setMonth) {
  const s = loadState();
  const bills = s.bills.slice().sort((a, b) => a.dueDay - b.dueDay);
  const paidSum = bills.filter((b) => b.paid.includes(month)).reduce((a, b) => a + b.amount, 0);
  const unpaidSum = bills.filter((b) => !b.paid.includes(month)).reduce((a, b) => a + b.amount, 0);
  const today = new Date().getDate();
  const inMonth = month === LAST_MONTH;
  const overdue = bills.filter((b) => !b.paid.includes(month) && (!inMonth || b.dueDay < today));

  el.innerHTML = `
  <div class="page-head">
    <div><h1>Tagihan rutin</h1><p class="muted">Semua kewajiban bulanan keluarga, lengkap dengan jatuh temponya.</p></div>
    <label class="month-pick">Bulan
      <select id="tg-month">${MONTHS.map((m) => `<option value="${m}"${m === month ? ' selected' : ''}>${monthLabel(m)}</option>`).join('')}</select>
    </label>
  </div>

  <div class="cards">
    <div class="card money"><span class="card-label">Total tagihan</span><strong>${rupiah(paidSum + unpaidSum)}</strong><span class="card-sub">${bills.length} tagihan · ${monthLabel(month)}</span></div>
    <div class="card money in"><span class="card-label">Sudah dibayar</span><strong>${rupiah(paidSum)}</strong><span class="card-sub">${bills.filter((b) => b.paid.includes(month)).length} tagihan lunas</span></div>
    <div class="card money ${overdue.length ? 'out' : 'left'}"><span class="card-label">Belum dibayar</span><strong>${rupiah(unpaidSum)}</strong><span class="card-sub">${overdue.length ? overdue.length + ' sudah lewat jatuh tempo' : 'Belum ada yang lewat jatuh tempo'}</span></div>
  </div>

  <section class="panel">
    <h2>Daftar tagihan</h2>
    <ul class="bill-list">
      ${bills.map((b) => {
        const paid = b.paid.includes(month);
        const late = !paid && (!inMonth || b.dueDay < today);
        return `<li class="bill ${paid ? 'paid' : ''}">
          <span class="bill-due"><strong>${b.dueDay}</strong><small>${monthLabel(month).split(' ')[0]}</small></span>
          <span class="bill-info"><strong>${escapeHtml(b.name)}</strong><small>${b.category}</small></span>
          <span class="bill-amt">${rupiah(b.amount)}</span>
          <span class="badge ${paid ? 'good' : late ? 'bad' : 'warn'}">${paid ? 'Lunas' : late ? 'Terlambat' : 'Menunggu'}</span>
          <button class="btn small ${paid ? '' : 'primary'}" data-bill="${b.id}">${paid ? 'Batalkan lunas' : 'Tandai lunas'}</button>
        </li>`;
      }).join('')}
    </ul>
  </section>

  <section class="panel">
    <h2>Tambah tagihan baru</h2>
    <form id="tg-form" class="form-grid">
      <label>Nama tagihan<input type="text" id="tg-name" placeholder="cth. Iuran sampah" maxlength="60" required></label>
      <label>Jumlah (Rp)<input type="number" id="tg-amount" min="1" step="1000" placeholder="100000" required></label>
      <label>Jatuh tempo (tanggal)<input type="number" id="tg-day" min="1" max="31" value="15" required></label>
      <label>Kategori
        <select id="tg-cat">${expenseCategories().map((c) => `<option>${c}</option>`).join('')}</select>
      </label>
      <div class="form-actions"><button class="btn primary" type="submit">Tambah tagihan</button></div>
    </form>
    <p class="muted" id="tg-msg" role="status"></p>
  </section>`;

  el.querySelector('#tg-month').addEventListener('change', (e) => setMonth(e.target.value));
  el.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleBillPaid(btn.dataset.bill, month);
      renderTagihan(el, month, setMonth);
    });
  });
  el.querySelector('#tg-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = el.querySelector('#tg-name').value.trim();
    const amount = Math.round(Number(el.querySelector('#tg-amount').value));
    const dueDay = Math.round(Number(el.querySelector('#tg-day').value));
    if (!name || !(amount > 0) || !(dueDay >= 1 && dueDay <= 31)) {
      el.querySelector('#tg-msg').textContent = 'Lengkapi nama, jumlah, dan tanggal 1–31.';
      return;
    }
    addBill({ name, amount, dueDay, category: el.querySelector('#tg-cat').value });
    el.querySelector('#tg-msg').textContent = `Tagihan "${name}" ditambahkan.`;
    renderTagihan(el, month, setMonth);
    el.querySelector('#tg-msg').textContent = `Tagihan "${name}" ditambahkan.`;
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
