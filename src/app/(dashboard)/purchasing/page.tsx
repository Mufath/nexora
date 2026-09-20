'use client';

import React, { useState } from 'react';
import {
  ShoppingCart,
  Truck,
  CreditCard,
  Plus,
  Eye,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  Search,
  ChevronRight,
  ShieldCheck,
  PackageCheck,
  Layers,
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

const formatRupiah = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};

const mockSuppliers = [
  { id: 'SUP-01', name: 'CV Kopi Nusantara', leadTime: 4, terms: 'NET14' },
  { id: 'SUP-02', name: 'PT Dairy Fresh Mandiri', leadTime: 2, terms: 'COD' },
  { id: 'SUP-03', name: 'UD Berkah Pangan Abadi', leadTime: 3, terms: 'NET30' },
  { id: 'SUP-04', name: 'PT Packaging Indo Pratama', leadTime: 5, terms: 'NET30' },
];

const mockProducts = [
  { id: 'P01', sku: 'KA-250', name: 'Kopi Arabica 250g', price: 80000 },
  { id: 'P02', sku: 'KR-250', name: 'Kopi Robusta 250g', price: 60000 },
  { id: 'P03', sku: 'SU-1000', name: 'Susu UHT Fresh 1L', price: 16500 },
  { id: 'P04', sku: 'GA-500', name: 'Gula Aren Cair 500ml', price: 22000 },
  { id: 'P05', sku: 'MG-002', name: 'Minyak Goreng Bimoli 2L', price: 32000 },
  { id: 'P06', sku: 'BP-005', name: 'Beras Premium 5kg', price: 65000 },
  { id: 'P07', sku: 'CP-012', name: 'Paper Cup 12oz + Lid (Isi 50)', price: 32500 },
];

export default function PurchasingPage() {
  const [poList, setPoList] = useState([
    {
      id: 'PO-2026-001',
      supplier: 'CV Kopi Nusantara',
      status: 'Sent',
      items: '50x Kopi Arabica 250g',
      total: 4000000,
      date: '2026-09-20',
      expected: '2026-09-24',
      leadTime: 4,
      notes: 'Pengiriman batch reguler untuk stok akhir pekan',
    },
    {
      id: 'PO-2026-002',
      supplier: 'PT Dairy Fresh Mandiri',
      status: 'Sent',
      items: '40x Susu UHT Fresh 1L',
      total: 660000,
      date: '2026-09-20',
      expected: '2026-09-22',
      leadTime: 2,
      notes: 'Restock bahan minuman kopi susu',
    },
    {
      id: 'PO-2026-003',
      supplier: 'UD Berkah Pangan Abadi',
      status: 'PartialReceived',
      items: '20x Minyak Goreng 2L, 25x Beras Premium 5kg',
      total: 2265000,
      date: '2026-09-17',
      expected: '2026-09-20',
      leadTime: 3,
      notes: 'Beras 25 unit sudah tiba, sisa minyak goreng dikirim menyusul',
    },
    {
      id: 'PO-2026-004',
      supplier: 'PT Packaging Indo Pratama',
      status: 'Received',
      items: '100x Paper Cup 12oz + Lid',
      total: 3250000,
      date: '2026-09-12',
      expected: '2026-09-17',
      leadTime: 5,
      notes: 'Selesai dan masuk inventori aktif',
    },
  ]);

  const [activeTab, setActiveTab] = useState('all');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isReceiveOpen, setIsReceiveOpen] = useState(false);
  const [selectedPO, setSelectedPO] = useState<any>(null);

  const [selectedSupplierId, setSelectedSupplierId] = useState('SUP-01');
  const [expectedDate, setExpectedDate] = useState('2026-09-25');
  const [newPOItems, setNewPOItems] = useState([
    { productId: 'P01', qty: 50, price: 80000 },
  ]);

  const handleAddProductRow = () => {
    setNewPOItems([...newPOItems, { productId: 'P02', qty: 10, price: 60000 }]);
  };

  const handleProductChange = (index: number, prodId: string) => {
    const prod = mockProducts.find((p) => p.id === prodId);
    const updated = [...newPOItems];
    updated[index].productId = prodId;
    if (prod) updated[index].price = prod.price;
    setNewPOItems(updated);
  };

  const calculateTotal = () => {
    return newPOItems.reduce((acc, item) => acc + item.qty * item.price, 0);
  };

  const handleCreatePO = () => {
    const sup = mockSuppliers.find((s) => s.id === selectedSupplierId);
    const total = calculateTotal();
    const newPO = {
      id: 'PO-2026-' + Math.floor(100 + Math.random() * 900),
      supplier: sup ? sup.name : 'Supplier',
      status: 'Sent',
      items: `${newPOItems.length} Jenis Produk Dipesan`,
      total,
      date: new Date().toISOString().slice(0, 10),
      expected: expectedDate,
      leadTime: sup?.leadTime || 3,
      notes: 'Pesanan PO baru diterbitkan',
    };

    setPoList([newPO, ...poList]);
    setIsCreateOpen(false);
  };

  const handleConfirmReceive = () => {
    if (!selectedPO) return;
    setPoList((prev) =>
      prev.map((po) => (po.id === selectedPO.id ? { ...po, status: 'Received' } : po))
    );
    setIsReceiveOpen(false);
  };

  const filteredPOs = poList.filter((po) => {
    if (activeTab === 'all') return true;
    return po.status === activeTab;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Draft':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700">
            Draft
          </span>
        );
      case 'Sent':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Dikirim ke Supplier
          </span>
        );
      case 'PartialReceived':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            Diterima Sebagian
          </span>
        );
      case 'Received':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Selesai (Diterima)
          </span>
        );
      default:
        return <span className="px-2 py-0.5 rounded-full text-xs">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-forest text-white">
              <ShoppingCart className="w-3.5 h-3.5 text-emerald-300" /> Procurement & PO Automation
            </span>
            <span className="text-xs text-slate-500 font-medium">Kopi Makmur Sentosa</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Pembelian & Purchase Orders</h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Kelola pesanan ke supplier, pantau estimasi lead time pengiriman, dan lakukan penerimaan barang (Goods Receipt Note) langsung ke stok aktif.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => setIsCreateOpen(true)}
            className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light shadow-md shadow-forest/20 active:scale-95 transition-all"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Terbitkan Purchase Order
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">PO Aktif Berjalan</span>
            <div className="w-8 h-8 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">4 <span className="text-xs font-medium text-slate-500">Order</span></div>
          <span className="text-[11px] text-slate-500 mt-1 block">Termasuk 2 PO dalam transit</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Menunggu Pengiriman</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Truck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-blue-600">2 <span className="text-xs font-medium text-blue-600">PO</span></div>
          <span className="text-[11px] text-blue-600 font-bold mt-1 block">Tiba dalam 2-4 hari</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Total Pembelian Bulan Ini</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{formatRupiah(10175000)}</div>
          <span className="text-[11px] text-emerald-600 font-bold mt-1 block">Semua dalam alokasi kas aman</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Rata-rata Lead Time</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">3.5 <span className="text-xs font-medium text-slate-500">Hari</span></div>
          <span className="text-[11px] text-forest font-bold mt-1 block">Performa supplier 96% tepat waktu</span>
        </div>
      </div>

      {/* PO Tabs Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'Semua Purchase Order', count: poList.length },
          { id: 'Sent', label: 'Dalam Pengiriman (Transit)', count: poList.filter((p) => p.status === 'Sent').length },
          { id: 'PartialReceived', label: 'Diterima Sebagian', count: poList.filter((p) => p.status === 'PartialReceived').length },
          { id: 'Received', label: 'Selesai', count: poList.filter((p) => p.status === 'Received').length },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-forest text-white shadow-md shadow-forest/20'
                : 'bg-white text-slate-600 border border-[#e1e6e3] hover:bg-slate-50'
            }`}
          >
            <span>{tab.label}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* PO Table */}
      <div className="bg-white border border-[#e1e6e3] rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#f8faf9] border-b border-[#e1e6e3] text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-5 py-3.5">No. PO & Tanggal</th>
                <th className="px-4 py-3.5">Supplier</th>
                <th className="px-4 py-3.5">Rincian Barang</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Estimasi Tiba</th>
                <th className="px-4 py-3.5 text-right">Total Biaya</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPOs.map((po) => (
                <tr key={po.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 font-mono">
                    <span className="font-bold text-slate-900">{po.id}</span>
                    <span className="block text-[11px] text-slate-500 font-sans">{po.date}</span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="font-bold text-slate-900">{po.supplier}</div>
                    <div className="text-[11px] text-slate-500">Lead time: {po.leadTime} hari</div>
                  </td>

                  <td className="px-4 py-4 text-slate-800 font-medium max-w-xs truncate">
                    {po.items}
                  </td>

                  <td className="px-4 py-4">{getStatusBadge(po.status)}</td>

                  <td className="px-4 py-4">
                    <span className="font-bold text-slate-900">{po.expected}</span>
                  </td>

                  <td className="px-4 py-4 text-right font-black text-slate-900">
                    {formatRupiah(po.total)}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {(po.status === 'Sent' || po.status === 'PartialReceived') && (
                        <Button
                          size="sm"
                          onClick={() => {
                            setSelectedPO(po);
                            setIsReceiveOpen(true);
                          }}
                          className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light shadow-sm"
                        >
                          <PackageCheck className="w-3.5 h-3.5 mr-1" /> Terima Barang
                        </Button>
                      )}
                      {po.status === 'Received' && (
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                          Tercatat di Stok
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE NEW PO MODAL */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-3xl rounded-3xl p-6 bg-white border border-[#e1e6e3]">
          <DialogHeader>
            <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-wider mb-1">
              <Plus className="w-4 h-4 text-forest" /> Penerbitan Purchase Order
            </div>
            <DialogTitle className="text-xl font-black text-slate-900">
              Buat Purchase Order Baru
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Pilih supplier rekanan, tentukan SKU dan kuantitas pesanan.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-3 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Pilih Supplier Rekanan</Label>
                <Select value={selectedSupplierId} onValueChange={setSelectedSupplierId}>
                  <SelectTrigger className="rounded-xl border-slate-200 text-xs">
                    <SelectValue placeholder="Pilih supplier..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {mockSuppliers.map((sup) => (
                      <SelectItem key={sup.id} value={sup.id}>
                        {sup.name} (Lead Time: {sup.leadTime} hari • {sup.terms})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Estimasi Tanggal Tiba</Label>
                <Input
                  type="date"
                  value={expectedDate}
                  onChange={(e) => setExpectedDate(e.target.value)}
                  className="rounded-xl border-slate-200 text-xs"
                />
              </div>
            </div>

            {/* Product Rows */}
            <div className="space-y-2 pt-2">
              <Label className="font-bold text-slate-700 block">Daftar Produk yang Dipesan</Label>
              {newPOItems.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 bg-[#f8faf9] rounded-2xl border border-[#e1e6e3]">
                  <Select
                    value={item.productId}
                    onValueChange={(val) => handleProductChange(idx, val)}
                  >
                    <SelectTrigger className="flex-1 rounded-xl bg-white border-slate-200 text-xs">
                      <SelectValue placeholder="Pilih produk..." />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {mockProducts.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name} ({p.sku})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="w-24">
                    <Input
                      type="number"
                      min="1"
                      placeholder="Qty"
                      value={item.qty}
                      onChange={(e) => {
                        const updated = [...newPOItems];
                        updated[idx].qty = Math.max(1, parseInt(e.target.value) || 1);
                        setNewPOItems(updated);
                      }}
                      className="rounded-xl bg-white border-slate-200 text-xs text-center font-bold"
                    />
                  </div>

                  <div className="w-32 text-right font-mono font-bold text-slate-500">
                    @{formatRupiah(item.price)}
                  </div>

                  <div className="w-36 text-right font-black text-slate-900">
                    {formatRupiah(item.qty * item.price)}
                  </div>
                </div>
              ))}

              <Button
                variant="outline"
                size="sm"
                onClick={handleAddProductRow}
                className="rounded-full text-xs font-semibold border-dashed border-slate-300 hover:border-forest text-slate-600"
              >
                + Tambah Baris Produk
              </Button>
            </div>

            {/* Total and Cashflow check */}
            <div className="p-4 bg-forest-soft rounded-2xl border border-forest/15 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-700 block">Total Estimasi Biaya PO:</span>
                <span className="text-xl font-black text-forest">{formatRupiah(calculateTotal())}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-emerald-800 font-bold text-[11px] border border-emerald-300">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Cadangan Kas Rp 20 Jt Terjaga Aman
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setIsCreateOpen(false)}
              className="rounded-full text-xs font-semibold"
            >
              Batal
            </Button>
            <Button
              onClick={handleCreatePO}
              className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light shadow-md shadow-forest/20"
            >
              Terbitkan & Kirim ke Supplier
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* GOODS RECEIPT NOTE (GRN) MODAL */}
      <Dialog open={isReceiveOpen} onOpenChange={setIsReceiveOpen}>
        <DialogContent className="max-w-md rounded-3xl p-6 bg-white border border-[#e1e6e3]">
          <DialogHeader>
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-1">
              <PackageCheck className="w-4 h-4" /> Penerimaan Barang (GRN)
            </div>
            <DialogTitle className="text-xl font-black text-slate-900">
              Konfirmasi Kedatangan: {selectedPO?.id}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Barang dari <span className="font-bold text-slate-800">{selectedPO?.supplier}</span> akan langsung ditambahkan ke inventori fisik toko.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2 text-xs">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between font-bold">
                <span>Rincian Barang Tiba:</span>
                <span className="text-slate-900">{selectedPO?.items}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Kondisi Fisik:</span>
                <span className="font-bold text-emerald-600">Sesuai & Segel Utuh</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="font-bold text-slate-700">Catatan Penerima Gudang</Label>
              <Input
                placeholder="Diterima lengkap oleh tim shift..."
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>

            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-[11px] text-emerald-800 space-y-1">
              <div className="font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Otomatisasi Sistem Terintegrasi:
              </div>
              <div>• Stok On-Hand langsung bertambah sesuai unit fisik.</div>
              <div>• Nilai modal inventori diperbarui secara akurat.</div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setIsReceiveOpen(false)}
              className="rounded-full text-xs font-semibold"
            >
              Batal
            </Button>
            <Button
              onClick={handleConfirmReceive}
              className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light"
            >
              Konfirmasi & Masukkan ke Stok
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

