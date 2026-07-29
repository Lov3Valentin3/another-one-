mport { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { elves } from '@/db/schema';
import { eq } from 'drizzle-orm';
export async function GET(request: NextRequest) {
  try {
    const allElves = await db.query.elves.findMany({
      where: eq(elves.isActive, true),
    });
    return NextResponse.json(allElves);
  } catch (error) {
    console.error('Error fetching elves:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
export async function POST(request: NextRequest) {
  try {
    // Admin route to create elves - should be protected
    const body = await request.json();
    
    const newElf = await db.insert(elves).values(body).returning();
    return NextResponse.json(newElf[0], { status: 201 });
  } catch (error) {
    console.error('Error creating elf:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}