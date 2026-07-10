# ASNIT Enterprises & Consultants — Official Website

Professional corporate website for **ASNIT Enterprises & Consultants**, a multi-disciplinary engineering and consultancy firm headquartered in Multan, Pakistan. Built for credibility with government utilities, DISCOs, and international development partners.

**Live stack:** Next.js full-stack on Vercel · MongoDB Atlas · Google OAuth

---

## Overview

ASNIT delivers power distribution, smart grid, IT, renewable energy, and infrastructure engineering across Pakistan. This platform provides a modern digital presence with secure client authentication, lead capture, and structured data storage.

| | |
|---|---|
| **Company** | ASNIT Enterprises & Consultants |
| **Tagline** | Power Solution and Total Quality Management |
| **Head Office** | Gurmani Plaza, 192A Model Town Market, Multan, Pakistan |
| **Contact** | asnitenterprises@gmail.com · 0343 0038428 |

---

## Features

### Public website
- **Home** — Hero, KPI stats (34+ years experience), services, featured projects, client logos, CEO message
- **About** — Vision, mission, core values, strengths, international partnerships
- **Services** — 8 service areas with dedicated detail pages (`/services/[slug]`)
- **Projects** — Filterable portfolio (Power · IT & Digital · Renewable · Telecom)
- **Team** — CEO spotlight, leadership grid, Website Powered By section
- **News** — Articles with full content pages (`/news/[slug]`)
- **Contact** — Inquiry form, office locations, maps, WhatsApp integration, feedback widget

### Authentication
- Google OAuth sign-in via **NextAuth.js**
- Login-first landing flow (`/` → `/login`)
- Post-login access to main site (`/home`)
- Navbar **Sign In / Sign Out** based on session state

### Database & APIs
- **MongoDB Atlas** for persistent storage
- Automatic user records on Google login (`users`)
- Contact submissions saved to `contact_submissions`
- Feedback ratings saved to `feedback`
- Seed endpoint for company, team, services, and projects data

### UX & branding
- ASNIT Enterprises logo across navbar, footer, favicon, and auth pages
- Navy / gold / brand-red design system
- Responsive layout with animated auth screens
- Floating WhatsApp CTA
- Optimized images via `next/image`

---

## Tech stack

| Layer | Technology |
|-------|------------|
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router) |
| **UI** | [React 18](https://react.dev/) · [Tailwind CSS 3](https://tailwindcss.com/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Auth** | [NextAuth.js v4](https://next-auth.js.org/) · Google OAuth |
| **Database** | [MongoDB Atlas](https://www.mongodb.com/atlas) · MongoDB Node driver |
| **Fonts** | Inter via `next/font` |
| **Deploy** | [Vercel](https://vercel.com) (recommended) |

---

## Project structure

```
asnit-website/
├── public/images/          # Logo, team photos
├── scripts/seed.mjs        # Database seed helper
├── src/
│   ├── app/
│   │   ├── api/            # auth, contact, feedback, seed
│   │   ├── home/           # Main homepage (post-login)
│   │   ├── login/ signup/  # Auth pages
│   │   └── about/ services/ projects/ team/ news/ contact/
│   ├── components/         # Navbar, Footer, cards, forms
│   ├── data/               # Static content (services, projects, team, news)
│   └── lib/                # MongoDB, auth, DB helpers
├── .env.local.example
└── tailwind.config.js
```

---

## Getting started

### Prerequisites
- Node.js 18+
- MongoDB Atlas cluster
- Google Cloud OAuth credentials

### Installation

```bash
git clone https://github.com/asim548/asnitenterprises.git
cd asnitenterprises
npm install
```

### Environment variables

Copy `.env.local.example` to `.env.local` and configure:

```env
MONGODB_URI=mongodb+srv://...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret
```

Generate `NEXTAUTH_SECRET` (PowerShell):

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to login.

### Seed database

```bash
npm run dev          # in one terminal
npm run db:seed      # in another
```

---

## API routes

| Method | Route | Description |
|--------|-------|-------------|
| `GET/POST` | `/api/auth/[...nextauth]` | NextAuth (Google OAuth) |
| `POST` | `/api/contact` | Save contact form submission |
| `POST` | `/api/feedback` | Save feedback rating & comment |
| `POST` | `/api/seed` | Seed company, team, services, projects |

---

## MongoDB collections

| Collection | Purpose |
|------------|---------|
| `company` | Organization profile & contact info |
| `team_members` | Leadership and tech team |
| `services` | Service catalogue |
| `projects` | Portfolio projects |
| `users` | Google sign-in users |
| `contact_submissions` | Contact form leads |
| `feedback` | User feedback |

---

## Deploy on Vercel

1. Push this repo to GitHub
2. Import project at [vercel.com/new](https://vercel.com/new)
3. Add all environment variables from `.env.local`
4. Set `NEXTAUTH_URL` to your production URL (e.g. `https://asnitenterprises.vercel.app`)
5. In **Google Cloud Console**, add production OAuth redirect:
   `https://your-domain.com/api/auth/callback/google`
6. In **MongoDB Atlas → Network Access**, allow `0.0.0.0/0`
7. Run seed once: `POST https://your-domain.com/api/seed`

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run db:seed` | Seed MongoDB via API |

---

## Website powered by

**Asim Shehzad** — Full Stack Developer & DevOps Engineer  
[Portfolio](https://asimshehzad.vercel.app/) · [GitHub](https://github.com/asim548) · [LinkedIn](https://www.linkedin.com/in/asim-shehzad-09145141a)

---

## License

Proprietary — © ASNIT Enterprises & Consultants. All rights reserved.
