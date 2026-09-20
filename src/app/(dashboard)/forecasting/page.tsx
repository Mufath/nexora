'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
  AreaChart,
  Area,
} from 'recharts';
import { RefreshCw, TrendingUp, AlertTriangle, Info, Sparkles, ArrowUpRight, ArrowRight, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import { formatRupiah } from '@/lib/utils';

export default function ForecastingPage() {
  const [selectedProduct, setSelectedProduct] = useState<any>({
    id: 1,
    name: 'Kopi Arabica 250g',
    sku: 'KA-250',
    demandDaily: 15,
    forecast7: 105,
    forecast14: 210,
    forecast30: 450,
    confidence: 'Tinggi (94%)',
    method: 'ARIMA + Prophet',
    dataQuality: 95,
    stockoutRisk: true,
    leadTimeDays: 4,
    currentStock: 15,
    rop: 25,
  });

  const [forecastHorizon, setForecastHorizon] = useState('14');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const forecastSummary = {
    totalProduk: 48,
    rataAkurasi: 92.4,
    berisikoStockout: 3,
    confidenceTinggi: 41,
  };

  const productForecasts = [
    {
      id: 1,
      name: 'Kopi Arabica 250g',
      sku: 'KA-250',
      demandDaily: 15,
      forecast7: 105,
      forecast14: 210,
      forecast30: 450,
      confidence: 'Tinggi (94%)',
      method: 'ARIMA + Prophet',
      dataQuality: 95,
      stockoutRisk: true,
      leadTimeDays: 4,
      currentStock: 15,
      rop: 25,
    },
    {
      id: 2,
      name: 'Susu UHT Full Cream 1L',
      sku: 'SU-1000',
      demandDaily: 25,
      forecast7: 180,
      forecast14: 370,
      forecast30: 800,
      confidence: 'Tinggi (96%)',
      method: 'Prophet (Seasonality)',
      dataQuality: 98,
      stockoutRisk: true,
      leadTimeDays: 2,
      currentStock: 8,
      rop: 20,
    },
    {
      id: 3,
      name: 'Gula Aren Cair 500ml',
      sku: 'GA-500',
      demandDaily: 8,
      forecast7: 55,
      forecast14: 115,
      forecast30: 250,
      confidence: 'Sedang (82%)',
      method: 'Exponential Smoothing',
      dataQuality: 88,
      stockoutRisk: false,
      leadTimeDays: 3,
      currentStock: 42,
      rop: 15,
    },
    {
      id: 4,
      name: 'Minyak Goreng Bimoli 2L',
      sku: 'MG-002',
      demandDaily: 12,
      forecast7: 84,
      forecast14: 170,
      forecast30: 360,
      confidence: 'Tinggi (91%)',
      method: 'ARIMA (Trend)',
      dataQuality: 92,
      stockoutRisk: false,
      leadTimeDays: 2,
      currentStock: 35,
      rop: 20,
    },
    {
      id: 5,
      name: 'Beras Premium 5kg',
      sku: 'BP-005',
      demandDaily: 6,
      forecast7: 42,
      forecast14: 85,
      forecast30: 190,
      confidence: 'Tinggi (93%)',
      method: 'Holt-Winters',
      dataQuality: 90,
      stockoutRisk: false,
      leadTimeDays: 5,
      currentStock: 50,
      rop: 18,
    },
  ];

  // 30 days historical + 14 days forecast
  const salesData = [
    { day: 'H-14', aktual: 12, forecast: null, upper: null, lower: null },
    { day: 'H-12', aktual: 14, forecast: null, upper: null, lower: null },
    { day: 'H-10', aktual: 11, forecast: null, upper: null, lower: null },
    { day: 'H-8', aktual: 15, forecast: null, upper: null, lower: null },
    { day: 'H-6', aktual: 18, forecast: null, upper: null, lower: null },
    { day: 'H-4', aktual: 16, forecast: null, upper: null, lower: null },
    { day: 'H-2', aktual: 20, forecast: null, upper: null, lower: null },
    { day: 'Hari Ini', aktual: 22, forecast: 22, upper: 24, lower: 20 },
    { day: 'H+2', aktual: null, forecast: 24, upper: 27, lower: 21 },
    { day: 'H+4', aktual: null, forecast: 26, upper: 30, lower: 22 },
    { day: 'H+6', aktual: null, forecast: 29, upper: 33, lower: 25 },
    { day: 'H+8', aktual: null, forecast: 27, upper: 32, lower: 23 },
    { day: 'H+10', aktual: null, forecast: 31, upper: 36, lower: 26 },
    { day: 'H+12', aktual: null, forecast: 33, upper: 39, lower: 28 },
    { day: 'H+14', aktual: null, forecast: 35, upper: 41, lower: 29 },
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Demand Forecasting (AI)</h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-forest text-white">
              ML Statistical Engine
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Proyeksi permintaan produk berbasis pola historis dan sinyal pasar eksternal tanpa melatih model umum (Zero-Training PDP Compliance).
          </p>
        </div>
        
        <div className="flex items-center gap-2.5">
          <Button 
            onClick={handleRefresh}
            className="rounded-full bg-forest hover:bg-forest-light text-white text-xs font-semibold px-4 py-2 shadow-md shadow-forest/20 active:scale-95 transition"
          >
            <RefreshCw className={`mr-2 h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Memproses Data...' : 'Perbarui Model AI'}
          </Button>
          <Link
            href="/recommendations"
            className="group rounded-full bg-white border border-[#e1e6e3] hover:border-forest text-forest hover:bg-forest-soft text-xs font-bold px-4 py-2 transition-all shadow-sm flex items-center gap-2"
          >
            <span>Pusat Keputusan AI</span>
            <div className="w-5 h-5 rounded-full bg-forest-soft group-hover:bg-forest text-forest group-hover:text-white flex items-center justify-center transition-colors">
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        </div>
      </div>

      {/* Top 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-forest text-white rounded-3xl p-5 shadow-lg shadow-forest/20 flex flex-col justify-between min-h-[135px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-emerald-100">Total SKU Diforecast</span>
            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-emerald-300">
              <Zap className="w-3.5 h-3.5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold">{forecastSummary.totalProduk} SKU</div>
            <p className="text-[10px] text-emerald-200 mt-1">100% SKU aktif terpetakan</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm flex flex-col justify-between min-h-[135px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">Rata-rata Akurasi Model</span>
            <div className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900">{forecastSummary.rataAkurasi}%</div>
            <p className="text-[10px] text-emerald-600 font-medium mt-1">MAPE &lt; 8% (Kategori Sangat Tinggi)</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm flex flex-col justify-between min-h-[135px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">Risiko Stockout</span>
            <div className="w-7 h-7 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center">
              <AlertTriangle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-rose-600">{forecastSummary.berisikoStockout} SKU</div>
            <p className="text-[10px] text-rose-700 font-medium mt-1">Diproyeksi habis &lt; lead time supplier</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm flex flex-col justify-between min-h-[135px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">Tingkat Confidence Tinggi</span>
            <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900">{forecastSummary.confidenceTinggi} SKU</div>
            <p className="text-[10px] text-slate-500 mt-1">Data historis &gt; 60 hari tersedia</p>
          </div>
        </div>
      </div>

      {/* Main Forecasting Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Forecast Table (7 Cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-800">Daftar Proyeksi Permintaan SKU</h2>
              <p className="text-[11px] text-slate-400">Pilih baris produk untuk menganalisis grafik &amp; faktor XAI</p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Horizon: <span className="font-bold text-forest">14 Hari ke Depan</span>
            </span>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-100 hover:bg-transparent">
                  <TableHead className="text-xs font-bold text-slate-700">SKU / Produk</TableHead>
                  <TableHead className="text-xs font-bold text-slate-700 text-center">Stok / ROP</TableHead>
                  <TableHead className="text-xs font-bold text-slate-700 text-center">Proyeksi 7 Hari</TableHead>
                  <TableHead className="text-xs font-bold text-slate-700 text-center">Proyeksi 14 Hari</TableHead>
                  <TableHead className="text-xs font-bold text-slate-700 text-right">Confidence</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {productForecasts.map((prod) => {
                  const isSelected = selectedProduct?.id === prod.id;
                  return (
                    <TableRow 
                      key={prod.id} 
                      onClick={() => setSelectedProduct(prod)}
                      className={`cursor-pointer transition-colors border-slate-100 ${
                        isSelected ? 'bg-forest-soft/70 border-l-4 border-l-forest' : 'hover:bg-slate-50'
                      }`}
                    >
                      <TableCell className="py-3">
                        <div className="flex items-center gap-2">
                          <div>
                            <div className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                              {prod.name}
                              {prod.stockoutRisk && (
                                <span className="px-1.5 py-0.2 text-[9px] font-extrabold bg-rose-100 text-rose-700 rounded">
                                  Stockout Risk
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-400 font-mono">{prod.sku} • {prod.method}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center py-3">
                        <span className={`text-xs font-bold ${prod.currentStock <= prod.rop ? 'text-rose-600' : 'text-slate-800'}`}>
                          {prod.currentStock}
                        </span>
                        <span className="text-[10px] text-slate-400"> / {prod.rop}</span>
                      </TableCell>
                      <TableCell className="text-center font-bold text-xs text-slate-800 py-3">
                        {prod.forecast7} unit
                      </TableCell>
                      <TableCell className="text-center font-bold text-xs text-forest py-3">
                        {prod.forecast14} unit
                      </TableCell>
                      <TableCell className="text-right py-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {prod.confidence}
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Right: Explainable AI & Forecast Chart Detail (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[10px] font-bold text-forest uppercase tracking-wider">Explainable AI (XAI) Insight</span>
                <h3 className="text-base font-bold text-slate-900">{selectedProduct.name}</h3>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-forest text-white">
                {selectedProduct.sku}
              </span>
            </div>

            {/* Line Chart comparing Actual vs Forecast */}
            <div className="h-48 w-full my-3">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="forecastArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#52b788" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#52b788" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f3" />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={10} />
                  <YAxis tickLine={false} axisLine={false} fontSize={10} />
                  <Tooltip />
                  <Area type="monotone" dataKey="forecast" stroke="#14382c" strokeWidth={2.5} fillOpacity={1} fill="url(#forecastArea)" name="Proyeksi (Unit)" />
                  <Line type="monotone" dataKey="aktual" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} name="Aktual (Unit)" />
                  <ReferenceLine x="Hari Ini" stroke="#dc2626" strokeDasharray="3 3" label={{ value: 'Hari Ini', fill: '#dc2626', fontSize: 10 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Why Forecast Changed (PRD Requirement) */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Info className="w-3.5 h-3.5 text-forest" />
                <span>Faktor Pemicu Proyeksi (Explainable Factors):</span>
              </div>
              
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-600">Tren Permintaan 30 Hari Terakhir</span>
                  <span className="font-bold text-emerald-700">+18% (Meningkat Signifikan)</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-600">Pola Event Sinyal (Awal Ramadhan)</span>
                  <span className="font-bold text-emerald-700">+25% (Lonjakan Musiman)</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-600">Rekomendasi Lead Time Buffer</span>
                  <span className="font-bold text-forest">4 Hari Lead Time (~60 Unit)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="text-xs">
              <span className="text-slate-400">Estimasi Kebutuhan Restock:</span>
              <p className="font-extrabold text-slate-900">50 Unit (~Rp 4.500.000)</p>
            </div>

            <Link
              href="/recommendations"
              className="px-4 py-2 rounded-2xl bg-forest hover:bg-forest-light text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-forest/20 active:scale-95 transition"
            >
              <span>Buat Rekomendasi Restock</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

