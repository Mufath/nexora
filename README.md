# NEXORA: Business Operating System & BI Platform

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

**NEXORA** is a full-stack **Business Operating System & Business Intelligence (BI)** platform tailored for retail SMEs. It unifies day-to-day retail operations (**Point of Sale (POS), multi-location inventory, purchasing, and cashflow**) with **demand forecasting, external signal calendars, and prioritized operational recommendations** inside one modern web workspace.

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

NEXORA is a self-contained **Next.js 15 App Router** full-stack application backed by **Prisma 6** and **SQLite** (**27 relational models** in `prisma/schema.prisma`). Operational route handlers execute atomic `prisma.$transaction` updates across POS sales, inventory movements, purchasing, and cashflow; `/api/calendar` combines `src/services/calendar-events.ts` with database signals and PO arrivals. Other pure TypeScript calculation engines under `src/services/` (`forecast.ts`, `decision-engine.ts`, `cashflow-forecast.ts`, `reorder.ts`, `inventory.ts`, `importer.ts`, `external-signals.ts`) are ready to wire into the API routes, which currently include stubbed mock responses for forecasts, recommendations, and CSV/XLSX imports.

> Interactive explorer (pan/zoom, search, L1/L2/L3 tabs, click-to-inspect drawer, PNG/SVG/PDF export): [./docs/architecture-diagram.html](./docs/architecture-diagram.html)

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

  click auth_pages "https://github.com/Mufath/nexora/tree/main/src/app" "Open Auth Pages (src/app/(auth))"
  click ops_pages "https://github.com/Mufath/nexora/tree/main/src/app" "Open Dashboard Pages (src/app/(dashboard))"
  click bi_pages "https://github.com/Mufath/nexora/tree/main/src/app" "Open BI & Reports Pages"
  click client_stores "https://github.com/Mufath/nexora/tree/main/src/stores" "Open Zustand Stores"
  click auth_api "https://github.com/Mufath/nexora/tree/main/src/app/api/auth" "Open Auth API"
  click auth_lib "https://github.com/Mufath/nexora/blob/main/src/lib/auth.ts" "Open Session Helper"
  click ops_api "https://github.com/Mufath/nexora/tree/main/src/app/api/transactions" "Open Transactions API"
  click bi_api "https://github.com/Mufath/nexora/blob/main/src/app/api/dashboard/route.ts" "Open Dashboard API"
  click cal_api "https://github.com/Mufath/nexora/blob/main/src/app/api/calendar/route.ts" "Open Calendar API"
  click import_api "https://github.com/Mufath/nexora/tree/main/src/app/api/imports" "Open Import API"
  click cal_svc "https://github.com/Mufath/nexora/blob/main/src/services/calendar-events.ts" "Open Calendar Service"
  click domain_libs "https://github.com/Mufath/nexora/tree/main/src/services" "Open Standalone Services"
  click prisma_lib "https://github.com/Mufath/nexora/blob/main/src/lib/db.ts" "Open Prisma Client"
  click db_sqlite "https://github.com/Mufath/nexora/blob/main/prisma/schema.prisma" "Open Prisma Schema"
  click seed_ci "https://github.com/Mufath/nexora/blob/main/prisma/seed.ts" "Open Seed Script"
```

*Layer colors: Sky = Client/Actors, Indigo = Backend/Services, Emerald = Data/ORM, Rose = Auth/Security, Slate = Standalone Engines/CI.*

| Node ID | Layer | Component | Verified Path(s) | Role |
| :--- | :--- | :--- | :--- | :--- |
| `auth_pages` | Client | Auth Pages | [`src/app/(auth)`](https://github.com/Mufath/nexora/tree/main/src/app) | Login and registration views |
| `ops_pages` | Client | POS & Ops Pages | [`src/app/(dashboard)`](https://github.com/Mufath/nexora/tree/main/src/app) | POS, catalog, inventory, purchasing, suppliers, and import UI |
| `bi_pages` | Client | BI & Charts | [`src/app/(dashboard)/cashflow`, `reports`](https://github.com/Mufath/nexora/tree/main/src/app) | Recharts analytics, forecasting, and sales reporting views |
| `client_stores` | Client | Zustand Stores | [`src/stores`](https://github.com/Mufath/nexora/tree/main/src/stores) | Cart totals (`pos-store.ts`) and UI shell state (`app-store.ts`) |
| `auth_api` | Security | Auth Routes | [`src/app/api/auth`](https://github.com/Mufath/nexora/tree/main/src/app/api/auth) | `bcryptjs` login/register and HttpOnly session cookies |
| `auth_lib` | Security | Cookie Session Helper | [`src/lib/auth.ts`](https://github.com/Mufath/nexora/blob/main/src/lib/auth.ts) | Resolves `nexora-session` to `businessId` (demo fallback) |
| `ops_api` | Backend | POS, Stock & PO API | [`transactions`](https://github.com/Mufath/nexora/tree/main/src/app/api/transactions), [`inventory`](https://github.com/Mufath/nexora/tree/main/src/app/api/inventory), [`purchasing`](https://github.com/Mufath/nexora/tree/main/src/app/api/purchasing) | Atomic `prisma.$transaction` updates across stock and cashflow |
| `bi_api` | Backend | Dashboard & BI API | [`dashboard/route.ts`](https://github.com/Mufath/nexora/blob/main/src/app/api/dashboard/route.ts), [`forecasts/route.ts`](https://github.com/Mufath/nexora/blob/main/src/app/api/forecasts/route.ts) | KPIs, reports, signals, plus stubbed forecast/rec POST routes |
| `cal_api` | Backend | Calendar API | [`src/app/api/calendar/route.ts`](https://github.com/Mufath/nexora/blob/main/src/app/api/calendar/route.ts) | Combines static milestones, `ExternalSignal`, and PO arrivals |
| `import_api` | Backend | Import Stub API | [`src/app/api/imports`](https://github.com/Mufath/nexora/tree/main/src/app/api/imports) | Upload/confirm endpoints (currently mocked mapping output) |
| `cal_svc` | Backend | Calendar Events | [`src/services/calendar-events.ts`](https://github.com/Mufath/nexora/blob/main/src/services/calendar-events.ts) | Actively wired holiday and recurring cashflow event provider |
| `domain_libs` | Infra | Standalone Engines | [`src/services`](https://github.com/Mufath/nexora/tree/main/src/services) | Pure TS modules ready to wire (`forecast`, `decision-engine`, `reorder`, etc.) |
| `prisma_lib` | Data | Prisma Client | [`src/lib/db.ts`](https://github.com/Mufath/nexora/blob/main/src/lib/db.ts) | Singleton `PrismaClient` instance |
| `db_sqlite` | Data | SQLite Database | [`prisma/schema.prisma`](https://github.com/Mufath/nexora/blob/main/prisma/schema.prisma) | 27 relational models across ops, BI, alerts, audit, and imports |
| `seed_ci` | Infra | Seed & CI | [`prisma/seed.ts`](https://github.com/Mufath/nexora/blob/main/prisma/seed.ts), [`.github/workflows/ci.yml`](https://github.com/Mufath/nexora/blob/main/.github/workflows/ci.yml) | Demo seeding plus `prisma validate` and `tsc --noEmit` CI |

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
