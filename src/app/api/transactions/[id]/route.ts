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

    const transaction = await prisma.transaction.findFirst({
      where: { id, businessId },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });

    if (!transaction) {
      return NextResponse.json({ success: false, error: 'Transaction not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: transaction });
  } catch (error) {
    console.error('Get transaction error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
