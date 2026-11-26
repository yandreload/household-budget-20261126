// Halaman Transaksi: tambah, ubah, hapus, saring, dan cari transaksi.
// Saldo berjalan dihitung dari transaksi bulan yang dipilih, urut tanggal.

import {
  loadState, runningBalance, addTransaction, updateTransaction, deleteTransaction,
  expenseCategories, incomeCategories, categoryColor,
} from './store.js';
import { MONTHS } from './data.js';
import { rupiah, monthLabel, dateLabel, todayIso } from './format.js';

export function renderTransaksi(el, month, setMonth) {
  const cats = [...incomeCategories(), ...expenseCategories()];
  el.innerHTML = `
  <div class="page-head">
    <div><h1>Pemasukan &amp; Pengeluaran</h1><p class="muted">Catat setiap rupiah yang masuk dan keluar.</p></div>
    <label class="month-pick">Bulan
      <select id="tx-month">${MONTHS.map((m) => `<option value="${m}"${m === month ? ' selected' : ''}>${monthLabel(m)}</option>`).join('')}</select>
    </label>
  </div>

  <section class="panel">
    <h2 id="tx-form-title">Tambah transaksi</h2>
    <form id="tx-form" class="form-grid">
      <label>Tanggal<input type="date" id="tx-date" value="${todayIso()}" required></label>
      <label>Uraian<input type="text" id="tx-desc" placeholder="cth. Belanja di pasar" maxlength="80" required></label>
      <label>Kategori
        <select id="tx-cat">
          <optgroup label="Pemasukan">${incomeCategories().map((c) => `<option>${c}</option>`).join('')}</optgroup>
          <optgroup label="Pengeluaran">${expenseCategories().map((c) => `<option>${c}</option>`).join('')}</optgroup>
        </select>
      </label>
      <label>Jumlah (Rp)<input type="number" id="tx-amount" min="1" step="1000" placeholder="50000" required></label>
      <label>Jenis
        <select id="tx-type"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select>
      </label>
      <div class="form-actions">
        <button class="btn primary" type="submit" id="tx-submit">Simpan</button>
        <button class="btn" type="button" id="tx-cancel" hidden>Batal ubah</button>
      </div>
    </form>
    <p class="muted" id="tx-msg" role="status"></p>
  </section>

  <section class="panel">
    <h2>Daftar transaksi — <span id="tx-count"></span></h2>
    <div class="filters">
      <label>Kategori
        <select id="tx-filter-cat"><option value="">Semua kategori</option>${cats.map((c) => `<option>${c}</option>`).join('')}</select>
      </label>
      <label>Jenis
        <select id="tx-filter-type"><option value="">Masuk + keluar</option><option value="in">Pemasukan</option><option value="out">Pengeluaran</option></select>
      </label>
      <label>Cari<input type="search" id="tx-search" placeholder="Cari uraian…"></label>
    </div>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>Tanggal</th><th>Uraian</th><th>Kategori</th><th class="num">Jumlah</th><th class="num">Saldo berjalan</th><th></th></tr></thead>
      <tbody id="tx-body"></tbody>
    </table></div>
    <p class="muted" id="tx-empty" hidden>Tidak ada transaksi yang cocok dengan saringan.</p>
  </section>`;

  let editingId = null;
  const form = el.querySelector('#tx-form');
  const msg = el.querySelector('#tx-msg');

  el.querySelector('#tx-month').addEventListener('change', (e) => setMonth(e.target.value));

  function drawList() {
    const cat = el.querySelector('#tx-filter-cat').value;
    const type = el.querySelector('#tx-filter-type').value;
    const q = el.querySelector('#tx-search').value.trim().toLowerCase();
    const rows = runningBalance(month).filter((t) =>
      (!cat || t.category === cat) && (!type || t.type === type) && (!q || t.desc.toLowerCase().includes(q)));
    el.querySelector('#tx-count').textContent = `${rows.length} transaksi · ${monthLabel(month)}`;
    el.querySelector('#tx-empty').hidden = rows.length > 0;
    el.querySelector('#tx-body').innerHTML = rows.map((t) => `<tr>
      <td>${dateLabel(t.date)}</td>
      <td><span class="dot" style="background:${categoryColor(t.category)}"></span> ${escapeHtml(t.desc)}</td>
      <td>${t.category}</td>
      <td class="num ${t.type}">${t.type === 'in' ? '+' : '−'} ${rupiah(t.amount)}</td>
      <td class="num">${rupiah(t.balance)}</td>
      <td class="row-actions">
        <button class="btn small" data-edit="${t.id}">Ubah</button>
        <button class="btn small danger" data-del="${t.id}">Hapus</button>
      </td>
    </tr>`).join('');
  }

  for (const id of ['tx-filter-cat', 'tx-filter-type']) el.querySelector(`#${id}`).addEventListener('change', drawList);
  el.querySelector('#tx-search').addEventListener('input', drawList);

  el.querySelector('#tx-body').addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-edit]');
    const delBtn = e.target.closest('[data-del]');
    if (editBtn) {
      const t = loadState().transactions.find((x) => x.id === editBtn.dataset.edit);
      if (!t) return;
      editingId = t.id;
      el.querySelector('#tx-date').value = t.date;
      el.querySelector('#tx-desc').value = t.desc;
      el.querySelector('#tx-cat').value = t.category;
      el.querySelector('#tx-amount').value = t.amount;
      el.querySelector('#tx-type').value = t.type;
      el.querySelector('#tx-form-title').textContent = 'Ubah transaksi';
      el.querySelector('#tx-submit').textContent = 'Simpan perubahan';
      el.querySelector('#tx-cancel').hidden = false;
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (delBtn) {
      const t = loadState().transactions.find((x) => x.id === delBtn.dataset.del);
      if (t && window.confirm(`Hapus transaksi "${t.desc}" (${rupiah(t.amount)})?`)) {
        deleteTransaction(t.id);
        msg.textContent = 'Transaksi dihapus.';
        drawList();
      }
    }
  });

  el.querySelector('#tx-cancel').addEventListener('click', () => {
    editingId = null;
    form.reset();
    el.querySelector('#tx-date').value = todayIso();
    el.querySelector('#tx-form-title').textContent = 'Tambah transaksi';
    el.querySelector('#tx-submit').textContent = 'Simpan';
    el.querySelector('#tx-cancel').hidden = true;
    msg.textContent = '';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const row = {
      date: el.querySelector('#tx-date').value,
      desc: el.querySelector('#tx-desc').value.trim(),
      category: el.querySelector('#tx-cat').value,
      type: el.querySelector('#tx-type').value,
      amount: Math.round(Number(el.querySelector('#tx-amount').value)),
    };
    if (!row.date || !row.desc || !(row.amount > 0)) {
      msg.textContent = 'Lengkapi tanggal, uraian, dan jumlah yang benar.';
      return;
    }
    if (editingId) {
      updateTransaction(editingId, row);
      msg.textContent = 'Transaksi diubah.';
      editingId = null;
      el.querySelector('#tx-form-title').textContent = 'Tambah transaksi';
      el.querySelector('#tx-submit').textContent = 'Simpan';
      el.querySelector('#tx-cancel').hidden = true;
    } else {
      addTransaction(row);
      msg.textContent = `Transaksi "${row.desc}" disimpan.`;
    }
    form.reset();
    el.querySelector('#tx-date').value = todayIso();
    // Bila tanggal yang disimpan di luar bulan yang sedang dilihat,
    // pindah ke bulan itu supaya transaksinya langsung kelihatan.
    if (row.date.slice(0, 7) !== month) setMonth(row.date.slice(0, 7));
    else drawList();
  });

  drawList();
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
