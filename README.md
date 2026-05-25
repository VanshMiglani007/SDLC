# AI SDLC Assistant

AI SDLC Assistant is a production-style platform that unifies requirement analysis, documentation generation, test case generation, code review, and report exports into one workspace.

## Features

- Authenticated workspace with Supabase Auth (email + Google OAuth)
- Projects, file uploads, and AI activity history
- AI modules for analysis, documentation, tests, reviews, and bug prediction
- PDF and CSV report exports
- Project history with AI outputs

## Tech Stack

- Next.js App Router (TypeScript)
- Supabase (Postgres, Auth, Storage)
- OpenAI API
- Tailwind CSS

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables and fill in values:

```bash
cp .env.example .env.local
```

3. Create a Supabase project and run the schema in [supabase/schema.sql](supabase/schema.sql).
4. Create a Supabase Storage bucket named `project-files` (public or private).
5. Add the following environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_key
```

6. Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 to get started.

## Key Pages

- Landing page: `/`
- Auth: `/login`, `/signup`, `/forgot`
- Dashboard: `/dashboard`
- Projects: `/projects`
- Docs: `/docs`
- Test Lab: `/tests`
- Reports: `/reports`

## Deployment

- Deploy the Next.js app to Vercel.
- Add environment variables to the Vercel project.
- Ensure Supabase URL/keys are configured.

## Notes

- If `OPENAI_API_KEY` is not provided, AI routes return safe mock responses.
- The Supabase schema uses RLS policies; keep Auth enabled.
