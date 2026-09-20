import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const inventory = await prisma.inventory.findMany({
      where: {
        product: {
          businessId,
          status: 'ACTIVE'
        }
      },
      include: {
        product: true,
        location: true,
      },
      orderBy: {
        product: { name: 'asc' }
      }
    });

    const inventoryWithStatus = inventory.map(item => {
      const available = item.onHand - item.reserved;
      const minStock = 10;
      let status = 'HEALTHY';
      
      if (available <= 0) {
        status = 'CRITICAL';
      } else if (available <= minStock) {
        status = 'LOW';
      } else if (available > minStock * 3) {
        status = 'OVERSTOCK';
      }

      return {
        ...item,
        available,
        status
      };
    });

    return NextResponse.json({ success: true, data: inventoryWithStatus });
  } catch (error) {
    console.error('Get inventory error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
