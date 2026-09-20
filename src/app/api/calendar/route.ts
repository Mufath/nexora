import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';
import { getCalendarEventsForMonth, CalendarEvent } from '@/services/calendar-events';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const yearParam = searchParams.get('year');
    const monthParam = searchParams.get('month'); // 0-indexed (0 = Jan, 11 = Dec) or 1-indexed

    const now = new Date();
    const year = yearParam ? parseInt(yearParam, 10) : now.getFullYear();
    const month = monthParam !== null ? parseInt(monthParam, 10) : now.getMonth();

    // 1. Get static holidays, market events, and recurring operational/cashflow milestones
    const staticEvents = getCalendarEventsForMonth(year, month);

    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month + 1, 0, 23, 59, 59, 999);

    // 2. Fetch custom External Signals from database
    const dbSignals = await prisma.externalSignal.findMany({
      where: {
        businessId,
        date: {
          gte: new Date(year, month - 1, 1), // slight buffer for spanning events
          lte: new Date(year, month + 2, 0)
        }
      },
      orderBy: { date: 'asc' }
    });

    const signalEvents: CalendarEvent[] = dbSignals.map(sig => {
      const d = new Date(sig.date);
      const dateStr = d.toISOString().split('T')[0];
      const endStr = sig.endDate ? new Date(sig.endDate).toISOString().split('T')[0] : undefined;
      
      let evType: CalendarEvent['type'] = 'external_event';
      if (sig.type === 'holiday') evType = 'holiday';
      else if (sig.type === 'weather') evType = 'external_event';

      return {
        id: `db-sig-${sig.id}`,
        title: sig.title,
        type: evType,
        date: dateStr,
        endDate: endStr,
        category: sig.category || 'Sinyal Pasar',
        impactPercent: sig.impactEstimate || 0,
        impactDescription: `Estimasi pengaruh ${sig.impactEstimate > 0 ? '+' : ''}${sig.impactEstimate}% pada volume penjualan`,
        priority: (sig.relevance && sig.relevance > 80) ? 'high' : 'medium',
        description: sig.description || undefined,
        isCustom: true
      };
    });

    // 3. Fetch Purchase Orders with expected arrival dates in this month
    const purchaseOrders = await prisma.purchaseOrder.findMany({
      where: {
        businessId,
        expectedArrival: {
          gte: monthStart,
          lte: monthEnd
        }
      },
      include: {
        supplier: true,
        items: {
          include: {
            product: true
          }
        }
      },
      orderBy: { expectedArrival: 'asc' }
    });

    const poEvents: CalendarEvent[] = purchaseOrders.map(po => {
      const arrivalDate = po.expectedArrival ? new Date(po.expectedArrival).toISOString().split('T')[0] : new Date(po.createdAt).toISOString().split('T')[0];
      const itemCount = po.items.reduce((sum, item) => sum + item.quantity, 0);
      const productNames = po.items.map(i => i.product.name).join(', ') || 'Bahan Baku';

      return {
        id: `po-${po.id}`,
        title: `Penerimaan Pasokan: ${po.poNumber}`,
        type: 'po_arrival',
        date: arrivalDate,
        category: `Supplier: ${po.supplier.name}`,
        financialAmount: po.totalAmount,
        priority: po.status === 'Draft' ? 'medium' : 'high',
        description: `Pengiriman ${itemCount} unit produk (${productNames}) dari ${po.supplier.name}. Status: ${po.status}.`,
        operationalAdvice: 'Siapkan staf penerima barang di gudang dan lakukan pemeriksaan kesesuaian fisik (QC).',
        referenceId: po.id
      };
    });

    // 4. Combine all events, de-duplicate, and sort chronologically
    const allEvents = [...staticEvents, ...signalEvents, ...poEvents];
    
    // Sort chronologically by date
    allEvents.sort((a, b) => a.date.localeCompare(b.date));

    return NextResponse.json({
      success: true,
      data: {
        year,
        month,
        events: allEvents,
        summary: {
          totalEvents: allEvents.length,
          holidaysCount: allEvents.filter(e => e.type === 'holiday').length,
          externalEventsCount: allEvents.filter(e => e.type === 'external_event').length,
          poArrivalsCount: allEvents.filter(e => e.type === 'po_arrival').length,
          cashflowDueCount: allEvents.filter(e => e.type === 'cashflow_due').length,
          totalScheduledLiabilities: allEvents
            .filter(e => e.type === 'cashflow_due' && e.financialAmount)
            .reduce((sum, e) => sum + (e.financialAmount || 0), 0)
        }
      }
    });
  } catch (error) {
    console.error('Calendar GET error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { title, type, date, endDate, category, impactEstimate, description, relevance } = body;

    if (!title || !date) {
      return NextResponse.json({ success: false, error: 'Judul dan tanggal wajib diisi' }, { status: 400 });
    }

    const signalType = type === 'holiday' ? 'holiday' : (type === 'weather' ? 'weather' : 'event');

    const created = await prisma.externalSignal.create({
      data: {
        businessId,
        title,
        type: signalType,
        date: new Date(date),
        endDate: endDate ? new Date(endDate) : null,
        category: category || 'Umum',
        impactEstimate: impactEstimate ? parseFloat(impactEstimate) : 0,
        relevance: relevance ? parseFloat(relevance) : 80,
        description: description || '',
        status: 'Active'
      }
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    console.error('Calendar POST error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    // Strip "db-sig-" prefix if present
    const cleanId = id.replace('db-sig-', '');

    await prisma.externalSignal.deleteMany({
      where: {
        id: cleanId,
        businessId
      }
    });

    return NextResponse.json({ success: true, message: 'Event berhasil dihapus' });
  } catch (error) {
    console.error('Calendar DELETE error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
