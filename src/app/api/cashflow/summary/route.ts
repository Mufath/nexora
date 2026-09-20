import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    
    // Get all cashflow to calculate current cash (balance)
    const allCashflow = await prisma.cashFlow.aggregate({
      where: { businessId },
      _sum: {
        amount: true
      }
    });
    
    // Calculate precise current cash by IN and OUT types
    const cashIn = await prisma.cashFlow.aggregate({
      where: { businessId, type: 'IN' },
      _sum: { amount: true }
    });
    
    const cashOut = await prisma.cashFlow.aggregate({
      where: { businessId, type: 'OUT' },
      _sum: { amount: true }
    });
    
    const currentCash = (cashIn._sum.amount || 0) - (cashOut._sum.amount || 0);

    // Get this month's stats
    const monthIn = await prisma.cashFlow.aggregate({
      where: { businessId, type: 'IN', date: { gte: startOfMonth } },
      _sum: { amount: true }
    });

    const monthOut = await prisma.cashFlow.aggregate({
      where: { businessId, type: 'OUT', date: { gte: startOfMonth } },
      _sum: { amount: true }
    });

    // Mock projected minimum based on average monthly expenses
    const projectedMinimum = 5000000; 
    const reserveStatus = currentCash >= projectedMinimum ? 'HEALTHY' : 'LOW';

    return NextResponse.json({
      success: true,
      data: {
        currentCash,
        thisMonth: {
          in: monthIn._sum.amount || 0,
          out: monthOut._sum.amount || 0
        },
        projectedMinimum,
        reserveStatus
      }
    });
  } catch (error) {
    console.error('Get cashflow summary error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
