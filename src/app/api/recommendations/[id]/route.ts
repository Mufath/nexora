import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const id = (await params).id;
    const body = await request.json();
    const { status, reason } = body;

    if (!status) {
      return NextResponse.json({ success: false, error: 'Status is required' }, { status: 400 });
    }

    const dataPayload: any = {};
    if (reason) dataPayload.reason = reason;

    const recommendation = await prisma.recommendation.updateMany({
      where: { id, businessId },
      data: {
        status,
        ...(reason && { data: JSON.stringify(dataPayload) })
      }
    });

    if (recommendation.count === 0) {
      return NextResponse.json({ success: false, error: 'Recommendation not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Recommendation updated successfully' });
  } catch (error) {
    console.error('Update recommendation error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
