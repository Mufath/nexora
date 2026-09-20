'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Menu, 
  X, 
  Sparkles, 
  Crown, 
  ArrowRight, 
  Check, 
  ShieldCheck, 
  Zap, 
  HelpCircle,
  Phone,
  Mail,
  FileText,
  Search,
  MessageCircle,
  ExternalLink,
  BookOpen,
  Send,
  Building2,
  Lock,
  Layers,
  CheckCircle2,
  ChevronDown,
  Info
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarOpen, setSidebarOpen, toggleSidebar } = useAppStore();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Upgrade Modal State
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'growth' | 'intelligence' | 'business'>('intelligence');
  const [upgradeSuccess, setUpgradeSuccess] = useState(false);

  // Help Modal State
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [helpTab, setHelpTab] = useState<'faq' | 'guide' | 'contact'>('faq');
  const [helpSearch, setHelpSearch] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSent, setTicketSent] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    router.push('/login');
  };

  const handleExecuteUpgrade = () => {
    setUpgradeSuccess(true);
    setTimeout(() => {
      setUpgradeSuccess(false);
      setIsUpgradeModalOpen(false);
    }, 1500);
  };

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) return;
    setTicketSent(true);
    setTimeout(() => {
      setTicketSent(false);
      setTicketSubject('');
      setTicketMessage('');
      setIsHelpModalOpen(false);
    }, 2000);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#eaeded] flex items-center justify-center p-4">
        <div className="w-full max-w-[1440px] h-[800px] bg-[#f8faf9] border border-[#e1e6e3] rounded-[36px] shadow-2xl animate-pulse" />
      </div>
    );
  }

  const navMenuItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <rect height="7" rx="1.5" width="7" x="3" y="3"></rect>
          <rect height="7" rx="1.5" width="7" x="14" y="3"></rect>
          <rect height="7" rx="1.5" width="7" x="14" y="14"></rect>
          <rect height="7" rx="1.5" width="7" x="3" y="14"></rect>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <rect height="7" rx="1.5" width="7" x="3" y="3"></rect>
          <rect height="7" rx="1.5" width="7" x="14" y="3"></rect>
          <rect height="7" rx="1.5" width="7" x="14" y="14"></rect>
          <rect height="7" rx="1.5" width="7" x="3" y="14"></rect>
        </svg>
      ),
    },
    {
      name: 'Demand Forecast',
      href: '/forecasting',
      badge: 'AI',
      badgeColor: 'bg-emerald-600',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
          <polyline points="17 6 23 6 23 12"></polyline>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
          <polyline points="17 6 23 6 23 12"></polyline>
        </svg>
      ),
    },
    {
      name: 'Rekomendasi AI',
      href: '/recommendations',
      badge: '3 Baru',
      badgeColor: 'bg-amber-600',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <path d="M12 2v4"></path>
          <path d="m4.93 4.93 2.83 2.83"></path>
          <path d="M2 12h4"></path>
          <path d="m4.93 19.07 2.83-2.83"></path>
          <path d="M12 18v4"></path>
          <path d="m19.07 19.07-2.83-2.83"></path>
          <path d="M22 12h-4"></path>
          <path d="m19.07 4.93-2.83 2.83"></path>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 2v4"></path>
          <path d="m4.93 4.93 2.83 2.83"></path>
          <path d="M2 12h4"></path>
          <path d="m4.93 19.07 2.83-2.83"></path>
          <path d="M12 18v4"></path>
          <path d="m19.07 19.07-2.83-2.83"></path>
          <path d="M22 12h-4"></path>
          <path d="m19.07 4.93-2.83 2.83"></path>
        </svg>
      ),
    },
    {
      name: 'Kalender Bisnis',
      href: '/calendar',
      badge: 'Event',
      badgeColor: 'bg-sky-600',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <rect height="18" rx="2" width="18" x="3" y="4"></rect>
          <line x1="16" x2="16" y1="2" y2="6"></line>
          <line x1="8" x2="8" y1="2" y2="6"></line>
          <line x1="3" x2="21" y1="10" y2="10"></line>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <rect height="18" rx="2" width="18" x="3" y="4"></rect>
          <line x1="16" x2="16" y1="2" y2="6"></line>
          <line x1="8" x2="8" y1="2" y2="6"></line>
          <line x1="3" x2="21" y1="10" y2="10"></line>
        </svg>
      ),
    },
    {
      name: 'POS Kasir',
      href: '/pos',
      badge: '12+',
      badgeColor: 'bg-forest',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <rect height="14" rx="2" width="20" x="2" y="3"></rect>
          <line x1="8" x2="16" y1="21" y2="21"></line>
          <line x1="12" x2="12" y1="17" y2="21"></line>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <rect height="14" rx="2" width="20" x="2" y="3"></rect>
          <line x1="8" x2="16" y1="21" y2="21"></line>
          <line x1="12" x2="12" y1="17" y2="21"></line>
        </svg>
      ),
    },
    {
      name: 'Inventory & Stok',
      href: '/inventory',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
          <path d="m3.3 7 8.7 5 8.7-5"></path>
          <path d="M12 22V12"></path>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
          <path d="m3.3 7 8.7 5 8.7-5"></path>
          <path d="M12 22V12"></path>
        </svg>
      ),
    },
    {
      name: 'Cashflow & Kas',
      href: '/cashflow',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <line x1="18" x2="18" y1="20" y2="10"></line>
          <line x1="12" x2="12" y1="20" y2="4"></line>
          <line x1="6" x2="6" y1="20" y2="14"></line>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <line x1="18" x2="18" y1="20" y2="10"></line>
          <line x1="12" x2="12" y1="20" y2="4"></line>
          <line x1="6" x2="6" y1="20" y2="14"></line>
        </svg>
      ),
    },
    {
      name: 'Pembelian & PO',
      href: '/purchasing',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <circle cx="8" cy="21" r="1"></circle>
          <circle cx="19" cy="21" r="1"></circle>
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="8" cy="21" r="1"></circle>
          <circle cx="19" cy="21" r="1"></circle>
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
        </svg>
      ),
    },
    {
      name: 'Supplier',
      href: '/suppliers',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <rect height="13" rx="2" width="16" x="1" y="3"></rect>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
          <circle cx="5.5" cy="18.5" r="2.5"></circle>
          <circle cx="18.5" cy="18.5" r="2.5"></circle>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <rect height="13" rx="2" width="16" x="1" y="3"></rect>
          <polygon points="16 8 20 8 23 11 23 16 16 16 8"></polygon>
          <circle cx="5.5" cy="18.5" r="2.5"></circle>
          <circle cx="18.5" cy="18.5" r="2.5"></circle>
        </svg>
      ),
    },
    {
      name: 'Produk & SKU',
      href: '/products',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <path d="m7.5 4.27 9 5.15"></path>
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <path d="m7.5 4.27 9 5.15"></path>
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
        </svg>
      ),
    },
    {
      name: 'Laporan Bisnis',
      href: '/reports',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
    },
    {
      name: 'Import Data Fallback',
      href: '/import',
      icon: (
        <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="17 8 12 3 7 8"></polyline>
          <line x1="12" x2="12" y1="3" y2="15"></line>
        </svg>
      ),
      inactiveIcon: (
        <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-slate-700 transition" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="17 8 12 3 7 8"></polyline>
          <line x1="12" x2="12" y1="3" y2="15"></line>
        </svg>
      ),
    },
  ];

  const faqs = [
    {
      q: 'Apakah data omzet dan stok toko saya aman dari training AI umum?',
      a: 'Ya, 100% aman. Sesuai prinsip Privacy-by-Design dan UU PDP No. 27/2022, Nexora menerapkan kebijakan Zero-Training on General Models. Seluruh data transaksi, supplier, dan HPP diisolasi dalam tenancy privat dan dienkripsi dengan standar AES-256.',
    },
    {
      q: 'Bagaimana cara menentukan batas Cadangan Kas Minimum (Cash Buffer)?',
      a: 'Batas cadangan kas dapat disesuaikan pada menu Pengaturan > Bisnis. Untuk Kopi Makmur Sentosa, rekomendasi default adalah Rp 20.000.000 guna menjamin biaya operasional (gaji & sewa) tidak terganggu saat mengeksekusi PO pembelian.',
    },
    {
      q: 'Apa yang terjadi jika internet terputus saat transaksi di kasir POS?',
      a: 'Nexora mendukung Offline Local Queue. Kasir tetap dapat memproses struk pembayaran tanpa hambatan. Ketika koneksi internet pulih, sistem secara otomatis mensinkronkan data mutasi stok dan saldo kas ke master cloud.',
    },
    {
      q: 'Bagaimana cara AI menentukan rekomendasi restock (P0, P1, P2)?',
      a: 'Model kami menggabungkan data historis Prophet + ARIMA, sisa hari habis (Days of Coverage), lead time supplier, dan sinyal eksternal (hari libur, gajian, ramadhan) dengan output Explainable AI yang transparan.',
    },
  ];

  const filteredFaqs = faqs.filter(f => 
    f.q.toLowerCase().includes(helpSearch.toLowerCase()) || 
    f.a.toLowerCase().includes(helpSearch.toLowerCase())
  );

  return (
    <div className="bg-[#eaeded] text-slate-800 font-sans p-2 md:p-6 lg:p-8 min-h-screen flex items-center justify-center antialiased selection:bg-brand-500 selection:text-white">
      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* BEGIN: Master Application Shell Frame */}
      <div className="w-full max-w-[1440px] bg-[#f8faf9] border border-[#e1e6e3] rounded-[36px] shadow-2xl overflow-hidden flex flex-col lg:flex-row p-3 md:p-5 gap-4 md:gap-6 relative" data-purpose="dashboard-frame">
        
        {/* BEGIN: Left Navigation Sidebar */}
        <aside 
          className={`
            fixed inset-y-0 left-0 z-50 bg-[#f8faf9] p-5 w-72 shadow-2xl lg:shadow-none lg:static lg:w-64 lg:p-3 flex flex-col justify-between shrink-0 transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
          data-purpose="sidebar-navigation"
        >
          <div className="space-y-6">
            {/* Logo Section */}
            <div className="flex items-center justify-between px-3 py-1">
              <Link href="/dashboard" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-forest flex items-center justify-center text-white shadow-md shadow-forest/20">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="8"></circle>
                    <circle cx="12" cy="12" fill="#52b788" r="3"></circle>
                    <path d="M12 4a8 8 0 0 1 8 8"></path>
                  </svg>
                </div>
                <span className="text-2xl font-extrabold tracking-tight text-slate-900">Nexora</span>
              </Link>
              <button 
                className="lg:hidden text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Navigation Section */}
            <div>
              <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase px-3.5 mb-2.5">Menu</p>
              <nav className="space-y-1">
                {navMenuItems.map((item) => {
                  const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`
                        group flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition-all
                        ${isActive 
                          ? 'bg-white shadow-sm border border-slate-200/70 text-slate-900 font-semibold' 
                          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/80 font-medium'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3.5">
                        {isActive ? (
                          <>
                            <span className="w-1.5 h-6 rounded-full bg-forest -ml-1 shrink-0"></span>
                            {item.icon}
                          </>
                        ) : (
                          item.inactiveIcon
                        )}
                        <span className="text-sm">{item.name}</span>
                      </div>
                      {item.badge && (
                        <span className={`px-2 py-0.5 text-[10px] font-bold text-white rounded-full ${item.badgeColor || 'bg-forest'}`}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* General Section */}
            <div>
              <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase px-3.5 mb-2.5">General</p>
              <nav className="space-y-1">
                <Link
                  href="/settings"
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl transition-all
                    ${pathname === '/settings' 
                      ? 'bg-white shadow-sm border border-slate-200/70 text-slate-900 font-semibold' 
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/80 font-medium'
                    }
                  `}
                >
                  <svg className="w-5 h-5 ml-1 text-slate-400" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  <span className="text-sm">Pengaturan</span>
                </Link>

                {/* Tombol Bantuan Interaktif yang Membuka Pusat Bantuan */}
                <button
                  type="button"
                  onClick={() => {
                    setSidebarOpen(false);
                    setIsHelpModalOpen(true);
                  }}
                  className="w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-slate-500 hover:text-forest hover:bg-forest-soft/50 font-medium transition-all text-left cursor-pointer group"
                >
                  <HelpCircle className="w-5 h-5 ml-1 text-slate-400 group-hover:text-forest transition-colors" />
                  <span className="text-sm font-semibold">Pusat Bantuan &amp; FAQ</span>
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-slate-500 hover:text-rose-600 hover:bg-rose-50/60 font-medium transition-all text-left cursor-pointer"
                >
                  <svg className="w-5 h-5 ml-1 text-slate-400 group-hover:text-rose-600" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" x2="9" y1="12" y2="12"></line>
                  </svg>
                  <span className="text-sm">Keluar</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Bottom Promotional / UPGRADE PLAN Card (High Contrast & Interactive) */}
          <div className="mt-6 upgrade-card-gradient p-4.5 rounded-3xl text-white relative shadow-xl border border-emerald-500/30 overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/15 rounded-full blur-xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-2.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                <Crown className="w-3 h-3 text-amber-400" /> SaaS Berlapis
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <h4 className="font-extrabold text-sm tracking-tight text-white leading-snug">
              Model Bisnis SaaS
            </h4>
            <p className="text-[11px] text-emerald-100/90 mt-1 mb-3.5 leading-relaxed font-normal">
              Nilai naik seiring kecerdasan keputusan, bukan sekadar jumlah fitur.
            </p>

            <button 
              onClick={() => setIsUpgradeModalOpen(true)}
              className="w-full py-2.5 px-3 bg-white text-forest hover:bg-emerald-50 active:scale-95 text-xs font-black rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer group/btn"
            >
              <span>Pilih Paket Bisnis</span>
              <ArrowRight className="w-3.5 h-3.5 text-forest transition-transform duration-200 group-hover/btn:translate-x-1" />
            </button>
          </div>
        </aside>
        {/* END: Left Navigation Sidebar */}

        {/* BEGIN: Main Dashboard Content Body */}
        <main className="flex-1 flex flex-col gap-6 overflow-x-hidden min-w-0" data-purpose="main-content">
          
          {/* Top Header Navigation Bar */}
          <header className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1" data-purpose="top-header">
            {/* Mobile Hamburger & Search Pill */}
            <div className="flex items-center gap-3 w-full sm:w-auto flex-1 max-w-lg">
              <button 
                onClick={toggleSidebar}
                className="lg:hidden w-10 h-10 rounded-full bg-white border border-slate-200/90 flex items-center justify-center text-slate-600 hover:bg-slate-50 shrink-0 shadow-sm"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" x2="16.65" y1="21" y2="16.65"></line>
                  </svg>
                </span>
                <input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-12 py-2.5 bg-white border border-slate-200/80 rounded-full text-xs md:text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest transition-all" 
                  placeholder="Cari data, menu, SKU..." 
                  type="text"
                />
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <kbd className="px-2 py-0.5 text-[10px] font-semibold text-slate-400 bg-slate-100 border border-slate-200 rounded-md">⌘ F</kbd>
                </span>
              </div>
            </div>

            {/* Right User Actions & Profile Avatar */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
              <button 
                onClick={() => setIsUpgradeModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold hover:bg-amber-100 transition-all shadow-sm cursor-pointer"
              >
                <Crown className="w-3.5 h-3.5 text-amber-600" />
                <span>Tier: Intelligence</span>
              </button>

              <button 
                onClick={() => setIsHelpModalOpen(true)}
                title="Pusat Bantuan & SOP"
                className="w-10 h-10 rounded-full bg-white border border-slate-200/90 flex items-center justify-center text-slate-600 hover:bg-forest hover:text-white transition-all shadow-sm cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
              </button>

              <button className="w-10 h-10 rounded-full bg-white border border-slate-200/90 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors shadow-sm relative cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>
                <span className="w-2 h-2 bg-emerald-500 rounded-full absolute top-2 right-2 border-2 border-white"></span>
              </button>

              {/* User Profile Pill */}
              <div className="flex items-center gap-2.5 pl-1.5 py-1 pr-3 bg-white border border-slate-200/80 rounded-full shadow-sm">
                <div className="w-8 h-8 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800 text-xs font-bold">
                  BH
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold text-slate-800 leading-tight">Budi Hartono</p>
                  <p className="text-[10px] text-slate-400 leading-tight">Kopi Makmur Sentosa</p>
                </div>
              </div>
            </div>
          </header>

          {/* Children View */}
          <div className="flex-1 flex flex-col gap-6">
            {children}
          </div>

        </main>
        {/* END: Main Dashboard Content Body */}

      </div>
      {/* END: Master Application Shell Frame */}

      {/* 1. UPGRADE PLAN MODAL / DIALOG (EXACTLY MATCHING SLIDE: MODEL BISNIS SAAS BERLAPIS) */}
      <Dialog open={isUpgradeModalOpen} onOpenChange={setIsUpgradeModalOpen}>
        <DialogContent className="max-w-5xl rounded-3xl p-6 sm:p-8 bg-white border border-[#e1e6e3] shadow-2xl max-h-[92vh] overflow-y-auto">
          <DialogHeader>
            <div className="text-left">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Model bisnis: SaaS berlapis
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Nilai naik seiring kecerdasan keputusan, bukan sekadar jumlah fitur.
              </p>
            </div>
          </DialogHeader>

          {upgradeSuccess ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto animate-in zoom-in-95">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>
              <h3 className="text-xl font-bold text-forest">Paket Berhasil Dikonfigurasi!</h3>
              <p className="text-xs text-gray-500">
                Akun Kopi Makmur Sentosa telah aktif pada paket <strong className="text-forest capitalize">{selectedPlan}</strong>.
              </p>
            </div>
          ) : (
            <div className="space-y-6 my-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                {/* 1. STARTER */}
                <div 
                  onClick={() => setSelectedPlan('starter')}
                  className={`p-5 rounded-3xl cursor-pointer transition-all flex flex-col justify-between relative ${
                    selectedPlan === 'starter' 
                      ? 'bg-[#d8ece1] border-2 border-forest shadow-md ring-2 ring-forest/20' 
                      : 'bg-[#e7f3ec] border border-[#d2e7dc] hover:bg-[#deefe6]'
                  }`}
                >
                  <div>
                    <h3 className="text-xl font-black text-slate-900">Starter</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-snug">
                      Usaha kecil, POS &amp; inventory dasar
                    </p>

                    <div className="my-5">
                      <div className="text-2xl sm:text-3xl font-black text-slate-900">Rp99.000</div>
                      <span className="text-xs text-slate-500 font-medium">/bulan</span>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="text-slate-900 font-bold">•</span>
                        <span>POS &amp; manajemen produk</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-900 font-bold">•</span>
                        <span>Inventory, supplier, pembelian</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-900 font-bold">•</span>
                        <span>Cashflow dasar • 1 lokasi</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-300/60">
                    <button className="w-full py-2 bg-white hover:bg-slate-50 text-slate-900 rounded-full text-xs font-bold border border-slate-300 shadow-sm transition">
                      {selectedPlan === 'starter' ? 'Paket Dipilih ✓' : 'Pilih Starter'}
                    </button>
                  </div>
                </div>

                {/* 2. GROWTH */}
                <div 
                  onClick={() => setSelectedPlan('growth')}
                  className={`p-5 rounded-3xl cursor-pointer transition-all flex flex-col justify-between relative ${
                    selectedPlan === 'growth' 
                      ? 'bg-[#d8ece1] border-2 border-forest shadow-md ring-2 ring-forest/20' 
                      : 'bg-[#e7f3ec] border border-[#d2e7dc] hover:bg-[#deefe6]'
                  }`}
                >
                  <div>
                    <h3 className="text-xl font-black text-slate-900">Growth</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-snug">
                      UMKM yang mulai mengandalkan data
                    </p>

                    <div className="my-5">
                      <div className="text-2xl sm:text-3xl font-black text-slate-900">Rp249.000</div>
                      <span className="text-xs text-slate-500 font-medium">/bulan</span>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="text-slate-900 font-bold">•</span>
                        <span>Semua fitur Starter</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-900 font-bold">•</span>
                        <span>Forecast permintaan &amp; stockout</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-900 font-bold">•</span>
                        <span>Cashflow forecast &amp; reorder</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-300/60">
                    <button className="w-full py-2 bg-white hover:bg-slate-50 text-slate-900 rounded-full text-xs font-bold border border-slate-300 shadow-sm transition">
                      {selectedPlan === 'growth' ? 'Paket Dipilih ✓' : 'Pilih Growth'}
                    </button>
                  </div>
                </div>

                {/* 3. INTELLIGENCE (DIFERENSIASI - HIGHLIGHTED DARK FOREST GREEN CARD) */}
                <div 
                  onClick={() => setSelectedPlan('intelligence')}
                  className={`p-5 rounded-3xl cursor-pointer transition-all flex flex-col justify-between relative bg-[#102d23] text-white border-2 shadow-xl ${
                    selectedPlan === 'intelligence' 
                      ? 'border-[#e5a93c] ring-4 ring-[#e5a93c]/20' 
                      : 'border-[#1e4839] hover:border-[#e5a93c]/50'
                  }`}
                >
                  {/* Differentiation Badge on Top Center */}
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-[#e5a93c] text-slate-950 font-black text-[10px] uppercase tracking-widest px-3.5 py-0.5 rounded-full shadow-md">
                      DIFERENSIASI
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-white mt-1">Intelligence</h3>
                    <p className="text-xs text-emerald-200 mt-1 leading-snug">
                      Butuh decision support
                    </p>

                    <div className="my-5">
                      <div className="text-2xl sm:text-3xl font-black text-[#e5a93c]">Rp399.000</div>
                      <span className="text-xs text-emerald-300 font-medium">/bulan</span>
                    </div>

                    <ul className="space-y-2 text-xs text-emerald-50">
                      <li className="flex items-start gap-2">
                        <span className="text-[#e5a93c] font-bold">•</span>
                        <span>Semua fitur Growth</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#e5a93c] font-bold">•</span>
                        <span>Cash-aware purchasing</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#e5a93c] font-bold">•</span>
                        <span>External signals + penjelasan forecast</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 pt-3 border-t border-emerald-800/80">
                    <button className="w-full py-2 bg-[#e5a93c] hover:bg-[#d99a2c] text-slate-950 rounded-full text-xs font-black shadow-md transition">
                      {selectedPlan === 'intelligence' ? 'Paket Aktif (Rekomendasi)' : 'Pilih Intelligence'}
                    </button>
                  </div>
                </div>

                {/* 4. BUSINESS */}
                <div 
                  onClick={() => setSelectedPlan('business')}
                  className={`p-5 rounded-3xl cursor-pointer transition-all flex flex-col justify-between relative ${
                    selectedPlan === 'business' 
                      ? 'bg-[#d8ece1] border-2 border-forest shadow-md ring-2 ring-forest/20' 
                      : 'bg-[#e7f3ec] border border-[#d2e7dc] hover:bg-[#deefe6]'
                  }`}
                >
                  <div>
                    <h3 className="text-xl font-black text-slate-900">Business</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-snug">
                      Multi-lokasi, operasional kompleks
                    </p>

                    <div className="my-5">
                      <div className="text-2xl sm:text-3xl font-black text-slate-900">Rp799.000</div>
                      <span className="text-xs text-slate-500 font-medium">/bulan • mulai dari</span>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="text-slate-900 font-bold">•</span>
                        <span>Multi-cabang &amp; gudang</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-900 font-bold">•</span>
                        <span>Integrasi marketplace &amp; API</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-slate-900 font-bold">•</span>
                        <span>Approval workflow, audit</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-300/60">
                    <button className="w-full py-2 bg-white hover:bg-slate-50 text-slate-900 rounded-full text-xs font-bold border border-slate-300 shadow-sm transition">
                      {selectedPlan === 'business' ? 'Paket Dipilih ✓' : 'Pilih Business'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Note from Slide */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed text-left">
                <span className="font-bold text-slate-900">Gratis:</span> trial 14 hari + import Excel (jalur akuisisi).{' '}
                <span className="font-bold text-slate-900">Tambahan:</span> add-on cabang, integrasi, enterprise. Harga adalah usulan awal — akan divalidasi lewat willingness-to-pay interview.
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 pt-2 border-t border-[#e1e6e3] flex flex-col sm:flex-row justify-between items-center">
            <div className="text-xs text-gray-500 text-left">
              Bebas batalkan kapan saja • Privasi terjaga sesuai UU PDP No. 27/2022
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsUpgradeModalOpen(false)} className="rounded-full text-xs font-bold">
                Tutup
              </Button>
              <Button 
                onClick={handleExecuteUpgrade}
                className="rounded-full bg-forest text-white hover:bg-forest-light shadow-md shadow-forest/20 text-xs font-bold px-6"
              >
                Konfirmasi Paket {selectedPlan.toUpperCase()}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 2. PUSAT BANTUAN & SUPPORT MODAL (HELP CENTER) */}
      <Dialog open={isHelpModalOpen} onOpenChange={setIsHelpModalOpen}>
        <DialogContent className="max-w-4xl rounded-3xl p-6 sm:p-8 bg-white border border-[#e1e6e3] shadow-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-wider mb-1">
              <HelpCircle className="w-4 h-4 text-forest" /> Pusat Bantuan &amp; Dokumentasi Nexora
            </div>
            <DialogTitle className="text-2xl font-black text-forest">
              Bagaimana Kami Dapat Membantu Anda?
            </DialogTitle>
            <DialogDescription className="text-xs text-gray-500">
              Temukan jawaban seputar operasional kasir POS, parameter machine learning forecasting, dan dukungan teknis langsung.
            </DialogDescription>
          </DialogHeader>

          {/* Help Center Tabs Header */}
          <div className="flex items-center justify-between gap-4 mt-4 pb-3 border-b border-[#e1e6e3]">
            <div className="flex items-center gap-2">
              {[
                { id: 'faq', label: 'Tanya Jawab (FAQ)', icon: <BookOpen className="w-3.5 h-3.5" /> },
                { id: 'guide', label: 'Panduan Operasional (SOP)', icon: <FileText className="w-3.5 h-3.5" /> },
                { id: 'contact', label: 'Hubungi Customer Support', icon: <MessageCircle className="w-3.5 h-3.5" /> },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setHelpTab(t.id as any)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                    helpTab === t.id
                      ? 'bg-forest text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            <div className="relative hidden sm:block w-60">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari topik bantuan..."
                value={helpSearch}
                onChange={(e) => setHelpSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1 bg-[#f8faf9] border border-[#e1e6e3] rounded-full text-xs outline-none focus:border-forest"
              />
            </div>
          </div>

          {/* TAB 1: FAQ ACCORDION */}
          {helpTab === 'faq' && (
            <div className="space-y-3 my-4">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div 
                    key={idx} 
                    className="border border-[#e1e6e3] rounded-2xl p-4 bg-[#f8faf9] transition-all hover:border-forest/30"
                  >
                    <button 
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-left gap-3"
                    >
                      <span className="text-xs font-bold text-forest">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-forest transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="mt-2.5 pt-2.5 border-t border-[#e1e6e3]/60 text-xs text-gray-600 leading-relaxed animate-in fade-in">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: OPERATIONAL GUIDES (SOP) */}
          {helpTab === 'guide' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
              {[
                { title: 'Panduan Kasir: Membuka & Menutup Shift POS', desc: 'Langkah mencatat modal laci awal, transaksi offline, dan menghitung variance selisih fisik saat tutup kasir.' },
                { title: 'Panduan Decision Engine: Memahami Sinyal P0 Restock', desc: 'Cara membaca lead time supplier, Days of Coverage, dan mengeksekusi Purchase Order dengan proteksi cashflow.' },
                { title: 'Panduan Stok Opname: Rekonsiliasi Selisih Fisik', desc: 'Prosedur menghitung stok fisik di rak toko dan mencatat alasan kerusakan atau sampel untuk audit log.' },
                { title: 'Panduan Import: Migrasi Katalog dari POS Lama', desc: 'Tutorial mengunggah spreadsheet Excel dari Moka, Majoo, atau Pawoon dengan auto-mapping kolom AI.' },
              ].map((g, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] space-y-2 hover:border-forest transition-all">
                  <div className="w-8 h-8 rounded-xl bg-forest-soft text-forest flex items-center justify-center font-bold text-xs">
                    0{idx + 1}
                  </div>
                  <h4 className="text-xs font-bold text-forest leading-snug">{g.title}</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed">{g.desc}</p>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: CONTACT & TICKET SUBMISSION */}
          {helpTab === 'contact' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
              {/* Direct Channels */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-forest uppercase tracking-wider">Kanal Bantuan Cepat</h4>
                
                <a 
                  href="https://wa.me/6281234567890" 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3.5 hover:bg-emerald-100/70 transition-all block"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-950">WhatsApp CS Live Agent</div>
                    <div className="text-[11px] text-emerald-700">Respons cepat rata-rata &lt; 5 menit (08.00 - 22.00 WIB)</div>
                  </div>
                </a>

                <div className="p-4 rounded-2xl bg-gray-50 border border-[#e1e6e3] flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-forest text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-forest">Email Dukungan Teknis</div>
                    <div className="text-[11px] text-gray-500">support@nexora.id • Bantuan investigasi data &amp; integrasi API</div>
                  </div>
                </div>
              </div>

              {/* Submit Ticket Form */}
              <form onSubmit={handleSendTicket} className="p-4 rounded-2xl bg-[#f8faf9] border border-[#e1e6e3] space-y-3">
                <h4 className="text-xs font-bold text-forest uppercase tracking-wider">Kirim Tiket Kendala</h4>
                {ticketSent ? (
                  <div className="py-6 text-center space-y-2 text-emerald-700 font-bold text-xs bg-emerald-50 rounded-xl border border-emerald-200">
                    <CheckCircle2 className="w-6 h-6 mx-auto text-emerald-600" />
                    <span>Tiket bantuan terkirim! Tim kami akan segera menghubungi email Anda.</span>
                  </div>
                ) : (
                  <>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-700">Subjek Kendala</label>
                      <Input 
                        placeholder="cth: Selisih stok fisik pada Kopi Arabica" 
                        value={ticketSubject}
                        onChange={(e) => setTicketSubject(e.target.value)}
                        className="h-8 text-xs bg-white rounded-lg"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-700">Rincian Pertanyaan / Kendala</label>
                      <Textarea 
                        placeholder="Jelaskan detail kendala yang dialami..." 
                        value={ticketMessage}
                        onChange={(e) => setTicketMessage(e.target.value)}
                        rows={3}
                        className="text-xs bg-white rounded-lg resize-none"
                        required
                      />
                    </div>
                    <Button 
                      type="submit"
                      className="w-full h-8 rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light gap-1.5"
                    >
                      <Send className="w-3 h-3" /> Kirim Tiket
                    </Button>
                  </>
                )}
              </form>
            </div>
          )}

          <DialogFooter className="pt-2 border-t border-[#e1e6e3]">
            <Button 
              variant="outline" 
              onClick={() => setIsHelpModalOpen(false)} 
              className="rounded-full text-xs font-bold"
            >
              Tutup Pusat Bantuan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
