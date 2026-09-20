export type CalendarEventType = 
  | 'holiday'          // Tanggal Merah & Cuti Bersama
  | 'external_event'   // Festival, Cuaca, Pameran, Trend Pasar
  | 'payday_surge'     // Lonjakan Tanggal Gajian (25-30)
  | 'po_arrival'       // Pengiriman / Pasokan PO Masuk
  | 'cashflow_due'     // Jatuh Tempo Kas, Sewa, Gaji, Listrik, Utang Dagang
  | 'operational';     // Stock Opname, Audit, Maintenance

export interface CalendarEvent {
  id: string;
  title: string;
  type: CalendarEventType;
  date: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  category?: string; // e.g., 'Bahan Pokok', 'Minuman', 'Operasional', 'Keuangan'
  impactPercent?: number; // Estimasi kenaikan/penurunan demand (%)
  impactDescription?: string;
  financialAmount?: number; // Nilai kas jika terkait pengeluaran/tagihan
  priority?: 'low' | 'medium' | 'high' | 'critical';
  description?: string;
  operationalAdvice?: string;
  isCustom?: boolean; // User created
  referenceId?: string; // ID of PO or CashFlow
}

/**
 * Dataset Hari Libur Nasional & Cuti Bersama Indonesia (2025 - 2027)
 * Berdasarkan SKB 3 Menteri dan kalender nasional
 */
export const INDONESIAN_HOLIDAYS_DATA: Omit<CalendarEvent, 'id'>[] = [
  // 2025
  {
    title: 'Tahun Baru 2025 Masehi',
    type: 'holiday',
    date: '2025-01-01',
    category: 'Semua Kategori',
    impactPercent: 35,
    impactDescription: 'Peningkatan konsumsi makanan ringan & minuman saat pergantian tahun',
    priority: 'high',
    operationalAdvice: 'Siapkan stok es batu, minuman siap saji, dan cemilan H-2.'
  },
  {
    title: 'Isra Mi\'raj Nabi Muhammad SAW',
    type: 'holiday',
    date: '2025-01-27',
    category: 'Bahan Pokok',
    impactPercent: 15,
    impactDescription: 'Hari libur nasional keagamaan',
    priority: 'medium',
    operationalAdvice: 'Penyesuaian jadwal buka toko dan kesiapan staf shift pagi.'
  },
  {
    title: 'Tahun Baru Imlek 2576 Kongzili',
    type: 'holiday',
    date: '2025-01-29',
    category: 'Makanan & Bingkisan',
    impactPercent: 30,
    impactDescription: 'Lonjakan belanja kue, buah, dan hampers keluarga',
    priority: 'high',
    operationalAdvice: 'Sediakan stok produk kemasan kaleng dan snack premium.'
  },
  {
    title: 'Hari Suci Nyepi (Tahun Baru Saka 1947)',
    type: 'holiday',
    date: '2025-03-29',
    category: 'Operasional',
    impactPercent: -10,
    impactDescription: 'Aktivitas pengiriman logistik libur di area tertentu',
    priority: 'low',
    operationalAdvice: 'Pemesanan supplier dimajukan H-3 sebelum ekspedisi libur.'
  },
  {
    title: 'Hari Raya Idul Fitri 1446 H (Hari 1)',
    type: 'holiday',
    date: '2025-03-31',
    endDate: '2025-04-01',
    category: 'Bahan Pokok & Makanan',
    impactPercent: 65,
    impactDescription: 'Puncak belanja tahunan untuk sembako, sirup, biskuit kaleng, dan daging',
    priority: 'critical',
    operationalAdvice: 'Wajib eksekusi PO restock besar H-14 sebelum supplier tutup operasional mudik.'
  },
  {
    title: 'Cuti Bersama Idul Fitri 1446 H',
    type: 'holiday',
    date: '2025-04-02',
    endDate: '2025-04-07',
    category: 'Minuman & Snack',
    impactPercent: 40,
    impactDescription: 'Trafik toko dan resto ramai wisatawan lokal',
    priority: 'high',
    operationalAdvice: 'Pertahankan stok minuman dingin dan bahan baku fast-moving.'
  },
  {
    title: 'Wafat Yesus Kristus',
    type: 'holiday',
    date: '2025-04-18',
    category: 'Retail Umum',
    impactPercent: 20,
    impactDescription: 'Long weekend paskah',
    priority: 'medium',
    operationalAdvice: 'Persiapan lonjakan pelanggan akhir pekan panjang.'
  },
  {
    title: 'Hari Buruh Internasional',
    type: 'holiday',
    date: '2025-05-01',
    category: 'Retail Umum',
    impactPercent: 15,
    impactDescription: 'Hari libur nasional',
    priority: 'low',
    operationalAdvice: 'Jadwal kerja karyawan disesuaikan ketentuan lembur libur nasional.'
  },
  {
    title: 'Hari Raya Waisak 2569 BE',
    type: 'holiday',
    date: '2025-05-12',
    category: 'Retail Umum',
    impactPercent: 15,
    priority: 'low'
  },
  {
    title: 'Kenaikan Yesus Kristus',
    type: 'holiday',
    date: '2025-05-29',
    category: 'Retail Umum',
    impactPercent: 20,
    impactDescription: 'Potensi long weekend (Harpitnas)',
    priority: 'medium',
    operationalAdvice: 'Siapkan promo bundel akhir pekan.'
  },
  {
    title: 'Hari Lahir Pancasila',
    type: 'holiday',
    date: '2025-06-01',
    category: 'Retail Umum',
    impactPercent: 10,
    priority: 'low'
  },
  {
    title: 'Hari Raya Idul Adha 1446 H',
    type: 'holiday',
    date: '2025-06-06',
    category: 'Bumbu & Bahan Pokok',
    impactPercent: 45,
    impactDescription: 'Kebutuhan bumbu masak, santan, minyak goreng, arang, dan minuman meningkat',
    priority: 'high',
    operationalAdvice: 'Tingkatkan stok bumbu dapur, santan kara, dan kecap manis H-5.'
  },
  {
    title: 'Tahun Baru Islam 1447 H',
    type: 'holiday',
    date: '2025-06-27',
    category: 'Retail Umum',
    impactPercent: 15,
    priority: 'low'
  },
  {
    title: 'Hari Kemerdekaan RI Ke-80',
    type: 'holiday',
    date: '2025-08-17',
    category: 'Minuman & Snack',
    impactPercent: 35,
    impactDescription: 'Aktivitas lomba RT/RW dan karnaval lingkungan mendorong pembelian snack & minuman massal',
    priority: 'high',
    operationalAdvice: 'Sediakan paket grosir minuman kotak/botol dan snack anak.'
  },
  {
    title: 'Maulid Nabi Muhammad SAW',
    type: 'holiday',
    date: '2025-09-05',
    category: 'Bahan Pokok',
    impactPercent: 20,
    priority: 'medium'
  },
  {
    title: 'Hari Raya Natal 2025',
    type: 'holiday',
    date: '2025-12-25',
    category: 'Makanan & Minuman',
    impactPercent: 45,
    impactDescription: 'Libur panjang akhir tahun & perayaan natal keluarga',
    priority: 'high',
    operationalAdvice: 'Stok kopi, sirup, dan paket cemilan dinaikkan 30% sejak pertengahan Desember.'
  },
  {
    title: 'Cuti Bersama Natal 2025',
    type: 'holiday',
    date: '2025-12-26',
    category: 'Retail Umum',
    impactPercent: 30,
    priority: 'medium'
  },

  // 2026
  {
    title: 'Tahun Baru 2026 Masehi',
    type: 'holiday',
    date: '2026-01-01',
    category: 'Minuman & Snack',
    impactPercent: 40,
    impactDescription: 'Lonjakan konsumsi saat pesta tahun baru & libur panjang',
    priority: 'high',
    operationalAdvice: 'Stok arang, minuman bersoda, bumbu saus, dan kopi instan siap.'
  },
  {
    title: 'Isra Mi\'raj Nabi Muhammad SAW',
    type: 'holiday',
    date: '2026-01-16',
    category: 'Retail Umum',
    impactPercent: 15,
    priority: 'medium'
  },
  {
    title: 'Tahun Baru Imlek 2577 Kongzili',
    type: 'holiday',
    date: '2026-02-17',
    category: 'Makanan & Parsel',
    impactPercent: 30,
    impactDescription: 'Belanja keperluan keluarga dan parcel',
    priority: 'high',
    operationalAdvice: 'Pajang produk parsel & buah segar di area kasir.'
  },
  {
    title: 'Hari Raya Idul Fitri 1447 H (Hari 1 & 2)',
    type: 'holiday',
    date: '2026-03-20',
    endDate: '2026-03-21',
    category: 'Bahan Pokok & Makanan',
    impactPercent: 70,
    impactDescription: 'Puncak musim belanja sembako, kue kering, sirup, dan kebutuhan hari raya',
    priority: 'critical',
    operationalAdvice: 'Amankan pasokan dari supplier beras, minyak, dan gula H-20.'
  },
  {
    title: 'Cuti Bersama Idul Fitri 1447 H',
    type: 'holiday',
    date: '2026-03-22',
    endDate: '2026-03-25',
    category: 'Minuman & Fast-Moving',
    impactPercent: 45,
    priority: 'high',
    operationalAdvice: 'Optimalkan sistem kasir POS offline queue jika trafik padat.'
  },
  {
    title: 'Hari Suci Nyepi (Saka 1948)',
    type: 'holiday',
    date: '2026-03-19',
    category: 'Operasional',
    impactPercent: -5,
    priority: 'low'
  },
  {
    title: 'Wafat Yesus Kristus (Jumat Agung)',
    type: 'holiday',
    date: '2026-04-03',
    category: 'Retail Umum',
    impactPercent: 20,
    priority: 'medium'
  },
  {
    title: 'Hari Buruh Internasional',
    type: 'holiday',
    date: '2026-05-01',
    category: 'Retail Umum',
    impactPercent: 15,
    priority: 'low'
  },
  {
    title: 'Kenaikan Yesus Kristus',
    type: 'holiday',
    date: '2026-05-14',
    category: 'Retail Umum',
    impactPercent: 20,
    priority: 'medium'
  },
  {
    title: 'Hari Raya Idul Adha 1447 H',
    type: 'holiday',
    date: '2026-05-27',
    category: 'Bumbu & Minyak',
    impactPercent: 45,
    impactDescription: 'Kenaikan demand bumbu rendang, santan, garam, dan minyak goreng',
    priority: 'high',
    operationalAdvice: 'Siapkan paket bumbu dapur komplit di dekat pintu masuk.'
  },
  {
    title: 'Hari Raya Waisak 2570 BE',
    type: 'holiday',
    date: '2026-05-31',
    category: 'Retail Umum',
    impactPercent: 15,
    priority: 'low'
  },
  {
    title: 'Hari Lahir Pancasila',
    type: 'holiday',
    date: '2026-06-01',
    category: 'Retail Umum',
    impactPercent: 15,
    priority: 'low'
  },
  {
    title: 'Tahun Baru Islam 1448 H',
    type: 'holiday',
    date: '2026-06-16',
    category: 'Retail Umum',
    impactPercent: 15,
    priority: 'low'
  },
  {
    title: 'Hari Kemerdekaan RI Ke-81',
    type: 'holiday',
    date: '2026-08-17',
    category: 'Minuman & Snack',
    impactPercent: 40,
    impactDescription: 'Perayaan kemerdekaan serentak di seluruh Indonesia',
    priority: 'high',
    operationalAdvice: 'Stok minuman kartonan dan snack kemasan pesta.'
  },
  {
    title: 'Maulid Nabi Muhammad SAW',
    type: 'holiday',
    date: '2026-08-25',
    category: 'Bahan Pokok',
    impactPercent: 20,
    priority: 'medium'
  },
  {
    title: 'Hari Pahlawan Nasional',
    type: 'holiday',
    date: '2026-11-10',
    category: 'Retail Umum',
    impactPercent: 10,
    priority: 'low'
  },
  {
    title: 'Hari Raya Natal 2026',
    type: 'holiday',
    date: '2026-12-25',
    category: 'Makanan & Minuman',
    impactPercent: 50,
    impactDescription: 'Libur panjang akhir tahun & perayaan natal',
    priority: 'high',
    operationalAdvice: 'Persiapkan inventori akhir tahun dan amankan stok kopi premium.'
  },
  {
    title: 'Cuti Bersama Natal 2026',
    type: 'holiday',
    date: '2026-12-26',
    category: 'Retail Umum',
    impactPercent: 35,
    priority: 'medium'
  },

  // 2027
  {
    title: 'Tahun Baru 2027 Masehi',
    type: 'holiday',
    date: '2027-01-01',
    category: 'Minuman & Snack',
    impactPercent: 40,
    priority: 'high'
  },
  {
    title: 'Tahun Baru Imlek 2578 Kongzili',
    type: 'holiday',
    date: '2027-02-06',
    category: 'Makanan & Hadiah',
    impactPercent: 30,
    priority: 'high'
  },
  {
    title: 'Hari Raya Idul Fitri 1448 H',
    type: 'holiday',
    date: '2027-03-10',
    endDate: '2027-03-11',
    category: 'Bahan Pokok',
    impactPercent: 70,
    priority: 'critical'
  }
];

/**
 * Event Eksternal & Tren Pasar Khusus (Festival, Cuaca, Harbolnas)
 */
export const EXTERNAL_MARKET_EVENTS: Omit<CalendarEvent, 'id'>[] = [
  {
    title: 'Pekan Raya Jakarta (PRJ Kemayoran)',
    type: 'external_event',
    date: '2026-06-12',
    endDate: '2026-07-14',
    category: 'Minuman & Makanan Ringan',
    impactPercent: 25,
    impactDescription: 'Tingginya antusiasme belanja warga Jabodetabek',
    priority: 'medium',
    operationalAdvice: 'Sediakan bundling snack & minuman kemasan take-away.'
  },
  {
    title: 'Festival Kuliner Nusantara & Kopi',
    type: 'external_event',
    date: '2026-09-15',
    endDate: '2026-09-22',
    category: 'Minuman (Kopi)',
    impactPercent: 35,
    impactDescription: 'Minat konsumsi kopi artisan & olahan biji kopi meningkat pesat',
    priority: 'high',
    operationalAdvice: 'Tingkatkan stok Kopi Arabica 250g & Kopi Robusta sebesar +40%.'
  },
  {
    title: 'Puncak Musim Penghujan (Monsoon)',
    type: 'external_event',
    date: '2026-10-15',
    endDate: '2026-12-15',
    category: 'Bahan Pokok & Minuman Panas',
    impactPercent: 20,
    impactDescription: 'Kenaikan penjualan minuman hangat, teh celup, mi instan, dan jas hujan',
    priority: 'medium',
    operationalAdvice: 'Stok mi kuah & kopi sachet ditambah. Antisipasi potensi keterlambatan kurir 1-2 hari.'
  },
  {
    title: 'Harbolnas 10.10 Promo Flash',
    type: 'external_event',
    date: '2026-10-10',
    category: 'Semua Kategori',
    impactPercent: 25,
    impactDescription: 'Tren belanja konsumen e-commerce dan offline ikut terdorong promo',
    priority: 'medium',
    operationalAdvice: 'Buat paket hemat sembako atau promo beli 2 gratis 1 di kasir POS.'
  },
  {
    title: 'Harbolnas 11.11 Mega Sale',
    type: 'external_event',
    date: '2026-11-11',
    category: 'Semua Kategori',
    impactPercent: 30,
    impactDescription: 'Volume transaksi e-commerce dan ritel mencapai rekor bulanan',
    priority: 'high',
    operationalAdvice: 'Pastikan koneksi printer kasir & cadangan stok fast-moving siap.'
  },
  {
    title: 'Harbolnas 12.12 Year End Grand Sale',
    type: 'external_event',
    date: '2026-12-12',
    category: 'Semua Kategori',
    impactPercent: 35,
    priority: 'high'
  }
];

/**
 * Menghasilkan event rutin bulanan:
 * - 1st: Bayar Sewa Tempat (Rent)
 * - 5th: Bayar Tagihan Utilitas (PLN / PDAM)
 * - 15th: Jadwal Stock Opname Tengah Bulan (Audit Fisik Gudang)
 * - 25th - 30th: Periode Gajian (Payday Surge +30% Sales) & Payroll Staf
 * - Akhir Bulan: Tutup Buku & Opname Akhir Bulan
 */
export function generateMonthlyRecurringEvents(year: number, month: number): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  const monthStr = (month + 1).toString().padStart(2, '0');
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 1. Pembayaran Sewa Ruko / Toko (Tgl 1)
  events.push({
    id: `rent-${year}-${monthStr}-01`,
    title: 'Jatuh Tempo: Sewa Tempat Usaha',
    type: 'cashflow_due',
    date: `${year}-${monthStr}-01`,
    category: 'Keuangan (Kas Keluar)',
    financialAmount: 5000000,
    priority: 'high',
    description: 'Pembayaran rutin sewa lokasi toko bulanan.',
    operationalAdvice: 'Pastikan saldo kas operasional di rekening utama mencukupi di atas buffer minimum Rp 20jt.'
  });

  // 2. Tagihan Utilitas Listrik & Air (Tgl 5)
  events.push({
    id: `util-${year}-${monthStr}-05`,
    title: 'Jatuh Tempo: Tagihan Listrik & Utilitas (PLN/Air)',
    type: 'cashflow_due',
    date: `${year}-${monthStr}-05`,
    category: 'Keuangan (Kas Keluar)',
    financialAmount: 1500000,
    priority: 'medium',
    description: 'Pembayaran listrik daya 3500VA untuk showcase pendingin dan operasional toko.',
    operationalAdvice: 'Lakukan pembayaran sebelum tanggal 10 untuk menghindari denda keterlambatan PLN.'
  });

  // 3. Stock Opname Tengah Bulan (Tgl 15)
  events.push({
    id: `opname-mid-${year}-${monthStr}-15`,
    title: 'Audit Stok: Stock Opname Tengah Bulan',
    type: 'operational',
    date: `${year}-${monthStr}-15`,
    category: 'Operasional Gudang',
    priority: 'medium',
    description: 'Pencocokan fisik stok item fast moving (Kopi, Minyak, Mie, Minuman) dengan sistem Nexora.',
    operationalAdvice: 'Lakukan audit setelah jam tutup toko untuk menghindari selisih data transaksi kasir.'
  });

  // 4. Payroll & Penggajian Karyawan (Tgl 25)
  events.push({
    id: `salary-${year}-${monthStr}-25`,
    title: 'Jadwal Payroll: Gaji Karyawan Toko & Kasir',
    type: 'cashflow_due',
    date: `${year}-${monthStr}-25`,
    category: 'Keuangan (Payroll)',
    financialAmount: 8000000,
    priority: 'high',
    description: 'Pencairan gaji bulanan untuk staf toko dan kasir.',
    operationalAdvice: 'Transfer payroll tepat waktu untuk menjaga motivasi dan retensi karyawan.'
  });

  // 5. Lonjakan Belanja Tanggal Gajian (Payday Surge 25 - 30)
  events.push({
    id: `payday-surge-${year}-${monthStr}-25`,
    title: 'Periode Gajian Nasional (Payday Sales Surge)',
    type: 'payday_surge',
    date: `${year}-${monthStr}-25`,
    endDate: `${year}-${monthStr}-${Math.min(daysInMonth, 30)}`,
    category: 'Semua Kategori (Puncak Penjualan)',
    impactPercent: 30,
    impactDescription: 'Kenaikan drastis daya beli masyarakat setelah penerimaan gaji bulanan',
    priority: 'high',
    operationalAdvice: 'Periksa ketersediaan stok sembako kemasan besar (Beras 5kg, Minyak 2L) dan jajanan premium.'
  });

  // 6. Tutup Buku & Opname Akhir Bulan
  const lastDayStr = daysInMonth.toString().padStart(2, '0');
  events.push({
    id: `opname-end-${year}-${monthStr}-${lastDayStr}`,
    title: 'Tutup Buku & Stock Opname Akhir Bulan',
    type: 'operational',
    date: `${year}-${monthStr}-${lastDayStr}`,
    category: 'Operasional & Keuangan',
    priority: 'high',
    description: 'Rekonsiliasi total penjualan bulanan, margin laba kotor, dan validasi inventori akhir.',
    operationalAdvice: 'Unduh laporan laba rugi bulanan di menu Laporan Bisnis untuk evaluasi kinerja.'
  });

  return events;
}

/**
 * Mengambil semua event kalender untuk periode bulan tertentu
 */
export function getCalendarEventsForMonth(year: number, month: number): CalendarEvent[] {
  const monthStr = (month + 1).toString().padStart(2, '0');
  const prefix = `${year}-${monthStr}`;

  // Filter Holidays
  const holidays = INDONESIAN_HOLIDAYS_DATA
    .filter(h => {
      if (h.date.startsWith(prefix)) return true;
      if (h.endDate && h.endDate.startsWith(prefix)) return true;
      return false;
    })
    .map((h, idx) => ({
      ...h,
      id: `hol-${h.date}-${idx}`
    }));

  // Filter External Events
  const marketEvents = EXTERNAL_MARKET_EVENTS
    .filter(e => {
      if (e.date.startsWith(prefix)) return true;
      if (e.endDate) {
        const start = new Date(e.date);
        const end = new Date(e.endDate);
        const currentMonthStart = new Date(year, month, 1);
        const currentMonthEnd = new Date(year, month + 1, 0);
        return start <= currentMonthEnd && end >= currentMonthStart;
      }
      return false;
    })
    .map((e, idx) => ({
      ...e,
      id: `ext-${e.date}-${idx}`
    }));

  // Generate Recurring Business Events
  const recurring = generateMonthlyRecurringEvents(year, month);

  return [...holidays, ...marketEvents, ...recurring];
}
