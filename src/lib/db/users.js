import { getDb } from '@/lib/mongodb';
import { COLLECTIONS } from '@/lib/db/collections';

export async function upsertUser(user) {
  if (!user?.email) return;

  const db = await getDb();
  const now = new Date();

  await db.collection(COLLECTIONS.USERS).updateOne(
    { email: user.email },
    {
      $set: {
        name: user.name || '',
        image: user.image || '',
        provider: 'google',
        lastLoginAt: now,
        updatedAt: now,
      },
      $setOnInsert: {
        email: user.email,
        role: 'client',
        createdAt: now,
      },
    },
    { upsert: true }
  );
}
