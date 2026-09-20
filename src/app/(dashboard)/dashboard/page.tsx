'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowUpRight, 
  TrendingUp, 
  AlertTriangle, 
  Wallet, 
  Layers, 
  Clock, 
  Play, 
  Pause, 
  Square, 
  ChevronRight, 
  CheckCircle2, 
  ShoppingBag, 
  SlidersHorizontal,
  Plus
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();

  // Shift & Cashier Timer (Starting at 01:24:08 = 5048s)
  const [seconds, setSeconds] = useState(5048);
  const [timerRunning, setTimerRunning] = useState(true);

  // Quick Action / Approval states
  const [approvedPO, setApprovedPO] = useState(false);
  const [selectedDay, setSelectedDay] = useState('Tue');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning]);

  const formatTimer = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setTimerRunning((prev) => !prev);
  const resetTimer = () => {
    setSeconds(0);
    setTimerRunning(false);
  };

  // Day forecast breakdown data
  const dayForecastData: Record<string, { label: string; demand: number; actual: number; note: string; factor: string }> = {
    Sun: { label: 'Minggu', demand: 18, actual: 16, note: 'Trafik akhir pekan stabil', factor: 'Weekend Surge (+15%)' },
    Mon: { label: 'Senin', demand: 28, actual: 26, note: 'Restock bahan baku & pesanan pagi', factor: 'B2B Corporate Orders' },
    Tue: { label: 'Selasa (Peak)', demand: 38, actual: 35, note: 'Lonjakan demand tertinggi (74%)', factor: 'Payday + Promo Kemitraan (+74%)' },
    Wed: { label: 'Rabu (High)', demand: 42, actual: 40, note: 'Penjualan retail konsisten tinggi', factor: 'Tren Permintaan Stabil' },
    Thu: { label: 'Kamis', demand: 25, actual: 23, note: 'Pemesanan supplier terencana', factor: 'Routine Restock Day' },
    Fri: { label: 'Jumat', demand: 22, actual: 20, note: 'Persiapan stok akhir pekan', factor: 'Pre-weekend inventory prep' },
    Sat: { label: 'Sabtu', demand: 30, actual: 29, note: 'Aktivitas toko & dine-in ramai', factor: 'Weekend Foot Traffic (+30%)' },
  };

  return (
    <div className="space-y-6">
      {/* Top Title & Header Action Buttons */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Dashboard Operasional &amp; Keputusan
            </h1>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-forest text-white shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-300" /> BizPulse Engine
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Pantau performa harian, proyeksi permintaan (forecasting), dan rekomendasi keputusan AI real-time untuk <strong className="text-slate-800">Kopi Makmur Sentosa</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/pos"
            className="group px-5 py-2.5 rounded-full bg-forest hover:bg-forest-light text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-forest/20 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
            <span>Transaksi POS Kasir</span>
          </Link>

          <Link
            href="/recommendations"
            className="group px-4 py-2.5 rounded-full bg-white border border-[#e1e6e3] hover:border-forest text-forest hover:bg-forest-soft text-xs font-bold transition-all cursor-pointer shadow-sm flex items-center gap-1.5"
          >
            <span>Pusat Keputusan AI</span>
            <div className="w-5 h-5 rounded-full bg-forest-soft group-hover:bg-forest text-forest group-hover:text-white flex items-center justify-center transition-colors">
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        </div>
      </div>

      {/* BEGIN: Top 4 Metric Stat Cards (PRD Core Metrics) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" data-purpose="stat-metrics">
        {/* Stat Card 1: Total Omzet Hari Ini */}
        <article className="bg-forest text-white rounded-3xl p-5 flex flex-col justify-between shadow-lg shadow-forest/20 min-h-[154px] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-400/10 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-100 uppercase tracking-wider">Total Omzet Hari Ini</span>
            <Link 
              href="/reports" 
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-emerald-200 hover:text-forest flex items-center justify-center transition-all duration-200 group-hover:scale-105"
              title="Lihat Laporan Penjualan"
            >
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div>
            <div className="text-3xl font-black tracking-tight text-white">Rp 3,85 Jt</div>
            <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/90 border border-emerald-500/40 text-[10px] text-emerald-200 font-bold">
              <span className="text-emerald-400">▲ +14%</span> Proyeksi Bulan Ini: Rp 24,8 Jt
            </div>
          </div>
        </article>

        {/* Stat Card 2: Stok Kritis (ROP) */}
        <article className="bg-white border border-[#e1e6e3] rounded-3xl p-5 flex flex-col justify-between shadow-sm min-h-[154px] hover:border-rose-300 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stok Kritis (&lt; ROP)</span>
            <Link 
              href="/inventory" 
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-rose-500 text-slate-600 hover:text-white flex items-center justify-center transition-all duration-200 group-hover:scale-105"
              title="Kelola Inventori"
            >
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div>
            <div className="text-3xl font-black tracking-tight text-slate-900">3 SKU</div>
            <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-[10px] text-rose-800 font-bold border border-rose-200">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" /> 2 Kritis: Kopi Arabica &amp; Susu UHT
            </div>
          </div>
        </article>

        {/* Stat Card 3: Saldo Cadangan Kas */}
        <article className="bg-white border border-[#e1e6e3] rounded-3xl p-5 flex flex-col justify-between shadow-sm min-h-[154px] hover:border-emerald-300 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Saldo Cadangan Kas</span>
            <Link 
              href="/cashflow" 
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-forest text-slate-600 hover:text-white flex items-center justify-center transition-all duration-200 group-hover:scale-105"
              title="Buka Arus Kas"
            >
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div>
            <div className="text-3xl font-black tracking-tight text-slate-900">Rp 24,5 Jt</div>
            <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[10px] text-emerald-800 font-bold border border-emerald-200">
              <span>▲ +Rp 4,5 Jt</span> Di atas Minimum Buffer (20 Jt)
            </div>
          </div>
        </article>

        {/* Stat Card 4: Tindakan Decision Engine */}
        <article className="bg-white border border-[#e1e6e3] rounded-3xl p-5 flex flex-col justify-between shadow-sm min-h-[154px] hover:border-amber-300 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Rekomendasi AI (XAI)</span>
            <Link 
              href="/recommendations" 
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-amber-600 text-slate-600 hover:text-white flex items-center justify-center transition-all duration-200 group-hover:scale-105"
              title="Pusat Keputusan"
            >
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div>
            <div className="text-3xl font-black tracking-tight text-slate-900">2 PO Menunggu</div>
            <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-[10px] text-amber-900 font-bold border border-amber-200">
              <Sparkles className="w-3 h-3 text-amber-600" /> Confidence 92% • Siap Approval
            </div>
          </div>
        </article>
      </section>
      {/* END: Top 4 Metric Stat Cards */}

      {/* BEGIN: Middle Section (Demand Forecast Analytics, Explainable AI Recommendation, External Signals) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4" data-purpose="middle-operations-grid">
        
        {/* Left: Demand Forecasting & Sales Trend Analytics (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-[#e1e6e3] rounded-3xl p-5 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-slate-800">Demand Forecast &amp; Trend</h2>
                <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-100 text-emerald-800">
                  ARIMA + Prophet (92%)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Prediksi unit penjualan harian minggu ini</p>
            </div>
            
            <Link 
              href="/forecasting" 
              className="group inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-forest bg-forest-soft hover:bg-forest hover:text-white transition-all shadow-sm"
            >
              <span>Detail</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Capsule Pill Bars Chart with Days of Week */}
          <div className="flex items-end justify-between gap-2.5 pt-6 pb-2 px-1">
            {/* Sunday */}
            <div 
              onClick={() => setSelectedDay('Sun')} 
              className={`flex flex-col items-center gap-2 flex-1 cursor-pointer transition-transform ${selectedDay === 'Sun' ? 'scale-105' : 'hover:opacity-80'}`}
            >
              <div className="w-full h-24 rounded-full hatched-stripe border border-slate-200/70 relative"></div>
              <span className="text-xs font-bold text-slate-400">S</span>
            </div>

            {/* Monday */}
            <div 
              onClick={() => setSelectedDay('Mon')} 
              className={`flex flex-col items-center gap-2 flex-1 cursor-pointer transition-transform ${selectedDay === 'Mon' ? 'scale-105' : 'hover:opacity-80'}`}
            >
              <div className="w-full h-28 rounded-full bg-forest"></div>
              <span className="text-xs font-bold text-slate-400">M</span>
            </div>

            {/* Tuesday (Peak 74%) */}
            <div 
              onClick={() => setSelectedDay('Tue')} 
              className={`flex flex-col items-center gap-1 flex-1 relative cursor-pointer transition-transform ${selectedDay === 'Tue' ? 'scale-105' : 'hover:opacity-80'}`}
            >
              <div className="px-1.5 py-0.5 text-[9px] font-black rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 absolute -top-5 shrink-0 shadow-sm animate-bounce">
                74%
              </div>
              <div className="w-full h-24 rounded-full bg-[#52b788]"></div>
              <span className="text-xs font-bold text-slate-700">T</span>
            </div>

            {/* Wednesday */}
            <div 
              onClick={() => setSelectedDay('Wed')} 
              className={`flex flex-col items-center gap-2 flex-1 cursor-pointer transition-transform ${selectedDay === 'Wed' ? 'scale-105' : 'hover:opacity-80'}`}
            >
              <div className="w-full h-32 rounded-full bg-forest"></div>
              <span className="text-xs font-bold text-slate-700">W</span>
            </div>

            {/* Thursday */}
            <div 
              onClick={() => setSelectedDay('Thu')} 
              className={`flex flex-col items-center gap-2 flex-1 cursor-pointer transition-transform ${selectedDay === 'Thu' ? 'scale-105' : 'hover:opacity-80'}`}
            >
              <div className="w-full h-28 rounded-full hatched-stripe border border-slate-200/70"></div>
              <span className="text-xs font-bold text-slate-400">T</span>
            </div>

            {/* Friday */}
            <div 
              onClick={() => setSelectedDay('Fri')} 
              className={`flex flex-col items-center gap-2 flex-1 cursor-pointer transition-transform ${selectedDay === 'Fri' ? 'scale-105' : 'hover:opacity-80'}`}
            >
              <div className="w-full h-24 rounded-full hatched-stripe border border-slate-200/70"></div>
              <span className="text-xs font-bold text-slate-400">F</span>
            </div>

            {/* Saturday */}
            <div 
              onClick={() => setSelectedDay('Sat')} 
              className={`flex flex-col items-center gap-2 flex-1 cursor-pointer transition-transform ${selectedDay === 'Sat' ? 'scale-105' : 'hover:opacity-80'}`}
            >
              <div className="w-full h-28 rounded-full hatched-stripe border border-slate-200/70"></div>
              <span className="text-xs font-bold text-slate-400">S</span>
            </div>
          </div>

          {/* Active Day Detail Info Pill */}
          <div className="mt-3 p-3 bg-slate-50 border border-slate-200/70 rounded-2xl flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-slate-800">{dayForecastData[selectedDay].label}: </span>
              <span className="text-slate-600 font-medium">Proyeksi {dayForecastData[selectedDay].demand} unit</span>
              <span className="text-slate-400 text-[10px] block">{dayForecastData[selectedDay].factor}</span>
            </div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Confidence 94%
            </span>
          </div>
        </div>

        {/* Middle: Explainable AI Decision Engine Restock Action (3 Cols) */}
        <div className="lg:col-span-3 bg-white border border-[#e1e6e3] rounded-3xl p-5 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-800">Rekomendasi Restock AI</h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-rose-100 text-rose-700 border border-rose-200">
                P0 Kritis
              </span>
            </div>
            
            <h3 className="text-base font-bold text-slate-900 leading-snug">Restock Kopi Arabica 250g</h3>
            <p className="text-xs text-slate-500 mt-1">
              Sisa 15 sak (<strong className="text-rose-600">2.7 hari lagi habis</strong>). Lead time supplier 4 hari.
            </p>

            <div className="mt-3.5 space-y-1.5 p-3 rounded-2xl bg-forest-soft/60 border border-emerald-200/50 text-[11px] text-slate-700">
              <div className="flex justify-between">
                <span>Rekomendasi Pesan:</span>
                <span className="font-bold text-forest">50 Unit (~Rp 4,5 Jt)</span>
              </div>
              <div className="flex justify-between">
                <span>Sisa Kas Pasca Beli:</span>
                <span className="font-bold text-emerald-700">Rp 20 Jt (Aman &ge; Buffer)</span>
              </div>
            </div>
          </div>

          <div className="pt-3 flex gap-2">
            <button
              onClick={() => setApprovedPO(!approvedPO)}
              className={`flex-1 py-2.5 text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer ${
                approvedPO ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-forest hover:bg-forest-light shadow-forest/20'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{approvedPO ? 'PO Disetujui ✓' : 'Approve PO'}</span>
            </button>
            <Link
              href="/recommendations"
              className="px-3.5 py-2.5 border border-[#e1e6e3] hover:bg-slate-50 rounded-2xl text-xs font-bold text-slate-700 flex items-center justify-center transition active:scale-95"
            >
              Simulasi
            </Link>
          </div>
        </div>

        {/* Right: Sinyal Pasar & Eksternal (4 Cols) */}
        <div className="lg:col-span-4 bg-white border border-[#e1e6e3] rounded-3xl p-5 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-800">Sinyal Pasar &amp; Event</h2>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <Link 
              href="/forecasting" 
              className="group inline-flex items-center gap-1 px-3 py-1 border border-[#e1e6e3] rounded-full text-[11px] font-bold text-slate-700 hover:bg-forest hover:text-white hover:border-forest transition-all"
            >
              <span>Semua Sinyal</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Sinyal Event List */}
          <ul className="space-y-2.5">
            {/* Sinyal 1 */}
            <li className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] hover:border-forest/30 transition">
              <div className="w-7 h-7 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-800 leading-tight">Awal Ramadhan &amp; Promo</h4>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-rose-100 text-rose-700">Dampak Tinggi</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">Lonjakan permintaan bahan pokok &amp; sirup kopi +35%</p>
              </div>
            </li>

            {/* Sinyal 2 */}
            <li className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] hover:border-forest/30 transition">
              <div className="w-7 h-7 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                <Wallet className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-800 leading-tight">Gajian Karyawan &amp; PNS</h4>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-amber-100 text-amber-800">Dampak Sedang</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">Kenaikan basket size dan frekuensi belanja POS</p>
              </div>
            </li>

            {/* Sinyal 3 */}
            <li className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] hover:border-forest/30 transition">
              <div className="w-7 h-7 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                <Layers className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-800 leading-tight">Lead Time Supplier A Naik</h4>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-blue-100 text-blue-800">Supply Risk</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">Lead time bertambah 2 hari karena kendala logistik</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
      {/* END: Middle Section */}

      {/* BEGIN: Bottom Section (Kesehatan Inventori, Cashflow Buffer Gauge, Shift Time Tracker) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4" data-purpose="bottom-operations-grid">
        
        {/* Left: Kesehatan Inventori & ROP Watchlist (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3.5">
            <div>
              <h2 className="text-sm font-bold text-slate-800">Status Inventori &amp; ROP</h2>
              <p className="text-[11px] text-slate-400">Monitoring level buffer stok fisik vs sistem</p>
            </div>
            
            <Link 
              href="/inventory" 
              className="group inline-flex items-center gap-1.5 px-3 py-1 border border-[#e1e6e3] rounded-full text-[11px] font-bold text-slate-700 hover:bg-forest hover:text-white hover:border-forest transition-all"
            >
              <span>Kelola Stok</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {/* SKU 1: Kopi Arabica */}
            <div className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-rose-100 border border-rose-200 flex items-center justify-center text-xs font-bold text-rose-700 shrink-0">
                  KA
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Kopi Arabica 250g</h4>
                  <p className="text-[11px] text-slate-500 font-normal">
                    Stok: <strong className="text-rose-600 font-bold">15 Sak</strong> (ROP: 25 Sak)
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 shrink-0">
                Kritis (ROP)
              </span>
            </div>

            {/* SKU 2: Susu UHT */}
            <div className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center text-xs font-bold text-amber-700 shrink-0">
                  SU
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Susu UHT Fresh 1L</h4>
                  <p className="text-[11px] text-slate-500 font-normal">
                    Stok: <strong className="text-amber-600 font-bold">8 Karton</strong> (ROP: 15)
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
                Rendah
              </span>
            </div>

            {/* SKU 3: Minyak Goreng */}
            <div className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-700 shrink-0">
                  MG
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Minyak Goreng Bimoli 2L</h4>
                  <p className="text-[11px] text-slate-500 font-normal">
                    Stok: <strong className="text-emerald-700 font-bold">35 Pouch</strong> (ROP: 20)
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                Sehat
              </span>
            </div>

            {/* SKU 4: Indomie Goreng */}
            <div className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-purple-100 border border-purple-200 flex items-center justify-center text-xs font-bold text-purple-700 shrink-0">
                  IM
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Indomie Goreng (Dus)</h4>
                  <p className="text-[11px] text-slate-500 font-normal">
                    Stok: <strong className="text-purple-700 font-bold">240 Dus</strong> (ROP: 50)
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200 shrink-0">
                Overstock
              </span>
            </div>
          </div>
        </div>

        {/* Middle: Cashflow Safety Buffer Gauge (4 Cols) */}
        <div className="lg:col-span-4 bg-white border border-[#e1e6e3] rounded-3xl p-5 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-800">Cashflow Safety Buffer</h2>
            
            <Link 
              href="/cashflow" 
              className="group inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-forest bg-forest-soft hover:bg-forest hover:text-white transition-all shadow-sm"
            >
              <span>Simulasi</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
          
          {/* Semi Circular Progress Gauge */}
          <div className="relative flex flex-col items-center justify-center py-2">
            <svg className="w-52 h-28" viewBox="0 0 200 110">
              <path 
                className="hatched-stripe-gauge" 
                d="M 20 100 A 80 80 0 0 1 180 100" 
                fill="none" 
                stroke="#d1ded7" 
                strokeLinecap="round" 
                strokeWidth="26"
              />
              <path 
                d="M 20 100 A 80 80 0 0 1 155 45" 
                fill="none" 
                stroke="#14382c" 
                strokeLinecap="round" 
                strokeWidth="26"
              />
            </svg>
            <div className="absolute bottom-2 text-center">
              <span className="text-3xl font-black text-slate-900 tracking-tight">82%</span>
              <p className="text-[10px] text-slate-500 font-bold">Kesehatan Kas Operasional</p>
            </div>
          </div>

          {/* Status Legend Bullets */}
          <div className="flex items-center justify-center gap-3.5 pt-2 border-t border-slate-100 text-[10px] text-slate-500 font-medium">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#52b788]"></span>
              <span>Aman (&gt; Buffer)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
              <span>Waspada</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              <span>Kritis</span>
            </div>
          </div>
        </div>

        {/* Right: Real-time Shift Time Tracker (3 Cols) - ULTRA HIGH CONTRAST & READABILITY */}
        <div className="lg:col-span-3 shift-timer-gradient rounded-3xl p-5 flex flex-col justify-between shadow-xl text-white relative overflow-hidden group">
          {/* Subtle top glow */}
          <div className="absolute -top-10 -right-10 w-28 h-28 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-extrabold text-emerald-300 tracking-wider uppercase flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                Shift Kasir Aktif
              </h2>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <p className="text-xs text-emerald-100/90 mt-1 font-semibold">
              Operator: <span className="text-white font-bold">Budi Hartono</span>
            </p>
          </div>

          {/* Giant Crisp Digital Timer Display */}
          <div className="flex items-center justify-center my-3.5 py-2.5 px-3 bg-black/30 rounded-2xl border border-emerald-500/20 backdrop-blur-sm overflow-hidden">
            <span className="text-2xl sm:text-3xl lg:text-[22px] xl:text-2xl 2xl:text-3xl font-black tracking-wider font-mono text-white drop-shadow-md tabular-nums select-none">
              {formatTimer(seconds)}
            </span>
          </div>

          {/* Action Buttons & Status */}
          <div className="flex items-center justify-between pt-2 border-t border-emerald-500/30">
            <span className="text-[11px] font-bold text-emerald-300">
              {timerRunning ? 'POS Online • Synced' : 'Shift Dijeda'}
            </span>
            <div className="flex items-center gap-2">
              <button 
                onClick={toggleTimer}
                title={timerRunning ? "Jeda Shift" : "Lanjutkan Shift"}
                className="w-9 h-9 rounded-full bg-white text-forest hover:bg-emerald-50 flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                {timerRunning ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>
              <button 
                onClick={resetTimer}
                title="Reset / Selesai Shift"
                className="w-9 h-9 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
              </button>
            </div>
          </div>
        </div>

      </section>
      {/* END: Bottom Section */}
    </div>
  );
}
