import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getBusinessId } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const businessId = await getBusinessId(request);
    if (!businessId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { tmpFileId, mapping, type } = body;

    if (!tmpFileId || !mapping || !type) {
      return NextResponse.json({ success: false, error: 'Invalid payload' }, { status: 400 });
    }

    // Mock processing - assume we imported 10 items based on mapped data
    // Usually you'd read the file from storage and process rows here.
    
    return NextResponse.json({
      success: true,
      message: 'Data imported successfully',
      data: {
        importedCount: 10,
        errors: []
      }
    });
  } catch (error) {
    console.error('Confirm import error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
