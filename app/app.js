// Boot dan router DompetKeluarga. Rute hash: #/ringkasan, #/transaksi,
// #/anggaran, #/tagihan, #/tabungan, #/laporan. Bulan yang dipilih
// disimpan di memori sesi ini dan dipakai semua halaman.

import { loadState, resetState } from './store.js';
import { renderOverview } from './views-overview.js';
import { renderTransaksi } from './views-transaksi.js';
import { renderAnggaran } from './views-anggaran.js';
import { renderTagihan } from './views-tagihan.js';
import { renderTabungan } from './views-tabungan.js';
import { renderLaporan } from './views-laporan.js';

const ROUTES = {
  '/ringkasan': { title: 'Ringkasan', render: renderOverview },
  '/transaksi': { title: 'Transaksi', render: renderTransaksi },
  '/anggaran': { title: 'Anggaran', render: renderAnggaran },
  '/tagihan': { title: 'Tagihan', render: renderTagihan },
  '/tabungan': { title: 'Tabungan', render: renderTabungan },
  '/laporan': { title: 'Laporan', render: renderLaporan },
};

let month = '2026-11';
const app = document.getElementById('app');
const nav = document.getElementById('main-nav');

function setMonth(next) {
  month = next;
  render();
}

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/ringkasan';
  if (!ROUTES[hash]) {
    window.history.replaceState(null, '', '#/ringkasan');
    return '/ringkasan';
  }
  return hash;
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route];
  document.title = `${view.title} — DompetKeluarga`;
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${route}`);
    if (a.getAttribute('href') === `#${route}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  view.render(app, month, setMonth);
  window.scrollTo(0, 0);
}

document.getElementById('reset-data').addEventListener('click', () => {
  if (window.confirm('Kembalikan semua data ke contoh awal? Perubahan Anda akan hilang.')) {
    resetState();
    render();
  }
});

window.addEventListener('hashchange', render);
loadState();
render();
