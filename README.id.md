# NEXORA: Sistem Operasi Bisnis & Platform Business Intelligence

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

**NEXORA** adalah platform **Business Operating System & Business Intelligence (BI)** *full-stack* yang dirancang untuk bisnis ritel dan UMKM. Platform ini menyatukan operasional harian (**Point of Sale (POS), inventaris multi-lokasi, pembelian, dan arus kas**) dengan **peramalan permintaan (*demand forecasting*), kalender sinyal eksternal, dan rekomendasi aksi berprioritas** dalam satu aplikasi web terpadu.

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

NEXORA adalah aplikasi *full-stack* mandiri berbasis **Next.js 15 App Router** dengan **Prisma 6** dan **SQLite** (**27 model relasional** di `prisma/schema.prisma`). *Route handler* operasional menjalankan transaksi atomik `prisma.$transaction` lintas penjualan POS, mutasi stok, pembelian, dan arus kas; `/api/calendar` menggabungkan `src/services/calendar-events.ts` dengan sinyal eksternal dan jadwal PO di database. Modul kalkulasi TypeScript murni lainnya di `src/services/` (`forecast.ts`, `decision-engine.ts`, `cashflow-forecast.ts`, `reorder.ts`, `inventory.ts`, `importer.ts`, `external-signals.ts`) siap dihubungkan ke endpoint API yang saat ini masih memakai respons *stub/mock* untuk *forecast*, rekomendasi, dan impor CSV/XLSX.

> Penjelajah interaktif (pan/zoom, pencarian, tab L1/L2/L3, panel detail node, ekspor PNG/SVG/PDF): [./docs/architecture-diagram.html](./docs/architecture-diagram.html)

```mermaid
flowchart TB
  actor_owner(("Owner / Manager"))
  actor_cashier(("Cashier / Staff"))

  subgraph layer_ui ["Next.js 15 App Router UI"]
    auth_pages["Auth Pages ((auth)/)"]
    ops_pages["POS & Ops Pages ((dashboard)/)"]
    bi_pages["BI & Charts (recharts)"]
    client_stores["Zustand Stores (src/stores/)"]
  end

  subgraph layer_api ["Next.js Route Handlers (src/app/api/)"]
    auth_api["Auth Routes (/api/auth/)"]
    auth_lib["Cookie Session (lib/auth.ts)"]
    ops_api["POS, Stock & PO (/api/transactions/)"]
    bi_api["Dashboard & BI (/api/dashboard/)"]
    cal_api["Calendar API (/api/calendar/)"]
    import_api["Import Stub API (/api/imports/)"]
  end

  subgraph layer_services ["Domain Logic (src/services/)"]
    cal_svc["Calendar Events (calendar-events.ts)"]
    domain_libs["Standalone Engines (services/)"]
  end

  subgraph layer_data ["ORM & Database"]
    prisma_lib["Prisma Client (lib/db.ts)"]
    db_sqlite[("SQLite DB (schema.prisma)")]
  end

  subgraph layer_ops ["Tooling & CI"]
    seed_ci["Seed & CI (seed.ts / ci.yml)"]
  end

  actor_owner -->|"BI & settings"| bi_pages
  actor_owner -->|"Sign in"| auth_pages
  actor_cashier -->|"POS & stock"| ops_pages
  ops_pages -->|"Cart & UI state"| client_stores
  auth_pages -->|"POST credentials"| auth_api
  ops_pages -->|"REST JSON"| ops_api
  ops_pages -->|"CSV/XLSX upload"| import_api
  bi_pages -->|"KPI & reports"| bi_api
  bi_pages -->|"Signals & POs"| cal_api
  auth_api -->|"Sets cookie"| auth_lib
  ops_api -->|"Resolves biz"| auth_lib
  bi_api -->|"Resolves biz"| auth_lib
  cal_api -->|"Resolves biz"| auth_lib
  import_api -->|"Resolves biz"| auth_lib
  cal_api -->|"Merges holidays"| cal_svc
  bi_api -.->|"Unwired engines"| domain_libs
  auth_api -->|"Queries user"| prisma_lib
  auth_lib -->|"Reads user"| prisma_lib
  ops_api -->|"Atomic $transaction"| prisma_lib
  bi_api -->|"Aggregates KPIs"| prisma_lib
  cal_api -->|"Reads signals/PO"| prisma_lib
  prisma_lib -->|"27 models"| db_sqlite
  seed_ci -.->|"Seeds & checks"| db_sqlite

  classDef client fill:#E0F2FE,stroke:#0284C7,stroke-width:1.5px,color:#0C4A6E
  classDef backend fill:#E0E7FF,stroke:#4F46E5,stroke-width:1.5px,color:#1E1B4B
  classDef data fill:#DCFCE7,stroke:#16A34A,stroke-width:1.5px,color:#14532D
  classDef external fill:#FEF3C7,stroke:#D97706,stroke-width:1.5px,color:#78350F
  classDef security fill:#FFE4E6,stroke:#E11D48,stroke-width:1.5px,color:#881337
  classDef infra fill:#F1F5F9,stroke:#475569,stroke-width:1.5px,color:#0F172A

  class actor_owner,actor_cashier,auth_pages,ops_pages,bi_pages,client_stores client
  class auth_api,auth_lib security
  class ops_api,bi_api,cal_api,import_api,cal_svc backend
  class prisma_lib,db_sqlite data
  class domain_libs,seed_ci infra

  click auth_pages "https://github.com/Mufath/nexora/tree/main/src/app" "Buka Halaman Auth (src/app/(auth))"
  click ops_pages "https://github.com/Mufath/nexora/tree/main/src/app" "Buka Halaman Dashboard (src/app/(dashboard))"
  click bi_pages "https://github.com/Mufath/nexora/tree/main/src/app" "Buka Halaman BI & Laporan"
  click client_stores "https://github.com/Mufath/nexora/tree/main/src/stores" "Buka Store Zustand"
  click auth_api "https://github.com/Mufath/nexora/tree/main/src/app/api/auth" "Buka Auth API"
  click auth_lib "https://github.com/Mufath/nexora/blob/main/src/lib/auth.ts" "Buka Helper Sesi"
  click ops_api "https://github.com/Mufath/nexora/tree/main/src/app/api/transactions" "Buka API Transaksi"
  click bi_api "https://github.com/Mufath/nexora/blob/main/src/app/api/dashboard/route.ts" "Buka API Dashboard"
  click cal_api "https://github.com/Mufath/nexora/blob/main/src/app/api/calendar/route.ts" "Buka API Kalender"
  click import_api "https://github.com/Mufath/nexora/tree/main/src/app/api/imports" "Buka API Impor"
  click cal_svc "https://github.com/Mufath/nexora/blob/main/src/services/calendar-events.ts" "Buka Layanan Kalender"
  click domain_libs "https://github.com/Mufath/nexora/tree/main/src/services" "Buka Layanan Mandiri"
  click prisma_lib "https://github.com/Mufath/nexora/blob/main/src/lib/db.ts" "Buka Prisma Client"
  click db_sqlite "https://github.com/Mufath/nexora/blob/main/prisma/schema.prisma" "Buka Skema Prisma"
  click seed_ci "https://github.com/Mufath/nexora/blob/main/prisma/seed.ts" "Buka Skrip Seed"
```

*Legenda warna: Biru Langit = Klien/Aktor, Indigo = Backend/Layanan, Hijau = Data/ORM, Merah Mawar = Auth/Keamanan, Abu = Mesin Mandiri/CI.*

| Node ID | Lapisan | Komponen | Path Terverifikasi | Peran |
| :--- | :--- | :--- | :--- | :--- |
| `auth_pages` | Klien | Halaman Auth | [`src/app/(auth)`](https://github.com/Mufath/nexora/tree/main/src/app) | Halaman *login* dan registrasi |
| `ops_pages` | Klien | POS & Operasional | [`src/app/(dashboard)`](https://github.com/Mufath/nexora/tree/main/src/app) | UI POS, katalog, stok, pembelian, supplier, dan impor |
| `bi_pages` | Klien | BI & Grafik | [`src/app/(dashboard)/cashflow`, `reports`](https://github.com/Mufath/nexora/tree/main/src/app) | Analitik Recharts, *forecasting*, dan laporan penjualan |
| `client_stores` | Klien | Store Zustand | [`src/stores`](https://github.com/Mufath/nexora/tree/main/src/stores) | State keranjang (`pos-store.ts`) & UI shell (`app-store.ts`) |
| `auth_api` | Keamanan | Auth Routes | [`src/app/api/auth`](https://github.com/Mufath/nexora/tree/main/src/app/api/auth) | Verifikasi `bcryptjs` dan cookie sesi HttpOnly |
| `auth_lib` | Keamanan | Helper Sesi Cookie | [`src/lib/auth.ts`](https://github.com/Mufath/nexora/blob/main/src/lib/auth.ts) | Mengubah `nexora-session` menjadi `businessId` (*fallback* demo) |
| `ops_api` | Backend | API POS, Stok & PO | [`transactions`](https://github.com/Mufath/nexora/tree/main/src/app/api/transactions), [`inventory`](https://github.com/Mufath/nexora/tree/main/src/app/api/inventory), [`purchasing`](https://github.com/Mufath/nexora/tree/main/src/app/api/purchasing) | Transaksi atomik `prisma.$transaction` stok dan kas |
| `bi_api` | Backend | API Dashboard & BI | [`dashboard/route.ts`](https://github.com/Mufath/nexora/blob/main/src/app/api/dashboard/route.ts), [`forecasts/route.ts`](https://github.com/Mufath/nexora/blob/main/src/app/api/forecasts/route.ts) | KPI, laporan, sinyal, plus POST *stub* *forecast*/rekomendasi |
| `cal_api` | Backend | API Kalender | [`src/app/api/calendar/route.ts`](https://github.com/Mufath/nexora/blob/main/src/app/api/calendar/route.ts) | Menggabungkan event statis, `ExternalSignal`, dan PO masuk |
| `import_api` | Backend | API Stub Impor | [`src/app/api/imports`](https://github.com/Mufath/nexora/tree/main/src/app/api/imports) | Endpoint unggah/konfirmasi (saat ini masih *mock*) |
| `cal_svc` | Backend | Calendar Events | [`src/services/calendar-events.ts`](https://github.com/Mufath/nexora/blob/main/src/services/calendar-events.ts) | Layanan hari libur & jadwal kas rutin yang aktif terhubung |
| `domain_libs` | Infra | Mesin Mandiri | [`src/services`](https://github.com/Mufath/nexora/tree/main/src/services) | Modul TS murni siap diintegrasikan (`forecast`, `decision-engine`, dll.) |
| `prisma_lib` | Data | Prisma Client | [`src/lib/db.ts`](https://github.com/Mufath/nexora/blob/main/src/lib/db.ts) | Instance singleton `PrismaClient` |
| `db_sqlite` | Data | Database SQLite | [`prisma/schema.prisma`](https://github.com/Mufath/nexora/blob/main/prisma/schema.prisma) | 27 model relasional lintas operasional, BI, audit, dan impor |
| `seed_ci` | Infra | Seed & CI | [`prisma/seed.ts`](https://github.com/Mufath/nexora/blob/main/prisma/seed.ts), [`.github/workflows/ci.yml`](https://github.com/Mufath/nexora/blob/main/.github/workflows/ci.yml) | *Seeder* demo serta CI `prisma validate` dan `tsc --noEmit` |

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
