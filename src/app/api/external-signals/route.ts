import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const signals = await prisma.externalSignal.findMany({
      where: { businessId },
      orderBy: { date: 'desc' }
    });

    return NextResponse.json({ success: true, data: signals });
  } catch (error) {
    console.error('Get external signals error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { title, source, type, description, relevance, impactEstimate, date } = body;

    const signalTitle = title || source || 'Sinyal Pasar';
    if (!signalTitle || !type) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const signal = await prisma.externalSignal.create({
      data: {
        businessId,
        title: signalTitle,
        type,
        description: description || '',
        relevance: relevance ? parseFloat(relevance) : 80,
        impactEstimate: impactEstimate ? parseFloat(impactEstimate) : 15,
        date: date ? new Date(date) : new Date()
      }
    });

    return NextResponse.json({ success: true, data: signal }, { status: 201 });
  } catch (error) {
    console.error('Create external signal error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
