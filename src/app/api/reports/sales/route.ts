import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const startDateStr = searchParams.get('startDate');
    const endDateStr = searchParams.get('endDate');

    const startDate = startDateStr ? new Date(startDateStr) : new Date(new Date().setDate(new Date().getDate() - 30));
    const endDate = endDateStr ? new Date(endDateStr) : new Date();

    const transactions = await prisma.transaction.findMany({
      where: {
        businessId,
        status: 'Completed',
        date: {
          gte: startDate,
          lte: endDate
        }
      },
      include: {
        items: {
          include: { product: true }
        }
      },
      orderBy: { date: 'asc' }
    });

    const productBreakdown: Record<string, { name: string, quantity: number, revenue: number }> = {};
    const dailyTotals: Record<string, number> = {};

    let totalRevenue = 0;

    transactions.forEach(tx => {
      totalRevenue += tx.total;
      const dateKey = tx.date.toISOString().split('T')[0];
      dailyTotals[dateKey] = (dailyTotals[dateKey] || 0) + tx.total;

      tx.items.forEach(item => {
        if (!productBreakdown[item.productId]) {
          productBreakdown[item.productId] = {
            name: item.product.name,
            quantity: 0,
            revenue: 0
          };
        }
        productBreakdown[item.productId].quantity += item.quantity;
        productBreakdown[item.productId].revenue += (item.quantity * item.unitPrice) - item.discount;
      });
    });

    return NextResponse.json({
      success: true,
      data: {
        totalRevenue,
        transactionCount: transactions.length,
        dailyTotals: Object.entries(dailyTotals).map(([date, total]) => ({ date, total })),
        productBreakdown: Object.values(productBreakdown).sort((a, b) => b.revenue - a.revenue)
      }
    });
  } catch (error) {
    console.error('Get sales report error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
