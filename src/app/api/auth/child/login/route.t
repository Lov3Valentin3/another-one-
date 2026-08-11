import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { childAccounts } from '@/db/schema';
import { generateToken } from '@/lib/auth';
import { eq } from 'drizzle-orm';
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { childId, pinCode } = body;
    if (!childId || !pinCode) {
      return NextResponse.json(
        { error: 'Child ID and PIN required' },
        { status: 400 }
      );
    }
    const childAccount = await db.query.childAccounts.findFirst({
      where: eq(childAccounts.childId, childId),
      with: {
        child: true,
      },
    });
    if (!childAccount || childAccount.pinCode !== pinCode) {
      return NextResponse.json(
        { error: 'Invalid PIN' },
        { status: 401 }
      );
    }
    const token = generateToken({ childId, name: childAccount.child.firstName });
    return NextResponse.json({
      child: childAccount.child,
      token,
    });
  } catch (error) {
    console.error('Child login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
