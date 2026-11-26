// Halaman Tabungan: target menabung keluarga, progres tiap tujuan,
// tambah dana, dan buat tujuan baru.

import { loadState, addFunds, addGoal } from './store.js';
import { rupiah, pct } from './format.js';

export function renderTabungan(el) {
  const s = loadState();
  const totalSaved = s.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = s.goals.reduce((a, g) => a + g.target, 0);

  el.innerHTML = `
  <div class="page-head">
    <div><h1>Tabungan &amp; tujuan</h1><p class="muted">Menabung sedikit demi sedikit, dengan target yang jelas.</p></div>
  </div>

  <div class="cards">
    <div class="card money left"><span class="card-label">Total terkumpul</span><strong>${rupiah(totalSaved)}</strong><span class="card-sub">${pct(totalSaved, totalTarget)}% dari semua target</span></div>
    <div class="card money"><span class="card-label">Total target</span><strong>${rupiah(totalTarget)}</strong><span class="card-sub">${s.goals.length} tujuan menabung</span></div>
    <div class="card money in"><span class="card-label">Masih kurang</span><strong>${rupiah(totalTarget - totalSaved)}</strong><span class="card-sub">terus menabung tiap bulan</span></div>
  </div>
  <p class="muted" id="fund-msg" role="status"></p>

  <div class="grid-2">
    ${s.goals.map((g) => {
      const p = pct(g.saved, g.target);
      const done = g.saved >= g.target;
      return `<section class="panel goal">
        <h2>${escapeHtml(g.name)}</h2>
        <p class="muted">${escapeHtml(g.note)}</p>
        <div class="bar big"><span style="width:${Math.min(100, p)}%"></span></div>
        <p class="goal-nums"><strong>${rupiah(g.saved)}</strong> dari ${rupiah(g.target)} · ${p}% ${done ? '· Tercapai!' : ''}</p>
        <form class="fund-form" data-goal="${g.id}">
          <label>Tambah dana (Rp)<input type="number" min="1000" step="1000" placeholder="100000" required></label>
          <button class="btn primary" type="submit">${done ? 'Tambah lagi' : 'Tambah dana'}</button>
        </form>
      </section>`;
    }).join('')}
  </div>

  <section class="panel">
    <h2>Buat tujuan baru</h2>
    <form id="goal-form" class="form-grid">
      <label>Nama tujuan<input type="text" id="goal-name" placeholder="cth. Umroh keluarga" maxlength="60" required></label>
      <label>Target (Rp)<input type="number" id="goal-target" min="1000" step="100000" placeholder="10000000" required></label>
      <label>Catatan<input type="text" id="goal-note" placeholder="cth. Berangkat 2028" maxlength="80"></label>
      <div class="form-actions"><button class="btn primary" type="submit">Buat tujuan</button></div>
    </form>
    <p class="muted" id="goal-msg" role="status"></p>
  </section>`;

  el.querySelectorAll('.fund-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = Math.round(Number(form.querySelector('input').value));
      if (!(amount > 0)) return;
      const goal = loadState().goals.find((g) => g.id === form.dataset.goal);
      addFunds(form.dataset.goal, amount);
      renderTabungan(el);
      el.querySelector('#fund-msg').textContent = `${rupiah(amount)} ditambahkan ke ${goal ? goal.name : 'tujuan'}.`;
    });
  });
  el.querySelector('#goal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = el.querySelector('#goal-name').value.trim();
    const target = Math.round(Number(el.querySelector('#goal-target').value));
    if (!name || !(target > 0)) {
      el.querySelector('#goal-msg').textContent = 'Lengkapi nama dan target yang benar.';
      return;
    }
    addGoal({ name, target, note: el.querySelector('#goal-note').value.trim() || 'Tujuan baru keluarga' });
    renderTabungan(el);
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
