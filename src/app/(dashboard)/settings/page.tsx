'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { 
  Building2, 
  Users, 
  Sliders, 
  Bell, 
  ShieldCheck, 
  Save, 
  Plus, 
  Check, 
  Sparkles, 
  Coins, 
  Clock, 
  Cpu,
  Mail,
  UserCheck,
  CheckCircle2
} from 'lucide-react';

interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Kasir' | 'Staf Gudang';
  status: 'Aktif' | 'Nonaktif';
  lastActive: string;
}

const initialStaff: StaffUser[] = [
  { id: 'USR-01', name: 'Budi Hartono', email: 'budi.hartono@makmursentosa.id', role: 'Admin', status: 'Aktif', lastActive: 'Hari ini, 08:30 WIB' },
  { id: 'USR-02', name: 'Siti Aminah', email: 'siti.aminah@makmursentosa.id', role: 'Kasir', status: 'Aktif', lastActive: 'Hari ini, 08:15 WIB (Shift Aktif)' },
  { id: 'USR-03', name: 'Joko Widodo', email: 'joko.w@makmursentosa.id', role: 'Staf Gudang', status: 'Aktif', lastActive: 'Kemarin, 17:45 WIB' },
  { id: 'USR-04', name: 'Rian Pratama', email: 'rian.p@makmursentosa.id', role: 'Manager', status: 'Aktif', lastActive: '19 Sep 2026' },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('bisnis');
  const [staffList, setStaffList] = useState<StaffUser[]>(initialStaff);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form State
  const [businessName, setBusinessName] = useState('Kopi Makmur Sentosa');
  const [category, setCategory] = useState('fnb');
  const [address, setAddress] = useState('Jl. Pemuda No. 45, Kebayoran Baru, Jakarta Selatan');
  const [minCashReserve, setMinCashReserve] = useState('20000000');
  const [leadTime, setLeadTime] = useState('3');
  const [taxRate, setTaxRate] = useState('10');
  
  // New User Form State
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<'Admin' | 'Manager' | 'Kasir' | 'Staf Gudang'>('Kasir');

  const handleSaveSettings = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleAddUser = () => {
    if (!newUserName || !newUserEmail) return;
    const newUser: StaffUser = {
      id: `USR-0${staffList.length + 1}`,
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      status: 'Aktif',
      lastActive: 'Baru ditambahkan',
    };
    setStaffList([...staffList, newUser]);
    setNewUserName('');
    setNewUserEmail('');
    setIsAddUserOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-300 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#e1e6e3]/60">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-light bg-forest-soft px-3 py-0.5 rounded-full">
              Konfigurasi Sistem
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest bg-white border border-[#e1e6e3] px-2 py-0.5 rounded-full">
              <ShieldCheck className="w-3 h-3 text-emerald-600" /> Multi-Outlet & RBAC Ready
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-forest tracking-tight">
            Pengaturan & Kebijakan Bisnis
          </h1>
          <p className="text-xs lg:text-sm text-gray-500 mt-1">
            Atur parameter operasional, batas cadangan kas aman, akun staf kasir/gudang, dan preferensi engine AI Nexora.
          </p>
        </div>

        {saveSuccess && (
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-full animate-in zoom-in-95">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Pengaturan Berhasil Disimpan!
          </div>
        )}
      </div>

      {/* Tabs Menu */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-white border border-[#e1e6e3] p-1 rounded-full shadow-sm max-w-xl grid grid-cols-4 mb-6">
          <TabsTrigger 
            value="bisnis" 
            className="rounded-full text-xs font-bold data-[state=active]:bg-forest data-[state=active]:text-white transition-all py-2 flex items-center gap-1.5"
          >
            <Building2 className="w-3.5 h-3.5" /> Bisnis & Kas
          </TabsTrigger>
          <TabsTrigger 
            value="pengguna" 
            className="rounded-full text-xs font-bold data-[state=active]:bg-forest data-[state=active]:text-white transition-all py-2 flex items-center gap-1.5"
          >
            <Users className="w-3.5 h-3.5" /> Staf & Peran
          </TabsTrigger>
          <TabsTrigger 
            value="engine" 
            className="rounded-full text-xs font-bold data-[state=active]:bg-forest data-[state=active]:text-white transition-all py-2 flex items-center gap-1.5"
          >
            <Cpu className="w-3.5 h-3.5" /> Parameter AI
          </TabsTrigger>
          <TabsTrigger 
            value="notifikasi" 
            className="rounded-full text-xs font-bold data-[state=active]:bg-forest data-[state=active]:text-white transition-all py-2 flex items-center gap-1.5"
          >
            <Bell className="w-3.5 h-3.5" /> Notifikasi
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: BISNIS & KAS */}
        <TabsContent value="bisnis" className="space-y-6 mt-0">
          <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="border-b border-[#e1e6e3] pb-4 mb-6">
              <h2 className="text-lg font-bold text-forest">Profil Entitas Bisnis & Operasional</h2>
              <p className="text-xs text-gray-500 mt-0.5">Informasi umum gerai Kopi Makmur Sentosa untuk struk kasir dan faktur</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-forest">Nama Bisnis / Brand</Label>
                <Input 
                  value={businessName} 
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="rounded-xl border-[#e1e6e3] text-xs font-semibold focus-visible:ring-forest" 
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold text-forest">Kategori Usaha</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="rounded-xl border-[#e1e6e3] text-xs font-semibold text-forest">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="fnb">Food & Beverage (Coffee Shop / Resto)</SelectItem>
                    <SelectItem value="retail">Retail / Minimarket</SelectItem>
                    <SelectItem value="grosir">Grosir Sembako & Bahan Baku</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label className="text-xs font-bold text-forest">Alamat Lengkap Outlet</Label>
                <Input 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)}
                  className="rounded-xl border-[#e1e6e3] text-xs font-semibold focus-visible:ring-forest" 
                />
              </div>
            </div>

            {/* Financial Parameters */}
            <div className="mt-8 pt-6 border-t border-[#e1e6e3]">
              <div className="flex items-center gap-2 mb-4">
                <Coins className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-forest uppercase tracking-wider">Parameter Keuangan & Kebijakan Restock</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-forest">Cadangan Kas Minimum (PRD)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-xs font-bold text-gray-400">Rp</span>
                    <Input 
                      type="number" 
                      value={minCashReserve} 
                      onChange={(e) => setMinCashReserve(e.target.value)}
                      className="rounded-xl pl-9 border-[#e1e6e3] text-xs font-bold text-forest" 
                    />
                  </div>
                  <p className="text-[10px] text-gray-400">Batas likuiditas aman sebelum rekomendasi restock disetujui.</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold text-forest">Default Lead Time Supplier (Hari)</Label>
                  <div className="relative">
                    <Input 
                      type="number" 
                      value={leadTime} 
                      onChange={(e) => setLeadTime(e.target.value)}
                      className="rounded-xl border-[#e1e6e3] text-xs font-bold text-forest" 
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-gray-400">Hari</span>
                  </div>
                  <p className="text-[10px] text-gray-400">Waktu pengiriman standar untuk perhitungan ROP.</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold text-forest">Tarif Pajak Resto / PB1 (%)</Label>
                  <div className="relative">
                    <Input 
                      type="number" 
                      value={taxRate} 
                      onChange={(e) => setTaxRate(e.target.value)}
                      className="rounded-xl border-[#e1e6e3] text-xs font-bold text-forest" 
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-gray-400">%</span>
                  </div>
                  <p className="text-[10px] text-gray-400">Dikenakan pada struk pembayaran kasir POS.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-8 mt-6 border-t border-[#e1e6e3]">
              <Button 
                onClick={handleSaveSettings}
                className="rounded-full bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20 text-xs font-bold px-8 py-2.5 gap-2 active:scale-95 transition-all"
              >
                <Save className="w-4 h-4" /> Simpan Perubahan Profil
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* TAB 2: PENGGUNA & RBAC */}
        <TabsContent value="pengguna" className="space-y-6 mt-0">
          <Card className="bg-white border border-[#e1e6e3] rounded-3xl overflow-hidden shadow-sm">
            <div className="p-6 border-b border-[#e1e6e3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-forest">Manajemen Akun Staf & Hak Akses (RBAC)</h2>
                <p className="text-xs text-gray-500 mt-0.5">Kelola kredensial login kasir, admin toko, dan operator inventori gudang</p>
              </div>

              <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
                <DialogTrigger asChild>
                  <Button className="rounded-full bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20 text-xs font-bold px-4 py-2 gap-2">
                    <Plus className="w-3.5 h-3.5" /> Tambah Staf Baru
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md rounded-3xl bg-white border border-[#e1e6e3]">
                  <DialogHeader>
                    <DialogTitle className="text-forest text-lg font-bold">Tambah Akun Staf Baru</DialogTitle>
                    <CardDescription className="text-xs">Berikan akses login terpersonalisasi untuk staf outlet Kopi Makmur Sentosa.</CardDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold text-forest">Nama Lengkap Staf</Label>
                      <Input 
                        placeholder="cth: Siti Aminah" 
                        value={newUserName}
                        onChange={(e) => setNewUserName(e.target.value)}
                        className="rounded-xl text-xs" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold text-forest">Alamat Email Login</Label>
                      <Input 
                        type="email" 
                        placeholder="siti@makmursentosa.id" 
                        value={newUserEmail}
                        onChange={(e) => setNewUserEmail(e.target.value)}
                        className="rounded-xl text-xs" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold text-forest">Peran & Otoritas (Role)</Label>
                      <Select value={newUserRole} onValueChange={(val: any) => setNewUserRole(val)}>
                        <SelectTrigger className="rounded-xl text-xs font-semibold text-forest">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="Admin">Admin (Akses Penuh Semua Modul)</SelectItem>
                          <SelectItem value="Manager">Manager (Laporan, Purchasing & Approval)</SelectItem>
                          <SelectItem value="Kasir">Kasir (Khusus POS Kasir & Riwayat Shift)</SelectItem>
                          <SelectItem value="Staf Gudang">Staf Gudang (Inventori, Stok Opname, GRN)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter className="gap-2">
                    <Button variant="outline" onClick={() => setIsAddUserOpen(false)} className="rounded-full text-xs font-bold">
                      Batal
                    </Button>
                    <Button onClick={handleAddUser} className="rounded-full bg-forest text-white hover:bg-forest-light text-xs font-bold">
                      Simpan & Kirim Undangan
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-[#f8faf9]">
                  <TableRow className="border-b border-[#e1e6e3]">
                    <TableHead className="font-bold text-forest text-xs">Staf Pengguna</TableHead>
                    <TableHead className="font-bold text-forest text-xs">Email Login</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-center">Peran (Role)</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-center">Status</TableHead>
                    <TableHead className="font-bold text-forest text-xs">Aktivitas Terakhir</TableHead>
                    <TableHead className="font-bold text-forest text-xs text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {staffList.map((staff) => (
                    <TableRow key={staff.id} className="hover:bg-forest-soft/20 transition-colors border-b border-[#e1e6e3]/60">
                      <TableCell>
                        <div className="font-bold text-forest text-xs">{staff.name}</div>
                        <div className="text-[10px] text-gray-400 font-mono">{staff.id}</div>
                      </TableCell>
                      <TableCell className="text-xs text-gray-600 font-mono">{staff.email}</TableCell>
                      <TableCell className="text-center">
                        <Badge className={`text-[11px] font-bold px-2.5 py-0.5 ${
                          staff.role === 'Admin' ? 'bg-forest text-white' :
                          staff.role === 'Manager' ? 'bg-emerald-100 text-emerald-800' :
                          staff.role === 'Kasir' ? 'bg-blue-100 text-blue-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {staff.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" /> {staff.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-xs text-gray-500">{staff.lastActive}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="h-7 text-xs font-bold text-forest hover:bg-forest-soft">
                          Edit
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* TAB 3: PARAMETER AI & FORECASTING */}
        <TabsContent value="engine" className="space-y-6 mt-0">
          <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#e1e6e3] pb-4 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-forest-soft flex items-center justify-center text-forest">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-forest">Arsitektur Machine Learning & Decision Intelligence</h2>
                <p className="text-xs text-gray-500">Konfigurasi algoritma time-series, rentang confidence interval, dan bobot sinyal eksternal</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-forest">Algoritma Demand Forecasting</span>
                  <Badge className="bg-forest text-white text-[10px]">Prophet + ARIMA Ensemble</Badge>
                </div>
                <p className="text-xs text-gray-500">
                  Menggabungkan dekomposisi tren musiman Facebook Prophet dengan autoregresi moving average untuk presisi prediksi 94.2%.
                </p>
                <div className="pt-2">
                  <Label className="text-[11px] font-bold text-gray-700">Interval Kepercayaan (Confidence Interval)</Label>
                  <Select defaultValue="95">
                    <SelectTrigger className="bg-white text-xs mt-1 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="90">90% (Margin Error ±10%)</SelectItem>
                      <SelectItem value="95">95% Standar Industri (Margin Error ±5%)</SelectItem>
                      <SelectItem value="99">99% Konservatif (Margin Error ±1%)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-forest">Safety Stock Multiplier (Z-Score)</span>
                  <Badge className="bg-emerald-100 text-emerald-800 text-[10px]">Z = 1.65 (Service Level 95%)</Badge>
                </div>
                <p className="text-xs text-gray-500">
                  Menentukan cadangan pengaman stok saat fluktuasi cuaca hujan atau lonjakan weekend festival.
                </p>
                <div className="pt-2">
                  <Label className="text-[11px] font-bold text-gray-700">Tingkat Layanan (Service Level Target)</Label>
                  <Select defaultValue="95">
                    <SelectTrigger className="bg-white text-xs mt-1 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="90">90% (Risiko Stockout 10%)</SelectItem>
                      <SelectItem value="95">95% (Rekomendasi Terbaik F&B)</SelectItem>
                      <SelectItem value="98">98% (High Stocking Level)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-6 mt-6 border-t border-[#e1e6e3]">
              <Button 
                onClick={handleSaveSettings}
                className="rounded-full bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20 text-xs font-bold px-8 py-2.5 gap-2"
              >
                <Save className="w-4 h-4" /> Simpan Parameter AI
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* TAB 4: NOTIFIKASI & ALERTS */}
        <TabsContent value="notifikasi" className="space-y-6 mt-0">
          <Card className="bg-white border border-[#e1e6e3] rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="border-b border-[#e1e6e3] pb-4 mb-6">
              <h2 className="text-lg font-bold text-forest">Preferensi Notifikasi & Peringatan Otomatis</h2>
              <p className="text-xs text-gray-500 mt-0.5">Atur kapan dan bagaimana manajer toko menerima notifikasi anomali</p>
            </div>

            <div className="space-y-4">
              {[
                { title: 'Peringatan Restock Darurat P0 (Stok Kritis)', desc: 'Kirim notifikasi instan saat stok bahan baku utama (Biji Kopi/Susu) menembus batas ROP.', defaultChecked: true },
                { title: 'Peringatan Buffer Cadangan Kas Terancam (< Rp 20 Jt)', desc: 'Beri notifikasi saat simulasi PO pembelian berpotensi membuat saldo kas jatuh di bawah batas minimum.', defaultChecked: true },
                { title: 'Rekapitulasi Tutup Shift Kasir Harian', desc: 'Kirim email ringkasan penjualan, selisih kas laci (variance), dan produk terlaris setiap tutup buku.', defaultChecked: true },
                { title: 'Notifikasi Deteksi Slow-Moving & Kedaluwarsa', desc: 'Pemberitahuan mingguan mengenai SKU tanpa pergerakan selama lebih dari 30 hari.', defaultChecked: false },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4.5 rounded-2xl border border-[#e1e6e3] bg-[#f8faf9] hover:border-forest/30 transition-all">
                  <div className="pr-4">
                    <div className="text-xs font-bold text-forest">{item.title}</div>
                    <div className="text-[11px] text-gray-500 mt-0.5">{item.desc}</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                    <input type="checkbox" className="sr-only peer" defaultChecked={item.defaultChecked} />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-forest"></div>
                  </label>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-6 mt-6 border-t border-[#e1e6e3]">
              <Button 
                onClick={handleSaveSettings}
                className="rounded-full bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20 text-xs font-bold px-8 py-2.5 gap-2"
              >
                <Save className="w-4 h-4" /> Simpan Preferensi Notifikasi
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
