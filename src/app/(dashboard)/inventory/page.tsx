'use client';

import React, { useState, useEffect } from 'react';
import {
  Package,
  ArrowDownToLine,
  ArrowUpToLine,
  DollarSign,
  PackageSearch,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Search,
  Filter,
  Layers,
  Sparkles,
  ClipboardList,
  RotateCcw,
  Plus,
  ChevronRight,
  TrendingDown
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
  DialogClose,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  onHand: number;
  reserved: number;
  incoming: number;
  costPrice: number;
  sellingPrice: number;
  rop: number;
  safetyStock: number;
  avgDailyDemand: number;
  status: 'Critical' | 'Low' | 'Healthy' | 'Overstock';
  supplier: string;
}

const formatRupiah = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([
    {
      id: '1',
      sku: 'KA-250',
      name: 'Kopi Arabica 250g',
      category: 'Kopi & Minuman',
      onHand: 15,
      reserved: 3,
      incoming: 50,
      costPrice: 80000,
      sellingPrice: 95000,
      rop: 25,
      safetyStock: 15,
      avgDailyDemand: 5.5,
      status: 'Critical',
      supplier: 'CV Kopi Nusantara',
    },
    {
      id: '2',
      sku: 'SU-1000',
      name: 'Susu UHT Fresh 1L',
      category: 'Bahan Baku',
      onHand: 18,
      reserved: 2,
      incoming: 40,
      costPrice: 16500,
      sellingPrice: 21000,
      rop: 30,
      safetyStock: 20,
      avgDailyDemand: 8.2,
      status: 'Critical',
      supplier: 'PT Dairy Fresh Mandiri',
    },
    {
      id: '3',
      sku: 'GA-500',
      name: 'Gula Aren Cair 500ml',
      category: 'Bahan Baku',
      onHand: 14,
      reserved: 1,
      incoming: 0,
      costPrice: 22000,
      sellingPrice: 30000,
      rop: 20,
      safetyStock: 10,
      avgDailyDemand: 3.8,
      status: 'Low',
      supplier: 'UD Berkah Pangan Abadi',
    },
    {
      id: '4',
      sku: 'KR-250',
      name: 'Kopi Robusta 250g',
      category: 'Kopi & Minuman',
      onHand: 42,
      reserved: 5,
      incoming: 0,
      costPrice: 60000,
      sellingPrice: 75000,
      rop: 20,
      safetyStock: 15,
      avgDailyDemand: 3.2,
      status: 'Healthy',
      supplier: 'CV Kopi Nusantara',
    },
    {
      id: '5',
      sku: 'MG-002',
      name: 'Minyak Goreng Bimoli 2L',
      category: 'Bahan Pokok',
      onHand: 22,
      reserved: 4,
      incoming: 20,
      costPrice: 32000,
      sellingPrice: 38000,
      rop: 20,
      safetyStock: 10,
      avgDailyDemand: 4.1,
      status: 'Healthy',
      supplier: 'UD Berkah Pangan Abadi',
    },
    {
      id: '6',
      sku: 'BP-005',
      name: 'Beras Premium 5kg',
      category: 'Bahan Pokok',
      onHand: 35,
      reserved: 0,
      incoming: 25,
      costPrice: 65000,
      sellingPrice: 75000,
      rop: 15,
      safetyStock: 10,
      avgDailyDemand: 2.8,
      status: 'Healthy',
      supplier: 'UD Berkah Pangan Abadi',
    },
    {
      id: '7',
      sku: 'IM-001',
      name: 'Indomie Goreng Special',
      category: 'Makanan Ringan',
      onHand: 240,
      reserved: 12,
      incoming: 0,
      costPrice: 2800,
      sellingPrice: 3500,
      rop: 80,
      safetyStock: 50,
      avgDailyDemand: 18.0,
      status: 'Overstock',
      supplier: 'PT Indofood Sukses Makmur',
    },
    {
      id: '8',
      sku: 'CP-012',
      name: 'Paper Cup 12oz + Lid',
      category: 'Kemasan',
      onHand: 180,
      reserved: 20,
      incoming: 0,
      costPrice: 650,
      sellingPrice: 1500,
      rop: 100,
      safetyStock: 60,
      avgDailyDemand: 16.5,
      status: 'Healthy',
      supplier: 'PT Packaging Indo Pratama',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const [opnameItem, setOpnameItem] = useState<InventoryItem | null>(null);
  const [actualStock, setActualStock] = useState('');
  const [opnameReason, setOpnameReason] = useState('Rusak');
  const [opnameNotes, setOpnameNotes] = useState('');

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const totalOnHand = items.reduce((acc, i) => acc + i.onHand, 0);
  const totalAvailable = items.reduce((acc, i) => acc + (i.onHand - i.reserved), 0);
  const totalIncoming = items.reduce((acc, i) => acc + i.incoming, 0);
  const totalInventoryValue = items.reduce((acc, i) => acc + i.onHand * i.costPrice, 0);

  const criticalCount = items.filter((i) => i.status === 'Critical').length;
  const lowCount = items.filter((i) => i.status === 'Low').length;
  const healthyCount = items.filter((i) => i.status === 'Healthy').length;
  const overstockCount = items.filter((i) => i.status === 'Overstock').length;

  const handleSaveOpname = () => {
    if (!opnameItem) return;
    const newQty = Number(actualStock);
    if (isNaN(newQty) || newQty < 0) return;

    setItems((prev) =>
      prev.map((i) => {
        if (i.id === opnameItem.id) {
          const newStatus =
            newQty <= i.safetyStock
              ? 'Critical'
              : newQty <= i.rop
              ? 'Low'
              : newQty > i.rop * 3
              ? 'Overstock'
              : 'Healthy';
          return {
            ...i,
            onHand: newQty,
            status: newStatus,
          };
        }
        return i;
      })
    );

    setOpnameItem(null);
    setActualStock('');
    setOpnameNotes('');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-forest text-white">
              <Layers className="w-3.5 h-3.5 text-emerald-300" /> Unified Multi-Channel Inventory
            </span>
            <span className="text-xs text-slate-500 font-medium">Kopi Makmur Sentosa</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Manajemen Inventori & Stok</h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Pantau posisi fisik stok on-hand, buffer Reorder Point (ROP), stok dalam perjalanan (incoming PO), dan lakukan penyesuaian stok opname tercatat.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light shadow-md shadow-forest/20 active:scale-95 transition-all"
          >
            <a href="/purchasing">
              <Plus className="w-3.5 h-3.5 mr-1" /> Buat Pesanan Restock
            </a>
          </Button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Total Stok Fisik</span>
            <div className="w-8 h-8 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{totalOnHand} <span className="text-xs font-medium text-slate-500">unit</span></div>
          <span className="text-[11px] text-slate-500 mt-1 block">Tersedia untuk dijual: {totalAvailable} unit</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Nilai Inventori (Modal)</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{formatRupiah(totalInventoryValue)}</div>
          <span className="text-[11px] text-emerald-600 font-bold mt-1 block">Tersebar di 8 SKU aktif</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">SKU Kritis ROP</span>
            <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-red-600">{criticalCount} <span className="text-xs font-medium text-red-600">SKU</span></div>
          <span className="text-[11px] text-red-600 font-bold mt-1 block">Perlu restock hari ini</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Stok Masuk (Incoming PO)</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <ArrowUpToLine className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-blue-600">+{totalIncoming} <span className="text-xs font-medium text-blue-600">unit</span></div>
          <span className="text-[11px] text-blue-600 font-bold mt-1 block">2 PO sedang dikirim supplier</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'Semua Status', count: items.length },
            { id: 'Critical', label: 'Kritis (Di Bawah Safety)', count: criticalCount, color: 'text-red-700 bg-red-50 border-red-200' },
            { id: 'Low', label: 'Rendah (ROP)', count: lowCount, color: 'text-amber-700 bg-amber-50 border-amber-200' },
            { id: 'Healthy', label: 'Sehat', count: healthyCount, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
            { id: 'Overstock', label: 'Overstock', count: overstockCount, color: 'text-purple-700 bg-purple-50 border-purple-200' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedStatus(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedStatus === tab.id
                  ? 'bg-forest text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-[#e1e6e3] hover:bg-slate-50'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${selectedStatus === tab.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Cari SKU atau nama..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 text-xs rounded-full bg-white border-[#e1e6e3]"
          />
        </div>
      </div>

      {/* Stock Table */}
      <div className="bg-white border border-[#e1e6e3] rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#f8faf9] border-b border-[#e1e6e3] text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-5 py-3.5">Produk & SKU</th>
                <th className="px-4 py-3.5 text-center">Fisik On-Hand</th>
                <th className="px-4 py-3.5 text-center">Dipesan</th>
                <th className="px-4 py-3.5 text-center">Tersedia</th>
                <th className="px-4 py-3.5 text-center">Incoming PO</th>
                <th className="px-4 py-3.5">Batas ROP</th>
                <th className="px-4 py-3.5">Laju Penjualan</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Estimasi Habis</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-6 py-12 text-center text-slate-400">
                    <PackageSearch className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="font-semibold">Tidak ada data produk ditemukan.</p>
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => {
                  const available = item.onHand - item.reserved;
                  const daysLeft =
                    item.avgDailyDemand > 0 ? (available / item.avgDailyDemand).toFixed(1) : '∞';

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-5 py-4">
                        <div className="font-bold text-slate-900">{item.name}</div>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5">
                          <span className="font-mono font-semibold text-slate-700">{item.sku}</span>
                          <span>•</span>
                          <span>{item.category}</span>
                        </div>
                      </td>

                      <td className="px-4 py-4 text-center font-black text-slate-900 text-sm">
                        {item.onHand}
                      </td>

                      <td className="px-4 py-4 text-center font-medium text-slate-500">
                        {item.reserved}
                      </td>

                      <td className="px-4 py-4 text-center font-black text-forest text-sm">
                        {available}
                      </td>

                      <td className="px-4 py-4 text-center">
                        {item.incoming > 0 ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                            +{item.incoming}
                          </span>
                        ) : (
                          <span className="text-slate-300">-</span>
                        )}
                      </td>

                      <td className="px-4 py-4 text-slate-700">
                        <div className="font-semibold">{item.rop} unit</div>
                        <div className="text-[10px] text-slate-400">Safety: {item.safetyStock}</div>
                      </td>

                      <td className="px-4 py-4 text-slate-700">
                        <div className="font-semibold">{item.avgDailyDemand} / hari</div>
                        <div className="text-[10px] text-slate-400">Tren: Naik ↗</div>
                      </td>

                      <td className="px-4 py-4">
                        {item.status === 'Critical' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black bg-red-50 text-red-700 border border-red-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
                            Kritis
                          </span>
                        )}
                        {item.status === 'Low' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            Rendah (ROP)
                          </span>
                        )}
                        {item.status === 'Healthy' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Optimal
                          </span>
                        )}
                        {item.status === 'Overstock' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                            Overstock
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`font-black ${
                            Number(daysLeft) <= 3
                              ? 'text-red-600'
                              : Number(daysLeft) <= 7
                              ? 'text-amber-600'
                              : 'text-slate-800'
                          }`}
                        >
                          {daysLeft} Hari
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setOpnameItem(item);
                            setActualStock(item.onHand.toString());
                            setOpnameReason('Rusak');
                            setOpnameNotes('');
                          }}
                          className="rounded-full text-xs font-bold border-[#e1e6e3] hover:bg-forest-soft hover:text-forest hover:border-forest/30"
                        >
                          <ClipboardList className="w-3.5 h-3.5 mr-1 text-slate-500" /> Stok Opname
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* STOCK OPNAME MODAL */}
      <Dialog open={!!opnameItem} onOpenChange={(open) => !open && setOpnameItem(null)}>
        <DialogContent className="max-w-md rounded-3xl p-6 bg-white border border-[#e1e6e3]">
          <DialogHeader>
            <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-wider mb-1">
              <ClipboardList className="w-4 h-4 text-forest" /> Penyesuaian Fisik Stok
            </div>
            <DialogTitle className="text-xl font-black text-slate-900">
              Stok Opname: {opnameItem?.name}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Sesuaikan jumlah stok tercatat dengan hasil hitung fisik di rak toko/gudang.
            </DialogDescription>
          </DialogHeader>

          {opnameItem && (
            <div className="space-y-4 py-2 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="text-slate-500 block mb-1">Stok Sistem</span>
                  <span className="text-lg font-black text-slate-900">{opnameItem.onHand} Unit</span>
                </div>
                <div className="p-3 bg-forest-soft rounded-2xl border border-forest/20">
                  <Label className="text-forest block mb-1 font-bold">Stok Aktual Fisik</Label>
                  <Input
                    type="number"
                    min="0"
                    value={actualStock}
                    onChange={(e) => setActualStock(e.target.value)}
                    className="h-8 text-sm font-black bg-white text-forest border-forest/30 rounded-lg text-center"
                  />
                </div>
              </div>

              {/* Variance display */}
              {(() => {
                const diff = Number(actualStock || 0) - opnameItem.onHand;
                return (
                  <div
                    className={`p-3 rounded-2xl flex items-center justify-between font-bold ${
                      diff === 0
                        ? 'bg-slate-100 text-slate-700'
                        : diff > 0
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}
                  >
                    <span>Selisih Stok Opname:</span>
                    <span className="text-sm font-black">
                      {diff > 0 ? `+${diff}` : diff} Unit ({formatRupiah(Math.abs(diff) * opnameItem.costPrice)})
                    </span>
                  </div>
                );
              })()}

              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Alasan Selisih / Penyesuaian</Label>
                <Select value={opnameReason} onValueChange={setOpnameReason}>
                  <SelectTrigger className="rounded-xl border-slate-200 text-xs">
                    <SelectValue placeholder="Pilih alasan..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="Rusak">Barang Rusak / Kadaluarsa</SelectItem>
                    <SelectItem value="Hilang">Barang Hilang / Tertinggal</SelectItem>
                    <SelectItem value="Salah Hitung">Koreksi Salah Hitung Sebelumnya</SelectItem>
                    <SelectItem value="Sampel">Penggunaan Tester / Sampel Pelanggan</SelectItem>
                    <SelectItem value="Bonus">Bonus Supplier Belum Tercatat</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Catatan Penyesuaian</Label>
                <Input
                  placeholder="Keterangan tambahan petugas opname..."
                  value={opnameNotes}
                  onChange={(e) => setOpnameNotes(e.target.value)}
                  className="rounded-xl border-slate-200 text-xs"
                />
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setOpnameItem(null)}
              className="rounded-full text-xs font-semibold"
            >
              Batal
            </Button>
            <Button
              onClick={handleSaveOpname}
              className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light"
            >
              Simpan & Sinkronisasi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

