'use client';

import React, { useState } from 'react';
import {
  Store,
  Phone,
  Mail,
  MapPin,
  Truck,
  Plus,
  ShieldCheck,
  Clock,
  CreditCard,
  Package,
  Award,
  ExternalLink,
  ChevronRight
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

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  productCategories: string[];
  productCount: number;
  leadTime: number;
  paymentTerms: string;
  reliability: number;
  rating: string;
}

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: 'SUP-01',
      name: 'CV Kopi Nusantara',
      contactPerson: 'Hendra Gunawan',
      phone: '0812-9876-5432',
      email: 'order@kopinusantara.id',
      address: 'Jl. Malabar No. 45, Bandung, Jawa Barat',
      productCategories: ['Kopi Arabica', 'Kopi Robusta', 'Biji Mentah'],
      productCount: 6,
      leadTime: 4,
      paymentTerms: 'NET 14',
      reliability: 96,
      rating: 'Partner Utama (Tier 1)',
    },
    {
      id: 'SUP-02',
      name: 'PT Dairy Fresh Mandiri',
      contactPerson: 'Dewi Sartika',
      phone: '021-57958822',
      email: 'sales@dairyfresh.co.id',
      address: 'Kawasan Industri Sentul, Bogor',
      productCategories: ['Susu UHT Fresh', 'Evaporated Milk', 'Whipping Cream'],
      productCount: 4,
      leadTime: 2,
      paymentTerms: 'COD (Bayar Saat Tiba)',
      reliability: 98,
      rating: 'Vendor Terpercaya',
    },
    {
      id: 'SUP-03',
      name: 'UD Berkah Pangan Abadi',
      contactPerson: 'Haji Ahmad',
      phone: '0857-1122-3344',
      email: 'berkahpangan@gmail.com',
      address: 'Pasar Induk Kramat Jati, Jakarta Timur',
      productCategories: ['Gula Aren Cair', 'Minyak Goreng', 'Beras Premium'],
      productCount: 12,
      leadTime: 3,
      paymentTerms: 'NET 30',
      reliability: 91,
      rating: 'Vendor Bahan Pokok',
    },
    {
      id: 'SUP-04',
      name: 'PT Packaging Indo Pratama',
      contactPerson: 'Bambang Sudiro',
      phone: '021-8934500',
      email: 'sales@packagingindo.com',
      address: 'Kawasan Industri Pulogadung, Jakarta',
      productCategories: ['Paper Cup 12oz', 'Lid Tutup', 'Straw Paper'],
      productCount: 8,
      leadTime: 5,
      paymentTerms: 'NET 30',
      reliability: 94,
      rating: 'Vendor Kemasan',
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    phone: '',
    email: '',
    address: '',
    leadTime: '3',
    paymentTerms: 'COD',
    categories: '',
  });

  const handleSaveSupplier = () => {
    if (!formData.name) return;
    const newSup: Supplier = {
      id: 'SUP-0' + (suppliers.length + 1),
      name: formData.name,
      contactPerson: formData.contactPerson || 'PIC Rekanan',
      phone: formData.phone || '08123456789',
      email: formData.email || 'info@supplier.com',
      address: formData.address || 'Jakarta, Indonesia',
      productCategories: formData.categories ? formData.categories.split(',') : ['Umum'],
      productCount: 3,
      leadTime: Number(formData.leadTime) || 3,
      paymentTerms: formData.paymentTerms || 'COD',
      reliability: 90,
      rating: 'Vendor Baru',
    };

    setSuppliers([newSup, ...suppliers]);
    setIsDialogOpen(false);
    setFormData({
      name: '',
      contactPerson: '',
      phone: '',
      email: '',
      address: '',
      leadTime: '3',
      paymentTerms: 'COD',
      categories: '',
    });
  };

  const avgLeadTime = (suppliers.reduce((a, b) => a + b.leadTime, 0) / suppliers.length).toFixed(1);
  const avgReliability = (suppliers.reduce((a, b) => a + b.reliability, 0) / suppliers.length).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-forest text-white">
              <Store className="w-3.5 h-3.5 text-emerald-300" /> Vendor Relationship & SLA
            </span>
            <span className="text-xs text-slate-500 font-medium">Kopi Makmur Sentosa</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Manajemen Supplier & Rekanan</h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Pantau performa ketepatan waktu vendor, estimasi lead time pengiriman bahan baku, dan syarat tempo pembayaran (Term of Payment).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => setIsDialogOpen(true)}
            className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light shadow-md shadow-forest/20 active:scale-95 transition-all"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Tambah Supplier Baru
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Supplier Aktif</span>
            <div className="w-8 h-8 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
              <Store className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{suppliers.length} <span className="text-xs font-medium text-slate-500">Rekanan</span></div>
          <span className="text-[11px] text-slate-500 mt-1 block">Mencakup 30+ SKU aktif toko</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Rata-rata Lead Time</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-blue-600">{avgLeadTime} <span className="text-xs font-medium text-blue-600">Hari</span></div>
          <span className="text-[11px] text-blue-600 font-bold mt-1 block">Tercepat: 2 hari (Susu UHT)</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Skor Reliabilitas Rata-rata</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600">{avgReliability}%</div>
          <span className="text-[11px] text-emerald-600 font-bold mt-1 block">Tingkat kepatuhan SLA sangat tinggi</span>
        </div>

        <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Tempo Pembayaran (TOP)</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">NET 14 - 30</div>
          <span className="text-[11px] text-forest font-bold mt-1 block">Membantu fleksibilitas arus kas</span>
        </div>
      </div>

      {/* Supplier Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {suppliers.map((sup) => (
          <div
            key={sup.id}
            className="bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm hover:border-forest/40 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between pb-3 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                      {sup.id}
                    </span>
                    <span className="text-[10px] font-bold text-forest bg-forest-soft px-2.5 py-0.5 rounded-full">
                      {sup.rating}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{sup.name}</h3>
                  <span className="text-xs text-slate-500">PIC: {sup.contactPerson}</span>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-500 block">Lead Time</span>
                  <span className="text-sm font-black text-forest flex items-center gap-1 justify-end">
                    <Truck className="w-3.5 h-3.5" /> {sup.leadTime} Hari
                  </span>
                </div>
              </div>

              {/* Contact Info */}
              <div className="py-3 space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{sup.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{sup.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{sup.address}</span>
                </div>
              </div>

              {/* Metrics & Categories */}
              <div className="grid grid-cols-2 gap-2 p-3 bg-[#f8faf9] rounded-2xl border border-[#e1e6e3]/70 text-xs my-2">
                <div>
                  <span className="text-slate-500 block text-[10px]">Syarat Pembayaran:</span>
                  <span className="font-bold text-slate-900">{sup.paymentTerms}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Katalog Produk:</span>
                  <span className="font-bold text-slate-900">{sup.productCount} SKU Terdaftar</span>
                </div>
              </div>

              {/* Reliability Progress */}
              <div className="space-y-1 mt-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 font-medium">Skor Reliabilitas Pengiriman</span>
                  <span className="font-black text-forest">{sup.reliability}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-forest rounded-full"
                    style={{ width: `${sup.reliability}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 mt-4">
              <Button
                asChild
                size="sm"
                className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light shadow-sm"
              >
                <a href="/purchasing">
                  Buat PO ke Supplier <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* ADD SUPPLIER MODAL */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md rounded-3xl p-6 bg-white border border-[#e1e6e3]">
          <DialogHeader>
            <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-wider mb-1">
              <Plus className="w-4 h-4 text-forest" /> Penambahan Rekanan
            </div>
            <DialogTitle className="text-xl font-black text-slate-900">
              Daftarkan Supplier Baru
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Masukkan informasi profil perusahaan, kontak PIC, dan syarat pengiriman.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 py-2 text-xs">
            <div className="space-y-1.5">
              <Label className="font-bold text-slate-700">Nama Supplier / PT</Label>
              <Input
                placeholder="Contoh: PT Sumber Pangan Makmur"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Nama PIC</Label>
                <Input
                  placeholder="Nama kontak"
                  value={formData.contactPerson}
                  onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                  className="rounded-xl border-slate-200 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">No. Telepon / WhatsApp</Label>
                <Input
                  placeholder="0812-xxxx-xxxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="rounded-xl border-slate-200 text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="font-bold text-slate-700">Email Perusahaan</Label>
              <Input
                type="email"
                placeholder="sales@supplier.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="font-bold text-slate-700">Alamat Gudang / Kantor</Label>
              <Input
                placeholder="Alamat lengkap..."
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Lead Time (Hari)</Label>
                <Input
                  type="number"
                  min="1"
                  value={formData.leadTime}
                  onChange={(e) => setFormData({ ...formData, leadTime: e.target.value })}
                  className="rounded-xl border-slate-200 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="font-bold text-slate-700">Syarat Pembayaran</Label>
                <Select
                  value={formData.paymentTerms}
                  onValueChange={(v) => setFormData({ ...formData, paymentTerms: v })}
                >
                  <SelectTrigger className="rounded-xl border-slate-200 text-xs">
                    <SelectValue placeholder="Pilih TOP..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="COD">COD (Tunai saat tiba)</SelectItem>
                    <SelectItem value="NET 7">NET 7 (7 Hari)</SelectItem>
                    <SelectItem value="NET 14">NET 14 (14 Hari)</SelectItem>
                    <SelectItem value="NET 30">NET 30 (30 Hari)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
              onClick={handleSaveSupplier}
              className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light"
            >
              Simpan Supplier
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

