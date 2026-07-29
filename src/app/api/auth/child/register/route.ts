import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { children, childAccounts } from '@/db/schema';
import { generatePIN, generateToken } from '@/lib/auth';
import { verifyToken } from '@/lib/auth';
export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    const decoded = verifyToken(token);
    if (!decoded || !('parentId' in decoded)) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }
    const body = await request.json();
    const { firstName, age, favoriteColor, favoriteChristmasActivity, elfFriendId } = body;
    if (!firstName || !age || !elfFriendId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    const newChild = await db.insert(children).values({
      parentId: decoded.parentId as string,
      firstName,
      age,
      favoriteColor,
      favoriteChristmasActivity,
      elfFriendId,
    }).returning();
    const child = newChild[0];
    const pin = generatePIN();
    await db.insert(childAccounts).values({
      childId: child.id,
      pinCode: pin,
    });
    const childToken = generateToken({ childId: child.id, name: child.firstName });
    return NextResponse.json(
      {
        child: {
          id: child.id,
          firstName: child.firstName,
          age: child.age,
          elfFriendId: child.elfFriendId,
        },
        pinCode: pin,
        token: childToken,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Child registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
