import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { COLLECTIONS } from '@/lib/db/collections';
import { team, techTeam } from '@/data/team';
import { services } from '@/data/services';
import { projects } from '@/data/projects';

export async function POST() {
  try {
    const db = await getDb();
    const now = new Date();

    const company = {
      name: 'ASNIT Enterprises & Consultants',
      tagline: 'Power Solution and Total Quality Management',
      email: 'asnitenterprises@gmail.com',
      phone: '03430038428',
      whatsapp: '+923430038428',
      headOffice: 'Gurmani Plaza, 192A Model Town Market, Avenue Road, Multan, Pakistan',
      subOffice: 'Lower Ground, Plaza # UC-001, Usman Commercial, Phase-8, Bahria Town, Rawalpindi, Pakistan',
      updatedAt: now,
    };

    await db.collection(COLLECTIONS.COMPANY).deleteMany({});
    await db.collection(COLLECTIONS.COMPANY).insertOne({ ...company, createdAt: now });

    const teamMembers = [...team, ...techTeam].map((member, index) => ({
      ...member,
      order: index + 1,
      createdAt: now,
      updatedAt: now,
    }));

    await db.collection(COLLECTIONS.TEAM).deleteMany({});
    if (teamMembers.length) {
      await db.collection(COLLECTIONS.TEAM).insertMany(teamMembers);
    }

    const serviceDocs = services.map((service, index) => ({
      ...service,
      order: index + 1,
      createdAt: now,
      updatedAt: now,
    }));

    await db.collection(COLLECTIONS.SERVICES).deleteMany({});
    if (serviceDocs.length) {
      await db.collection(COLLECTIONS.SERVICES).insertMany(serviceDocs);
    }

    const projectDocs = projects.map((project) => ({
      ...project,
      createdAt: now,
      updatedAt: now,
    }));

    await db.collection(COLLECTIONS.PROJECTS).deleteMany({});
    if (projectDocs.length) {
      await db.collection(COLLECTIONS.PROJECTS).insertMany(projectDocs);
    }

    return NextResponse.json({
      success: true,
      message: 'ASNIT database seeded successfully',
      counts: {
        company: 1,
        team: teamMembers.length,
        services: serviceDocs.length,
        projects: projectDocs.length,
      },
    });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to seed database' },
      { status: 500 }
    );
  }
}
