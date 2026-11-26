// Grafik kanvas tanpa library: donat untuk komposisi pengeluaran dan batang
// untuk tren bulanan. Digambar ulang setiap kali halaman Laporan dibuka.

import { rupiahShort } from './format.js';

function fitCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const widthCss = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(widthCss * dpr);
  canvas.height = Math.round(heightCss * dpr);
  canvas.style.height = `${heightCss}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width: widthCss, height: heightCss };
}

export function drawDonut(canvas, slices) {
  const widthCss = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  // Bila kanvas sempit (ponsel), legenda pindah ke bawah donat dan kanvas
  // ditinggikan supaya tidak terpotong.
  const legendBelow = widthCss < 480;
  const legendRows = Math.min(10, slices.length);
  const { ctx, width, height } = fitCanvas(canvas, legendBelow ? 280 + legendRows * 22 : 260);
  const total = slices.reduce((a, s) => a + s.amount, 0);
  const cx = 110;
  const cy = legendBelow ? 130 : height / 2;
  const r = 92;
  const inner = 58;
  ctx.clearRect(0, 0, width, height);
  if (!total) {
    ctx.fillStyle = '#64748b';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Belum ada pengeluaran bulan ini', width / 2, height / 2);
    return;
  }
  let angle = -Math.PI / 2;
  for (const s of slices) {
    const sweep = (s.amount / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#0f2e23';
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(rupiahShort(total), cx, cy - 2);
  ctx.fillStyle = '#64748b';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('total keluar', cx, cy + 16);

  // Legenda: di samping donat bila kanvas cukup lebar, di bawahnya bila sempit
  // (layar ponsel), supaya teks tidak terpotong.
  const lx = legendBelow ? 16 : 228;
  let y = legendBelow ? cy + r + 30 : 28;
  ctx.textAlign = 'left';
  for (const s of slices.slice(0, 10)) {
    ctx.fillStyle = s.color;
    ctx.fillRect(lx, y - 10, 12, 12);
    ctx.fillStyle = '#1e293b';
    ctx.font = '13px system-ui, sans-serif';
    const label = `${s.category} — ${Math.round((s.amount / total) * 100)}%`;
    ctx.fillText(label, lx + 18, y);
    y += 22;
  }
}

export function drawTrend(canvas, months) {
  // months: [{label, income, expense}]
  const { ctx, width, height } = fitCanvas(canvas, 240);
  ctx.clearRect(0, 0, width, height);
  const padL = 52;
  const padB = 28;
  const padT = 12;
  const plotW = width - padL - 16;
  const plotH = height - padT - padB;
  const max = Math.max(1, ...months.flatMap((m) => [m.income, m.expense]));
  const step = Math.ceil(max / 4 / 1000000) * 1000000;
  const top = step * 4;
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const y = padT + plotH - (i / 4) * plotH;
    ctx.fillText(i === 0 ? '0' : `${(step * i) / 1000000} jt`, padL - 8, y + 4);
    ctx.strokeStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - 16, y);
    ctx.stroke();
  }
  const slot = plotW / months.length;
  const barW = Math.min(26, slot / 3);
  months.forEach((m, i) => {
    const x0 = padL + i * slot + slot / 2;
    const inH = (m.income / top) * plotH;
    const outH = (m.expense / top) * plotH;
    ctx.fillStyle = '#2e7d5b';
    ctx.fillRect(x0 - barW - 3, padT + plotH - inH, barW, inH);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(x0 + 3, padT + plotH - outH, barW, outH);
    ctx.fillStyle = '#334155';
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(m.label, x0, height - 8);
  });
  // Legenda.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#2e7d5b';
  ctx.fillRect(padL, 0, 10, 10);
  ctx.fillStyle = '#334155';
  ctx.fillText('Pemasukan', padL + 14, 9);
  ctx.fillStyle = '#d97706';
  ctx.fillRect(padL + 96, 0, 10, 10);
  ctx.fillStyle = '#334155';
  ctx.fillText('Pengeluaran', padL + 110, 9);
}
