export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
export function generateToken(payload: Record<string, unknown>, expiresIn: string | number = '7d'): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn } as any);
}
export function verifyToken(token: string): Record<string, unknown> | null {
  try {
    return jwt.verify(token, JWT_SECRET) as Record<string, unknown>;
  } catch {
    return null;
  }
}
export function generatePIN(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}
Now let me create more utility files and API routes. Let me create utility helpers:

Created src/lib/db-utils.ts
I need to check the db/index.ts to see how the database is configured:

Exploring
Explored
0
1
2
3
4
5
6
7
8
9
0
1
2
3
4
5
6
7
8
9
0
1
2
3
4
5
6
7
8
9
 read
Read
index.ts L1-25
I need to update the db/index.ts to include the schema:

Edited src/db/index.ts
+25
-24
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}
const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};
export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: databaseUrl,
  });
if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}
export const db = drizzle(pool);
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}
const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};
export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: databaseUrl,
  });
if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}
export const db = drizzle(pool, { schema });
Let me fix the db-utils with proper Drizzle ORM syntax:

Created src/lib/db-utils.ts
import { db } from '@/db';
import { elves, children, letters, conversationHistory } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
export async function getElfById(elfId: string) {
  return await db.query.elves.findFirst({
    where: eq(elves.id, elfId),
  });
}
export async function getChildById(childId: string) {
  return await db.query.children.findFirst({
    where: eq(children.id, childId),
    with: {
      elf: true,
      parent: true,
    },
  });
}
export async function getConversationHistory(childId: string, elfId: string) {
  return await db.query.conversationHistory.findFirst({
    where: and(
      eq(conversationHistory.childId, childId),
      eq(conversationHistory.elfId, elfId)
    ),
  });
}
export async function getAllLetters(childId: string, elfId: string) {
  return await db.query.letters.findMany({
    where: and(
      eq(letters.childId, childId),
      eq(letters.elfId, elfId)
    ),
    orderBy: (l) => l.createdAt,
  });
}
export async function createLetter(
  childId: string,
  elfId: string,
  content: string,
  senderType: 'child' | 'elf',
  isAIGenerated: boolean = false
) {
  return await db.insert(letters).values({
    childId,
    elfId,
    senderType,
    content,
    isAIGenerated,
  });
}
export async function updateConversationHistory(
  childId: string,
  elfId: string,
  messages: any[]
) {
  const existing = await getConversationHistory(childId, elfId);
  
  if (existing) {
    return await db
      .update(conversationHistory)
      .set({
        messages,
        lastUpdatedAt: new Date(),
      })
      .where(
        and(
          eq(conversationHistory.childId, childId),
          eq(conversationHistory.elfId, elfId)
        )
      );
  } else {
    return await db.insert(conversationHistory).values({
      childId,
      elfId,
      messages,
    });
  }
}