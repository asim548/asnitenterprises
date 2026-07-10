import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envPath = resolve(__dirname, '../.env.local');
  const content = readFileSync(envPath, 'utf8');
  content.split('\n').forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const eq = trimmed.indexOf('=');
    if (eq === -1) return;
    process.env[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
  });
}

loadEnv();

const baseUrl = process.env.SEED_URL || 'http://localhost:3000';

try {
  const response = await fetch(`${baseUrl}/api/seed`, { method: 'POST' });
  const data = await response.json();

  if (!response.ok) {
    console.error('Seed failed:', data.error || data);
    process.exit(1);
  }

  console.log('ASNIT database seeded successfully!');
  console.log(JSON.stringify(data.counts, null, 2));
} catch {
  console.error(`Could not reach ${baseUrl}/api/seed`);
  console.error('Start the dev server first: npm run dev');
  console.error('Then run: npm run db:seed');
  process.exit(1);
}
