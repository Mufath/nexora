import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const purchaseOrders = await prisma.purchaseOrder.findMany({
      where: { businessId },
      include: {
        supplier: true,
        items: true
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ success: true, data: purchaseOrders });
  } catch (error) {
    console.error('Get purchase orders error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { supplierId, items, poNumber } = body;

    if (!supplierId || !items || !items.length) {
      return NextResponse.json({ success: false, error: 'Supplier and items are required' }, { status: 400 });
    }

    const totalAmount = items.reduce((sum: number, item: any) => sum + (item.quantity * item.unitPrice), 0);
    const generatedPoNumber = poNumber || `PO-${Date.now().toString().slice(-6)}`;

    const po = await prisma.purchaseOrder.create({
      data: {
        poNumber: generatedPoNumber,
        businessId,
        supplierId,
        status: 'Sent',
        totalAmount,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            subtotal: item.quantity * item.unitPrice
          }))
        }
      },
      include: { items: true, supplier: true }
    });

    return NextResponse.json({ success: true, data: po }, { status: 201 });
  } catch (error) {
    console.error('Create PO error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
