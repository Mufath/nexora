import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const id = (await params).id;

    const po = await prisma.purchaseOrder.findFirst({
      where: { id, businessId },
      include: {
        supplier: true,
        items: {
          include: { product: true }
        }
      }
    });

    if (!po) {
      return NextResponse.json({ success: false, error: 'PO not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: po });
  } catch (error) {
    console.error('Get PO error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const id = (await params).id;
    const body = await request.json();
    const { status } = body;

    const po = await prisma.purchaseOrder.updateMany({
      where: { id, businessId },
      data: { status }
    });

    if (po.count === 0) {
      return NextResponse.json({ success: false, error: 'PO not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'PO updated successfully' });
  } catch (error) {
    console.error('Update PO error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
