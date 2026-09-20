import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');

    const recommendations = await prisma.recommendation.findMany({
      where: {
        businessId,
        ...(status && { status }),
        ...(priority && { priority })
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ success: true, data: recommendations });
  } catch (error) {
    console.error('Get recommendations error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    // Mock generating a new recommendation
    const recommendation = await prisma.recommendation.create({
      data: {
        businessId,
        type: 'restock',
        status: 'Pending',
        priority: 'P1',
        title: 'Restock Kopi Susu Aren',
        description: 'Restock Kopi Susu Aren urgently based on current low inventory levels.',
        reasoning: 'Buffer stok tersisa 1.8 hari penjualan',
        action: 'Pesan 50 kg ke Supplier Utama',
        quantity: 50,
        estimatedCost: 4500000,
        cashImpact: -4500000,
        confidence: 'High'
      }
    });

    return NextResponse.json({ success: true, data: recommendation }, { status: 201 });
  } catch (error) {
    console.error('Generate recommendation error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
