import { createClient } from '@sanity/client';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_TOKEN;

export const sanityConfigured = Boolean(projectId && token);

export const sanityClient = sanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      token,
      useCdn: false,
    })
  : null;

export async function submitFeedback({ rating, comment }) {
  if (!sanityClient) {
    throw new Error('Sanity is not configured. Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_TOKEN.');
  }

  return sanityClient.create({
    _type: 'feedback',
    rating,
    comment,
    submittedAt: new Date().toISOString(),
  });
}
