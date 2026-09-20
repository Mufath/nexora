'use client';

import React, { useState } from 'react';
import {
  Package,
  Plus,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  PackageSearch,
  DollarSign,
  TrendingUp,
  Percent,
  Layers,
  ChevronRight,
  ShieldCheck,
  Barcode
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface Product {
  id: string;
  sku: string;
  barcode: string;
  name: string;
  category: string;
  costPrice: number;
  sellingPrice: number;
  stock: number;
  unit: string;
  status: 'Aktif' | 'Baru' | 'Musiman' | 'Discontinue';
}

const formatRupiah = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      sku: 'KA-250',
      barcode: '8991001001',
      name: 'Kopi Arabica 250g (Specialty Roast)',
      category: 'Kopi & Minuman',
      costPrice: 80000,
      sellingPrice: 95000,
      stock: 15,
      unit: 'Pcs',
      status: 'Aktif',
    },
    {
      id: '2',
      sku: 'KR-250',
      barcode: '8991001002',
      name: 'Kopi Robusta 250g (Fine Gold)',
      category: 'Kopi & Minuman',
      costPrice: 60000,
      sellingPrice: 75000,
      stock: 42,
      unit: 'Pcs',
      status: 'Aktif',
    },
    {
      id: '3',
      sku: 'SU-1000',
      barcode: '8992002001',
      name: 'Susu UHT Fresh 1L',
      category: 'Bahan Baku',
      costPrice: 16500,
      sellingPrice: 21000,
      stock: 18,
      unit: 'Liter',
      status: 'Aktif',
    },
    {
      id: '4',
      sku: 'GA-500',
      barcode: '8992002002',
      name: 'Gula Aren Cair Organik 500ml',
      category: 'Bahan Baku',
      costPrice: 22000,
      sellingPrice: 30000,
      stock: 14,
      unit: 'Botol',
      status: 'Aktif',
    },
    {
      id: '5',
      sku: 'MG-002',
      barcode: '8993003001',
      name: 'Minyak Goreng Bimoli 2L',
      category: 'Sembako',
      costPrice: 32000,
      sellingPrice: 38000,
      stock: 22,
      unit: 'Pouch',
      status: 'Aktif',
    },
    {
      id: '6',
      sku: 'BP-005',
      barcode: '8993003002',
      name: 'Beras Premium Pandan Wangi 5kg',
      category: 'Sembako',
      costPrice: 65000,
      sellingPrice: 75000,
      stock: 35,
      unit: 'Karung',
      status: 'Aktif',
    },
    {
      id: '7',
      sku: 'IM-001',
      barcode: '8994004001',
      name: 'Indomie Goreng Special',
      category: 'Makanan Ringan',
      costPrice: 2800,
      sellingPrice: 3500,
      stock: 240,
      unit: 'Bungkus',
      status: 'Aktif',
    },
    {
      id: '8',
      sku: 'CP-012',
      barcode: '8995005001',
      name: 'Paper Cup 12oz + Lid (Isi 50)',
      category: 'Kemasan',
      costPrice: 32500,
      sellingPrice: 45000,
      stock: 25,
      unit: 'Pack',
      status: 'Aktif',
    },
    {
      id: '9',
      sku: 'TC-025',
      barcode: '8991001003',
      name: 'Teh Celup Premium 25s',
      category: 'Kopi & Minuman',
      costPrice: 8500,
      sellingPrice: 12000,
      stock: 30,
      unit: 'Kotak',
      status: 'Aktif',
    },
    {
      id: '10',
      sku: 'SK-001',
      barcode: '8992002003',
      name: 'Sirup Karamel 750ml',
      category: 'Bahan Baku',
      costPrice: 45000,
      sellingPrice: 65000,
      stock: 9,
      unit: 'Botol',
      status: 'Aktif',
    },
  ]);

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    sku: '',
    barcode: '',
    name: '',
    category: 'Kopi & Minuman',
    costPrice: '',
    sellingPrice: '',
    unit: 'Pcs',
    initialStock: '10',
  });

  const handleSaveProduct = () => {
    if (!formData.name || !formData.sku) return;
    const newP: Product = {
      id: 'P-' + Date.now(),
      sku: formData.sku,
      barcode: formData.barcode || '8990000000',
      name: formData.name,
      category: formData.category,
      costPrice: Number(formData.costPrice) || 0,
      sellingPrice: Number(formData.sellingPrice) || 0,
      stock: Number(formData.initialStock) || 0,
      unit: formData.unit || 'Pcs',
      status: 'Aktif',
    };

    setProducts([newP, ...products]);
    setIsDialogOpen(false);
    setFormData({
      sku: '',
      barcode: '',
      name: '',
      category: 'Kopi & Minuman',
      costPrice: '',
      sellingPrice: '',
      unit: 'Pcs',
      initialStock: '10',
    });
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.barcode.includes(search);
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const totalCostValue = products.reduce((a, b) => a + b.costPrice * b.stock, 0);
  const avgMargin = (
    products.reduce((acc, p) => acc + ((p.sellingPrice - p.costPrice) / p.sellingPrice) * 100, 0) /
    products.length
  ).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-forest text-white">
              <Package className="w-3.5 h-3.5 text-emerald-300" /> Master Catalog & SKU Data
            </span>
            <span className="text-xs text-slate-500 font-medium">Kopi Makmur Sentosa</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Katalog Produk & SKU</h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Kelola data master produk, harga pokok pembelian (HPP), harga jual eceran, persentase profit margin, dan status ketersediaan barang.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => setIsDialogOpen(true)}
            className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light shadow-md shadow-forest/20 active:scale-95 transition-all"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Tambah Produk Baru
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Total SKU Aktif</span>
            <div className="w-8 h-8 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{products.length} <span className="text-xs font-medium text-slate-500">SKU</span></div>
          <span className="text-[11px] text-slate-500 mt-1 block">Semua barcode terintegrasi POS</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Rata-rata Margin Profit</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600">{avgMargin}%</div>
          <span className="text-[11px] text-emerald-600 font-bold mt-1 block">Target minimum 20% tercapai</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Nilai Modal Keseluruhan</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{formatRupiah(totalCostValue)}</div>
          <span className="text-[11px] text-blue-600 font-bold mt-1 block">Berdasarkan stok fisik berjalan</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Kategori Bisnis</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">5 <span className="text-xs font-medium text-slate-500">Kategori</span></div>
          <span className="text-[11px] text-forest font-bold mt-1 block">F&B, Bahan Baku & Sembako</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[
            { id: 'all', label: 'Semua Kategori' },
            { id: 'Kopi & Minuman', label: 'Kopi & Minuman' },
            { id: 'Bahan Baku', label: 'Bahan Baku' },
            { id: 'Sembako', label: 'Sembako' },
            { id: 'Makanan Ringan', label: 'Makanan Ringan' },
            { id: 'Kemasan', label: 'Kemasan' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-forest text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-[#e1e6e3] hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Cari SKU, nama, barcode..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 text-xs rounded-full bg-white border-[#e1e6e3]"
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white border border-[#e1e6e3] rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#f8faf9] border-b border-[#e1e6e3] text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-5 py-3.5">SKU & Barcode</th>
                <th className="px-4 py-3.5">Nama Produk</th>
                <th className="px-4 py-3.5">Kategori</th>
                <th className="px-4 py-3.5 text-right">Harga Modal (HPP)</th>
                <th className="px-4 py-3.5 text-right">Harga Jual</th>
                <th className="px-4 py-3.5 text-center">Gross Margin</th>
                <th className="px-4 py-3.5 text-center">Stok</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((p) => {
                const marginPercent = Math.round(((p.sellingPrice - p.costPrice) / p.sellingPrice) * 100);

                return (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-4 font-mono">
                      <span className="font-bold text-slate-900">{p.sku}</span>
                      <span className="block text-[10px] text-slate-400">{p.barcode}</span>
                    </td>

                    <td className="px-4 py-4 font-bold text-slate-900">
                      {p.name}
                    </td>

                    <td className="px-4 py-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                        {p.category}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right font-medium text-slate-600">
                      {formatRupiah(p.costPrice)}
                    </td>

                    <td className="px-4 py-4 text-right font-black text-slate-900">
                      {formatRupiah(p.sellingPrice)}
                    </td>

                    <td className="px-4 py-4 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200">
                        +{marginPercent}%
                      </span>
                    </td>

                    <td className="px-4 py-4 text-center font-bold text-slate-900">
                      {p.stock} <span className="text-[10px] font-normal text-slate-500">{p.unit}</span>
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-forest-soft text-forest border border-forest/10">
                        <ShieldCheck className="w-3 h-3" /> {p.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-full h-7 w-7">
                            <MoreVertical className="w-4 h-4 text-slate-500" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-2xl text-xs">
                          <DropdownMenuItem className="cursor-pointer">
                            <Edit className="w-3.5 h-3.5 mr-2" /> Edit Rincian
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer text-red-600">
                            <Trash2 className="w-3.5 h-3.5 mr-2" /> Nonaktifkan SKU
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD PRODUCT MODAL */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg rounded-3xl p-6 bg-white border border-[#e1e6e3]">
          <DialogHeader>
            <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-wider mb-1">
              <Plus className="w-4 h-4 text-forest" /> Tambah Master Data
            </div>
            <DialogTitle className="text-xl font-black text-slate-900">
              Daftarkan Produk Baru
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Lengkapi informasi SKU, harga modal, harga jual, dan stok awal.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 py-2 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Kode SKU</Label>
                <Input
                  placeholder="Contoh: KA-500"
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  className="rounded-xl border-slate-200 text-xs font-mono font-bold"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Barcode EAN / Scanner</Label>
                <Input
                  placeholder="899xxxxxxx"
                  value={formData.barcode}
                  onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                  className="rounded-xl border-slate-200 text-xs font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="font-bold text-slate-700">Nama Produk Lengkap</Label>
              <Input
                placeholder="Contoh: Kopi Robusta Lampung 500g"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Kategori</Label>
                <Select
                  value={formData.category}
                  onValueChange={(v) => setFormData({ ...formData, category: v })}
                >
                  <SelectTrigger className="rounded-xl border-slate-200 text-xs">
                    <SelectValue placeholder="Pilih kategori..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="Kopi & Minuman">Kopi & Minuman</SelectItem>
                    <SelectItem value="Bahan Baku">Bahan Baku</SelectItem>
                    <SelectItem value="Sembako">Sembako</SelectItem>
                    <SelectItem value="Makanan Ringan">Makanan Ringan</SelectItem>
                    <SelectItem value="Kemasan">Kemasan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Satuan Unit</Label>
                <Input
                  placeholder="Pcs, Botol, Liter..."
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  className="rounded-xl border-slate-200 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Harga Modal (HPP)</Label>
                <Input
                  type="number"
                  placeholder="0"
                  value={formData.costPrice}
                  onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                  className="rounded-xl border-slate-200 text-xs font-bold"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Harga Jual POS</Label>
                <Input
                  type="number"
                  placeholder="0"
                  value={formData.sellingPrice}
                  onChange={(e) => setFormData({ ...formData, sellingPrice: e.target.value })}
                  className="rounded-xl border-slate-200 text-xs font-bold text-forest"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="font-bold text-slate-700">Stok Awal Fisik</Label>
              <Input
                type="number"
                value={formData.initialStock}
                onChange={(e) => setFormData({ ...formData, initialStock: e.target.value })}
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
              onClick={handleSaveProduct}
              className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light"
            >
              Simpan Produk ke Katalog
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

