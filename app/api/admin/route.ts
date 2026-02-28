import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Secret token for simple admin protection
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'secret-admin-key-123';

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${ADMIN_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const requests = await prisma.serviceRequest.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: requests });
  } catch (error) {
    console.error("[GET /api/admin]", error);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
