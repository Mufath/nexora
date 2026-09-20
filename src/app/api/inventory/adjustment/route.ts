import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId, getSession } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    const userId = await getSession();
    if (!businessId || !userId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { inventoryId, newOnHand, reason } = body;

    if (!inventoryId || newOnHand === undefined) {
      return NextResponse.json({ success: false, error: 'Inventory ID and new onHand value are required' }, { status: 400 });
    }

    const inventory = await prisma.inventory.findUnique({
      where: { id: inventoryId },
      include: { product: true }
    });

    if (!inventory || inventory.product.businessId !== businessId) {
      return NextResponse.json({ success: false, error: 'Inventory record not found' }, { status: 404 });
    }

    const difference = newOnHand - inventory.onHand;
    if (difference === 0) {
      return NextResponse.json({ success: true, message: 'No adjustment needed' });
    }

    await prisma.$transaction(async (tx) => {
      // 1. Update inventory
      await tx.inventory.update({
        where: { id: inventoryId },
        data: { onHand: newOnHand }
      });

      // 2. Create movement
      await tx.inventoryMovement.create({
        data: {
          productId: inventory.productId,
          type: 'ADJUSTMENT',
          quantity: difference,
          reason: reason || 'Manual adjustment (Opname)',
          reference: 'Opname'
        }
      });

      // 3. Audit log
      try {
        await tx.auditLog.create({
          data: {
            entity: 'Inventory',
            entityId: inventoryId,
            action: 'ADJUSTMENT',
            userId,
            businessId,
            details: `Adjusted stock for ${inventory.product.name} from ${inventory.onHand} to ${newOnHand}. Reason: ${reason}`
          }
        });
      } catch (e) {
        // Skip if error
      }
    });

    return NextResponse.json({ success: true, message: 'Inventory adjusted successfully' });
  } catch (error) {
    console.error('Inventory adjustment error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
