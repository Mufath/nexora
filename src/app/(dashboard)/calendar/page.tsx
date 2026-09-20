'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Truck,
  Wallet,
  Clock,
  AlertTriangle,
  Info,
  CheckCircle2,
  TrendingUp,
  Tag,
  ArrowRight,
  ExternalLink,
  CalendarDays,
  List,
  Layers,
  ShoppingBag,
  Trash2,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CalendarEvent, CalendarEventType } from '@/services/calendar-events';
import { formatRupiah } from '@/lib/utils';

const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const DAY_NAMES = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [viewMode, setViewMode] = useState<'grid' | 'agenda'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  // Modal states
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states for new custom event
  const [formTitle, setFormTitle] = useState('');
  const [formType, setFormType] = useState<CalendarEventType>('external_event');
  const [formDate, setFormDate] = useState('');
  const [formEndDate, setFormEndDate] = useState('');
  const [formCategory, setFormCategory] = useState('Semua Kategori');
  const [formImpact, setFormImpact] = useState('20');
  const [formDescription, setFormDescription] = useState('');
  const [formAdvice, setFormAdvice] = useState('');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Fetch events for current year & month
  const fetchEvents = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/calendar?year=${year}&month=${month}`);
      const data = await res.json();
      if (data.success && data.data?.events) {
        setEvents(data.data.events);
      }
    } catch (err) {
      console.error('Failed to fetch calendar events:', err);
    } finally {
      setIsLoading(false);
    }
  }, [year, month]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // Navigate months
  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDay(null);
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDay(today.toISOString().split('T')[0]);
  };

  // Filter events
  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'holiday' && ev.type !== 'holiday') return false;
        if (selectedCategory === 'external_event' && ev.type !== 'external_event') return false;
        if (selectedCategory === 'payday_surge' && ev.type !== 'payday_surge') return false;
        if (selectedCategory === 'po_arrival' && ev.type !== 'po_arrival') return false;
        if (selectedCategory === 'cashflow_due' && ev.type !== 'cashflow_due') return false;
        if (selectedCategory === 'operational' && ev.type !== 'operational') return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = ev.title.toLowerCase().includes(q);
        const matchCat = ev.category?.toLowerCase().includes(q);
        const matchDesc = ev.description?.toLowerCase().includes(q);
        const matchAdvice = ev.operationalAdvice?.toLowerCase().includes(q);
        if (!matchTitle && !matchCat && !matchDesc && !matchAdvice) return false;
      }

      return true;
    });
  }, [events, selectedCategory, searchQuery]);

  // Generate calendar days grid
  const calendarGrid = useMemo(() => {
    const firstDayIndex = new Date(year, month, 1).getDay();
    // Adjust so week starts on Monday (0 = Mon, 6 = Sun)
    const startingDay = (firstDayIndex + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days = [];

    // Previous month padding days
    for (let i = startingDay - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      const prevDate = new Date(year, month - 1, dayNum);
      const dateStr = prevDate.toISOString().split('T')[0];
      days.push({
        date: prevDate,
        dateStr,
        dayNum,
        isCurrentMonth: false,
        events: [] as CalendarEvent[],
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const curDate = new Date(year, month, i);
      const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${i.toString().padStart(2, '0')}`;
      
      // Find matching events
      const dayEvents = filteredEvents.filter(ev => {
        if (ev.date === dateStr) return true;
        if (ev.endDate) {
          return dateStr >= ev.date && dateStr <= ev.endDate;
        }
        return false;
      });

      days.push({
        date: curDate,
        dateStr,
        dayNum: i,
        isCurrentMonth: true,
        events: dayEvents,
      });
    }

    // Next month padding days to complete grid (multiples of 7)
    const remainingDays = 42 - days.length;
    if (remainingDays < 7) {
      for (let i = 1; i <= remainingDays; i++) {
        const nextDate = new Date(year, month + 1, i);
        const dateStr = nextDate.toISOString().split('T')[0];
        days.push({
          date: nextDate,
          dateStr,
          dayNum: i,
          isCurrentMonth: false,
          events: [] as CalendarEvent[],
        });
      }
    }

    return days;
  }, [year, month, filteredEvents]);

  // Compute month summary statistics
  const summary = useMemo(() => {
    const holidays = events.filter(e => e.type === 'holiday');
    const external = events.filter(e => e.type === 'external_event');
    const pos = events.filter(e => e.type === 'po_arrival');
    const cashflows = events.filter(e => e.type === 'cashflow_due');
    const totalCashDue = cashflows.reduce((sum, e) => sum + (e.financialAmount || 0), 0);
    const opnames = events.filter(e => e.type === 'operational');

    return {
      holidayCount: holidays.length,
      externalCount: external.length,
      poCount: pos.length,
      cashflowCount: cashflows.length,
      totalCashDue,
      opnameCount: opnames.length
    };
  }, [events]);

  // Events of the selected day
  const selectedDayEvents = useMemo(() => {
    if (!selectedDay) return [];
    return filteredEvents.filter(ev => {
      if (ev.date === selectedDay) return true;
      if (ev.endDate) {
        return selectedDay >= ev.date && selectedDay <= ev.endDate;
      }
      return false;
    });
  }, [selectedDay, filteredEvents]);

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  // Handle open event details
  const handleOpenDetail = (ev: CalendarEvent) => {
    setSelectedEvent(ev);
    setIsDetailModalOpen(true);
  };

  // Handle create custom event
  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDate) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/calendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formTitle.trim(),
          type: formType,
          date: formDate,
          endDate: formEndDate || null,
          category: formCategory,
          impactEstimate: parseFloat(formImpact) || 0,
          description: formDescription,
          relevance: 85,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setIsAddModalOpen(false);
        setFormTitle('');
        setFormDate('');
        setFormEndDate('');
        setFormDescription('');
        fetchEvents();
      }
    } catch (err) {
      console.error('Failed to create calendar event:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle delete custom event
  const handleDeleteCustomEvent = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus agenda ini?')) return;
    try {
      const res = await fetch(`/api/calendar?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setIsDetailModalOpen(false);
        fetchEvents();
      }
    } catch (err) {
      console.error('Failed to delete event:', err);
    }
  };

  // Helper for event badge color styling (Soft, refined, zero neon AI slop)
  const getEventBadgeStyle = (type: CalendarEventType) => {
    switch (type) {
      case 'holiday':
        return 'bg-rose-50 border-rose-200 text-rose-800 hover:bg-rose-100';
      case 'external_event':
        return 'bg-sky-50 border-sky-200 text-sky-800 hover:bg-sky-100';
      case 'payday_surge':
        return 'bg-indigo-50 border-indigo-200 text-indigo-800 hover:bg-indigo-100';
      case 'po_arrival':
        return 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100';
      case 'cashflow_due':
        return 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100';
      case 'operational':
        return 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200';
      default:
        return 'bg-slate-50 border-slate-200 text-slate-700';
    }
  };

  const getEventDotColor = (type: CalendarEventType) => {
    switch (type) {
      case 'holiday': return 'bg-rose-500';
      case 'external_event': return 'bg-sky-500';
      case 'payday_surge': return 'bg-indigo-500';
      case 'po_arrival': return 'bg-emerald-600';
      case 'cashflow_due': return 'bg-amber-500';
      case 'operational': return 'bg-slate-500';
      default: return 'bg-slate-400';
    }
  };

  const getEventTypeName = (type: CalendarEventType) => {
    switch (type) {
      case 'holiday': return 'Tanggal Merah / Libur';
      case 'external_event': return 'Event Eksternal & Tren';
      case 'payday_surge': return 'Puncak Gajian (Payday)';
      case 'po_arrival': return 'Pasokan PO Masuk';
      case 'cashflow_due': return 'Jatuh Tempo Kas / Beban';
      case 'operational': return 'Audit & Operasional';
      default: return 'Agenda';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Kalender Bisnis &amp; Sinyal Pasar
            </h1>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-forest text-white shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-300" /> Market Signals
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Pantau hari libur nasional, event eksternal, jadwal pasokan PO masuk, dan kewajiban keuangan untuk optimasi operasional <strong className="text-slate-800">Kopi Makmur Sentosa</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 rounded-full bg-forest hover:bg-forest-light text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Agenda / Sinyal</span>
          </Button>

          <div className="inline-flex rounded-full border border-[#e1e6e3] bg-white p-1 shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                viewMode === 'grid'
                  ? 'bg-forest text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Grid Kalender</span>
            </button>
            <button
              onClick={() => setViewMode('agenda')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                viewMode === 'agenda'
                  ? 'bg-forest text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Daftar Agenda</span>
            </button>
          </div>
        </div>
      </div>

      {/* Monthly Intelligence Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Holidays */}
        <div className="bg-white border border-[#e1e6e3] rounded-[22px] p-4 shadow-sm relative overflow-hidden group hover:border-forest/40 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tanggal Merah &amp; Libur</span>
            <div className="w-8 h-8 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-700">
              <CalendarIcon className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900">{summary.holidayCount}</span>
            <span className="text-xs font-medium text-slate-500">Hari Libur Bulan Ini</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-emerald-600 inline" />
            <span>Potensi lonjakan trafik pelanggan retail</span>
          </p>
        </div>

        {/* Card 2: External Events & Payday */}
        <div className="bg-white border border-[#e1e6e3] rounded-[22px] p-4 shadow-sm relative overflow-hidden group hover:border-forest/40 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sinyal Pasar &amp; Event</span>
            <div className="w-8 h-8 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900">{summary.externalCount + 1}</span>
            <span className="text-xs font-medium text-slate-500">Event &amp; Siklus Pasar</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Termasuk periode lonjakan gajian (Payday 25-30)
          </p>
        </div>

        {/* Card 3: PO Delivery Schedule */}
        <div className="bg-white border border-[#e1e6e3] rounded-[22px] p-4 shadow-sm relative overflow-hidden group hover:border-forest/40 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pasokan Masuk (PO)</span>
            <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <Truck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900">{summary.poCount}</span>
            <span className="text-xs font-medium text-slate-500">Pengiriman Supplier</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Jadwal kedatangan bahan baku di toko/gudang
          </p>
        </div>

        {/* Card 4: Scheduled Cashflow */}
        <div className="bg-white border border-[#e1e6e3] rounded-[22px] p-4 shadow-sm relative overflow-hidden group hover:border-forest/40 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kewajiban Kas Terjadwal</span>
            <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-slate-900">{formatRupiah(summary.totalCashDue)}</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Alokasi sewa, utilitas PLN, dan payroll staf
          </p>
        </div>
      </div>

      {/* AI Calendar Intelligence Advisor Notice */}
      <div className="bg-[#f0f7f4] border border-[#b8dbc9] rounded-[24px] p-4.5 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-forest text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5 sm:mt-0">
            <Sparkles className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-forest">Rekomendasi Operasional Bulan Ini ({MONTH_NAMES[month]} {year})</h3>
              <Badge variant="outline" className="bg-white/80 border-[#8ac4a7] text-forest text-[10px] font-bold">
                BizPulse Smart Advisor
              </Badge>
            </div>
            <p className="text-xs text-slate-700 mt-1 leading-relaxed">
              {summary.holidayCount > 0
                ? `Terdapat ${summary.holidayCount} hari libur nasional & periode gajian akhir bulan. Disarankan mempercepat pesanan bahan baku (Kopi Arabica, Susu, dan Gula Aren) minimal H-4 sebelum lonjakan trafik pelanggan.`
                : `Bulan ini fokus pada stabilisasi stok reguler dan audit operasional tengah bulan tanggal 15. Pastikan cadangan kas mencukupi sebelum jadwal payroll staf tanggal 25.`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          <Link
            href="/recommendations"
            className="px-3.5 py-1.5 rounded-full bg-forest hover:bg-forest-light text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
          >
            <span>Buka Rekomendasi AI</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Main Calendar Navigation & Filters */}
      <div className="bg-white border border-[#e1e6e3] rounded-[24px] p-4 sm:p-6 shadow-sm space-y-5">
        {/* Month Selector & Quick Search */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-[#f8faf9] border border-[#e1e6e3] rounded-full p-1">
              <button
                onClick={handlePrevMonth}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white hover:shadow-xs text-slate-700 transition cursor-pointer"
                title="Bulan Sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm sm:text-base font-extrabold text-slate-900 px-3 min-w-[140px] text-center">
                {MONTH_NAMES[month]} {year}
              </span>
              <button
                onClick={handleNextMonth}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white hover:shadow-xs text-slate-700 transition cursor-pointer"
                title="Bulan Berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleToday}
              className="rounded-full text-xs font-bold border-[#e1e6e3] hover:border-forest hover:text-forest"
            >
              Hari Ini
            </Button>
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input
              type="text"
              placeholder="Cari event, libur, atau PO..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9.5 pr-4 py-1.5 text-xs rounded-full border-[#e1e6e3] bg-[#f8faf9] focus:bg-white"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#f1f5f3]">
          <span className="text-[11px] font-bold text-slate-400 mr-1 flex items-center gap-1">
            <SlidersHorizontal className="w-3 h-3" /> Filter:
          </span>

          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition ${
              selectedCategory === 'all'
                ? 'bg-forest text-white shadow-xs'
                : 'bg-[#f8faf9] text-slate-600 hover:bg-slate-200/60 border border-[#e1e6e3]'
            }`}
          >
            Semua ({events.length})
          </button>

          <button
            onClick={() => setSelectedCategory('holiday')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
              selectedCategory === 'holiday'
                ? 'bg-rose-700 text-white shadow-xs'
                : 'bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            <span>Tanggal Merah ({summary.holidayCount})</span>
          </button>

          <button
            onClick={() => setSelectedCategory('external_event')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
              selectedCategory === 'external_event'
                ? 'bg-sky-700 text-white shadow-xs'
                : 'bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-sky-500"></span>
            <span>Event &amp; Tren ({summary.externalCount})</span>
          </button>

          <button
            onClick={() => setSelectedCategory('payday_surge')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
              selectedCategory === 'payday_surge'
                ? 'bg-indigo-700 text-white shadow-xs'
                : 'bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            <span>Payday Surge</span>
          </button>

          <button
            onClick={() => setSelectedCategory('po_arrival')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
              selectedCategory === 'po_arrival'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            <span>Pasokan Masuk ({summary.poCount})</span>
          </button>

          <button
            onClick={() => setSelectedCategory('cashflow_due')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
              selectedCategory === 'cashflow_due'
                ? 'bg-amber-700 text-white shadow-xs'
                : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            <span>Jatuh Tempo Kas ({summary.cashflowCount})</span>
          </button>

          <button
            onClick={() => setSelectedCategory('operational')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
              selectedCategory === 'operational'
                ? 'bg-slate-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 border border-slate-300 hover:bg-slate-200'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-slate-500"></span>
            <span>Audit Opname ({summary.opnameCount})</span>
          </button>
        </div>

        {/* View Mode: GRID or AGENDA */}
        {viewMode === 'grid' ? (
          <div className="space-y-4">
            {/* Calendar Grid Container */}
            <div className="border border-[#e1e6e3] rounded-[20px] overflow-hidden bg-white shadow-xs">
              {/* Day Headers */}
              <div className="grid grid-cols-7 bg-[#f8faf9] border-b border-[#e1e6e3] text-center">
                {DAY_NAMES.map((name, i) => (
                  <div
                    key={name}
                    className={`py-2.5 text-xs font-bold ${
                      i >= 5 ? 'text-rose-700 bg-rose-50/40' : 'text-slate-600'
                    }`}
                  >
                    {name}
                  </div>
                ))}
              </div>

              {/* Day Cells Grid */}
              <div className="grid grid-cols-7 divide-x divide-y divide-[#e1e6e3]">
                {calendarGrid.map((day, idx) => {
                  const isToday = day.dateStr === todayStr;
                  const isSelected = selectedDay === day.dateStr;
                  const isWeekend = day.date.getDay() === 0 || day.date.getDay() === 6;

                  return (
                    <div
                      key={`${day.dateStr}-${idx}`}
                      onClick={() => setSelectedDay(day.dateStr)}
                      className={`min-h-[105px] sm:min-h-[125px] p-1.5 sm:p-2 transition-all flex flex-col justify-between cursor-pointer group ${
                        !day.isCurrentMonth
                          ? 'bg-[#fafbfa]/60 opacity-40'
                          : isSelected
                          ? 'bg-emerald-50/50 ring-2 ring-forest ring-inset'
                          : isToday
                          ? 'bg-[#f0f7f4]/40'
                          : isWeekend
                          ? 'bg-[#fdfefe]'
                          : 'bg-white hover:bg-slate-50/80'
                      }`}
                    >
                      {/* Day Number Header */}
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                            isToday
                              ? 'bg-forest text-white shadow-xs'
                              : isWeekend
                              ? 'text-rose-700'
                              : 'text-slate-800'
                          }`}
                        >
                          {day.dayNum}
                        </span>

                        {day.events.length > 0 && (
                          <span className="text-[10px] font-bold text-slate-400">
                            {day.events.length} agenda
                          </span>
                        )}
                      </div>

                      {/* Events Badges on Day Cell */}
                      <div className="space-y-1 mt-1.5 flex-1">
                        {day.events.slice(0, 2).map((ev) => (
                          <div
                            key={ev.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenDetail(ev);
                            }}
                            className={`px-1.5 py-0.5 rounded-md text-[10px] font-semibold truncate border transition cursor-pointer flex items-center gap-1 ${getEventBadgeStyle(
                              ev.type
                            )}`}
                            title={ev.title}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${getEventDotColor(
                                ev.type
                              )}`}
                            ></span>
                            <span className="truncate">{ev.title}</span>
                          </div>
                        ))}

                        {day.events.length > 2 && (
                          <div className="text-[10px] font-bold text-forest hover:underline px-1">
                            +{day.events.length - 2} lainnya
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Day Expanded Drawer / Side Panel */}
            {selectedDay && (
              <div className="bg-[#f8faf9] border border-[#e1e6e3] rounded-[20px] p-4 sm:p-5 animate-element">
                <div className="flex items-center justify-between border-b border-[#e1e6e3] pb-3">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-forest" />
                    <h4 className="text-sm font-bold text-slate-900">
                      Agenda Tanggal:{' '}
                      <span className="text-forest">
                        {new Date(selectedDay).toLocaleDateString('id-ID', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                    </h4>
                  </div>
                  <button
                    onClick={() => setSelectedDay(null)}
                    className="text-slate-400 hover:text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Tutup Preview
                  </button>
                </div>

                <div className="mt-3.5 space-y-2.5">
                  {selectedDayEvents.length === 0 ? (
                    <div className="text-xs text-slate-500 py-3 text-center">
                      Tidak ada agenda khusus atau sinyal eksternal pada tanggal ini.
                    </div>
                  ) : (
                    selectedDayEvents.map((ev) => (
                      <div
                        key={ev.id}
                        onClick={() => handleOpenDetail(ev)}
                        className="p-3 bg-white border border-[#e1e6e3] rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-forest/50 transition cursor-pointer"
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${getEventDotColor(
                              ev.type
                            )}`}
                          ></div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-slate-900">{ev.title}</span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getEventBadgeStyle(
                                  ev.type
                                )}`}
                              >
                                {getEventTypeName(ev.type)}
                              </span>
                            </div>
                            {ev.description && (
                              <p className="text-[11px] text-slate-600 mt-0.5">{ev.description}</p>
                            )}
                            {ev.operationalAdvice && (
                              <p className="text-[11px] text-emerald-800 font-medium mt-1 flex items-center gap-1">
                                <Info className="w-3 h-3 text-emerald-600 shrink-0" />
                                <span>{ev.operationalAdvice}</span>
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                          {ev.impactPercent !== undefined && ev.impactPercent !== 0 && (
                            <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                              {ev.impactPercent > 0 ? `+${ev.impactPercent}%` : `${ev.impactPercent}%`} Demand
                            </span>
                          )}
                          {ev.financialAmount && (
                            <span className="text-xs font-extrabold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                              {formatRupiah(ev.financialAmount)}
                            </span>
                          )}
                          <Button size="sm" variant="ghost" className="h-7 text-xs text-forest hover:bg-forest-soft">
                            Detail <ChevronRight className="w-3.5 h-3.5 ml-1" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* View Mode: AGENDA (Timeline List) */
          <div className="space-y-3.5">
            {filteredEvents.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-[#e1e6e3] rounded-2xl text-slate-500 text-xs">
                Tidak ada agenda yang cocok dengan filter atau pencarian.
              </div>
            ) : (
              filteredEvents.map((ev) => {
                const eventDate = new Date(ev.date);
                const isToday = ev.date === todayStr;

                return (
                  <div
                    key={ev.id}
                    onClick={() => handleOpenDetail(ev)}
                    className="p-4 bg-white border border-[#e1e6e3] rounded-[20px] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-forest/50 transition cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-start gap-3.5">
                      {/* Date Badge Box */}
                      <div className="w-14 h-14 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] flex flex-col items-center justify-center shrink-0">
                        <span className="text-[10px] font-extrabold uppercase text-slate-500">
                          {eventDate.toLocaleDateString('id-ID', { month: 'short' })}
                        </span>
                        <span className="text-lg font-black text-slate-900 leading-none">
                          {eventDate.getDate()}
                        </span>
                        <span className="text-[9px] font-bold text-slate-400">
                          {eventDate.toLocaleDateString('id-ID', { weekday: 'short' })}
                        </span>
                      </div>

                      {/* Event Details */}
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-extrabold text-slate-900">{ev.title}</h4>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getEventBadgeStyle(
                              ev.type
                            )}`}
                          >
                            {getEventTypeName(ev.type)}
                          </span>
                          {isToday && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-forest text-white">
                              Hari Ini
                            </span>
                          )}
                          {ev.isCustom && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                              Kustom
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-slate-600 mt-1">
                          {ev.description || ev.impactDescription || 'Tidak ada deskripsi tambahan.'}
                        </p>

                        {ev.operationalAdvice && (
                          <div className="mt-2 text-xs text-emerald-900 bg-emerald-50/70 border border-emerald-200/60 rounded-xl p-2 flex items-start gap-1.5">
                            <Info className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                            <span><strong>Saran Operasional:</strong> {ev.operationalAdvice}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Side Impact & Actions */}
                    <div className="flex flex-wrap md:flex-col items-end gap-2 shrink-0 self-end md:self-center">
                      {ev.impactPercent !== undefined && ev.impactPercent !== 0 && (
                        <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                          {ev.impactPercent > 0 ? `+${ev.impactPercent}%` : `${ev.impactPercent}%`} Permintaan
                        </span>
                      )}

                      {ev.financialAmount && (
                        <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                          Tagihan: {formatRupiah(ev.financialAmount)}
                        </span>
                      )}

                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-full text-xs font-bold border-[#e1e6e3] hover:border-forest hover:text-forest h-8"
                      >
                        Buka Detail <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* MODAL 1: Detail Event Modal */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className="sm:max-w-[540px] rounded-[28px] p-6">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className={selectedEvent ? getEventBadgeStyle(selectedEvent.type) : ''}>
                {selectedEvent ? getEventTypeName(selectedEvent.type) : 'Event'}
              </Badge>
              {selectedEvent?.priority && (
                <span className="text-[11px] font-bold text-slate-500 uppercase">
                  Prioritas: {selectedEvent.priority}
                </span>
              )}
            </div>
            <DialogTitle className="text-xl font-extrabold text-slate-900">
              {selectedEvent?.title}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Rincian dampak pasar, kategori produk, dan rekomendasi operasional.
            </DialogDescription>
          </DialogHeader>

          {selectedEvent && (
            <div className="space-y-4 py-2">
              {/* Date Information */}
              <div className="grid grid-cols-2 gap-3 p-3.5 bg-[#f8faf9] border border-[#e1e6e3] rounded-2xl">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Tanggal Mulai</span>
                  <p className="text-xs font-bold text-slate-800 mt-0.5">
                    {new Date(selectedEvent.date).toLocaleDateString('id-ID', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Kategori Terdampak</span>
                  <p className="text-xs font-bold text-slate-800 mt-0.5">
                    {selectedEvent.category || 'Semua Produk'}
                  </p>
                </div>
              </div>

              {/* Description */}
              {selectedEvent.description && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700">Keterangan</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {selectedEvent.description}
                  </p>
                </div>
              )}

              {/* Demand Impact Multiplier */}
              {selectedEvent.impactPercent !== undefined && selectedEvent.impactPercent !== 0 && (
                <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-700" />
                    <div>
                      <span className="text-xs font-bold text-emerald-900">Estimasi Pengaruh Permintaan</span>
                      <p className="text-[11px] text-emerald-700">{selectedEvent.impactDescription || 'Perkiraan fluktuasi volume'}</p>
                    </div>
                  </div>
                  <span className="text-base font-extrabold text-emerald-800">
                    {selectedEvent.impactPercent > 0 ? `+${selectedEvent.impactPercent}%` : `${selectedEvent.impactPercent}%`}
                  </span>
                </div>
              )}

              {/* Financial Amount */}
              {selectedEvent.financialAmount && (
                <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-amber-700" />
                    <div>
                      <span className="text-xs font-bold text-amber-900">Kewajiban Pengeluaran Kas</span>
                      <p className="text-[11px] text-amber-700">Pastikan saldo kas di atas Rp 20.000.000</p>
                    </div>
                  </div>
                  <span className="text-base font-extrabold text-amber-900">
                    {formatRupiah(selectedEvent.financialAmount)}
                  </span>
                </div>
              )}

              {/* Operational Advice */}
              {selectedEvent.operationalAdvice && (
                <div className="p-3.5 bg-[#f0f7f4] border border-[#8ac4a7] rounded-2xl space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-forest">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Rekomendasi Aksi BizPulse</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {selectedEvent.operationalAdvice}
                  </p>
                </div>
              )}
            </div>
          )}

          <DialogFooter className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#e1e6e3] pt-4">
            {selectedEvent?.isCustom ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDeleteCustomEvent(selectedEvent.id)}
                className="text-rose-600 hover:bg-rose-50 text-xs font-bold"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1" />
                Hapus Agenda Ini
              </Button>
            ) : (
              <div className="text-[11px] text-slate-400 font-medium">
                Data resmi kalender bisnis Nexora
              </div>
            )}

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDetailModalOpen(false)}
                className="rounded-full text-xs font-bold"
              >
                Tutup
              </Button>
              {selectedEvent?.type === 'po_arrival' && (
                <Link
                  href="/purchasing"
                  className="px-4 py-2 rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light transition"
                >
                  Buka Purchasing
                </Link>
              )}
              {selectedEvent?.type === 'cashflow_due' && (
                <Link
                  href="/cashflow"
                  className="px-4 py-2 rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light transition"
                >
                  Buka Cashflow
                </Link>
              )}
              {selectedEvent?.type === 'holiday' && (
                <Link
                  href="/recommendations"
                  className="px-4 py-2 rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light transition"
                >
                  Lihat Restock AI
                </Link>
              )}
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL 2: Tambah Agenda / Sinyal Eksternal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-[28px] p-6">
          <form onSubmit={handleCreateEvent}>
            <DialogHeader>
              <DialogTitle className="text-xl font-extrabold text-slate-900">
                Tambah Agenda / Sinyal Pasar
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500">
                Catat event eksternal, promo musiman toko, atau jadwal penting untuk mengkalibrasi AI forecasting.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-3">
              <div>
                <Label className="text-xs font-bold text-slate-700">Judul Agenda / Nama Event *</Label>
                <Input
                  required
                  placeholder="Misal: Bazaar UMKM Ramadhan, Promo Harbolnas 10.10"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="mt-1 text-xs rounded-xl border-[#e1e6e3]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-slate-700">Jenis Agenda</Label>
                  <Select
                    value={formType}
                    onValueChange={(val) => setFormType(val as CalendarEventType)}
                  >
                    <SelectTrigger className="mt-1 text-xs rounded-xl border-[#e1e6e3]">
                      <SelectValue placeholder="Pilih Jenis" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="external_event">Event Eksternal / Tren</SelectItem>
                      <SelectItem value="holiday">Hari Libur Khusus / Toko Tutup</SelectItem>
                      <SelectItem value="operational">Jadwal Operasional / Audit</SelectItem>
                      <SelectItem value="cashflow_due">Jatuh Tempo Kas / Pembayaran</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-xs font-bold text-slate-700">Kategori Terdampak</Label>
                  <Input
                    placeholder="Misal: Minuman, Bahan Pokok"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="mt-1 text-xs rounded-xl border-[#e1e6e3]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-slate-700">Tanggal Mulai *</Label>
                  <Input
                    required
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="mt-1 text-xs rounded-xl border-[#e1e6e3]"
                  />
                </div>
                <div>
                  <Label className="text-xs font-bold text-slate-700">Tanggal Selesai (Opsional)</Label>
                  <Input
                    type="date"
                    value={formEndDate}
                    onChange={(e) => setFormEndDate(e.target.value)}
                    className="mt-1 text-xs rounded-xl border-[#e1e6e3]"
                  />
                </div>
              </div>

              <div>
                <Label className="text-xs font-bold text-slate-700">Estimasi Dampak Permintaan (%)</Label>
                <div className="flex items-center gap-2 mt-1">
                  <Input
                    type="number"
                    placeholder="20"
                    value={formImpact}
                    onChange={(e) => setFormImpact(e.target.value)}
                    className="text-xs rounded-xl border-[#e1e6e3] w-28"
                  />
                  <span className="text-xs text-slate-500">% kenaikan proyeksi penjualan</span>
                </div>
              </div>

              <div>
                <Label className="text-xs font-bold text-slate-700">Keterangan &amp; Catatan Tambahan</Label>
                <Textarea
                  placeholder="Catatan detail mengenai event ini..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="mt-1 text-xs rounded-xl border-[#e1e6e3] h-20"
                />
              </div>
            </div>

            <DialogFooter className="border-t border-[#e1e6e3] pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-full text-xs font-bold"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-forest hover:bg-forest-light text-white text-xs font-bold px-5"
              >
                {isSubmitting ? 'Menyimpan...' : 'Simpan Agenda'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
