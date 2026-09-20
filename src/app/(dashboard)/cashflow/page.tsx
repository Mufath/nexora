'use client';

import React, { useState } from 'react';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  AlertTriangle,
  Plus,
  TrendingUp,
  Calendar,
  DollarSign,
  Filter,
  Layers,
  Sparkles,
  SlidersHorizontal,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from 'recharts';

const formatRupiah = (number: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(number);
};

const CASHFLOW_IN_CATEGORIES = ['Penjualan POS Harian', 'Penjualan Grosir B2B', 'Suntikan Modal / Kas', 'Pendapatan Lain'];
const CASHFLOW_OUT_CATEGORIES = [
  'Pembelian Stok & PO',
  'Gaji & Upah Karyawan',
  'Sewa Tempat & Utilitas (Listrik/Air)',
  'Operasional & Logistik Toko',
  'Pajak & Retribusi',
];

export default function CashflowPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<'in' | 'out'>('in');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('2026-09-20');
  const [description, setDescription] = useState('');
  const [forecastDays, setForecastDays] = useState<'7' | '14' | '30'>('30');
  const [testRestockCost, setTestRestockCost] = useState(4000000);

  const [summary, setSummary] = useState({
    saldoSaatIni: 24500000,
    pemasukanBulanIni: 84250000,
    pengeluaranBulanIni: 59750000,
    cadanganMinimum: 20000000,
  });

  const [recentEntries, setRecentEntries] = useState([
    {
      id: 'TX-001',
      date: '2026-09-20',
      category: 'Penjualan POS Harian',
      description: 'Pendapatan Kasir Shift Pagi - Sore (48 Struk)',
      masuk: 3850000,
      keluar: 0,
      saldo: 24500000,
    },
    {
      id: 'TX-002',
      date: '2026-09-19',
      category: 'Pembelian Stok & PO',
      description: 'Pelunasan PO-004 Toko Bintang (Sembako)',
      masuk: 0,
      keluar: 3500000,
      saldo: 20650000,
    },
    {
      id: 'TX-003',
      date: '2026-09-19',
      category: 'Penjualan POS Harian',
      description: 'Pendapatan Kasir Shift Full Day',
      masuk: 4120000,
      keluar: 0,
      saldo: 24150000,
    },
    {
      id: 'TX-004',
      date: '2026-09-18',
      category: 'Operasional & Logistik Toko',
      description: 'Pembelian Paper Cup & Sedotan Ramah Lingkungan',
      masuk: 0,
      keluar: 450000,
      saldo: 20030000,
    },
    {
      id: 'TX-005',
      date: '2026-09-17',
      category: 'Penjualan Grosir B2B',
      description: 'Order B2B Katering Syukuran Kopi Arabica 10kg',
      masuk: 2200000,
      keluar: 0,
      saldo: 20480000,
    },
  ]);

  // Historical 30-day cashflow data
  const chartData = [
    { date: '1 Sep', masuk: 2800000, keluar: 1200000, saldo: 21500000 },
    { date: '4 Sep', masuk: 3100000, keluar: 4500000, saldo: 20100000 },
    { date: '7 Sep', masuk: 3900000, keluar: 800000, saldo: 23200000 },
    { date: '10 Sep', masuk: 2950000, keluar: 2100000, saldo: 24050000 },
    { date: '13 Sep', masuk: 4200000, keluar: 5200000, saldo: 23050000 },
    { date: '16 Sep', masuk: 3600000, keluar: 1500000, saldo: 25150000 },
    { date: '18 Sep', masuk: 4120000, keluar: 3950000, saldo: 20650000 },
    { date: '20 Sep', masuk: 3850000, keluar: 0, saldo: 24500000 },
  ];

  // 30-Day Forward Forecast Cashflow Data
  const forecastData = [
    { date: '20 Sep', saldoProyeksi: 24500000, event: 'Hari Ini' },
    { date: '22 Sep', saldoProyeksi: 23840000, event: 'Restock Susu UHT (-Rp 660rb)' },
    { date: '24 Sep', saldoProyeksi: 20500000, event: 'Restock Kopi Arabica (-Rp 4jt)' },
    { date: '26 Sep', saldoProyeksi: 26700000, event: 'Penerimaan Grosir (+Rp 6.2jt)' },
    { date: '28 Sep', saldoProyeksi: 30100000, event: 'Weekend & Promo Gajian (+Rp 3.4jt)' },
    { date: '30 Sep', saldoProyeksi: 25800000, event: 'Gaji Karyawan (-Rp 4.3jt)' },
    { date: '5 Okt', saldoProyeksi: 32400000, event: 'Penjualan Awal Bulan' },
    { date: '10 Okt', saldoProyeksi: 38200000, event: 'Tren Normal' },
    { date: '15 Okt', saldoProyeksi: 41500000, event: 'Tren Normal' },
    { date: '20 Okt', saldoProyeksi: 45000000, event: 'Akhir Periode' },
  ].slice(0, forecastDays === '7' ? 4 : forecastDays === '14' ? 6 : 10);

  const handleSaveTransaction = () => {
    const val = Number(amount);
    if (!val || val <= 0) return;

    const newSaldo =
      transactionType === 'in'
        ? summary.saldoSaatIni + val
        : summary.saldoSaatIni - val;

    const newTx = {
      id: 'TX-' + Math.floor(100 + Math.random() * 900),
      date: date || new Date().toISOString().slice(0, 10),
      category: category || (transactionType === 'in' ? 'Penjualan' : 'Operasional'),
      description: description || 'Transaksi kas manual',
      masuk: transactionType === 'in' ? val : 0,
      keluar: transactionType === 'out' ? val : 0,
      saldo: newSaldo,
    };

    setRecentEntries([newTx, ...recentEntries]);
    setSummary((prev) => ({
      ...prev,
      saldoSaatIni: newSaldo,
      pemasukanBulanIni:
        transactionType === 'in' ? prev.pemasukanBulanIni + val : prev.pemasukanBulanIni,
      pengeluaranBulanIni:
        transactionType === 'out' ? prev.pengeluaranBulanIni + val : prev.pengeluaranBulanIni,
    }));

    setIsDialogOpen(false);
    setAmount('');
    setDescription('');
  };

  const isSafe = summary.saldoSaatIni >= summary.cadanganMinimum;
  const safetyBufferRatio = Math.round((summary.saldoSaatIni / summary.cadanganMinimum) * 100);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-forest text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> Cashflow Safety Gate
            </span>
            <span className="text-xs text-slate-500 font-medium">Kopi Makmur Sentosa</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Arus Kas & Likuiditas Bisnis</h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Pantau arus kas harian secara real-time, jaga batas cadangan kas minimum Rp 20 Jt, dan simulasikan dampak pembelian terhadap likuiditas toko.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => setIsDialogOpen(true)}
            className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light shadow-md shadow-forest/20 active:scale-95 transition-all"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Catat Transaksi Kas
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Saldo Kas Aktif</span>
            <div className="w-8 h-8 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl font-black ${isSafe ? 'text-forest' : 'text-red-600'}`}>
            {formatRupiah(summary.saldoSaatIni)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-bold mt-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Buffer: {safetyBufferRatio}% dari target aman</span>
          </div>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Pemasukan Bulan Ini</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600">{formatRupiah(summary.pemasukanBulanIni)}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">+14.2% dibanding bulan lalu</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Pengeluaran Bulan Ini</span>
            <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <ArrowDownRight className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-red-600">{formatRupiah(summary.pengeluaranBulanIni)}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">Termasuk 4 PO restock barang</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Cadangan Kas Minimum</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{formatRupiah(summary.cadanganMinimum)}</div>
          <span className="text-[11px] text-forest font-bold mt-1 block">Batas proteksi restock otomatis</span>
        </div>
      </div>

      {/* Grid Charts: Historical Cashflow & Forward Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Historical Area Chart */}
        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-black text-slate-900">Riwayat Arus Kas & Saldo</h2>
              <p className="text-xs text-slate-500">Pergerakan pemasukan, pengeluaran & posisi saldo berjalan</p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700">
              September 2026
            </span>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSaldo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14382c" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#14382c" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f3" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis
                  tickFormatter={(val) => `Rp${val / 1000000}Jt`}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10, fill: '#64748b' }}
                />
                <Tooltip
                  formatter={(value: any) => [formatRupiah(Number(value)), '']}
                  contentStyle={{ borderRadius: '16px', border: '1px solid #e1e6e3', fontSize: '12px' }}
                />
                <ReferenceLine
                  y={summary.cadanganMinimum}
                  stroke="#f59e0b"
                  strokeDasharray="4 4"
                  label={{ value: 'Cadangan Rp20Jt', position: 'insideTopLeft', fill: '#f59e0b', fontSize: 10 }}
                />
                <Area type="monotone" dataKey="saldo" stroke="#14382c" strokeWidth={2.5} fill="url(#colorSaldo)" name="Saldo Berjalan" />
                <Line type="monotone" dataKey="masuk" stroke="#10b981" strokeWidth={1.5} dot={false} name="Pemasukan" />
                <Line type="monotone" dataKey="keluar" stroke="#ef4444" strokeWidth={1.5} dot={false} name="Pengeluaran" />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Proyeksi Forward Chart */}
        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-black text-slate-900">Proyeksi Likuiditas Mendatang</h2>
              <p className="text-xs text-slate-500">Estimasi saldo kas dengan mempertimbangkan jadwal restock PO</p>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-full">
              {(['7', '14', '30'] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setForecastDays(d)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all ${
                    forecastDays === d ? 'bg-forest text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {d} Hari
                </button>
              ))}
            </div>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f3" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis
                  tickFormatter={(val) => `Rp${val / 1000000}Jt`}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10, fill: '#64748b' }}
                />
                <Tooltip
                  formatter={(value: any, name: any, item: any) => [
                    formatRupiah(Number(value)),
                    item?.payload?.event || 'Proyeksi Saldo',
                  ]}
                  contentStyle={{ borderRadius: '16px', border: '1px solid #e1e6e3', fontSize: '12px' }}
                />
                <ReferenceLine
                  y={summary.cadanganMinimum}
                  stroke="#ef4444"
                  strokeDasharray="4 4"
                  label={{ value: 'Batas Kritis Rp20Jt', position: 'insideBottomLeft', fill: '#ef4444', fontSize: 10 }}
                />
                <Line
                  type="monotone"
                  dataKey="saldoProyeksi"
                  stroke="#52b788"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#14382c' }}
                  name="Proyeksi Kas"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 p-3 bg-forest-soft rounded-2xl border border-forest/15 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-forest" />
              <span className="font-bold text-slate-800">Titik Terendah Proyeksi:</span>
              <span className="font-black text-forest">Rp 20.500.000 (24 Sep 2026)</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-white text-emerald-800 font-bold text-[10px] border border-emerald-300">
              Aman di Atas Cadangan
            </span>
          </div>
        </div>
      </div>

      {/* What-If Restock Liquidity Simulator Box */}
      <div className="bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
        <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-wider mb-2">
          <SlidersHorizontal className="w-4 h-4 text-forest" /> What-If Liquidity Check
        </div>
        <h2 className="text-base font-black text-slate-900 mb-1">Simulasi Pembelian Terhadap Saldo Kas</h2>
        <p className="text-xs text-slate-500 mb-4">
          Ketahui seketika apakah rencana pengeluaran restock aman dieksekusi tanpa mengganggu cash flow operasional.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-slate-700">Rencana Nominal Restock (Rp)</Label>
            <Input
              type="number"
              value={testRestockCost}
              onChange={(e) => setTestRestockCost(Math.max(0, Number(e.target.value) || 0))}
              className="h-10 text-sm font-black rounded-xl border-slate-200"
            />
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1">
            <span className="text-slate-500 block">Sisa Saldo Kas Setelah Belanja:</span>
            <span
              className={`text-xl font-black ${
                summary.saldoSaatIni - testRestockCost >= summary.cadanganMinimum
                  ? 'text-forest'
                  : 'text-red-600'
              }`}
            >
              {formatRupiah(summary.saldoSaatIni - testRestockCost)}
            </span>
          </div>

          <div className="p-4 rounded-2xl text-xs flex items-center gap-3">
            {summary.saldoSaatIni - testRestockCost >= summary.cadanganMinimum ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl w-full flex items-center gap-2 text-emerald-800 font-bold">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-xs font-black">Aman untuk Dibelanjakan</div>
                  <div className="text-[10px] text-emerald-700">Saldo tetap di atas batas cadangan Rp 20 Jt.</div>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-red-50 border border-red-200 rounded-2xl w-full flex items-center gap-2 text-red-800 font-bold">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
                <div>
                  <div className="text-xs font-black">Risiko Likuiditas Tinggi!</div>
                  <div className="text-[10px] text-red-700">Sisa kas di bawah cadangan minimum. Disarankan cicil/tunda.</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Cash Transactions Table */}
      <div className="bg-white border border-[#e1e6e3] rounded-3xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#e1e6e3] flex items-center justify-between">
          <div>
            <h2 className="text-base font-black text-slate-900">Riwayat Mutasi Kas Terkini</h2>
            <p className="text-xs text-slate-500">Catatan transaksi pemasukan dan pengeluaran harian toko</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#f8faf9] border-b border-[#e1e6e3] text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-5 py-3.5">ID & Tanggal</th>
                <th className="px-4 py-3.5">Kategori Transaksi</th>
                <th className="px-4 py-3.5">Deskripsi</th>
                <th className="px-4 py-3.5 text-right">Pemasukan (In)</th>
                <th className="px-4 py-3.5 text-right">Pengeluaran (Out)</th>
                <th className="px-5 py-3.5 text-right">Saldo Kas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentEntries.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 font-mono">
                    <span className="font-bold text-slate-900">{tx.id}</span>
                    <span className="block text-[11px] text-slate-500 font-sans">{tx.date}</span>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        tx.masuk > 0
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-red-50 text-red-800 border border-red-200'
                      }`}
                    >
                      {tx.category}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-slate-800 font-medium">
                    {tx.description}
                  </td>

                  <td className="px-4 py-4 text-right font-black text-emerald-600">
                    {tx.masuk > 0 ? `+${formatRupiah(tx.masuk)}` : '-'}
                  </td>

                  <td className="px-4 py-4 text-right font-black text-red-600">
                    {tx.keluar > 0 ? `-${formatRupiah(tx.keluar)}` : '-'}
                  </td>

                  <td className="px-5 py-4 text-right font-black text-slate-900">
                    {formatRupiah(tx.saldo)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE MANUAL TRANSACTION MODAL */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md rounded-3xl p-6 bg-white border border-[#e1e6e3]">
          <DialogHeader>
            <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-wider mb-1">
              <Plus className="w-4 h-4 text-forest" /> Pencatatan Arus Kas
            </div>
            <DialogTitle className="text-xl font-black text-slate-900">
              Tambah Transaksi Kas Baru
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Masukkan rincian penerimaan atau pengeluaran operasional di luar transaksi POS.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2 text-xs">
            {/* In / Out Switch Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTransactionType('in')}
                className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                  transactionType === 'in'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <ArrowUpRight className="w-4 h-4" /> Pemasukan (In)
              </button>

              <button
                type="button"
                onClick={() => setTransactionType('out')}
                className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                  transactionType === 'out'
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <ArrowDownRight className="w-4 h-4" /> Pengeluaran (Out)
              </button>
            </div>

            <div className="space-y-1.5">
              <Label className="font-bold text-slate-700">Kategori</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="rounded-xl border-slate-200 text-xs">
                  <SelectValue placeholder="Pilih kategori transaksi..." />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {(transactionType === 'in' ? CASHFLOW_IN_CATEGORIES : CASHFLOW_OUT_CATEGORIES).map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="font-bold text-slate-700">Nominal (Rp)</Label>
              <Input
                type="number"
                placeholder="Contoh: 1500000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="rounded-xl border-slate-200 text-xs font-black text-slate-900"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="font-bold text-slate-700">Tanggal Transaksi</Label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="font-bold text-slate-700">Deskripsi / Keterangan</Label>
              <Input
                placeholder="Keterangan transaksi..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              className="rounded-full text-xs font-semibold"
            >
              Batal
            </Button>
            <Button
              onClick={handleSaveTransaction}
              disabled={!amount}
              className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light"
            >
              Simpan Transaksi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

