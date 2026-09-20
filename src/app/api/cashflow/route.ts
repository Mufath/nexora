import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    
    const whereClause: any = { businessId };
    
    if (startDate || endDate) {
      whereClause.date = {};
      if (startDate) whereClause.date.gte = new Date(startDate);
      if (endDate) whereClause.date.lte = new Date(endDate);
    }

    const entries = await prisma.cashFlow.findMany({
      where: whereClause,
      orderBy: { date: 'desc' }
    });

    const totalIn = entries.filter((e: any) => e.type === 'IN').reduce((sum: number, e: any) => sum + e.amount, 0);
    const totalOut = entries.filter((e: any) => e.type === 'OUT').reduce((sum: number, e: any) => sum + e.amount, 0);

    return NextResponse.json({
      success: true,
      data: entries,
      totals: {
        in: totalIn,
        out: totalOut,
        balance: totalIn - totalOut
      }
    });
  } catch (error) {
    console.error('Get cashflow error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { type, amount, category, description, date } = body;

    if (!type || !amount || !category) {
      return NextResponse.json({ success: false, error: 'Type, amount, and category are required' }, { status: 400 });
    }

    const cashflow = await prisma.cashFlow.create({
      data: {
        businessId,
        type,
        amount: parseFloat(amount),
        category,
        description,
        date: date ? new Date(date) : undefined
      }
    });

    return NextResponse.json({ success: true, data: cashflow }, { status: 201 });
  } catch (error) {
    console.error('Create cashflow error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
