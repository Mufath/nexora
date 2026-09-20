'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  TrendingUp, 
  Package, 
  AlertTriangle, 
  Activity, 
  DollarSign, 
  ShoppingBag, 
  RotateCcw,
  Sparkles,
  Calendar,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  CheckCircle2,
  PieChart as PieIcon,
  BarChart3,
  Flame,
  Clock,
  ExternalLink
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';

const dailyPerformanceData = [
  { date: '01 Sep', revenue: 3850000, cogs: 2310000, profit: 1540000, transactions: 42 },
  { date: '04 Sep', revenue: 4120000, cogs: 2472000, profit: 1648000, transactions: 48 },
  { date: '07 Sep', revenue: 5300000, cogs: 3180000, profit: 2120000, transactions: 61 },
  { date: '10 Sep', revenue: 4650000, cogs: 2790000, profit: 1860000, transactions: 53 },
  { date: '13 Sep', revenue: 6200000, cogs: 3720000, profit: 2480000, transactions: 74 },
  { date: '16 Sep', revenue: 4900000, cogs: 2940000, profit: 1960000, transactions: 56 },
  { date: '19 Sep', revenue: 5850000, cogs: 3510000, profit: 2340000, transactions: 68 },
  { date: '20 Sep', revenue: 6450000, cogs: 3870000, profit: 2580000, transactions: 77 },
];

const topProductsData = [
  { name: 'Kopi Susu Gula Aren 250ml', revenue: 34500000, qty: 1380, margin: 44 },
  { name: 'Biji Kopi Arabika 1kg', revenue: 27000000, qty: 180, margin: 38 },
  { name: 'Croissant Butter', revenue: 18400000, qty: 800, margin: 42 },
  { name: 'Caramel Macchiato 250ml', revenue: 16250000, qty: 650, margin: 46 },
  { name: 'Susu UHT Fresh Full Cream 1L', revenue: 14700000, qty: 700, margin: 26 },
  { name: 'Sirup Vanilla 750ml', revenue: 14600000, qty: 146, margin: 35 },
];

const categoryDistributionData = [
  { name: 'Kopi & Minuman', value: 60200000, color: '#14382c' },
  { name: 'Makanan Ringan / Pastry', value: 27600000, color: '#52b788' },
  { name: 'Bahan Baku & Biji Kopi', value: 22650000, color: '#95d5b2' },
  { name: 'Kemasan & Packaging', value: 15000000, color: '#d8f3dc' },
];

const monthlyCashflowData = [
  { month: 'Mei 2026', in: 112000000, out: 84000000, net: 28000000 },
  { month: 'Jun 2026', in: 124500000, out: 89000000, net: 35500000 },
  { month: 'Jul 2026', in: 118000000, out: 92000000, net: 26000000 },
  { month: 'Agt 2026', in: 132000000, out: 95500000, net: 36500000 },
  { month: 'Sep 2026 (MTD)', in: 125450000, out: 76524500, net: 48925500 },
];

const slowMovingItems = [
  { sku: 'SYR-MELON-650', name: 'Sirup Melon 650ml', daysNoSale: 42, currentStock: 24, deadCapital: 600000, recommendation: 'Bundling dengan Es Teh Rasa Melon' },
  { sku: 'MAT-POW-500', name: 'Matcha Powder Import 500g', daysNoSale: 35, currentStock: 8, deadCapital: 960000, recommendation: 'Promo Akhir Pekan diskon 15%' },
  { sku: 'PKG-CUP-08', name: 'Paper Cup Hot 8oz', daysNoSale: 28, currentStock: 450, deadCapital: 315000, recommendation: 'Alihkan ke menu Espresso Macchiato dine-in' },
];

const overstockItems = [
  { sku: 'GUL-PAS-1KG', name: 'Gula Pasir Kristal 1kg', currentStock: 420, daysCover: 72, idealStock: 150, tiedCapital: 6720000, status: 'Overstock Berat' },
  { sku: 'KMS-CUP-16', name: 'Cup Sablon 16oz', currentStock: 1450, daysCover: 65, idealStock: 600, tiedCapital: 1232500, status: 'Overstock Sedang' },
  { sku: 'KMS-SED-PLT', name: 'Sedotan Pipih Kertas 100pcs', currentStock: 85, daysCover: 58, idealStock: 30, tiedCapital: 1020000, status: 'Overstock Sedang' },
];

export default function ReportsPage() {
  const [selectedTab, setSelectedTab] = useState('penjualan');
  const [startDate, setStartDate] = useState('2026-09-01');
  const [endDate, setEndDate] = useState('2026-09-20');

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
  };

  const handleExportCSV = () => {
    let csvHeader = '';
    let csvRows = '';

    if (selectedTab === 'penjualan') {
      csvHeader = 'Tanggal,Omzet (IDR),HPP (IDR),Laba Kotor (IDR),Jumlah Transaksi\n';
      csvRows = dailyPerformanceData.map(e => `${e.date},${e.revenue},${e.cogs},${e.profit},${e.transactions}`).join('\n');
    } else if (selectedTab === 'produk') {
      csvHeader = 'Nama Produk,Qty Terjual,Total Omzet (IDR),Margin (%)\n';
      csvRows = topProductsData.map(e => `"${e.name}",${e.qty},${e.revenue},${e.margin}%`).join('\n');
    } else if (selectedTab === 'inventori') {
      csvHeader = 'Kategori Inventori,Nilai Stok (IDR)\n';
      csvRows = categoryDistributionData.map(e => `"${e.name}",${e.value}`).join('\n');
    } else {
      csvHeader = 'Bulan,Pemasukan (IDR),Pengeluaran (IDR),Net Cash (IDR)\n';
      csvRows = monthlyCashflowData.map(e => `${e.month},${e.in},${e.out},${e.net}`).join('\n');
    }

    const csvContent = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvHeader + csvRows);
    const link = document.createElement('a');
    link.setAttribute('href', csvContent);
    link.setAttribute('download', `nexora_laporan_${selectedTab}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-[#e1e6e3]/60">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-light bg-forest-soft px-3 py-0.5 rounded-full">
              Intelligence & Analytics
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Data Realtime Terverifikasi
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-forest tracking-tight">
            Laporan & Performa Bisnis
          </h1>
          <p className="text-xs lg:text-sm text-gray-500 mt-1">
            Pantau ringkasan omzet, marjinalitas produk, kecepatan perputaran inventori, dan solvabilitas kas Kopi Makmur Sentosa.
          </p>
        </div>

        {/* Global Filter & Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 bg-white border border-[#e1e6e3] rounded-full px-3 py-1.5 shadow-sm text-xs font-semibold text-gray-700">
            <Calendar className="w-3.5 h-3.5 text-forest" />
            <input 
              type="date" 
              value={startDate} 
              onChange={(e) => setStartDate(e.target.value)}
              className="bg-transparent text-xs text-forest font-semibold outline-none cursor-pointer"
            />
            <span className="text-gray-400 font-normal">s/d</span>
            <input 
              type="date" 
              value={endDate} 
              onChange={(e) => setEndDate(e.target.value)}
              className="bg-transparent text-xs text-forest font-semibold outline-none cursor-pointer"
            />
          </div>

          <Button 
            onClick={handleExportCSV}
            className="rounded-full bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20 active:scale-95 transition-all text-xs font-bold gap-2 px-4 py-2"
          >
            <Download className="w-3.5 h-3.5" />
            Ekspor CSV ({selectedTab.toUpperCase()})
          </Button>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Omzet */}
        <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Penjualan MTD</span>
            <div className="w-9 h-9 rounded-2xl bg-forest-soft flex items-center justify-center text-forest">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-forest tracking-tight">
            {formatRupiah(125450000)}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-emerald-600">
            <span className="inline-flex items-center bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
              <ArrowUpRight className="w-3 h-3 mr-0.5" /> +14.2%
            </span>
            <span className="text-gray-400 font-normal">vs bulan lalu</span>
          </div>
        </Card>

        {/* Total Transaksi */}
        <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Transaksi</span>
            <div className="w-9 h-9 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-forest tracking-tight">
            1.245 <span className="text-sm font-semibold text-gray-400">struk</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-gray-600">
            <span className="text-forest font-bold">{formatRupiah(100763)}</span>
            <span className="text-gray-400 font-normal">/ keranjang</span>
          </div>
        </Card>

        {/* Laba Kotor */}
        <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Laba Kotor (Gross Profit)</span>
            <div className="w-9 h-9 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-700">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-forest tracking-tight">
            {formatRupiah(48925500)}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-emerald-600">
            <span className="bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 font-bold">
              39.0% Margin Rata-rata
            </span>
          </div>
        </Card>

        {/* Inventory Velocity */}
        <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Perputaran Inventori</span>
            <div className="w-9 h-9 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
              <RotateCcw className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-forest tracking-tight">
            4.8x <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full ml-1 border border-emerald-100">Optimal</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-gray-500">
            <span>Rata-rata habis dalam <strong>7.5 hari</strong></span>
          </div>
        </Card>
      </div>

      {/* Main Tabs Segment */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="bg-white border border-[#e1e6e3] p-1 rounded-full shadow-sm max-w-2xl grid grid-cols-4 mb-6">
          <TabsTrigger 
            value="penjualan" 
            className="rounded-full text-xs font-bold data-[state=active]:bg-forest data-[state=active]:text-white transition-all py-2"
          >
            Penjualan & Omzet
          </TabsTrigger>
          <TabsTrigger 
            value="produk" 
            className="rounded-full text-xs font-bold data-[state=active]:bg-forest data-[state=active]:text-white transition-all py-2"
          >
            Analisis Produk
          </TabsTrigger>
          <TabsTrigger 
            value="inventori" 
            className="rounded-full text-xs font-bold data-[state=active]:bg-forest data-[state=active]:text-white transition-all py-2"
          >
            Diagnostik Stok
          </TabsTrigger>
          <TabsTrigger 
            value="aruskas" 
            className="rounded-full text-xs font-bold data-[state=active]:bg-forest data-[state=active]:text-white transition-all py-2"
          >
            Arus Kas & Solvabilitas
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: PENJUALAN */}
        <TabsContent value="penjualan" className="space-y-6 mt-0">
          <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-lg font-bold text-forest flex items-center gap-2">
                  <Activity className="w-5 h-5 text-forest-light" />
                  Tren Omzet vs Laba Kotor Harian
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Visualisasi korelasi volume transaksi dengan marjinalitas bersih selama bulan September 2026.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-forest" />
                  <span>Total Omzet</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#52b788]" />
                  <span>Laba Kotor</span>
                </div>
              </div>
            </div>

            <div className="h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailyPerformanceData} margin={{ top: 10, right: 20, left: 20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14382c" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#14382c" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorProf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#52b788" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#52b788" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f3f1" vertical={false} />
                  <XAxis dataKey="date" stroke="#9ca3af" tick={{ fontSize: 11 }} />
                  <YAxis 
                    stroke="#9ca3af" 
                    tick={{ fontSize: 11 }} 
                    tickFormatter={(val) => `Rp${val / 1000000}M`} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e1e6e3', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: '12px' }}
                    formatter={(val: number, name: string) => [formatRupiah(val), name === 'revenue' ? 'Omzet Penjualan' : name === 'profit' ? 'Laba Kotor' : name]}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#14382c" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" name="revenue" />
                  <Area type="monotone" dataKey="profit" stroke="#52b788" strokeWidth={2.5} fillOpacity={1} fill="url(#colorProf)" name="profit" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Daily Table Breakdown */}
          <Card className="bg-white border border-[#e1e6e3] rounded-3xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-[#e1e6e3] flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold text-forest">Rincian Performa Harian</h4>
                <p className="text-xs text-gray-500">Rekapitulasi penjualan per interval tanggal operasional</p>
              </div>
              <Badge className="bg-forest-soft text-forest text-xs font-bold px-3 py-1">
                8 Sesi Kasir Terakhir
              </Badge>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-[#f8faf9]">
                  <TableRow className="border-b border-[#e1e6e3]">
                    <TableHead className="font-bold text-forest text-xs">Tanggal</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-center">Transaksi</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-right">Omzet</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-right">HPP (Modal)</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-right">Laba Kotor</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-center">Margin %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dailyPerformanceData.map((row, idx) => {
                    const marginPct = ((row.profit / row.revenue) * 100).toFixed(1);
                    return (
                      <TableRow key={idx} className="hover:bg-forest-soft/30 transition-colors border-b border-[#e1e6e3]/60">
                        <TableCell className="font-bold text-forest text-xs">{row.date} 2026</TableCell>
                        <TableCell className="text-center font-semibold text-xs text-gray-700">{row.transactions} struk</TableCell>
                        <TableCell className="text-right font-bold text-xs text-forest">{formatRupiah(row.revenue)}</TableCell>
                        <TableCell className="text-right text-xs text-gray-500">{formatRupiah(row.cogs)}</TableCell>
                        <TableCell className="text-right font-bold text-xs text-emerald-700">{formatRupiah(row.profit)}</TableCell>
                        <TableCell className="text-center">
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold px-2 py-0.5 rounded-full">
                            {marginPct}%
                          </span>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* TAB 2: ANALISIS PRODUK */}
        <TabsContent value="produk" className="space-y-6 mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Top Products Bar Chart */}
            <Card className="lg:col-span-2 bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-forest flex items-center gap-2">
                    <Flame className="w-5 h-5 text-amber-500" />
                    Top 6 Produk Terlaris (Berdasarkan Pendapatan)
                  </h3>
                  <p className="text-xs text-gray-500">Produk pendorong utama volume kas Kopi Makmur Sentosa</p>
                </div>
              </div>

              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={topProductsData} 
                    layout="vertical"
                    margin={{ top: 10, right: 30, left: 40, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f3f1" />
                    <XAxis type="number" stroke="#9ca3af" tick={{ fontSize: 11 }} tickFormatter={(val) => `Rp${val / 1000000}M`} />
                    <YAxis dataKey="name" type="category" stroke="#14382c" tick={{ fontSize: 10, fontWeight: 600 }} width={140} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e1e6e3', fontSize: '12px' }}
                      formatter={(val: number) => [formatRupiah(val), 'Omzet']}
                    />
                    <Bar dataKey="revenue" fill="#14382c" radius={[0, 8, 8, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Category Share Donut */}
            <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-forest flex items-center gap-2">
                  <PieIcon className="w-5 h-5 text-forest" />
                  Distribusi Kategori
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">Kontribusi pendapatan per rumpun produk</p>

                <div className="h-[210px] w-full my-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryDistributionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {categoryDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#ffffff', borderRadius: '14px', border: '1px solid #e1e6e3', fontSize: '11px' }}
                        formatter={(val: number) => formatRupiah(val)} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Custom Legend */}
              <div className="space-y-2 pt-2 border-t border-[#e1e6e3]">
                {categoryDistributionData.map((cat, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="font-semibold text-gray-700">{cat.name}</span>
                    </div>
                    <span className="font-bold text-forest">{formatRupiah(cat.value)}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Product Performance Table */}
          <Card className="bg-white border border-[#e1e6e3] rounded-3xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-[#e1e6e3]">
              <h4 className="text-base font-bold text-forest">Matriks Performa SKU Detail</h4>
              <p className="text-xs text-gray-500">Evaluasi volume penjualan, margin kontribusi, dan kecepatan rotasi persediaan</p>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-[#f8faf9]">
                  <TableRow className="border-b border-[#e1e6e3]">
                    <TableHead className="font-bold text-forest text-xs">SKU & Nama Produk</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-center">Qty Terjual</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-right">Total Omzet</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-center">Margin %</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-center">Kecepatan Rotasi</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-center">Status Portofolio</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topProductsData.map((prod, idx) => (
                    <TableRow key={idx} className="hover:bg-forest-soft/30 transition-colors border-b border-[#e1e6e3]/60">
                      <TableCell>
                        <div className="font-bold text-forest text-xs">{prod.name}</div>
                        <div className="text-[10px] text-gray-400 font-mono">SKU-PRD-00{idx + 1}</div>
                      </TableCell>
                      <TableCell className="text-center font-bold text-xs text-gray-700">{prod.qty} pcs</TableCell>
                      <TableCell className="text-right font-bold text-xs text-forest">{formatRupiah(prod.revenue)}</TableCell>
                      <TableCell className="text-center">
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold px-2 py-0.5 rounded-full">
                          {prod.margin}%
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="bg-blue-50 text-blue-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                          Fast-Moving (A)
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-forest text-white text-[10px] font-bold px-2 py-0.5">
                          Star Performer
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* TAB 3: DIAGNOSTIK STOK */}
        <TabsContent value="inventori" className="space-y-6 mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Slow Moving Card */}
            <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-forest">Slow-Moving SKU (Tanpa Penjualan &gt; 25 Hari)</h3>
                    <p className="text-xs text-gray-500">Modal tertahan berisiko kedaluwarsa</p>
                  </div>
                </div>
                <Badge className="bg-amber-100 text-amber-800 text-xs font-bold">
                  {slowMovingItems.length} Item Perlu Tindakan
                </Badge>
              </div>

              <div className="space-y-3.5 mt-4">
                {slowMovingItems.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] hover:border-amber-300 transition-all">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-bold text-forest text-xs">{item.name}</div>
                        <div className="text-[11px] text-gray-500 mt-0.5">
                          Stok: <strong className="text-forest">{item.currentStock} unit</strong> • Diam: <span className="text-amber-700 font-bold">{item.daysNoSale} hari</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-rose-600">{formatRupiah(item.deadCapital)}</div>
                        <div className="text-[10px] text-gray-400">Modal Mati</div>
                      </div>
                    </div>
                    <div className="mt-2.5 pt-2 border-t border-[#e1e6e3]/60 flex items-center justify-between text-xs">
                      <span className="text-forest text-[11px] font-medium flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-600" /> Solusi AI: {item.recommendation}
                      </span>
                      <Button size="sm" variant="ghost" className="h-6 text-[11px] font-bold text-forest hover:bg-forest-soft">
                        Buat Promo
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Overstock Card */}
            <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-forest">Overstock Diagnostic (Days of Coverage &gt; 50 Hari)</h3>
                    <p className="text-xs text-gray-500">Persediaan berlebih yang membebani likuiditas kas</p>
                  </div>
                </div>
                <Badge className="bg-rose-100 text-rose-800 text-xs font-bold">
                  {overstockItems.length} Item Berlebih
                </Badge>
              </div>

              <div className="space-y-3.5 mt-4">
                {overstockItems.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] hover:border-rose-300 transition-all">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-bold text-forest text-xs">{item.name}</div>
                        <div className="text-[11px] text-gray-500 mt-0.5">
                          Stok: <strong className="text-forest">{item.currentStock} unit</strong> (Ideal: {item.idealStock}) • Coverage: <span className="text-rose-700 font-bold">{item.daysCover} hari</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-rose-700">{formatRupiah(item.tiedCapital)}</div>
                        <div className="text-[10px] text-gray-400">Kas Tertahan</div>
                      </div>
                    </div>
                    <div className="mt-2.5 pt-2 border-t border-[#e1e6e3]/60 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-gray-600">
                        Rekomendasi: <strong>Tangguhkan PO Pembelian Baru</strong>
                      </span>
                      <Badge className="bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold">
                        {item.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 4: ARUS KAS & SOLVABILITAS */}
        <TabsContent value="aruskas" className="space-y-6 mt-0">
          <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-lg font-bold text-forest flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  Komparasi Arus Kas Masuk (Pemasukan) vs Keluar (Pengeluaran)
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Laporan historis likuiditas kas operasional 5 bulan terakhir Kopi Makmur Sentosa
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-forest" />
                  <span>Pemasukan</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <span>Pengeluaran</span>
                </div>
              </div>
            </div>

            <div className="h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyCashflowData} margin={{ top: 10, right: 20, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f3f1" />
                  <XAxis dataKey="month" stroke="#9ca3af" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#9ca3af" tick={{ fontSize: 11 }} tickFormatter={(val) => `Rp${val / 1000000}M`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e1e6e3', fontSize: '12px' }}
                    formatter={(val: number) => formatRupiah(val)}
                  />
                  <Bar dataKey="in" fill="#14382c" name="Pemasukan" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="out" fill="#f43f5e" name="Pengeluaran" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-[#e1e6e3]">
              <div className="p-4 rounded-2xl bg-forest-soft/40 border border-forest/10">
                <div className="text-xs font-semibold text-gray-600">Net Cash Flow September</div>
                <div className="text-xl font-bold text-forest mt-1">{formatRupiah(48925500)}</div>
                <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">Surplus Kas Sehat (+38.9%)</div>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 border border-[#e1e6e3]">
                <div className="text-xs font-semibold text-gray-600">Cadangan Kas Minimum Wajib</div>
                <div className="text-xl font-bold text-forest mt-1">{formatRupiah(20000000)}</div>
                <div className="text-[11px] text-gray-500 mt-0.5">Threshold PRD Terjaga Aman</div>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200">
                <div className="text-xs font-semibold text-emerald-900">Health Index Arus Kas</div>
                <div className="text-xl font-bold text-emerald-700 mt-1">94 / 100</div>
                <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">Sangat Solven (Risiko Rendah)</div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
