import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { parents } from '@/db/schema';
import { hashPassword, generateToken } from '@/lib/auth';
import { eq } from 'drizzle-orm';
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, firstName, lastName } = body;
    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    // Check if parent already exists
    const existing = await db.query.parents.findFirst({
      where: eq(parents.email, email),
    });
    if (existing) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      );
    }
    const passwordHash = await hashPassword(password);
    const newParent = await db.insert(parents).values({
      email,
      passwordHash,
      firstName,
      lastName,
    }).returning();
    const parent = newParent[0];
    const token = generateToken({ parentId: parent.id, email: parent.email });
    return NextResponse.json(
      {
        parent: {
          id: parent.id,
          email: parent.email,
          firstName: parent.firstName,
          lastName: parent.lastName,
        },
        token,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
