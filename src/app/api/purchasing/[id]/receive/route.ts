import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const id = (await params).id;

    const po = await prisma.purchaseOrder.findFirst({
      where: { id, businessId },
      include: { items: true }
    });

    if (!po) {
      return NextResponse.json({ success: false, error: 'PO not found' }, { status: 404 });
    }

    if (po.status === 'RECEIVED') {
      return NextResponse.json({ success: false, error: 'PO already received' }, { status: 400 });
    }

    await prisma.$transaction(async (tx) => {
      // 1. Update PO Status
      await tx.purchaseOrder.update({
        where: { id },
        data: { status: 'RECEIVED' }
      });

      // 2. Update Inventory & Create Movements
      for (const item of po.items) {
        const inventory = await tx.inventory.findFirst({
          where: { productId: item.productId }
        });
        
        if (inventory) {
          await tx.inventory.update({
            where: { id: inventory.id },
            data: { onHand: { increment: item.quantity } }
          });

          await tx.inventoryMovement.create({
            data: {
              productId: item.productId,
              type: 'IN',
              quantity: item.quantity,
              reference: po.id,
              reason: 'PO Receiving'
            }
          });
        }
      }

      // 3. Create Cashflow OUT Entry
      await tx.cashFlow.create({
        data: {
          businessId,
          type: 'OUT',
          amount: po.totalAmount,
          category: 'PURCHASE',
          description: `Purchase Order Received ${po.poNumber || po.id}`,
        }
      });
    });

    return NextResponse.json({ success: true, message: 'Goods received and processed' });
  } catch (error) {
    console.error('Receive PO error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
