# NEXORA — Business Operating System & BI Platform

<p>
  <strong>English</strong> · <a href="./README.id.md">Bahasa Indonesia</a>
</p>

<p>
  <a href="https://nexora-mufath.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-nexora--mufath.vercel.app-0F172A?logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <a href="https://github.com/Mufath/nexora/actions/workflows/ci.yml"><img src="https://github.com/Mufath/nexora/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" /></a>
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white" alt="Prisma" />
</p>

**NEXORA** is a full-stack **Business Operating System & Business Intelligence (BI)** platform tailored for retail SMEs. It unifies day-to-day retail operations — **Point of Sale (POS), multi-location inventory, purchasing, and cashflow** — with **demand forecasting, external signal calendars, and prioritized operational recommendations** inside one modern web workspace.

---

## Key Capabilities

| Module | Route | Highlights |
| :--- | :--- | :--- |
| **Executive Dashboard** | `/dashboard` | Real-time KPI summary, sales trends, stockout risk overview, and active business alerts. |
| **Point of Sale (POS)** | `/pos` | Multi-payment checkout (`Cash`, `Transfer`, `QRIS`, `Debit`, `Credit`), discounts, taxes, and partial/full refunds. |
| **Products & Catalog** | `/products` | SKU catalog, hierarchical product categories, product aliases, cost vs. selling price margins, and status lifecycle. |
| **Multi-Location Inventory** | `/inventory` | Stock tracking (`onHand`, `reserved`, `incoming`, `damaged`) across stores/warehouses, movement logs, and stock opname workflows. |
| **Suppliers & Purchasing** | `/purchasing`, `/suppliers` | Supplier reliability scoring, MOQ & lead-time management, Purchase Orders (`PO`), and Goods Receipt tracking. |
| **Cashflow & Expenses** | `/cashflow` | Cash in/out ledger, recurring operating expenses, minimum cash reserve tracking, and cashflow summaries. |
| **Demand Forecasting** | `/forecasting` | Horizon-based demand & cashflow predictions with confidence tiers, data quality scoring, and MAPE tracking. |
| **Actionable Recommendations** | `/recommendations` | Priority-ranked (`P0`–`P3`) restock, purchase, overstock, and cashflow alerts with projected cash impact and accept/reject workflows. |
| **External Signals Calendar** | `/calendar` | Tracks local events, holidays, weather, and news signals with estimated demand impact by product category. |
| **Smart Data Import** | `/import` | CSV & Excel (`.xlsx`) batch importer powered by `papaparse` and `xlsx` with reusable column mappings and row-level validation. |
| **Sales Reports & Settings** | `/reports`, `/settings` | Analytical reporting powered by Recharts, role-based access (`Owner`, `Admin`, `Manager`, `Finance`, `Purchasing`, `Warehouse`, `Cashier`, `Analyst`), and audit logging. |

---

## Architecture Overview

```mermaid
flowchart LR
    UI["Next.js 15 App Router UI\n(React 19 · Tailwind v4 · Radix UI · Recharts)"]
    API["REST API Routes\n(/api/auth, /pos, /inventory, /forecasts, /recommendations)"]
    ORM["Prisma ORM\n(23 Relational Models)"]
    DB[("SQLite / Relational DB")]

    UI <--> API
    API <--> ORM
    ORM <--> DB
```

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling & UI:** Tailwind CSS v4, Radix UI Primitives, Framer Motion, Lucide Icons
- **Data Visualization & State:** Recharts, Zustand, `date-fns`
- **Data Ingestion:** PapaParse (CSV), SheetJS / `xlsx` (Excel)
- **Database & Security:** Prisma ORM 6 (SQLite by default), `bcryptjs`

---

## Getting Started

### Prerequisites
- **Node.js** `20+`
- **npm** `10+`

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/Mufath/nexora.git
cd nexora

# 2. Install dependencies
npm install

# 3. Create local environment file
cp .env.example .env

# 4. Push Prisma schema and seed realistic sample data
npm run db:push
npm run db:seed

# 5. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Default Demo Account (from `prisma/seed.ts`)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Owner** | `owner@nexora.com` | `password123` |

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate Prisma client and build production bundle |
| `npm run lint` | Run ESLint checks |
| `npm run db:push` | Sync Prisma schema to database |
| `npm run db:seed` | Populate sample business, products, transactions, and forecasts |
| `npm run db:studio` | Open Prisma Studio visual database browser |
| `npm run db:reset` | Reset database and re-seed sample data |

---

## License

Licensed under the [MIT License](./LICENSE).
