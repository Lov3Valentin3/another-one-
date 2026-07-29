import { NextRequest, NextResponse } from 'next/server';
import { seedDatabase } from '@/lib/seed';
export async function POST(request: NextRequest) {
  try {
    // Add basic auth check - can be improved
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.SEED_SECRET || 'dev-seed-secret'}`) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    await seedDatabase();
    return NextResponse.json(
      { message: 'Database seeded successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { error: 'Seeding failed', details: (error as Error).message },
      { status: 500 }
    );
  }
}
