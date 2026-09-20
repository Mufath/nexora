'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  CreditCard,
  Banknote,
  QrCode,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Printer,
  Sparkles,
  Layers,
  ShieldCheck,
  TrendingUp,
  RefreshCw
} from 'lucide-react';
import { usePOSStore } from '@/stores/pos-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

const formatRupiah = (number: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(number);
};

export default function POSPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>(['Semua']);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<any>(null);

  const cart = usePOSStore((state) => state.items);
  const discount = usePOSStore((state) => state.discount);
  const paymentMethod = usePOSStore((state) => state.paymentMethod);
  const paymentAmount = usePOSStore((state) => state.paymentAmount);

  const addItem = usePOSStore((state) => state.addItem);
  const removeItem = usePOSStore((state) => state.removeItem);
  const updateQuantity = usePOSStore((state) => state.updateQuantity);
  const setDiscount = usePOSStore((state) => state.setDiscount);
  const setPaymentMethod = usePOSStore((state) => state.setPaymentMethod);
  const setPaymentAmount = usePOSStore((state) => state.setPaymentAmount);
  const getSubtotal = usePOSStore((state) => state.getSubtotal);
  const getTotal = usePOSStore((state) => state.getTotal);
  const getChange = usePOSStore((state) => state.getChange);
  const clearCart = usePOSStore((state) => state.clearCart);

  useEffect(() => {
    // Default PRD products for Kopi Makmur Sentosa
    const dummy = [
      { id: '1', name: 'Kopi Arabica 250g (Specialty Roast)', sku: 'KA-250', price: 95000, stock: 15, category: 'Kopi & Minuman' },
      { id: '2', name: 'Kopi Robusta 250g (Fine Gold)', sku: 'KR-250', price: 75000, stock: 42, category: 'Kopi & Minuman' },
      { id: '3', name: 'Susu UHT Fresh 1L', sku: 'SU-1000', price: 21000, stock: 18, category: 'Bahan Baku' },
      { id: '4', name: 'Gula Aren Cair Organik 500ml', sku: 'GA-500', price: 30000, stock: 14, category: 'Bahan Baku' },
      { id: '5', name: 'Minyak Goreng Bimoli 2L', sku: 'MG-002', price: 38000, stock: 22, category: 'Sembako' },
      { id: '6', name: 'Beras Premium 5kg', sku: 'BP-005', price: 75000, stock: 35, category: 'Sembako' },
      { id: '7', name: 'Indomie Goreng Special', sku: 'IM-001', price: 3500, stock: 240, category: 'Makanan Ringan' },
      { id: '8', name: 'Paper Cup 12oz + Lid (Isi 50)', sku: 'CP-012', price: 45000, stock: 25, category: 'Kemasan' },
      { id: '9', name: 'Teh Celup Premium 25s', sku: 'TC-025', price: 12000, stock: 30, category: 'Kopi & Minuman' },
      { id: '10', name: 'Sirup Karamel 750ml', sku: 'SK-001', price: 65000, stock: 9, category: 'Bahan Baku' },
    ];
    setProducts(dummy);
    setCategories(['Semua', 'Kopi & Minuman', 'Bahan Baku', 'Sembako', 'Makanan Ringan', 'Kemasan']);
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'Semua' || p.category === activeCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStockBadge = (stock: number) => {
    if (stock === 0) {
      return (
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700">
          Habis
        </span>
      );
    }
    if (stock <= 15) {
      return (
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-600 border border-red-200">
          Sisa {stock}
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
        Stok {stock}
      </span>
    );
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    if (paymentMethod === 'Cash' && paymentAmount < getTotal()) {
      alert('Jumlah uang tunai kurang dari total belanja.');
      return;
    }

    const transactionData = {
      id: 'TRX-KM-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      items: [...cart],
      subtotal: getSubtotal(),
      discount,
      total: getTotal(),
      paymentMethod,
      paymentAmount: paymentMethod === 'Cash' ? paymentAmount : getTotal(),
      change: paymentMethod === 'Cash' ? getChange() : 0,
    };

    setLastTransaction(transactionData);
    setIsSuccessModalOpen(true);
  };

  const resetPOS = () => {
    clearCart();
    setIsSuccessModalOpen(false);
    setLastTransaction(null);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-forest text-white">
              <ShoppingCart className="w-3.5 h-3.5 text-emerald-300" /> POS Kasir Terintegrasi
            </span>
            <span className="text-xs text-slate-500 font-medium">Shift Pagi • Kasir: Siti Aminah</span>
          </div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Katalog Penjualan & Kasir</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[11px] text-slate-500 block">Total Transaksi Shift Ini</span>
            <span className="text-sm font-black text-forest">48 Transaksi • {formatRupiah(3850000)}</span>
          </div>
        </div>
      </div>

      {/* Main Split Layout: Left Products (62%), Right Cart (38%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side - Product Catalog (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Search & Category Tabs */}
          <div className="bg-white border border-[#e1e6e3] rounded-3xl p-4 shadow-sm space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Cari produk cepat berdasarkan nama atau barcode SKU (KA-250, SU-1000)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10 text-xs rounded-full bg-[#f8faf9] border-[#e1e6e3]"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all ${
                    activeCategory === cat
                      ? 'bg-forest text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filteredProducts.map((p) => {
              const isOutOfStock = p.stock === 0;

              return (
                <div
                  key={p.id}
                  onClick={() => !isOutOfStock && addItem(p)}
                  className={`relative bg-white border border-[#e1e6e3] rounded-3xl p-4 flex flex-col justify-between transition-all duration-150 ${
                    isOutOfStock
                      ? 'opacity-40 grayscale cursor-not-allowed'
                      : 'cursor-pointer hover:border-forest hover:shadow-md active:scale-98'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        {p.sku}
                      </span>
                      {getStockBadge(p.stock)}
                    </div>
                    <h3 className="font-bold text-xs text-slate-900 line-clamp-2 leading-snug">
                      {p.name}
                    </h3>
                  </div>

                  <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-black text-forest">{formatRupiah(p.price)}</span>
                    <button
                      type="button"
                      disabled={isOutOfStock}
                      className="w-7 h-7 rounded-full bg-forest text-white flex items-center justify-center hover:bg-forest-light active:scale-95 transition-all shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side - Cart & Checkout Drawer (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-[#e1e6e3] rounded-3xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-forest" />
              <h2 className="font-black text-sm text-slate-900">Keranjang Belanja</h2>
              <span className="px-2 py-0.5 rounded-full bg-forest-soft text-forest text-[11px] font-bold">
                {cart.length} Item
              </span>
            </div>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-[11px] font-bold text-red-500 hover:text-red-700 flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" /> Kosongkan
              </button>
            )}
          </div>

          {/* Cart Item List */}
          <div className="max-h-[260px] overflow-y-auto space-y-2 pr-1">
            {cart.length === 0 ? (
              <div className="py-12 text-center text-slate-400">
                <ShoppingCart className="w-10 h-10 mx-auto mb-2 opacity-30" />
                <p className="text-xs font-semibold">Keranjang masih kosong</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Klik produk di katalog untuk menambahkan.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.productId}
                  className="p-3 bg-[#f8faf9] rounded-2xl border border-[#e1e6e3]/70 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 truncate">{item.name}</h4>
                    <span className="text-[11px] text-slate-500">{formatRupiah(item.unitPrice)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center bg-white border border-slate-200 rounded-full p-0.5 shadow-sm">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-slate-100 text-slate-600"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center font-bold text-xs">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-slate-100 text-slate-600"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="w-20 text-right font-black text-slate-900">
                      {formatRupiah(item.subtotal)}
                    </div>

                    <button
                      onClick={() => removeItem(item.productId)}
                      className="text-slate-400 hover:text-red-500 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Totals & Calculations */}
          <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal:</span>
              <span className="font-bold text-slate-900">{formatRupiah(getSubtotal())}</span>
            </div>

            <div className="flex items-center justify-between text-slate-500">
              <span>Potongan Diskon:</span>
              <div className="flex items-center w-28">
                <Input
                  type="number"
                  placeholder="0"
                  value={discount === 0 ? '' : discount}
                  onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                  className="h-7 text-xs text-right rounded-lg bg-[#f8faf9] border-[#e1e6e3]"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-slate-200 font-black text-base text-slate-900">
              <span>Total Akhir:</span>
              <span className="text-forest text-lg">{formatRupiah(getTotal())}</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-2 pt-2">
            <span className="text-[11px] font-bold text-slate-500 block">Metode Pembayaran</span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('Cash')}
                className={`py-2 rounded-2xl font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all ${
                  paymentMethod === 'Cash'
                    ? 'bg-forest text-white shadow-md shadow-forest/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Banknote className="w-4 h-4" /> Tunai
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('QRIS')}
                className={`py-2 rounded-2xl font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all ${
                  paymentMethod === 'QRIS'
                    ? 'bg-forest text-white shadow-md shadow-forest/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <QrCode className="w-4 h-4" /> QRIS
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('Transfer')}
                className={`py-2 rounded-2xl font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all ${
                  paymentMethod === 'Transfer'
                    ? 'bg-forest text-white shadow-md shadow-forest/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <CreditCard className="w-4 h-4" /> Transfer
              </button>
            </div>

            {paymentMethod === 'Cash' && (
              <div className="space-y-2 pt-2 text-xs">
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPaymentAmount(getTotal())}
                    className="flex-1 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg font-bold text-slate-700 text-[11px]"
                  >
                    Uang Pas
                  </button>
                  {[50000, 100000, 200000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setPaymentAmount(amt)}
                      className="flex-1 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg font-bold text-slate-700 text-[11px]"
                    >
                      {amt / 1000}k
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
                  <Input
                    type="number"
                    value={paymentAmount || ''}
                    onChange={(e) => setPaymentAmount(Number(e.target.value) || 0)}
                    placeholder="Nominal Tunai Diterima..."
                    className="pl-9 h-9 text-xs font-black rounded-xl border-slate-200"
                  />
                </div>

                {paymentAmount > 0 && paymentAmount >= getTotal() && (
                  <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-emerald-800 font-bold">
                    <span>Kembalian:</span>
                    <span className="text-sm font-black">{formatRupiah(getChange())}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Checkout Submit Button */}
          <Button
            onClick={handleCheckout}
            disabled={cart.length === 0 || (paymentMethod === 'Cash' && paymentAmount < getTotal())}
            className="w-full h-11 rounded-full bg-forest text-white text-xs font-black hover:bg-forest-light shadow-lg shadow-forest/20 active:scale-95 transition-all mt-2"
          >
            <span>Bayar & Proses Transaksi ({formatRupiah(getTotal())})</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      </div>

      {/* NEXORA POST-CHECKOUT DECISION ENGINE MODAL */}
      <Dialog open={isSuccessModalOpen} onOpenChange={setIsSuccessModalOpen}>
        <DialogContent className="max-w-3xl rounded-3xl p-0 overflow-hidden bg-white border border-[#e1e6e3]">
          {lastTransaction && (
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left Column: Receipt Summary */}
              <div className="p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100 bg-white">
                <div>
                  <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <DialogTitle className="text-lg font-black text-slate-900">
                    Pembayaran Berhasil!
                  </DialogTitle>
                  <p className="text-xs font-mono text-slate-500 mt-0.5">{lastTransaction.id} • {lastTransaction.date}</p>

                  <div className="space-y-2 mt-4 text-xs">
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                      <div className="flex justify-between text-slate-500">
                        <span>Metode Bayar:</span>
                        <span className="font-bold text-slate-900">{lastTransaction.paymentMethod}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Total Belanja:</span>
                        <span className="font-black text-slate-900">{formatRupiah(lastTransaction.total)}</span>
                      </div>
                      {lastTransaction.paymentMethod === 'Cash' && (
                        <>
                          <div className="flex justify-between text-slate-500">
                            <span>Uang Diterima:</span>
                            <span className="font-bold text-slate-900">{formatRupiah(lastTransaction.paymentAmount)}</span>
                          </div>
                          <div className="flex justify-between text-emerald-700 font-bold pt-1 border-t border-slate-200">
                            <span>Kembalian:</span>
                            <span className="font-black">{formatRupiah(lastTransaction.change)}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mt-6">
                  <Button
                    onClick={resetPOS}
                    className="w-full rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light shadow-md shadow-forest/20"
                  >
                    Transaksi Baru
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full rounded-full text-xs font-semibold border-slate-200"
                  >
                    <Printer className="w-3.5 h-3.5 mr-1" /> Cetak Struk Kasir
                  </Button>
                </div>
              </div>

              {/* Right Column: Nexora Real-Time Operating Intelligence Engine */}
              <div className="p-6 bg-forest text-white flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-300 font-bold">
                      Nexora Decision Engine
                    </span>
                  </div>

                  <h3 className="text-sm font-black mb-3">Sinkronisasi Otomatis Terlaksana:</h3>

                  <div className="space-y-3 text-xs">
                    <div className="flex items-start gap-2.5 p-2.5 bg-white/10 rounded-2xl border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block">1. Arus Kas Terdistribusi</span>
                        <span className="text-[11px] text-emerald-100/80">+{formatRupiah(lastTransaction.total)} masuk otomatis ke Saldo Kas Aktif Toko.</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 p-2.5 bg-white/10 rounded-2xl border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block">2. Mutasi Stok Fisik Dikurangi</span>
                        <span className="text-[11px] text-emerald-100/80">
                          {lastTransaction.items.reduce((a: any, b: any) => a + b.quantity, 0)} unit berkurang dari stok multi-channel.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 p-2.5 bg-white/10 rounded-2xl border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block">3. Model Demand Forecasting Terkalibrasi</span>
                        <span className="text-[11px] text-emerald-100/80">Algoritma Prophet & ARIMA menyesuaikan laju penjualan hari ini.</span>
                      </div>
                    </div>

                    {/* Trigger warning if critical */}
                    <div className="p-3 bg-red-950/60 border border-red-400/40 rounded-2xl flex items-start gap-2 text-red-200">
                      <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block text-xs text-red-300">Sinyal Deteksi Dini ROP:</span>
                        <span className="text-[11px] text-red-200/90">
                          Stok Kopi Arabica tersisa 15 unit. Rekomendasi restock P0 telah siap di halaman Rekomendasi.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 text-[10px] text-emerald-200/70 text-center">
                  "Every transaction makes the business smarter."
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

