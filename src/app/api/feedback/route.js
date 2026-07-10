import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getDb } from '@/lib/mongodb';
import { COLLECTIONS } from '@/lib/db/collections';

export async function POST(request) {
  try {
    const body = await request.json();
    const { rating, comment } = body;

    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Please provide a rating between 1 and 5.' },
        { status: 400 }
      );
    }

    const session = await getServerSession(authOptions);
    const db = await getDb();

    const doc = {
      rating: Number(rating),
      comment: comment?.trim() || '',
      userEmail: session?.user?.email || null,
      userName: session?.user?.name || null,
      createdAt: new Date(),
    };

    const result = await db.collection(COLLECTIONS.FEEDBACK).insertOne(doc);

    return NextResponse.json({ success: true, id: result.insertedId });
  } catch (error) {
    console.error('Feedback submission error:', error);
    return NextResponse.json(
      { error: 'Failed to save feedback. Please try again.' },
      { status: 500 }
    );
  }
}
