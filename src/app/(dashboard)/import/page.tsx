'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  UploadCloud, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle2, 
  AlertCircle, 
  FileSpreadsheet, 
  Download, 
  Sparkles, 
  Check, 
  Database,
  RefreshCw,
  Layers,
  FileCheck2,
  HelpCircle
} from 'lucide-react';
import Link from 'next/link';

export default function ImportPage() {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState<{ name: string; size: number; rows: number } | null>({
    name: 'katalog_produk_kopi_makmur_2026.xlsx',
    size: 248000,
    rows: 145,
  });
  const [sourceFormat, setSourceFormat] = useState('excel_custom');
  const [isProcessing, setIsProcessing] = useState(false);

  const columnMappings = [
    { fileCol: 'Kode_Barang_SKU', sysField: 'sku', label: 'SKU / Barcode Produk', matched: true },
    { fileCol: 'Nama_Produk_Lengkap', sysField: 'product_name', label: 'Nama Produk', matched: true },
    { fileCol: 'Kategori_Menu', sysField: 'category', label: 'Kategori Produk', matched: true },
    { fileCol: 'Harga_Pokok_HPP', sysField: 'cost_price', label: 'Harga Beli / HPP (IDR)', matched: true },
    { fileCol: 'Harga_Jual_Retail', sysField: 'sell_price', label: 'Harga Jual (IDR)', matched: true },
    { fileCol: 'Stok_Fisik_Saat_Ini', sysField: 'current_stock', label: 'Stok On-Hand Saat Ini', matched: true },
    { fileCol: 'Batas_Min_ROP', sysField: 'min_stock', label: 'Reorder Point (ROP Minimum)', matched: true },
    { fileCol: 'Nama_Pemasok', sysField: 'supplier', label: 'Pemasok Utama (Supplier)', matched: true },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      setFile({
        name: f.name,
        size: f.size,
        rows: 145,
      });
    }
  };

  const nextStep = () => {
    if (step === 3) {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setStep(4);
      }, 1000);
    } else {
      setStep(prev => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const downloadTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "SKU,Nama_Produk,Kategori,Harga_Beli,Harga_Jual,Stok_Awal,Min_Stock,Supplier\n"
      + "KMS-ESP-01,Biji Kopi Arabika House Blend 1kg,Bahan Baku,125000,165000,24,10,CV Kopi Nusantara\n"
      + "KMS-MILK-02,Susu UHT Fresh Full Cream 1L,Bahan Baku,16500,21000,32,15,PT Dairy Fresh Mandiri\n"
      + "KMS-CUP-16,Cup Sablon 16oz,Kemasan,650,850,1450,500,PT Packaging Indo";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "template_import_nexora_kopi_makmur.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#e1e6e3]/60">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-light bg-forest-soft px-3 py-0.5 rounded-full">
              Data Migration Hub
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest bg-white border border-[#e1e6e3] px-2 py-0.5 rounded-full">
              <Database className="w-3 h-3 text-forest" /> Seamless Ingestion
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-forest tracking-tight">
            Import & Migrasi Data Produk
          </h1>
          <p className="text-xs lg:text-sm text-gray-500 mt-1">
            Migrasikan katalog produk, riwayat stok, dan data HPP dari software lama (Moka POS, Majoo, Pawoon, Excel) ke Nexora.
          </p>
        </div>

        <Button 
          onClick={downloadTemplate}
          variant="outline"
          className="rounded-full border-[#e1e6e3] text-forest hover:bg-forest-soft/40 active:scale-95 transition-all text-xs font-bold gap-2 px-4 py-2"
        >
          <Download className="w-3.5 h-3.5 text-forest" /> Unduh Format Template
        </Button>
      </div>

      {/* Modern Step Indicator */}
      <div className="bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
        <div className="grid grid-cols-4 gap-2 sm:gap-4 relative">
          {[
            { num: 1, title: 'Unggah File', desc: 'CSV, Excel, POS Lama' },
            { num: 2, title: 'Pemetaan Kolom', desc: 'AI Smart Auto-Mapping' },
            { num: 3, title: 'Validasi Data', desc: 'Deteksi Error & HPP' },
            { num: 4, title: 'Migrasi Selesai', desc: 'Sinkronisasi Engine' },
          ].map((s) => {
            const isDone = step > s.num;
            const isCurrent = step === s.num;
            return (
              <div key={s.num} className="flex flex-col items-center text-center relative z-10">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-sm ${
                    isDone 
                      ? 'bg-emerald-600 text-white shadow-emerald-600/20' 
                      : isCurrent 
                        ? 'bg-forest text-white ring-4 ring-forest-soft shadow-forest/20' 
                        : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {isDone ? <Check className="w-5 h-5 stroke-[2.5]" /> : s.num}
                </div>
                <div className="mt-2.5">
                  <div className={`text-xs font-bold ${isCurrent ? 'text-forest' : isDone ? 'text-gray-800' : 'text-gray-400'}`}>
                    {s.title}
                  </div>
                  <div className="text-[10px] text-gray-400 hidden sm:block mt-0.5">
                    {s.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content Container */}
      <Card className="bg-white border border-[#e1e6e3] rounded-3xl shadow-sm overflow-hidden">
        <CardContent className="p-6 sm:p-8">
          {/* STEP 1: UPLOAD FILE */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-forest">Pilih Sumber & Unggah Berkas</h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Nexora mendukung pemetaan otomatis dari berbagai platform POS dan format spreadsheet populer.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'excel_custom', title: 'Excel / CSV Standar', desc: 'Kustom template toko' },
                  { id: 'moka_pos', title: 'Moka POS Export', desc: 'Format item library Moka' },
                  { id: 'majoo_pawoon', title: 'Majoo / Pawoon POS', desc: 'Format inventori POS' },
                ].map((fmt) => (
                  <div 
                    key={fmt.id}
                    onClick={() => setSourceFormat(fmt.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      sourceFormat === fmt.id 
                        ? 'border-forest bg-forest-soft/30 ring-2 ring-forest/10' 
                        : 'border-[#e1e6e3] hover:border-gray-300 bg-[#f8faf9]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-forest">{fmt.title}</span>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${sourceFormat === fmt.id ? 'border-forest bg-forest text-white' : 'border-gray-300'}`}>
                        {sourceFormat === fmt.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-1">{fmt.desc}</p>
                  </div>
                ))}
              </div>

              {/* Upload Zone */}
              <div className="border-2 border-dashed border-[#e1e6e3] rounded-3xl p-8 sm:p-12 text-center hover:bg-forest-soft/10 transition-colors bg-[#f8faf9]/50">
                <div className="w-16 h-16 rounded-full bg-forest-soft flex items-center justify-center mx-auto mb-4 text-forest shadow-sm">
                  <UploadCloud className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-forest">Tarik & Lepaskan Berkas ke Sini</h3>
                <p className="text-xs text-gray-500 mt-1">Mendukung format .xlsx, .xls, .csv hingga 15 MB</p>

                <Input 
                  type="file" 
                  accept=".csv,.xlsx,.xls" 
                  className="hidden" 
                  id="file-upload" 
                  onChange={handleFileUpload}
                />
                <Button asChild variant="outline" className="mt-5 rounded-full border-[#e1e6e3] text-forest hover:bg-forest-soft font-bold text-xs px-6">
                  <label htmlFor="file-upload" className="cursor-pointer">Pilih File dari Komputer</label>
                </Button>
              </div>

              {file && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4.5 bg-forest-soft/40 border border-forest/15 rounded-2xl">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-forest text-white flex items-center justify-center shadow-sm">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-forest">{file.name}</p>
                      <p className="text-[11px] text-gray-500">
                        {(file.size / 1024).toFixed(1)} KB • Terdeteksi <strong>{file.rows} baris produk</strong>
                      </p>
                    </div>
                  </div>
                  <Button 
                    onClick={nextStep}
                    className="rounded-full bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20 text-xs font-bold px-6 py-2"
                  >
                    Lanjut ke Pemetaan Kolom <ArrowRight className="ml-2 w-3.5 h-3.5" />
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: COLUMN MAPPING */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-extrabold text-forest">Pemetaan Kolom AI</h2>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-forest-light bg-forest-soft px-2.5 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3" /> Auto-Mapped 8/8 Kolom
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Pastikan kolom pada file Excel Anda terhubung dengan atribut master data Nexora.
                  </p>
                </div>
                <Button variant="outline" onClick={prevStep} className="rounded-full border-[#e1e6e3] text-gray-700 text-xs font-bold gap-1.5 self-start sm:self-auto">
                  <ArrowLeft className="w-3.5 h-3.5" /> Kembali
                </Button>
              </div>

              <div className="space-y-3">
                {columnMappings.map((map, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-[#f8faf9] rounded-2xl border border-[#e1e6e3] hover:border-forest/30 transition-all">
                    <div className="sm:w-1/3">
                      <div className="text-xs font-mono font-bold text-gray-800 bg-white px-2.5 py-1 rounded-lg border border-[#e1e6e3] inline-block">
                        {map.fileCol}
                      </div>
                      <div className="text-[10px] text-gray-400 mt-0.5">Kolom Berkas Asli</div>
                    </div>

                    <div className="hidden sm:flex items-center text-gray-400">
                      <ArrowRight className="w-4 h-4" />
                    </div>

                    <div className="sm:w-1/2">
                      <Select defaultValue={map.sysField}>
                        <SelectTrigger className="bg-white border-[#e1e6e3] text-xs font-semibold rounded-xl text-forest focus:ring-forest">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="sku">SKU / Barcode Produk</SelectItem>
                          <SelectItem value="product_name">Nama Produk</SelectItem>
                          <SelectItem value="category">Kategori</SelectItem>
                          <SelectItem value="cost_price">Harga Beli / HPP (IDR)</SelectItem>
                          <SelectItem value="sell_price">Harga Jual (IDR)</SelectItem>
                          <SelectItem value="current_stock">Stok On-Hand</SelectItem>
                          <SelectItem value="min_stock">Reorder Point (ROP)</SelectItem>
                          <SelectItem value="supplier">Pemasok (Supplier)</SelectItem>
                          <SelectItem value="ignore">-- Abaikan Kolom Ini --</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#e1e6e3] flex justify-end">
                <Button 
                  onClick={nextStep}
                  className="rounded-full bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20 text-xs font-bold px-6 py-2"
                >
                  Lanjut ke Validasi Data <ArrowRight className="ml-2 w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: VALIDATION & ANOMALY CHECK */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-forest">Hasil Validasi & Pemeriksaan Anomali</h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Mesin validasi memeriksa integritas format angka HPP, duplikasi SKU, dan kelengkapan field wajib.
                  </p>
                </div>
                <Button variant="outline" onClick={prevStep} className="rounded-full border-[#e1e6e3] text-gray-700 text-xs font-bold gap-1.5 self-start sm:self-auto">
                  <ArrowLeft className="w-3.5 h-3.5" /> Kembali
                </Button>
              </div>

              {/* Stats Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 bg-gray-50 rounded-2xl border border-[#e1e6e3]">
                  <div className="text-2xl font-black text-forest">145</div>
                  <div className="text-xs font-semibold text-gray-500 mt-0.5">Total Baris File</div>
                </div>
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                  <div className="text-2xl font-black text-emerald-700">142</div>
                  <div className="text-xs font-semibold text-emerald-800 mt-0.5">Siap Diimpor (Valid)</div>
                </div>
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200">
                  <div className="text-2xl font-black text-amber-700">2</div>
                  <div className="text-xs font-semibold text-amber-800 mt-0.5">Perlu Koreksi ROP</div>
                </div>
                <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200">
                  <div className="text-2xl font-black text-rose-700">1</div>
                  <div className="text-xs font-semibold text-rose-800 mt-0.5">Duplikat SKU</div>
                </div>
              </div>

              {/* Diagnostic Box */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4.5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  Catatan Anomali & Rekomendasi Auto-Fix:
                </div>
                <div className="space-y-2 text-xs text-amber-900/90">
                  <div className="flex items-start justify-between bg-white p-2.5 rounded-xl border border-amber-200">
                    <div>
                      <strong className="text-forest">Baris 48 (Kopi Luwak 200g):</strong> Batas Minimum ROP kosong. Sistem mengisi default 5 pcs.
                    </div>
                    <Badge className="bg-emerald-100 text-emerald-800 text-[10px]">Auto-Resolved</Badge>
                  </div>
                  <div className="flex items-start justify-between bg-white p-2.5 rounded-xl border border-amber-200">
                    <div>
                      <strong className="text-forest">Baris 112 (Syrup Hazelnut):</strong> SKU `SYR-HZL` terdeteksi bentrok dengan database. Akan diperbarui sebagai revisi data.
                    </div>
                    <Badge className="bg-blue-100 text-blue-800 text-[10px]">Will Overwrite</Badge>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#e1e6e3] flex flex-col sm:flex-row justify-end gap-3">
                <Button 
                  onClick={nextStep}
                  disabled={isProcessing}
                  className="rounded-full bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20 text-xs font-bold px-8 py-2.5"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 animate-spin" /> Mengimpor 145 Data...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Eksekusi Impor Data Sekarang <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS & RECALIBRATION */}
          {step === 4 && (
            <div className="py-8 text-center space-y-6 max-w-xl mx-auto">
              <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border-4 border-emerald-100 shadow-sm animate-in zoom-in-75 duration-300">
                <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Migrasi Data Sukses 100%
                </span>
                <h2 className="text-2xl font-extrabold text-forest mt-3">Katalog & Stok Berhasil Diimpor!</h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-2">
                  Sebanyak <strong>145 SKU produk</strong> telah terintegrasi ke dalam sistem POS, modul Inventori, dan model Machine Learning Forecasting Kopi Makmur Sentosa.
                </p>
              </div>

              {/* Engine Impact Card */}
              <div className="bg-[#f8faf9] border border-[#e1e6e3] rounded-2xl p-4 text-left space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-forest">
                  <Sparkles className="w-3.5 h-3.5 text-forest-light" /> Status Engine Nexora:
                </div>
                <ul className="text-xs text-gray-600 space-y-1.5 list-disc list-inside">
                  <li>Parameter Reorder Point (ROP) otomatis terkalibrasi ke lead-time 3 hari.</li>
                  <li>Nilai total aset inventori disinkronkan sebesar <strong>Rp 48.250.000</strong>.</li>
                  <li>Katalog siap digunakan langsung pada mesin Kasir POS.</li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setStep(1);
                  }}
                  className="rounded-full border-[#e1e6e3] text-forest text-xs font-bold px-5"
                >
                  Impor Berkas Lain
                </Button>
                <Button asChild className="rounded-full bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20 text-xs font-bold px-6">
                  <Link href="/products">Lihat Katalog Produk</Link>
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
