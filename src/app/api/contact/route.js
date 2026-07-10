import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { COLLECTIONS } from '@/lib/db/collections';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, company, email, phone, subject, message } = body;

    if (!name?.trim() || !company?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: 'Name, company, email, and message are required.' },
        { status: 400 }
      );
    }

    const db = await getDb();
    const doc = {
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone?.trim() || '',
      subject: subject || 'General Inquiry',
      message: message.trim(),
      status: 'new',
      createdAt: new Date(),
    };

    const result = await db.collection(COLLECTIONS.CONTACTS).insertOne(doc);

    return NextResponse.json({ success: true, id: result.insertedId });
  } catch (error) {
    console.error('Contact submission error:', error);
    return NextResponse.json(
      { error: 'Failed to save your message. Please try again.' },
      { status: 500 }
    );
  }
}
