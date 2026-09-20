import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');

    const forecasts = await prisma.forecast.findMany({
      where: {
        product: { businessId },
        ...(productId && { productId })
      },
      include: {
        product: true
      },
      orderBy: { date: 'asc' }
    });

    return NextResponse.json({ success: true, data: forecasts });
  } catch (error) {
    console.error('Get forecasts error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    // Mock generation/refreshing of forecasts
    // A real implementation would call a decision engine or AI model
    
    // Create a dummy forecast for each active product
    const products = await prisma.product.findMany({
      where: { businessId, status: 'ACTIVE' }
    });

    const createdForecasts = [];
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);

    for (const product of products) {
      const forecast = await prisma.forecast.create({
        data: {
          businessId,
          productId: product.id,
          date: nextMonth,
          predictedValue: Math.floor(Math.random() * 50) + 10,
          confidence: 'High',
          method: 'Prophet + ARIMA Ensemble'
        }
      });
      createdForecasts.push(forecast);
    }

    return NextResponse.json({ success: true, data: createdForecasts, message: 'Forecasts generated successfully' }, { status: 201 });
  } catch (error) {
    console.error('Generate forecasts error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
