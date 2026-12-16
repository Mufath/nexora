# NEXORA — Sistem Operasi Bisnis & Platform Business Intelligence

<p>
  <a href="./README.md">English</a> · <strong>Bahasa Indonesia</strong>
</p>

<p>
  <a href="https://nexora-mufath.vercel.app"><img src="https://img.shields.io/badge/Demo%20Langsung-nexora--mufath.vercel.app-0F172A?logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <a href="https://github.com/Mufath/nexora/actions/workflows/ci.yml"><img src="https://github.com/Mufath/nexora/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" /></a>
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white" alt="Prisma" />
</p>

**NEXORA** adalah platform **Business Operating System & Business Intelligence (BI)** *full-stack* yang dirancang untuk bisnis ritel dan UMKM. Platform ini menyatukan operasional harian — **Point of Sale (POS), inventaris multi-lokasi, pembelian, dan arus kas** — dengan **peramalan permintaan (*demand forecasting*), kalender sinyal eksternal, dan rekomendasi aksi berprioritas** dalam satu aplikasi web terpadu.

---

## Fitur Utama

| Modul | Rute | Ringkasan |
| :--- | :--- | :--- |
| **Dashboard Eksekutif** | `/dashboard` | Ringkasan KPI real-time, tren penjualan, risiko kehabisan stok, dan notifikasi bisnis aktif. |
| **Point of Sale (POS)** | `/pos` | Transaksi kasir multi-pembayaran (`Cash`, `Transfer`, `QRIS`, `Debit`, `Credit`), diskon, pajak, serta dukungan refund penuh/parsial. |
| **Produk & Katalog** | `/products` | Manajemen SKU, kategori hierarkis, alias produk, margin harga beli vs. jual, dan siklus status produk. |
| **Inventaris Multi-Lokasi** | `/inventory` | Pelacakan stok (`onHand`, `reserved`, `incoming`, `damaged`) lintas toko/gudang, log pergerakan stok, dan *stock opname*. |
| **Supplier & Pembelian** | `/purchasing`, `/suppliers` | Skor keandalan pemasok, MOQ & *lead time*, Purchase Order (`PO`), serta pencatatan penerimaan barang (*Goods Receipt*). |
| **Arus Kas & Pengeluaran** | `/cashflow` | Pencatatan kas masuk/keluar, biaya operasional rutin, pemantauan cadangan kas minimum, dan ringkasan cashflow. |
| **Forecasting Permintaan** | `/forecasting` | Prediksi permintaan dan arus kas berdasarkan horizon waktu lengkap dengan tingkat kepercayaan, kualitas data, dan metrik MAPE. |
| **Rekomendasi Aksi** | `/recommendations` | Rekomendasi *restock*, pembelian, *overstock*, dan peringatan arus kas berprioritas (`P0`–`P3`) beserta proyeksi dampak kas. |
| **Kalender Sinyal Eksternal** | `/calendar` | Pencatatan event lokal, hari libur, cuaca, dan berita yang diperkirakan memengaruhi lonjakan/penurunan permintaan kategori produk. |
| **Impor Data Cerdas** | `/import` | Impor massal CSV & Excel (`.xlsx`) berbasis `papaparse` dan `xlsx` dengan pemetaan kolom tersimpan dan validasi per baris. |
| **Laporan & Pengaturan** | `/reports`, `/settings` | Laporan analitik interaktif dengan Recharts, kontrol peran pengguna (`Owner`, `Admin`, `Manager`, `Finance`, `Purchasing`, `Warehouse`, `Cashier`, `Analyst`), dan *audit log*. |

---

## Arsitektur Singkat

```mermaid
flowchart LR
    UI["Antarmuka Next.js 15 App Router\n(React 19 · Tailwind v4 · Radix UI · Recharts)"]
    API["REST API Routes\n(/api/auth, /pos, /inventory, /forecasts, /recommendations)"]
    ORM["Prisma ORM\n(23 Model Relasional)"]
    DB[("SQLite / Database Relasional")]

    UI <--> API
    API <--> ORM
    ORM <--> DB
```

---

## Menjalankan Secara Lokal

### Prasyarat
- **Node.js** `20+`
- **npm** `10+`

### Langkah Instalasi

```bash
# 1. Kloning repositori
git clone https://github.com/Mufath/nexora.git
cd nexora

# 2. Instal dependensi
npm install

# 3. Salin konfigurasi environment
cp .env.example .env

# 4. Sinkronkan skema Prisma dan isi data contoh
npm run db:push
npm run db:seed

# 5. Jalankan server development
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### Akun Demo Bawaan (dari `prisma/seed.ts`)

| Peran | Email | Kata Sandi |
| :--- | :--- | :--- |
| **Owner** | `owner@nexora.com` | `password123` |

---

## Lisensi

Dirilis di bawah [Lisensi MIT](./LICENSE).
