# 🚀 AI SDLC Assistant — Engineering Co-Pilot

[![Live Demo](https://img.shields.io/badge/Live%20Demo-sdlc--two.vercel.app-0052CC?style=for-the-badge&logo=vercel&logoColor=white)](https://sdlc-two.vercel.app/)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Groq & OpenAI](https://img.shields.io/badge/AI%20Engine-Llama%203.3%20%7C%20GPT--4o--mini-FF6F00?style=for-the-badge&logo=openai&logoColor=white)](https://groq.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

> **AI SDLC Assistant** is an enterprise-grade AI co-pilot designed to streamline and automate the full Software Development Life Cycle (SDLC). From requirement analysis and automated SRS generation to comprehensive test suites, intelligent code reviews, bug risk forecasting, and PDF/CSV report exports—all unified within a single secure workspace.

---

## 🌐 Live Application

Explore the live production deployment hosted on Vercel:

👉 **[https://sdlc-two.vercel.app/](https://sdlc-two.vercel.app/)**

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| 🔑 **Secure Multi-Tenant Auth** | Powered by Supabase Auth with Row-Level Security (RLS) ensuring strict isolation across user projects. |
| 📊 **Interactive Cockpit & Dashboard** | Centralized dashboard tracking active projects, system health, file attachments, and historical AI activity. |
| 🧠 **Multi-Provider AI Engine** | Dual AI integration supporting **Groq (`llama-3.3-70b-versatile`)** and **OpenAI (`gpt-4o-mini`)** with safe mock fallbacks for zero-key evaluation. |
| 📝 **Automated Requirements & SRS** | Transform raw specifications, text notes, or code uploads into structured SRS documents, API contracts, and architecture plans. |
| 🧪 **Test Case Automation (Test Lab)** | Generate complete functional, integration, security, and edge-case test matrixes with detailed pass/fail criteria. |
| 🛡️ **Code Review & Risk Forecasting** | AI inspection of source snippets to detect N+1 query patterns, input validation gaps, performance bottlenecks, and potential runtime bugs. |
| 📄 **PDF & CSV Export Engine** | Export polished executive summary reports as formatted PDF documents (`pdf-lib`) or structured CSV spreadsheets. |

---

## 🏗️ Architecture & Technology Stack

```mermaid
graph TD
    Client[Next.js 16 App Router Client] -->|Supabase SSR Auth| Auth[Supabase Auth]
    Client -->|Upload / Manage Projects| DB[(Supabase Postgres DB)]
    Client -->|File Storage| Storage[Supabase Storage]
    Client -->|AI Analysis Request| AIRoute[/api/ai Endpoint/]
    AIRoute -->|Primary API| Groq[Groq Llama 3.3 70B]
    AIRoute -->|Secondary API| OpenAI[OpenAI GPT-4o-mini]
    AIRoute -->|Fallback Mode| Mock[Deterministic Demo Engine]
    Client -->|PDF / CSV Generation| ReportEngine[PDF-Lib / CSV Builder]
```

### Core Technologies

- **Frontend Framework**: [Next.js 16](https://nextjs.org/) (App Router) with React 19 & TypeScript 5
- **Styling & UI**: [Tailwind CSS v4](https://tailwindcss.com/) with modern glassmorphism & dark aesthetic
- **Backend & Database**: [Supabase](https://supabase.com/) (PostgreSQL, Row-Level Security, Storage, SSR Auth)
- **AI Integrations**: [Groq SDK](https://console.groq.com/) & [OpenAI API](https://platform.openai.com/)
- **Document Generation**: `pdf-lib` for client/server PDF layout compilation

---

## 📁 Repository Structure

```
sdlc/
├── public/                 # Static assets & public resources
├── sample-uploads/         # Sample code files for quick testing
├── src/
│   ├── app/                # Next.js 16 App Router pages & API endpoints
│   │   ├── (app)/          # Protected app shell routes
│   │   │   ├── dashboard/  # Main analytics dashboard
│   │   │   ├── docs/       # AI Documentation generator
│   │   │   ├── projects/   # Project management & file uploads
│   │   │   ├── reports/    # PDF/CSV export hub
│   │   │   ├── settings/   # User profile & preferences
│   │   │   └── tests/      # Test Lab test generator
│   │   ├── (auth)/         # Authentication flow (Login, Signup, Forgot)
│   │   ├── api/            # Serverless API routes (/api/ai)
│   │   ├── layout.tsx      # Root layout wrapper
│   │   └── page.tsx        # High-converting landing page
│   ├── components/         # Reusable UI components
│   │   ├── auth/           # Login/Signup forms
│   │   ├── dashboard/      # Metrics, activity logs, quick stats
│   │   ├── layout/         # Navigation bar & sidebar
│   │   ├── projects/       # Project cards, file viewer, modals
│   │   └── uploads/        # File uploader component
│   └── lib/                # Core business logic & integrations
│       ├── ai/             # Multi-provider AI router & prompt templates
│       ├── supabase/       # Supabase client, server, and middleware helpers
│       ├── data.ts         # Data fetching utilities
│       └── reports.ts      # PDF Document & CSV string builders
└── supabase/
    └── schema.sql          # Complete Postgres DDL with RLS policies
```

---

## 🗄️ Database Schema

The database leverages Supabase Postgres with strict **Row-Level Security (RLS)** ensuring users only access their own data:

- `profiles` — User profile metadata linked to `auth.users`
- `projects` — Software projects with category, tech stack, and status tracking
- `project_files` — Metadata for uploaded specifications and source files
- `ai_outputs` — Persisted outputs generated by the AI modules
- `reports` — Generated PDF and CSV export records
- `activity_logs` — Audit trail for user and system events

---

## ⚙️ Getting Started

Follow these steps to run the application locally on your machine:

### Prerequisites

- **Node.js** `v18.0.0` or higher
- **npm**, **yarn**, or **pnpm** installed
- A free **Supabase** account ([supabase.com](https://supabase.com))
- An optional **Groq** or **OpenAI** API key (a demo mock engine runs if no key is provided)

### 1. Clone the Repository

```bash
git clone https://github.com/VanshMiglani007/SDLC.git
cd SDLC
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment configuration file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in your keys:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Optional: Configure one or both for live AI generation
GROQ_API_KEY=gsk_your_groq_api_key
OPENAI_API_KEY=sk-your-openai-api-key
```

### 4. Setup Database Schema

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard) and open the **SQL Editor**.
2. Copy the content of [`supabase/schema.sql`](supabase/schema.sql) and run it to create tables and RLS policies.
3. In **Storage**, create a public or private bucket named `project-files`.

### 5. Launch Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to start building!

---

## 🚀 Deployment on Vercel

1. Push your repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Set the environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `GROQ_API_KEY` / `OPENAI_API_KEY`).
4. Deploy! Next.js App Router will handle all API routes and static generation seamlessly.

---

## 🛡️ License

This project is open-source and available under the [MIT License](LICENSE).

