'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  AlertTriangle,
  Wallet,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  SlidersHorizontal,
  XCircle,
  HelpCircle,
  Clock,
  Truck,
  DollarSign,
  ShieldCheck,
  ChevronRight,
  Filter,
  Layers,
  ArrowUpRight,
  Info
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const formatRupiah = (number: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(number);
};

interface RecommendationItem {
  id: string;
  sku: string;
  productName: string;
  category: string;
  priority: 'P0' | 'P1' | 'P2' | 'P3';
  type: 'stockout' | 'cashflow' | 'supplier' | 'healthy';
  title: string;
  aiRationale: string[];
  metrics: {
    onHand: number;
    dailyDemand: number;
    daysLeft: number;
    leadTime: number;
    supplierName: string;
  } | null;
  action: {
    recommendedQty: number;
    unitPrice: number;
    totalCost: number;
    cashBefore: number;
    cashAfter: number;
    minSafetyReserve: number;
    expectedArrival: string;
  } | null;
  confidence: number;
  status: 'active' | 'approved' | 'rejected';
}

export default function RecommendationsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'P0' | 'P1' | 'P2' | 'P3'>('all');
  const [selectedRec, setSelectedRec] = useState<RecommendationItem | null>(null);
  const [isSimModalOpen, setIsSimModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [isApproveSuccessModalOpen, setIsApproveSuccessModalOpen] = useState(false);
  const [approvedPoId, setApprovedPoId] = useState('');
  
  const [simQty, setSimQty] = useState(50);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectNotes, setRejectNotes] = useState('');

  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([
    {
      id: 'REC-2026-001',
      sku: 'KA-250',
      productName: 'Kopi Arabica 250g',
      category: 'Kopi & Minuman',
      priority: 'P0',
      type: 'stockout',
      title: 'Restock Kritis: Kopi Arabica Diproyeksikan Stockout dalam 2.7 Hari',
      aiRationale: [
        'Model Prophet mendeteksi kenaikan permintaan +74% menjelang promo Gajian & Weekend.',
        'Sisa stok fisik 15 unit hanya mampu bertahan 2.7 hari ke depan.',
        'Lead time supplier CV Kopi Nusantara membutuhkan 4 hari kerja pengiriman.',
        'Pemesanan hari ini menjamin stok tiba tepat sebelum stok habis total.',
      ],
      metrics: {
        onHand: 15,
        dailyDemand: 5.5,
        daysLeft: 2.7,
        leadTime: 4,
        supplierName: 'CV Kopi Nusantara',
      },
      action: {
        recommendedQty: 50,
        unitPrice: 80000,
        totalCost: 4000000,
        cashBefore: 24500000,
        cashAfter: 20500000,
        minSafetyReserve: 20000000,
        expectedArrival: '24 Sep 2026',
      },
      confidence: 94,
      status: 'active',
    },
    {
      id: 'REC-2026-002',
      sku: 'SU-1000',
      productName: 'Susu UHT Fresh 1L',
      category: 'Bahan Baku',
      priority: 'P0',
      type: 'stockout',
      title: 'Restock Segera: Susu UHT Mendekati Reorder Point (ROP 30)',
      aiRationale: [
        'Konsumsi harian bahan minuman kopi susu melonjak menjadi 8.2 liter/hari.',
        'Stok on-hand tersisa 18 unit (di bawah safety threshold 30 unit).',
        'PT Dairy Fresh Mandiri memiliki lead time cepat (2 hari) dengan syarat COD.',
        'Kas operasional mencukupi tanpa mengganggu cadangan minimum kas.',
      ],
      metrics: {
        onHand: 18,
        dailyDemand: 8.2,
        daysLeft: 2.2,
        leadTime: 2,
        supplierName: 'PT Dairy Fresh Mandiri',
      },
      action: {
        recommendedQty: 40,
        unitPrice: 16500,
        totalCost: 660000,
        cashBefore: 24500000,
        cashAfter: 23840000,
        minSafetyReserve: 20000000,
        expectedArrival: '22 Sep 2026',
      },
      confidence: 91,
      status: 'active',
    },
    {
      id: 'REC-2026-003',
      sku: 'CASH-OPT',
      productName: 'Optimasi Pembayaran Supplier',
      category: 'Cashflow',
      priority: 'P1',
      type: 'cashflow',
      title: 'Penyelarasan Tempo Pembayaran: Manfaatkan TOP NET30 UD Berkah Pangan',
      aiRationale: [
        'Terdapat tagihan PO-002 sebesar Rp 4.500.000 yang jatuh tempo dalam 3 hari.',
        'Proyeksi arus kas menunjukkan penerimaan penjualan grosir pada 26 Sep sebesar Rp 6.200.000.',
        'Disarankan memanfaatkan batas waktu NET30 secara optimal untuk menjaga liquidity ratio.',
      ],
      metrics: null,
      action: {
        recommendedQty: 1,
        unitPrice: 4500000,
        totalCost: 4500000,
        cashBefore: 24500000,
        cashAfter: 20000000,
        minSafetyReserve: 20000000,
        expectedArrival: '26 Sep 2026',
      },
      confidence: 88,
      status: 'active',
    },
    {
      id: 'REC-2026-004',
      sku: 'MG-002',
      productName: 'Minyak Goreng Bimoli 2L',
      category: 'Bahan Pokok',
      priority: 'P2',
      type: 'supplier',
      title: 'Konsolidasi Pembelian: Gabungkan PO Beras & Minyak untuk Gratis Ongkir',
      aiRationale: [
        'Supplier UD Berkah Pangan menawarkan diskon 3% dan gratis ongkir untuk pembelian minimal Rp 2.500.000.',
        'Beras Premium 5kg juga akan mencapai ROP dalam 5 hari mendatang.',
        'Menggabungkan kedua SKU menghasilkan penghematan biaya logistik sebesar Rp 85.000.',
      ],
      metrics: {
        onHand: 18,
        dailyDemand: 4.1,
        daysLeft: 4.4,
        leadTime: 3,
        supplierName: 'UD Berkah Pangan Abadi',
      },
      action: {
        recommendedQty: 25,
        unitPrice: 32000,
        totalCost: 800000,
        cashBefore: 24500000,
        cashAfter: 23700000,
        minSafetyReserve: 20000000,
        expectedArrival: '23 Sep 2026',
      },
      confidence: 85,
      status: 'active',
    },
    {
      id: 'REC-2026-005',
      sku: 'IM-001',
      productName: 'Indomie Goreng',
      category: 'Makanan Ringan',
      priority: 'P3',
      type: 'healthy',
      title: 'Inventori Optimal: Stok Berada dalam Buffer Aman (13 Hari Terjaga)',
      aiRationale: [
        'Stok fisik 240 unit mencukupi permintaan stabil 18 unit/hari selama 13.3 hari.',
        'Tidak diperlukan tindakan pembelian dalam 7 hari ke depan.',
        'Perputaran barang (inventory turnover) berjalan pada tingkat optimal 4.2x.',
      ],
      metrics: {
        onHand: 240,
        dailyDemand: 18.0,
        daysLeft: 13.3,
        leadTime: 2,
        supplierName: 'PT Indofood Sukses Makmur',
      },
      action: null,
      confidence: 96,
      status: 'active',
    },
  ]);

  const filteredRecs = recommendations.filter((r) => {
    if (activeTab === 'all') return true;
    return r.priority === activeTab;
  });

  const handleOpenSimulate = (rec: RecommendationItem) => {
    setSelectedRec(rec);
    setSimQty(rec.action?.recommendedQty || 50);
    setIsSimModalOpen(true);
  };

  const handleOpenReject = (rec: RecommendationItem) => {
    setSelectedRec(rec);
    setRejectReason('');
    setRejectNotes('');
    setIsRejectModalOpen(true);
  };

  const handleConfirmReject = () => {
    if (!selectedRec) return;
    setRecommendations((prev) =>
      prev.map((r) => (r.id === selectedRec.id ? { ...r, status: 'rejected' } : r))
    );
    setIsRejectModalOpen(false);
  };

  const handleApproveRecommendation = (rec: RecommendationItem) => {
    const poNum = 'PO-2026-' + Math.floor(1000 + Math.random() * 9000);
    setApprovedPoId(poNum);
    setRecommendations((prev) =>
      prev.map((r) => (r.id === rec.id ? { ...r, status: 'approved' } : r))
    );
    setIsApproveSuccessModalOpen(true);
  };

  const p0Count = recommendations.filter((r) => r.priority === 'P0' && r.status === 'active').length;
  const p1Count = recommendations.filter((r) => r.priority === 'P1' && r.status === 'active').length;
  const p2Count = recommendations.filter((r) => r.priority === 'P2' && r.status === 'active').length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#e1e6e3] rounded-3xl p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-forest text-white">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" /> Explainable AI Decision Engine
            </span>
            <span className="text-xs text-slate-500 font-medium">Kopi Makmur Sentosa</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Pusat Rekomendasi Bisnis</h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Sistem menganalisis transaksi POS harian, tren perkiraan demand, lead time supplier, dan cadangan kas minimum untuk merumuskan tindakan preventif.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            {p0Count} P0 Kritis
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold">
            {p1Count} P1 Arus Kas
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
            {p2Count} P2 Efisiensi
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'Semua Rekomendasi', count: recommendations.length },
          { id: 'P0', label: 'P0 - Tindakan Kritis', count: p0Count },
          { id: 'P1', label: 'P1 - Optimasi Kas', count: p1Count },
          { id: 'P2', label: 'P2 - Supplier & Promo', count: p2Count },
          { id: 'P3', label: 'P3 - Stok Optimal', count: 1 },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-forest text-white shadow-md shadow-forest/20'
                : 'bg-white text-slate-600 border border-[#e1e6e3] hover:bg-slate-50'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] ${
                activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Recommendation Cards List */}
      <div className="space-y-4">
        {filteredRecs.map((rec) => {
          const isP0 = rec.priority === 'P0';
          const isP1 = rec.priority === 'P1';
          const isP2 = rec.priority === 'P2';
          const isP3 = rec.priority === 'P3';
          const isApproved = rec.status === 'approved';
          const isRejected = rec.status === 'rejected';

          return (
            <div
              key={rec.id}
              className={`relative bg-white border rounded-3xl p-6 transition-all duration-200 ${
                isApproved
                  ? 'border-emerald-300 bg-emerald-50/30 opacity-70'
                  : isRejected
                  ? 'border-slate-200 bg-slate-50/80 opacity-50'
                  : isP0
                  ? 'border-red-200 shadow-sm hover:border-red-400'
                  : isP1
                  ? 'border-amber-200 shadow-sm hover:border-amber-400'
                  : isP2
                  ? 'border-blue-200 shadow-sm hover:border-blue-400'
                  : 'border-[#e1e6e3] shadow-sm hover:border-emerald-300'
              }`}
            >
              {/* Card Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 ${
                      isP0
                        ? 'bg-red-50 text-red-600 border border-red-100'
                        : isP1
                        ? 'bg-amber-50 text-amber-600 border border-amber-100'
                        : isP2
                        ? 'bg-blue-50 text-blue-600 border border-blue-100'
                        : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                    }`}
                  >
                    {isP0 ? (
                      <AlertTriangle className="w-5 h-5" />
                    ) : isP1 ? (
                      <Wallet className="w-5 h-5" />
                    ) : isP2 ? (
                      <Truck className="w-5 h-5" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5" />
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-black ${
                          isP0
                            ? 'bg-red-600 text-white'
                            : isP1
                            ? 'bg-amber-500 text-white'
                            : isP2
                            ? 'bg-blue-600 text-white'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {rec.priority}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                        {rec.sku} • {rec.category}
                      </span>
                      {isApproved && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                          Disetujui ✓ (PO Dibuat)
                        </span>
                      )}
                      {isRejected && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 text-slate-700">
                          Ditolak
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">{rec.title}</h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-forest-soft text-forest border border-forest/10">
                    <Sparkles className="w-3 h-3 text-forest" /> {rec.confidence}% Confidence
                  </span>
                </div>
              </div>

              {/* Explainable AI Factors Box */}
              <div className="mt-4 p-4 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3]/80">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-forest" />
                  <span className="text-xs font-bold text-slate-900">Mengapa AI Merekomendasikan Ini? (XAI Rationale)</span>
                </div>
                <ul className="space-y-1.5">
                  {rec.aiRationale.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="text-forest font-bold shrink-0">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Operational Metrics Bar */}
              {rec.metrics && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-100">
                  <div className="p-3 bg-slate-50 rounded-2xl">
                    <span className="text-[11px] text-slate-500 font-medium block">Stok On-Hand</span>
                    <span className="text-sm font-black text-slate-900">{rec.metrics.onHand} unit</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-2xl">
                    <span className="text-[11px] text-slate-500 font-medium block">Rata-rata Penjualan</span>
                    <span className="text-sm font-black text-slate-900">{rec.metrics.dailyDemand} unit / hari</span>
                  </div>
                  <div className="p-3 bg-red-50/60 rounded-2xl border border-red-100">
                    <span className="text-[11px] text-red-600 font-medium block">Estimasi Stok Habis</span>
                    <span className="text-sm font-black text-red-700">{rec.metrics.daysLeft} hari lagi</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-2xl">
                    <span className="text-[11px] text-slate-500 font-medium block">Lead Time Supplier</span>
                    <span className="text-sm font-black text-slate-900">{rec.metrics.leadTime} hari ({rec.metrics.supplierName.split(' ')[0]})</span>
                  </div>
                </div>
              )}

              {/* Action Plan & Cashflow Safety Gate */}
              {rec.action && (
                <div className="mt-4 p-4 rounded-2xl bg-forest-soft border border-forest/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-forest">Rekomendasi Tindakan:</span>
                      <span className="px-2 py-0.5 rounded-full bg-forest text-white text-xs font-bold">
                        Beli {rec.action.recommendedQty} unit ({formatRupiah(rec.action.totalCost)})
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600">
                      Estimasi tiba <span className="font-bold text-slate-800">{rec.action.expectedArrival}</span> jika PO dikirim hari ini.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500">Saldo Kas Setelah Restock:</span>
                      <span className="font-black text-slate-900">{formatRupiah(rec.action.cashAfter)}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-emerald-300 text-emerald-800 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Aman Di Atas Cadangan ({formatRupiah(rec.action.minSafetyReserve)})
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              {rec.action && !isApproved && !isRejected && (
                <div className="flex flex-wrap items-center justify-end gap-2 mt-4 pt-4 border-t border-slate-100">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenReject(rec)}
                    className="rounded-full text-xs font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <XCircle className="w-3.5 h-3.5 mr-1" /> Tolak Rekomendasi
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOpenSimulate(rec)}
                    className="rounded-full text-xs font-semibold border-[#e1e6e3] hover:bg-slate-50"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 mr-1 text-slate-600" /> Simulasi Skenario (What-If)
                  </Button>

                  <Button
                    size="sm"
                    onClick={() => handleApproveRecommendation(rec)}
                    className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light shadow-md shadow-forest/20 active:scale-95 transition-all"
                  >
                    <span>Setujui & Buat PO Otomatis</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* WHAT-IF SIMULATION MODAL */}
      <Dialog open={isSimModalOpen} onOpenChange={setIsSimModalOpen}>
        <DialogContent className="max-w-3xl rounded-3xl p-6 bg-white border border-[#e1e6e3]">
          <DialogHeader>
            <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-wider mb-1">
              <SlidersHorizontal className="w-4 h-4 text-forest" /> What-If Decision Simulator
            </div>
            <DialogTitle className="text-xl font-black text-slate-900">
              Simulasi Skenario Pembelian: {selectedRec?.productName}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Bandingkan dampak jumlah pembelian alternatif terhadap perputaran modal kas dan risiko stockout.
            </DialogDescription>
          </DialogHeader>

          {selectedRec && selectedRec.action && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Skenario A (AI Recommendation) */}
                <div className="p-5 rounded-3xl bg-forest-soft border-2 border-forest">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-forest text-white">
                      Skenario A (Rekomendasi AI)
                    </span>
                    <span className="text-xs font-bold text-forest">Optimal Ratio</span>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between py-1 border-b border-forest/20">
                      <span className="text-slate-600">Jumlah Pembelian:</span>
                      <span className="font-bold text-slate-900">{selectedRec.action.recommendedQty} unit</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-forest/20">
                      <span className="text-slate-600">Total Biaya:</span>
                      <span className="font-bold text-slate-900">{formatRupiah(selectedRec.action.totalCost)}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-forest/20">
                      <span className="text-slate-600">Sisa Kas Operasional:</span>
                      <span className="font-bold text-forest">{formatRupiah(selectedRec.action.cashAfter)}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-forest/20">
                      <span className="text-slate-600">Risiko Stockout:</span>
                      <span className="font-bold text-emerald-700">Sangat Rendah (2%)</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-600">Dukungan Penjualan:</span>
                      <span className="font-bold text-slate-900">~12 Hari ke depan</span>
                    </div>
                  </div>
                </div>

                {/* Skenario B (Custom Simulation) */}
                <div className="p-5 rounded-3xl bg-slate-50 border-2 border-slate-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-800 text-white">
                      Skenario B (Kustom)
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Label className="text-xs text-slate-600">Qty:</Label>
                      <Input
                        type="number"
                        min="5"
                        max="200"
                        value={simQty}
                        onChange={(e) => setSimQty(Math.max(1, Number(e.target.value) || 0))}
                        className="w-20 h-7 text-xs font-bold text-center bg-white rounded-lg border-slate-300"
                      />
                    </div>
                  </div>

                  {(() => {
                    const simCost = simQty * selectedRec.action.unitPrice;
                    const simCashAfter = selectedRec.action.cashBefore - simCost;
                    const isBelowReserve = simCashAfter < selectedRec.action.minSafetyReserve;
                    const simDaysCovered = ((selectedRec.metrics?.onHand || 0) + simQty) / (selectedRec.metrics?.dailyDemand || 1);
                    const isHighStockoutRisk = simQty < 20;

                    return (
                      <div className="space-y-2.5 text-xs">
                        <div className="flex justify-between py-1 border-b border-slate-200">
                          <span className="text-slate-600">Jumlah Pembelian:</span>
                          <span className="font-bold text-slate-900">{simQty} unit</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-200">
                          <span className="text-slate-600">Total Biaya:</span>
                          <span className="font-bold text-slate-900">{formatRupiah(simCost)}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-200">
                          <span className="text-slate-600">Sisa Kas Operasional:</span>
                          <span className={`font-bold ${isBelowReserve ? 'text-red-600' : 'text-slate-900'}`}>
                            {formatRupiah(simCashAfter)}
                          </span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-200">
                          <span className="text-slate-600">Risiko Stockout:</span>
                          <span className={`font-bold ${isHighStockoutRisk ? 'text-red-600' : 'text-emerald-600'}`}>
                            {isHighStockoutRisk ? 'Tinggi (38%)' : 'Rendah (5%)'}
                          </span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-slate-600">Dukungan Penjualan:</span>
                          <span className="font-bold text-slate-900">~{simDaysCovered.toFixed(1)} Hari ke depan</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Simulation Result Alert */}
              {(() => {
                const simCost = simQty * selectedRec.action.unitPrice;
                const simCashAfter = selectedRec.action.cashBefore - simCost;
                const isBelowReserve = simCashAfter < selectedRec.action.minSafetyReserve;

                return isBelowReserve ? (
                  <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-red-900">Peringatan: Kas Menembus Batas Cadangan</h4>
                      <p className="text-[11px] text-red-700 mt-0.5">
                        Pembelian {simQty} unit akan membuat sisa kas turun menjadi {formatRupiah(simCashAfter)}, di bawah batas aman Rp 20.000.000.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-emerald-900">Skenario Aman Terverifikasi</h4>
                      <p className="text-[11px] text-emerald-700 mt-0.5">
                        Saldo kas tetap terjaga di atas batas minimum cadangan operasional toko.
                      </p>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setIsSimModalOpen(false)}
              className="rounded-full text-xs font-semibold"
            >
              Tutup
            </Button>
            <Button
              onClick={() => {
                if (selectedRec && selectedRec.action) {
                  const updatedRec = {
                    ...selectedRec,
                    action: {
                      ...selectedRec.action,
                      recommendedQty: simQty,
                      totalCost: simQty * selectedRec.action.unitPrice,
                      cashAfter: selectedRec.action.cashBefore - (simQty * selectedRec.action.unitPrice),
                    },
                  };
                  handleApproveRecommendation(updatedRec);
                  setIsSimModalOpen(false);
                }
              }}
              className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light"
            >
              Terapkan Skenario B & Buat PO
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* REJECT FEEDBACK TAXONOMY MODAL */}
      <Dialog open={isRejectModalOpen} onOpenChange={setIsRejectModalOpen}>
        <DialogContent className="max-w-md rounded-3xl p-6 bg-white border border-[#e1e6e3]">
          <DialogHeader>
            <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase tracking-wider mb-1">
              <XCircle className="w-4 h-4" /> Umpan Balik AI
            </div>
            <DialogTitle className="text-lg font-black text-slate-900">
              Tolak Rekomendasi
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Pilihan Anda akan dicatat dalam memory model agar rekomendasi berikutnya lebih akurat.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-700">Alasan Penolakan</Label>
              <Select value={rejectReason} onValueChange={setRejectReason}>
                <SelectTrigger className="rounded-xl border-slate-200 text-xs">
                  <SelectValue placeholder="Pilih alasan penolakan..." />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="budget">Keterbatasan Anggaran / Alokasi Kas</SelectItem>
                  <SelectItem value="supplier">Supplier Sedang Libur / Masalah Pengiriman</SelectItem>
                  <SelectItem value="demand">Estimasi Demand Dinilai Terlalu Tinggi</SelectItem>
                  <SelectItem value="storage">Kapasitas Gudang / Rak Penyimpanan Penuh</SelectItem>
                  <SelectItem value="discontinue">Rencana Pergantian / Penghentian SKU</SelectItem>
                  <SelectItem value="manual">Keputusan Operasional Khusus</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-700">Catatan Tambahan (Opsional)</Label>
              <Input
                placeholder="Misal: Akan pesan minggu depan setelah renovasi..."
                value={rejectNotes}
                onChange={(e) => setRejectNotes(e.target.value)}
                className="rounded-xl border-slate-200 text-xs"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setIsRejectModalOpen(false)}
              className="rounded-full text-xs font-semibold"
            >
              Batal
            </Button>
            <Button
              onClick={handleConfirmReject}
              disabled={!rejectReason}
              className="rounded-full bg-red-600 text-white text-xs font-bold hover:bg-red-700"
            >
              Konfirmasi & Tolak
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* PO APPROVAL SUCCESS MODAL */}
      <Dialog open={isApproveSuccessModalOpen} onOpenChange={setIsApproveSuccessModalOpen}>
        <DialogContent className="max-w-md rounded-3xl p-6 bg-white border border-[#e1e6e3] text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <DialogTitle className="text-xl font-black text-slate-900">
            Purchase Order Berhasil Dibuat!
          </DialogTitle>
          <p className="text-xs text-slate-500 mt-2">
            Nomor PO <span className="font-bold text-slate-900">{approvedPoId}</span> telah diteruskan ke modul Pembelian & Supplier. Status inventori incoming otomatis terisi.
          </p>

          <div className="p-4 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] my-4 text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Unit Dipesan:</span>
              <span className="font-bold text-slate-900">50 Unit Kopi Arabica 250g</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Supplier:</span>
              <span className="font-bold text-slate-900">CV Kopi Nusantara</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Estimasi Tiba:</span>
              <span className="font-bold text-forest">24 Sep 2026</span>
            </div>
          </div>

          <div className="flex justify-center gap-2">
            <Button
              variant="outline"
              onClick={() => setIsApproveSuccessModalOpen(false)}
              className="rounded-full text-xs font-semibold"
            >
              Tutup
            </Button>
            <Button
              asChild
              className="rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light"
            >
              <Link href="/purchasing">
                Lihat di Pembelian <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

