import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const status = searchParams.get('status') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    const where: any = {
      businessId,
      ...(search && { name: { contains: search } }),
      ...(status && { status }),
    };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        include: {
          inventory: true,
          category: true,
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.product.count({ where })
    ]);

    return NextResponse.json({ 
      success: true, 
      data: products,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { name, sku, categoryId, sellPrice, price, costPrice, cost, description, locationId, unit } = body;

    const finalSellPrice = parseFloat(sellPrice || price || '0');
    if (!name || isNaN(finalSellPrice)) {
      return NextResponse.json({ success: false, error: 'Name and price are required' }, { status: 400 });
    }

    // Default to the first location if none provided
    let targetLocationId = locationId;
    if (!targetLocationId) {
      const defaultLoc = await prisma.location.findFirst({ where: { businessId } });
      if (defaultLoc) targetLocationId = defaultLoc.id;
    }

    const generatedSku = sku || `SKU-${Date.now().toString().slice(-6)}`;

    const product = await prisma.$transaction(async (tx) => {
      const newProduct = await tx.product.create({
        data: {
          businessId,
          name,
          sku: generatedSku,
          categoryId: categoryId || undefined,
          sellPrice: finalSellPrice,
          costPrice: parseFloat(costPrice || cost || '0'),
          unit: unit || 'pcs',
          description,
          status: 'Active',
        },
      });

      if (targetLocationId) {
        await tx.inventory.create({
          data: {
            productId: newProduct.id,
            locationId: targetLocationId,
            onHand: 0,
            reserved: 0,
          }
        });
      }

      return newProduct;
    });

    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (error) {
    console.error('Create product error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
