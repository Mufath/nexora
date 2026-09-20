import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    const [transactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where: { businessId },
        skip,
        take: limit,
        include: {
          items: {
            include: { product: true }
          }
        },
        orderBy: { date: 'desc' }
      }),
      prisma.transaction.count({ where: { businessId } })
    ]);

    return NextResponse.json({ 
      success: true, 
      data: transactions,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { items, paymentMethod, paymentAmount, notes } = body;

    if (!items || !items.length || !paymentMethod) {
      return NextResponse.json({ success: false, error: 'Invalid transaction payload' }, { status: 400 });
    }

    // 1. Pre-validate stock availability
    for (const item of items) {
      const inventory = await prisma.inventory.findFirst({
        where: { productId: item.productId }
      });
      
      if (!inventory) {
        return NextResponse.json({ success: false, error: `Inventory not found for product ${item.productId}` }, { status: 400 });
      }

      if (inventory.onHand < item.quantity) {
        return NextResponse.json({ success: false, error: `Insufficient stock for product ${item.productId}` }, { status: 400 });
      }
    }

    const totalAmount = items.reduce((sum: number, item: any) => sum + (item.quantity * item.unitPrice) - (item.discount || 0), 0);
    const transactionNo = `TRX-${Date.now().toString().slice(-8)}`;

    const result = await prisma.$transaction(async (tx) => {
      // 1. Create Transaction
      const transaction = await tx.transaction.create({
        data: {
          transactionNo,
          businessId,
          subtotal: totalAmount,
          discount: 0,
          tax: 0,
          total: totalAmount,
          paymentMethod: paymentMethod || 'Cash',
          paymentAmount: paymentAmount || totalAmount,
          changeAmount: Math.max(0, (paymentAmount || totalAmount) - totalAmount),
          status: 'Completed',
          notes,
          items: {
            create: items.map((item: any) => ({
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              discount: item.discount || 0,
              subtotal: (item.quantity * item.unitPrice) - (item.discount || 0)
            }))
          }
        },
        include: { items: true }
      });

      // 2. Reduce Inventory & Create Movements
      for (const item of items) {
        const inventory = await tx.inventory.findFirst({
          where: { productId: item.productId }
        });
        
        if (inventory) {
          await tx.inventory.update({
            where: { id: inventory.id },
            data: { onHand: { decrement: item.quantity } }
          });

          await tx.inventoryMovement.create({
            data: {
              productId: item.productId,
              type: 'OUT',
              quantity: item.quantity,
              reference: transaction.transactionNo,
              reason: 'POS Sale'
            }
          });
        }
      }

      // 3. Create Cashflow Entry
      await tx.cashFlow.create({
        data: {
          businessId,
          type: 'IN',
          amount: totalAmount,
          category: 'SALES',
          description: `Sale Transaction ${transaction.transactionNo}`,
        }
      });

      return transaction;
    });

    return NextResponse.json({ success: true, data: result }, { status: 201 });
  } catch (error) {
    console.error('Create transaction error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
