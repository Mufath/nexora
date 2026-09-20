'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import {
  Sparkles,
  TrendingUp,
  Shield,
  CheckCircle2,
  Clock,
  ArrowRight,
  PlayCircle,
  Lock,
  Bell,
  AlertTriangle,
  FileUp,
  FileSpreadsheet,
  Receipt,
  Utensils,
  Store,
  Truck,
  Check,
  Plus,
  X,
  Star,
  QrCode,
  MessageSquare,
  Cloud,
  Printer,
  Barcode,
  Send,
  Menu
} from 'lucide-react';

export default function LandingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [activeUseCase, setActiveUseCase] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const useCases = [
    {
      tabTitle: 'F&B, Coffee Shop & Bakery',
      tabDesc: 'Kalkulasi bahan baku (HPP), estimasi masa kadaluarsa batch, dan rekomendasi restock berbasis tren jam ramai harian.',
      simTitle: 'Simulasi Sinyal Eksternal: F&B & Coffee',
      nodeId: 'Nexora Intelligence Node #ID-4421',
      eventName: 'Festival Kopi & Seni Kota (Radius 1.2 Km)',
      eventDesc: 'Diproyeksikan mendatangkan 12.000+ pengunjung selama Sabtu-Minggu. Riwayat penjualan event sejenis menunjukkan lonjakan +35% konsumsi menu espresso based.',
      recom: '+25 Kg Kopi Arabica & 120 Kotak Susu Fresh',
      quote: '"Nexora otomatis menghitung PO sebelum kita kehabisan stok saat weekend rush. Omzet weekend kami naik 42% tanpa ada bahan terbuang."'
    },
    {
      tabTitle: 'Retail Toko Kelontong & Minimarket',
      tabDesc: 'Manajemen ribuan SKU barang fast-moving, peringatan deadstock, dan otomatisasi pesanan ke supplier langganan.',
      simTitle: 'Simulasi Sinyal Eksternal: Retail Kelontong',
      nodeId: 'Nexora Intelligence Node #ID-8812',
      eventName: 'Musim Masuk Sekolah & Tanggal Gajian',
      eventDesc: 'Tren pembelanjaan sembako dan perlengkapan sekolah diperkirakan naik 40% dalam 5 hari ke depan berdasarkan pola musiman lokal.',
      recom: '+80 Pak Beras 5Kg & 150 Pak Minyak Goreng',
      quote: '"Peringatan restock sebelum tanggal gajian sangat akurat. Barang tidak pernah kehabisan saat pembeli membludak di akhir bulan."'
    },
    {
      tabTitle: 'Distributor Kecil & Multi-Gudang',
      tabDesc: 'Sinkronisasi transfer stok antar cabang tanpa selisih, kontrol piutang toko mitra, dan proyeksi jatuh tempo kasir.',
      simTitle: 'Simulasi Sinyal Eksternal: Multi-Gudang Distributor',
      nodeId: 'Nexora Intelligence Node #ID-1093',
      eventName: 'Kendala Rute Logistik Tol & Cuaca Hujan',
      eventDesc: 'Keterlambatan armada supplier terdeteksi. Sistem menyarankan transfer stok buffer internal dari Cabang Sidoarjo ke Surabaya.',
      recom: 'Transfer Inter-Branch 40 Karton Sebelum Jam 14:00',
      quote: '"Multi-gudang di Nexora rapi sekali. Transfer antar cabang selalu terpantau tanpa ada nota fisik yang hilang lagi."'
    }
  ];

  const faqs = [
    {
      q: 'Apakah saya harus langsung membuang POS kasir lama saya?',
      a: 'Sama sekali tidak! Anda dapat menggunakan modul Universal Excel/CSV Migrator Nexora. Cukup export laporan transaksi atau katalog dari Moka, Pawoon, Majoo, atau Qasir Anda, lalu drag & drop ke Nexora. Anda bisa menikmati rekomendasi decision intelligence tanpa merombak operasional kasir di hari pertama.'
    },
    {
      q: 'Bagaimana Nexora tahu kapan waktu yang tepat untuk restock barang?',
      a: 'Nexora menganalisis kecepatan penjualan per SKU (velocity sales), lead time supplier (berapa hari barang sampai), dan safety stock minimum. Algoritma kami memprediksi titik Reorder Point (ROP) ideal sehingga barang baru tiba tepat beberapa jam sebelum stok lama habis total.'
    },
    {
      q: 'Apakah rekomendasi pembelian akan menguras kas operasional toko saya?',
      a: 'Inilah keunggulan sistem Cash-Aware Nexora. Anda menetapkan parameter batas aman kas (misalnya Rp 20 Juta untuk biaya sewa & gaji). Nexora tidak akan pernah merekomendasikan PO pembelian yang melewati batas buffer tersebut, bahkan saat permintaan produk sedang tinggi.'
    },
    {
      q: 'Apakah Nexora membutuhkan perangkat kasir keras (hardware) khusus?',
      a: 'Tidak perlu. Nexora adalah sistem berbasis web-first yang responsif. Anda dapat menjalankannya di tablet Android, iPad, laptop kasir lama, hingga smartphone staf toko melalui browser Chrome atau Safari. Sistem juga kompatibel dengan semua thermal printer Bluetooth dan barcode scanner USB umum.'
    }
  ];

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setNewsletterSubscribed(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-900 font-sans selection:bg-forest selection:text-white antialiased overflow-x-hidden">
      {/* 1. TOP HEADER / NAVBAR */}
      <header className="fixed top-0 left-0 right-0 w-full z-50 bg-white/85 backdrop-blur-xl border-b border-[#e1e6e3] shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-forest flex items-center justify-center shadow-md shadow-forest/20 transition-transform duration-200 group-hover:scale-105">
              <div className="w-5 h-5 rounded-lg border-2 border-white flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold text-slate-900 tracking-tight">Nexora</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider -mt-1">Business OS</span>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-forest transition-colors">Fitur &amp; Modul</a>
            <a href="#decision-hub" className="hover:text-forest transition-colors">Decision Hub</a>
            <a href="#use-cases" className="hover:text-forest transition-colors">Skenario UMKM</a>
            <a href="#integrations" className="hover:text-forest transition-colors">Integrasi POS</a>
            <a href="#testimonials" className="hover:text-forest transition-colors">Testimoni</a>
            <a href="#pricing" className="hover:text-forest transition-colors">Harga</a>
            <a href="#faq" className="hover:text-forest transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/login"
              className="hidden sm:inline-flex text-sm font-bold text-slate-700 hover:text-forest px-3.5 py-2 transition-colors rounded-full hover:bg-slate-100"
            >
              Masuk
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center bg-forest hover:bg-forest-light text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full shadow-md shadow-forest/20 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              Coba Gratis 14 Hari
            </Link>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden w-9 h-9 rounded-xl border border-[#e1e6e3] flex items-center justify-center text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-b border-[#e1e6e3] px-6 py-4 space-y-3">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-slate-700 py-1">Fitur &amp; Modul</a>
            <a href="#decision-hub" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-slate-700 py-1">Decision Hub</a>
            <a href="#use-cases" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-slate-700 py-1">Skenario UMKM</a>
            <a href="#integrations" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-slate-700 py-1">Integrasi POS</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-slate-700 py-1">Testimoni</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-slate-700 py-1">Harga</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-slate-700 py-1">FAQ</a>
            <div className="pt-2 border-t border-[#e1e6e3] flex items-center gap-3">
              <Link href="/login" className="flex-1 text-center py-2 text-xs font-bold border border-[#e1e6e3] rounded-full">Masuk</Link>
              <Link href="/dashboard" className="flex-1 text-center py-2 text-xs font-bold bg-forest text-white rounded-full">Buka Dashboard</Link>
            </div>
          </div>
        )}
      </header>

      <main className="w-full pt-20">
        {/* 1. HERO SECTION WITH 3D CONTAINER SCROLL ANIMATION */}
        <section className="relative w-full overflow-hidden pt-6 pb-12 lg:pt-10 lg:pb-16">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-emerald-100/50 rounded-full blur-3xl -z-10 pointer-events-none"></div>

          <div className="w-full flex flex-col items-center">
            <ContainerScroll
              titleComponent={
                <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                  <div className="inline-flex items-center gap-2.5 bg-white border border-[#e1e6e3] px-4 py-1.5 rounded-full shadow-xs mb-6">
                    <div className="flex -space-x-1.5 items-center">
                      <div className="w-6 h-6 rounded-full bg-emerald-700 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">HG</div>
                      <div className="w-6 h-6 rounded-full bg-amber-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">RD</div>
                      <div className="w-6 h-6 rounded-full bg-slate-700 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">DP</div>
                    </div>
                    <div className="flex items-center text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </div>
                    <span className="text-xs font-bold text-slate-800">
                      Dinilai 4.9/5 oleh 1.200+ Pemilik Toko &amp; UMKM di Indonesia
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black max-w-4xl text-slate-900 tracking-tight mb-5 leading-[1.15]">
                    Jalankan Bisnis UMKM Lebih Cerdas dengan <span className="text-forest">Decision Intelligence</span>
                  </h1>

                  <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mb-8 leading-relaxed">
                    Operating system bisnis modern yang menghubungkan POS, inventori, cashflow buffer, forecasting AI (ARIMA + Prophet), dan sinyal pasar eksternal dalam satu siklus keputusan otomatis.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center justify-center bg-forest hover:bg-forest-light text-white text-sm font-bold px-7 py-3 rounded-full shadow-md shadow-forest/25 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer"
                    >
                      Mulai Uji Coba Gratis 14 Hari
                    </Link>
                    <a
                      href="#decision-hub"
                      className="inline-flex items-center gap-2 bg-white text-slate-800 border border-[#e1e6e3] font-bold text-sm px-6 py-3 rounded-full shadow-xs hover:bg-slate-50 transition-all duration-150 cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4 text-forest" />
                      <span>Lihat Live Demo Interaktif</span>
                    </a>
                  </div>
                </div>
              }
            >
              {/* Inside Card Scroll: Mockup Window with Dashboard Preview */}
              <div id="decision-hub" className="w-full h-full rounded-2xl bg-white p-2 sm:p-4 border border-[#e1e6e3] shadow-inner flex flex-col overflow-hidden">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#f1f5f3] shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-0.5 bg-slate-100 rounded-full text-slate-500 text-xs font-mono">
                    <Lock className="w-3 h-3 text-slate-400" />
                    <span>app.nexora.id/dashboard/decision-hub</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Bell className="w-4 h-4" />
                    <div className="w-6 h-6 rounded-full bg-forest text-white font-bold flex items-center justify-center text-[10px]">
                      NX
                    </div>
                  </div>
                </div>

                <div className="relative flex-1 w-full h-full min-h-[350px] bg-slate-50 overflow-hidden rounded-xl">
                  <Image
                    src="/nexora-dashboard.png"
                    alt="Nexora Dashboard Mockup"
                    fill
                    priority
                    className="object-contain md:object-cover object-top"
                    sizes="(max-width: 1200px) 100vw, 1200px"
                  />
                </div>
              </div>
            </ContainerScroll>
          </div>

          {/* Migration bar */}
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex flex-col items-center">
            <p className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider mb-4 text-center">
              Dapat bermigrasi instan dari format POS &amp; Pembukuan Favorit Anda:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 opacity-75">
              <div className="flex items-center gap-1.5 text-slate-800 font-bold text-xs sm:text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-forest"></span> Moka POS
              </div>
              <div className="flex items-center gap-1.5 text-slate-800 font-bold text-xs sm:text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span> Pawoon
              </div>
              <div className="flex items-center gap-1.5 text-slate-800 font-bold text-xs sm:text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-600"></span> Majoo
              </div>
              <div className="flex items-center gap-1.5 text-slate-800 font-bold text-xs sm:text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span> Qasir
              </div>
              <div className="flex items-center gap-1.5 text-slate-800 font-bold text-xs sm:text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span> Paper.id
              </div>
              <div className="flex items-center gap-1.5 text-slate-800 font-bold text-xs sm:text-sm">
                <FileSpreadsheet className="w-4 h-4 text-emerald-700" /> Excel / CSV Universal
              </div>
            </div>
          </div>
        </section>

        {/* 2. VALUE PROPOSITION */}
        <section id="features" className="w-full py-20 bg-white border-y border-[#e1e6e3]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
                Decision Intelligence System
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight max-w-2xl mb-3">
                Semua yang Dibutuhkan untuk Mengubah Data Jadi Keputusan
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl">
                Bukan sekadar mencatat tumpukan transaksi mati, tetapi memandu langkah operasional toko Anda hari ini, besok, dan bulan depan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#f8faf9] rounded-[24px] p-6 border border-[#e1e6e3] hover:border-forest/40 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between shadow-2xs">
                <div className="w-full h-44 bg-white rounded-2xl p-3.5 mb-5 flex flex-col justify-between border border-[#e1e6e3] shadow-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#f1f5f3]">
                    <span className="text-xs text-slate-800 font-bold flex items-center gap-1.5">
                      <Receipt className="w-4 h-4 text-forest" /> Kasir Cepat v2.4
                    </span>
                    <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
                      Online Real-time
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs bg-[#f8faf9] p-2 rounded-lg">
                      <span className="text-slate-800 font-medium">1x Kopi Arabica 250g</span>
                      <span className="text-slate-900 font-bold">Rp 95.000</span>
                    </div>
                    <div className="flex items-center justify-between text-xs bg-[#f8faf9] p-2 rounded-lg">
                      <span className="text-slate-800 font-medium">2x Indomie Goreng</span>
                      <span className="text-slate-900 font-bold">Rp 7.000</span>
                    </div>
                  </div>
                  <div className="bg-[#f0f7f4] p-2 rounded-lg text-[11px] text-forest font-bold flex items-center justify-between">
                    <span>Sisa Stok: 15 Unit</span>
                    <span>Reorder Point Terpicu</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-1.5">Decision-First POS &amp; Kasir Cepat</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Setiap kali kasir mengetuk pembayaran, stok langsung terpotong, margin laba bersih dihitung real-time, dan cadangan kas terbarui instan.
                  </p>
                </div>
              </div>

              <div className="bg-[#f8faf9] rounded-[24px] p-6 border border-[#e1e6e3] hover:border-forest/40 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between shadow-2xs">
                <div className="w-full h-44 bg-white rounded-2xl p-3.5 mb-5 flex flex-col justify-between border border-[#e1e6e3] shadow-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#f1f5f3]">
                    <span className="text-xs text-slate-800 font-bold flex items-center gap-1.5">
                      <FileUp className="w-4 h-4 text-emerald-700" /> Auto-Column Mapper
                    </span>
                    <span className="text-[10px] font-bold bg-sky-50 text-sky-800 px-2 py-0.5 rounded-full border border-sky-200">
                      AI Match 99%
                    </span>
                  </div>
                  <div className="bg-[#f8faf9] p-2.5 rounded-xl flex flex-col gap-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Kolom File Lama:</span>
                      <span className="font-mono text-slate-800 bg-white px-1.5 py-0.5 rounded border border-[#e1e6e3] text-[10px]">`nama_barang`</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Target Skema Nexora:</span>
                      <span className="font-mono text-forest font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 text-[10px]">Product_SKU</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-emerald-800 font-bold">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> 1.480 Produk Sukses
                    </span>
                    <span>0 Error</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-1.5">Universal Excel &amp; CSV Importer</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Pindah dari POS lama dalam 3 menit. Nexora membaca format laporan Moka, Pawoon, atau Excel manual tanpa memaksa Anda mengetik ulang katalog.
                  </p>
                </div>
              </div>

              <div className="bg-[#f8faf9] rounded-[24px] p-6 border border-[#e1e6e3] hover:border-forest/40 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between shadow-2xs">
                <div className="w-full h-44 bg-white rounded-2xl p-3.5 mb-5 flex flex-col justify-between border border-[#e1e6e3] shadow-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#f1f5f3]">
                    <span className="text-xs text-slate-800 font-bold flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-forest" /> Safety Buffer Protection
                    </span>
                    <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
                      Kas Terlindungi
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Target Saldo Kas Aman:</span>
                      <span className="font-bold text-slate-900">Rp 20.000.000</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden flex">
                      <div className="bg-emerald-600 h-full w-[65%]" title="Kas Operasional"></div>
                      <div className="bg-forest h-full w-[20%]" title="Anggaran PO Terjadwal"></div>
                      <div className="bg-amber-400 h-full w-[15%]" title="Buffer Darurat"></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                      <span>Kas Bebas: Rp 14.5 Jt</span>
                      <span>Buffer PO: Rp 4.5 Jt</span>
                    </div>
                  </div>
                  <div className="bg-[#f0f7f4] p-1.5 rounded-lg text-[11px] text-forest font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>PO disetujui tanpa mengorbankan bayar gaji &amp; sewa</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-1.5">Cash-Aware Restocking Engine</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Mencegah fenomena klasik UMKM: barang menumpuk di gudang namun kas macet saat jatuh tempo tagihan sewa toko dan gaji karyawan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. MULTI USE-CASES */}
        <section id="use-cases" className="w-full py-20 bg-[#f8faf9]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-forest">
                    Fleksibel &amp; Disesuaikan
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1 mb-2">
                    Dibangun untuk Berbagai Skenario Bisnis UMKM
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Satu engine data yang mampu beradaptasi dengan dinamika perputaran stok retail harian, resep F&amp;B berumur pendek, hingga rantai distributor.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 mt-2">
                  {useCases.map((uc, idx) => (
                    <div
                      key={idx}
                      onClick={() => setActiveUseCase(idx)}
                      className={`cursor-pointer p-4 rounded-2xl transition-all duration-200 border ${
                        activeUseCase === idx
                          ? 'bg-white border-forest/40 shadow-sm'
                          : 'bg-transparent border-transparent hover:bg-white/60 text-slate-700'
                      }`}
                    >
                      <h4 className="text-sm font-extrabold text-slate-900 mb-1 flex items-center justify-between">
                        <span>{uc.tabTitle}</span>
                        {idx === 0 && <Utensils className="w-4 h-4 text-forest" />}
                        {idx === 1 && <Store className="w-4 h-4 text-slate-500" />}
                        {idx === 2 && <Truck className="w-4 h-4 text-slate-500" />}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed">{uc.tabDesc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative w-full rounded-[28px] bg-white p-6 sm:p-8 border border-[#e1e6e3] shadow-md">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#f1f5f3]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#f0f7f4] text-forest border border-[#b8dbc9] flex items-center justify-center">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-900">{useCases[activeUseCase].simTitle}</h4>
                        <span className="text-[11px] text-slate-400 font-mono">{useCases[activeUseCase].nodeId}</span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Active Sync
                    </span>
                  </div>

                  <div className="bg-[#f8faf9] rounded-2xl p-4 sm:p-5 flex flex-col gap-4 border border-[#e1e6e3]">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <span className="text-[10px] font-extrabold uppercase text-amber-800 tracking-wider">
                          Event Deteksi Wilayah Terdekat
                        </span>
                        <h5 className="text-sm font-extrabold text-slate-900 mt-0.5">
                          {useCases[activeUseCase].eventName}
                        </h5>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {useCases[activeUseCase].eventDesc}
                        </p>
                      </div>
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-[#e1e6e3] flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
                      <div>
                        <span className="text-[11px] text-slate-500 font-medium">Estimasi Kebutuhan Tambahan:</span>
                        <p className="text-xs font-bold text-slate-900">
                          {useCases[activeUseCase].recom}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="text-[11px] text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                          Batas Kas Aman: Terpenuhi
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-[#e1e6e3]">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-forest" />
                        <span>Prediksi: H-3 Event</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-forest" />
                        <span>Supplier Lead: 24-48 Jam</span>
                      </div>
                      <div className="flex items-center gap-1 font-bold text-forest">
                        <span>Stockout Risk: 0%</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-3.5 bg-[#f0f7f4] border border-[#b8dbc9] rounded-xl flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-700 italic leading-relaxed">
                      {useCases[activeUseCase].quote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. INTEGRATION GRID */}
        <section id="integrations" className="w-full py-20 bg-white border-y border-[#e1e6e3]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
              Ekosistem Tanpa Hambatan
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Terhubung dengan Alat Kerja yang Sudah Anda Gunakan
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto mb-12">
              Integrasikan perbankan Indonesia, pembayaran instan QRIS, cloud backup, printer thermal kasir, hingga notifikasi WhatsApp.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3.5 max-w-4xl mx-auto mb-8">
              <div className="bg-[#f8faf9] hover:bg-white border border-[#e1e6e3] hover:border-forest/40 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all shadow-2xs group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#e1e6e3] flex items-center justify-center font-black text-forest text-xs group-hover:scale-105 transition-transform">
                  BCA
                </div>
                <span className="text-xs font-bold text-slate-800">Bank BCA</span>
              </div>

              <div className="bg-[#f8faf9] hover:bg-white border border-[#e1e6e3] hover:border-forest/40 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all shadow-2xs group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#e1e6e3] flex items-center justify-center font-black text-amber-700 text-xs group-hover:scale-105 transition-transform">
                  MDR
                </div>
                <span className="text-xs font-bold text-slate-800">Mandiri</span>
              </div>

              <div className="bg-[#f8faf9] hover:bg-white border border-[#e1e6e3] hover:border-forest/40 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all shadow-2xs group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#e1e6e3] flex items-center justify-center text-rose-600 group-hover:scale-105 transition-transform">
                  <QrCode className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800">QRIS</span>
              </div>

              <div className="bg-[#f8faf9] hover:bg-white border border-[#e1e6e3] hover:border-forest/40 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all shadow-2xs group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#e1e6e3] flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800">WhatsApp</span>
              </div>

              <div className="bg-[#f8faf9] hover:bg-white border border-[#e1e6e3] hover:border-forest/40 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all shadow-2xs group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#e1e6e3] flex items-center justify-center text-emerald-700 group-hover:scale-105 transition-transform">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800">MS Excel</span>
              </div>

              <div className="bg-[#f8faf9] hover:bg-white border border-[#e1e6e3] hover:border-forest/40 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all shadow-2xs group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#e1e6e3] flex items-center justify-center text-sky-600 group-hover:scale-105 transition-transform">
                  <Cloud className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800">Cloud Sync</span>
              </div>

              <div className="bg-[#f8faf9] hover:bg-white border border-[#e1e6e3] hover:border-forest/40 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all shadow-2xs group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#e1e6e3] flex items-center justify-center text-slate-700 group-hover:scale-105 transition-transform">
                  <Printer className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800">Printer 58/80</span>
              </div>

              <div className="bg-[#f8faf9] hover:bg-white border border-[#e1e6e3] hover:border-forest/40 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all shadow-2xs group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#e1e6e3] flex items-center justify-center text-slate-700 group-hover:scale-105 transition-transform">
                  <Barcode className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800">Scanner HW</span>
              </div>
            </div>

            <div>
              <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:underline">
                <span>Lihat integrasi lengkap &amp; kompatibilitas hardware</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. TESTIMONIALS */}
        <section id="testimonials" className="w-full py-20 bg-[#f8faf9]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
                Kisah Sukses UMKM
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                Dipercaya Pemilik Bisnis &amp; Tim Operasional di Seluruh Indonesia
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                Mereka beralih dari tebak-tebakan stok menjadi pemilik bisnis yang mengambil keputusan berbasis data terukur.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-[24px] p-6 sm:p-8 border border-[#e1e6e3] shadow-xs flex flex-col md:flex-row gap-6 items-start sm:items-center">
                <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl bg-forest text-white flex flex-col items-center justify-center shrink-0 shadow-md">
                  <span className="text-2xl font-black">KMS</span>
                  <span className="text-[10px] font-bold text-emerald-300">3 Cabang</span>
                </div>
                <div className="flex flex-col justify-between h-full space-y-4">
                  <div>
                    <div className="flex text-amber-500 mb-2">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">
                      &quot;Sebelum Nexora, kami selalu overstock susu segar dan sering kehabisan biji kopi pas jam makan siang. Fitur Cash-Aware Restocking-nya seperti punya financial planner pribadi yang memastikan kami tak belanja melebihi batas aman kas.&quot;
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900">Hendra Gunawan</h4>
                    <span className="text-xs text-slate-500">Founder &amp; Roaster, Kopi Makmur Sentosa</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[24px] p-6 border border-[#e1e6e3] shadow-xs flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex text-amber-500 mb-2">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    &quot;Migrasi CSV dari POS lama cuma 5 menit. Staf kasir kami yang berusia 50 tahun pun langsung paham tampilan POS kasirnya dalam 10 menit pertama training.&quot;
                  </p>
                </div>
                <div className="flex items-center gap-2.5 pt-2 border-t border-[#f1f5f3]">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">RD</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">Ibu Ratna Dewi</h5>
                    <span className="text-[11px] text-slate-500">Pemilik Toko Berkah Retail</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[24px] p-6 border border-[#e1e6e3] shadow-xs flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex text-amber-500 mb-2">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    &quot;Pemberitahuan sinyal cuaca hujan lebat otomatis menyarankan kami mengurangi persiapan pastry pagi itu. Waste roti kami berkurang drastis dari 18% ke hanya 2.5%!&quot;
                  </p>
                </div>
                <div className="flex items-center gap-2.5 pt-2 border-t border-[#f1f5f3]">
                  <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 font-bold text-xs flex items-center justify-center">DP</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">Dimas Prasetyo</h5>
                    <span className="text-[11px] text-slate-500">Head Baker, Artisan Pastry Lab</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[24px] p-6 border border-[#e1e6e3] shadow-xs flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex text-amber-500 mb-2">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    &quot;Multi-gudang di Nexora rapi sekali. Transfer antar cabang di Surabaya dan Sidoarjo selalu terpantau tanpa ada nota fisik yang hilang lagi.&quot;
                  </p>
                </div>
                <div className="flex items-center gap-2.5 pt-2 border-t border-[#f1f5f3]">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center">FM</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">Farhan Maulana</h5>
                    <span className="text-[11px] text-slate-500">Ops Lead, Mitra Distribusi Jatim</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[24px] p-6 border border-[#e1e6e3] shadow-xs flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex text-amber-500 mb-2">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    &quot;Harga langganannya paling masuk akal dibanding sistem ERP berat lainnya. Value yang didapat dari forecast 14 hari saja sudah melunasi biaya tahunan kami dalam 2 minggu.&quot;
                  </p>
                </div>
                <div className="flex items-center gap-2.5 pt-2 border-t border-[#f1f5f3]">
                  <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-800 font-bold text-xs flex items-center justify-center">CC</div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">Cindy Claudia</h5>
                    <span className="text-[11px] text-slate-500">Owner, Claudia Mode Boutique</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. PRICING */}
        <section id="pricing" className="w-full py-20 bg-white border-y border-[#e1e6e3]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
                Investasi Transparan
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                Harga Sederhana &amp; Terjangkau untuk Pertumbuhan UMKM
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mb-8">
                Mulai dari gratis, bertumbuh dengan percaya diri, tanpa biaya tersembunyi per transaksi.
              </p>

              <div className="inline-flex items-center bg-[#f8faf9] border border-[#e1e6e3] p-1 rounded-full shadow-inner">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    billingCycle === 'monthly'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Bulanan
                </button>
                <button
                  onClick={() => setBillingCycle('annual')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                    billingCycle === 'annual'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <span>Tahunan</span>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    -20% Hemat
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              <div className="bg-[#f8faf9] rounded-[24px] p-6 border border-[#e1e6e3] flex flex-col justify-between shadow-2xs hover:shadow-sm transition">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-slate-400">Uji Coba</span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">Free Sandbox</h3>
                  <p className="text-xs text-slate-500 mt-0.5 mb-5">Coba pakai data toko Anda sendiri</p>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900">Rp 0</span>
                    <span className="text-xs text-slate-500">/14 hari</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-600 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Import data Excel/CSV sendiri
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Kasir POS hingga 100 transaksi
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Demo simulasi rekomendasi restock
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Akses 1 pengguna admin
                    </li>
                  </ul>
                </div>
                <Link
                  href="/dashboard"
                  className="w-full py-2.5 rounded-xl bg-white border border-[#e1e6e3] text-slate-900 font-bold text-xs text-center shadow-xs hover:bg-slate-50 transition"
                >
                  Coba Gratis Sekarang
                </Link>
              </div>

              <div className="bg-[#f8faf9] rounded-[24px] p-6 border border-[#e1e6e3] flex flex-col justify-between shadow-2xs hover:shadow-sm transition">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-slate-400">Usaha Mikro</span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">Starter</h3>
                  <p className="text-xs text-slate-500 mt-0.5 mb-5">Kasir cepat &amp; inventori rapi</p>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900">
                      {billingCycle === 'monthly' ? 'Rp 99.000' : 'Rp 79.000'}
                    </span>
                    <span className="text-xs text-slate-500">/bulan</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-600 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> POS Kasir tanpa batas
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Multi-kategori katalog produk
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Laporan laba rugi harian
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> 1 Outlet &amp; 2 akun kasir
                    </li>
                  </ul>
                </div>
                <Link
                  href="/dashboard"
                  className="w-full py-2.5 rounded-xl bg-white border border-[#e1e6e3] text-slate-900 font-bold text-xs text-center shadow-xs hover:bg-slate-50 transition"
                >
                  Pilih Starter
                </Link>
              </div>

              <div className="relative bg-white rounded-[24px] p-6 border-2 border-forest flex flex-col justify-between shadow-lg shadow-forest/10 hover:-translate-y-1 transition">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-forest text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-0.5 rounded-full shadow-xs">
                  Paling Populer
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-forest">Bisnis Berkembang</span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">Growth</h3>
                  <p className="text-xs text-slate-500 mt-0.5 mb-5">Forecasting AI &amp; integrasi migrasi</p>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-2xl sm:text-3xl font-black text-forest">
                      {billingCycle === 'monthly' ? 'Rp 249.000' : 'Rp 199.000'}
                    </span>
                    <span className="text-xs text-slate-500">/bulan</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-700 font-medium mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0" /> Demand forecasting 14 hari
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0" /> Universal Excel/CSV migrator
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0" /> Peringatan stockout WhatsApp
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0" /> Hingga 3 Cabang &amp; 10 staf
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0" /> Support Prioritas 24/7
                    </li>
                  </ul>
                </div>
                <Link
                  href="/dashboard"
                  className="w-full py-2.5 rounded-xl bg-forest hover:bg-forest-light text-white font-bold text-xs text-center shadow-md shadow-forest/20 transition"
                >
                  Pilih Paket Growth
                </Link>
              </div>

              <div className="bg-[#f8faf9] rounded-[24px] p-6 border border-[#e1e6e3] flex flex-col justify-between shadow-2xs hover:shadow-sm transition">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-slate-400">Multi-Outlet &amp; Skala Besar</span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">Intelligence</h3>
                  <p className="text-xs text-slate-500 mt-0.5 mb-5">Cash-aware &amp; external signals</p>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900">
                      {billingCycle === 'monthly' ? 'Rp 399.000' : 'Rp 319.000'}
                    </span>
                    <span className="text-xs text-slate-500">/bulan</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-600 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Semua fitur paket Growth
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Cash-Aware Buffer Protection
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Kalender Bisnis &amp; Sinyal Pasar
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Multi-outlet tanpa batas
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Dedicated Account Manager
                    </li>
                  </ul>
                </div>
                <Link
                  href="/dashboard"
                  className="w-full py-2.5 rounded-xl bg-white border border-[#e1e6e3] text-slate-900 font-bold text-xs text-center shadow-xs hover:bg-slate-50 transition"
                >
                  Pilih Intelligence
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section id="faq" className="w-full py-20 bg-[#f8faf9]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
                    Pusat Jawaban
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                    Pertanyaan yang Sering Diajukan
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Punya keraguan seputar implementasi sistem di toko Anda? Temukan jawaban praktis di samping atau hubungi tim konsultan kami.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-[24px] border border-[#e1e6e3] shadow-xs flex flex-col gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-forest text-white flex items-center justify-center text-xs font-bold">
                      NX
                    </div>
                    <span className="text-xs font-extrabold text-slate-900">Konsultan UMKM Siap Membantu</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Butuh bantuan migrasi data dari format POS lama Anda? Tim kami membantu gratis via WhatsApp.
                  </p>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat WhatsApp Konsultan</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-3">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl border border-[#e1e6e3] p-4 sm:p-5 shadow-2xs transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                      >
                        <span className="text-sm font-extrabold text-slate-900">
                          {faq.q}
                        </span>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center bg-slate-100 text-slate-600 shrink-0 transition-transform ${isOpen ? 'rotate-45 bg-forest text-white' : ''}`}>
                          <Plus className="w-4 h-4" />
                        </div>
                      </button>
                      {isOpen && (
                        <div className="pt-3 text-xs text-slate-600 leading-relaxed border-t border-[#f1f5f3] mt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 8. PRE-FOOTER */}
        <section className="w-full py-20 relative overflow-hidden bg-gradient-to-b from-[#f8faf9] via-emerald-50/40 to-white border-t border-[#e1e6e3]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
              Mulai Hari Ini
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight max-w-2xl mb-4">
              Mulai Jalankan Bisnis UMKM dengan Data, Bukan Sekadar Feeling
            </h2>
            <p className="text-xs sm:text-base text-slate-600 max-w-xl mb-8">
              Bergabunglah dengan ribuan pemilik usaha yang membebaskan diri dari kerugian stok mati dan kas operasional yang macet.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-6">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center bg-forest hover:bg-forest-light text-white font-bold text-sm px-8 py-3 rounded-full shadow-md shadow-forest/20 hover:-translate-y-0.5 transition-all"
              >
                Daftar Sekarang - Gratis 14 Hari
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 bg-white text-slate-800 border border-[#e1e6e3] font-bold text-sm px-6 py-3 rounded-full shadow-xs hover:bg-slate-50 transition"
              >
                <span>Buka Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-slate-500 text-xs font-medium">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" /> Tanpa kartu kredit
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" /> Bantuan migrasi data gratis
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" /> Batal kapan saja
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* 9. FOOTER */}
      <footer className="w-full bg-white border-t border-[#e1e6e3]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-14">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-forest flex items-center justify-center shadow-xs">
                  <div className="w-4 h-4 rounded-lg border-2 border-white flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                  </div>
                </div>
                <span className="text-xl font-extrabold text-slate-900 tracking-tight">Nexora</span>
              </div>
              <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
                Operating system bisnis all-in-one untuk UMKM modern. Otomasi POS, sinkronisasi stok lintas cabang, peramalan permintaan AI, dan analitik keputusan cerdas dalam satu dashboard intuitif.
              </p>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-2.5">
              <span className="text-xs font-extrabold uppercase text-slate-900 tracking-wider mb-1">Solusi</span>
              <Link href="/pos" className="text-xs text-slate-600 hover:text-forest transition-colors">POS Kasir</Link>
              <Link href="/inventory" className="text-xs text-slate-600 hover:text-forest transition-colors">Stok &amp; Gudang</Link>
              <Link href="/forecasting" className="text-xs text-slate-600 hover:text-forest transition-colors">AI Demand Forecast</Link>
              <Link href="/recommendations" className="text-xs text-slate-600 hover:text-forest transition-colors">Decision Hub (ROP)</Link>
              <Link href="/calendar" className="text-xs text-slate-600 hover:text-forest transition-colors">Kalender Bisnis</Link>
              <Link href="/cashflow" className="text-xs text-slate-600 hover:text-forest transition-colors">Cashflow Buffer</Link>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-2.5">
              <span className="text-xs font-extrabold uppercase text-slate-900 tracking-wider mb-1">Perusahaan</span>
              <a href="#testimonials" className="text-xs text-slate-600 hover:text-forest transition-colors">Kisah Sukses</a>
              <a href="#faq" className="text-xs text-slate-600 hover:text-forest transition-colors">Pusat Bantuan / FAQ</a>
              <Link href="/reports" className="text-xs text-slate-600 hover:text-forest transition-colors">Laporan Bisnis</Link>
              <Link href="/import" className="text-xs text-slate-600 hover:text-forest transition-colors">Universal Importer</Link>
              <Link href="/settings" className="text-xs text-slate-600 hover:text-forest transition-colors">Pengaturan Toko</Link>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <span className="text-xs font-extrabold uppercase text-slate-900 tracking-wider">Wawasan &amp; Update UMKM</span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dapatkan playbook operasional UMKM mingguan dan tips scaling bisnis praktis langsung ke inbox Anda.
              </p>
              <form onSubmit={handleNewsletter} className="flex items-center gap-2 mt-1">
                <input
                  type="email"
                  required
                  placeholder="Masukkan email kerja Anda..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 h-10 px-3.5 rounded-xl border border-[#e1e6e3] text-xs text-slate-900 bg-[#f8faf9] focus:bg-white focus:outline-none focus:ring-1 focus:ring-forest"
                />
                <button
                  type="submit"
                  className="h-10 px-4 bg-forest hover:bg-forest-light text-white rounded-xl text-xs font-bold transition flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              {newsletterSubscribed && (
                <span className="text-[11px] text-emerald-700 font-bold">Terima kasih! Anda telah berlangganan.</span>
              )}
              <span className="text-[10px] text-slate-400">Bebas spam. Anda dapat berhenti berlangganan kapan saja.</span>
            </div>
          </div>

          <div className="pt-8 border-t border-[#f1f5f3] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 PT Nexora Teknologi Indonesia. Seluruh hak cipta dilindungi undang-undang.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-slate-900 transition">Kebijakan Privasi</a>
              <a href="#" className="hover:text-slate-900 transition">Syarat Layanan</a>
              <a href="#" className="hover:text-slate-900 transition">Keamanan Data (UU PDP)</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}