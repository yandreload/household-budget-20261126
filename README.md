[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/yandreload/household-budget-20261126/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/yandreload/household-budget-20261126/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# DompetKeluarga — Anggaran Rumah Tangga Keluarga Prasetyo

Situs anggaran rumah tangga untuk keluarga Indonesia: ringkasan bulanan,
pencatatan pemasukan-pengeluaran, anggaran per kategori, tagihan rutin,
tujuan menabung, dan laporan — semua dalam Rupiah, semua berfungsi, semua
offline. Dibangun untuk [make.fun best household budget site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).

Contoh keluarganya: Keluarga Prasetyo dari Jakarta Selatan — Budi & Sari
(dengan dua anak, Nadia 16 tahun dan Dimas 10 tahun), berpenghasilan
Rp 21.500.000 per bulan. Semua angka di situs ini dihitung langsung dari
transaksi yang tercatat, jadi ringkasan, anggaran, dan laporan selalu cocok.

## Halaman-halamannya

- **Ringkasan** — kartu pemasukan, pengeluaran, sisa, dan tagihan belum
  lunas; batang anggaran vs realisasi lima kategori terbesar; transaksi
  terbaru. Pemilih bulan Juni–November 2026.
- **Transaksi** — tambah, ubah, dan hapus pemasukan/pengeluaran; saring
  menurut kategori, jenis, dan kata kunci; saldo berjalan per tanggal.
- **Anggaran** — anggaran bulanan tiap kategori dengan batang progres dan
  status Aman / Hampir habis / Melebihi; nominal anggaran bisa diubah
  dan disimpan.
- **Tagihan** — tujuh tagihan rutin (SPP, cicilan motor, internet, BPJS,
  PDAM, streaming, token listrik) dengan tanggal jatuh tempo; tandai
  lunas per bulan; tambah tagihan baru.
- **Tabungan** — empat tujuan (Dana Darurat, Liburan Keluarga, DP Rumah,
  Dana Pendidikan Anak) dengan progres; tambah dana ke tiap tujuan;
  buat tujuan baru.
- **Laporan** — diagram donat pengeluaran per kategori, diagram batang
  tren pemasukan vs pengeluaran 6 bulan, tabel kategori terbesar, dan
  unduh laporan CSV bulan yang dipilih.

Data tersimpan di localStorage peramban dan tidak pernah dikirim ke mana
pun. Tombol "Kembalikan data contoh" di kaki halaman mengembalikan angka
awal.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

Tidak ada build step dan tidak ada permintaan jaringan: semua berkas
(index.html, CSS, dan modul JavaScript) ada di `app/` dan dimuat lokal.

## Tangkapan layar

Empat render asli situs di peramban (lihat `shots.json`):

1. `1-overview.jpg` — Ringkasan November 2026 (1280×1000)
2. `2-anggaran.jpg` — Anggaran bulanan per kategori (1280×1000)
3. `3-laporan.jpg` — Laporan: donat kategori dan tren 6 bulan (1280×1000)
4. `4-overview-phone.jpg` — Ringkasan di layar ponsel 390×844

## Cara kerja berkas

- `app/index.html` — kerangka situs dan navigasi antarhalaman (hash routes)
- `app/app.js` — boot dan router
- `app/data.js` — data contoh: transaksi Juni–November 2026, anggaran, tagihan, tujuan tabungan
- `app/store.js` — localStorage dan semua hitung-hitungan (total, saldo berjalan, CRUD)
- `app/format.js` — format Rupiah, tanggal, dan label bulan Indonesia
- `app/charts.js` — grafik kanvas (donat + batang) tanpa library
- `app/views-*.js` — satu modul per halaman
- `app/style.css` — seluruh tampilan
- `main.ts` — program penyerahan: menyalin `app/` dan `screenshots/` ke
  `/output` dan menulis `dossier.json` via `vendor/makefun-frontend.ts`
- `serve.ts` — server statis lokal untuk pengujian

## Penyerahan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
node kit/cli/makefun.mjs check --kit <kit> --repo <repo> --transcripts <bundle>
```

Entri memakai lisensi MIT (`LICENSE`).
