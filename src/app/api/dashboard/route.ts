import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Business Health
    const todaysTransactions = await prisma.transaction.aggregate({
      where: {
        businessId,
        date: { gte: today }
      },
      _sum: { total: true },
      _count: { _all: true }
    });

    const cashIn = await prisma.cashFlow.aggregate({
      where: { businessId, type: 'IN' },
      _sum: { amount: true }
    });
    
    const cashOut = await prisma.cashFlow.aggregate({
      where: { businessId, type: 'OUT' },
      _sum: { amount: true }
    });
    
    const currentCash = (cashIn._sum.amount || 0) - (cashOut._sum.amount || 0);

    const inventory = await prisma.inventory.findMany({
      where: { product: { businessId, status: 'Active' } },
      include: { product: true }
    });

    let inventoryValue = 0;
    const inventoryHealth = { critical: 0, low: 0, healthy: 0, overstock: 0 };
    const minStock = 10;

    inventory.forEach(item => {
      inventoryValue += item.onHand * (item.product.costPrice || 0);
      const available = item.onHand - item.reserved;
      if (available <= 0) inventoryHealth.critical++;
      else if (available <= minStock) inventoryHealth.low++;
      else if (available > minStock * 3) inventoryHealth.overstock++;
      else inventoryHealth.healthy++;
    });

    // Recent Data
    const recentRecommendations = await prisma.recommendation.findMany({
      where: { businessId, status: 'Pending' },
      orderBy: { createdAt: 'desc' },
      take: 5
    });

    const recentTransactions = await prisma.transaction.findMany({
      where: { businessId },
      orderBy: { date: 'desc' },
      take: 5,
      include: { items: { include: { product: true } } }
    });

    const lastTransaction = await prisma.transaction.findFirst({
      where: { businessId },
      orderBy: { date: 'desc' }
    });

    return NextResponse.json({
      success: true,
      data: {
        businessHealth: {
          todaysRevenue: todaysTransactions._sum?.total || 0,
          currentCash,
          inventoryValue,
          transactionCount: todaysTransactions._count?._all || 0
        },
        inventoryHealth,
        recentRecommendations,
        recentTransactions,
        dataFreshness: {
          lastTransactionDate: lastTransaction?.date || null,
          lastForecastDate: new Date() // Mock
        }
      }
    });
  } catch (error) {
    console.error('Get dashboard error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
