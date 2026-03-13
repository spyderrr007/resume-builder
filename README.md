# ✨ Resume Builder

A full-stack, AI-powered resume builder with a premium glassmorphic UI, multiple professional templates, real-time live preview, and one-click PDF export.

![Next.js](https://img.shields.io/badge/Next.js_14-000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?logo=google&logoColor=white)

---

## 🚀 Features

| Category               | Details                                                                                                                       |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Authentication**     | Email/password sign-up & login via Supabase Auth with protected routes and middleware-level session guards.                   |
| **Resume Management**  | Create, rename, edit, and delete unlimited resumes. Each resume is stored as structured JSONB in Supabase PostgreSQL.         |
| **Templates**          | 3 professionally designed templates — **Classic**, **Modern**, and **Executive** (premium).                                   |
| **Live Preview**       | Real-time side-by-side preview on desktop. Responsive mobile preview via a floating toggle. Full-screen preview modal.        |
| **PDF Export**         | Server-side PDF generation using Puppeteer. Downloads a pixel-perfect PDF of your resume.                                     |
| **AI Assistance**      | Generate professional summaries, improve experience descriptions, and get AI-suggested skills — all powered by Google Gemini. |
| **Auto-Save**          | Changes are auto-saved every 30 seconds and on a 1.5s debounce after edits, with a real-time save indicator.                  |
| **Premium Simulation** | Simulated payment flow to unlock the Executive template (no real payment processing).                                         |
| **Modern UI**          | Dark glassmorphic design with animated backgrounds, staggered entrance animations, and smooth transitions throughout.         |

---

## 🛠️ Tech Stack

| Layer                | Technology                                                                               |
| -------------------- | ---------------------------------------------------------------------------------------- |
| **Framework**        | [Next.js 14](https://nextjs.org/) (App Router, Server Components)                        |
| **Language**         | TypeScript                                                                               |
| **Database**         | [Supabase](https://supabase.com/) (PostgreSQL with Row Level Security)                   |
| **Authentication**   | Supabase Auth (`@supabase/ssr`)                                                          |
| **AI**               | [Google Gemini API](https://ai.google.dev/) (`@google/genai`, model: `gemini-2.0-flash`) |
| **PDF Generation**   | [Puppeteer](https://pptr.dev/) (server-side headless Chrome rendering)                   |
| **State Management** | [Zustand](https://zustand-demo.pmnd.rs/)                                                 |
| **Forms**            | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)                |
| **Styling**          | [Tailwind CSS](https://tailwindcss.com/) with custom glassmorphic utilities              |
| **UI Components**    | Custom component primitives (Button, Dialog, Input, Badge, Tabs, AlertDialog)            |
| **Icons**            | [Lucide React](https://lucide.dev/)                                                      |
| **Notifications**    | [Sonner](https://sonner.emilkowal.dev/)                                                  |
| **Package Manager**  | [Bun](https://bun.sh/) (v1.2.5+)                                                         |

---

## ⚠️ AI Feature — Important Note

The AI-powered features (Generate Summary, Improve Experience, Suggest Skills) use the **Google Gemini API** on the **free tier**.

Due to **rate limiting** and **free tier usage restrictions**, the AI features have limited invocations. If the AI functionality fails or returns an error, it is most likely because:

- The free tier API quota has been exhausted for the current period.
- Rate limits have been temporarily hit due to rapid successive requests.

This is **not a bug** — simply wait a few moments and try again, or the quota will reset automatically.

---

## 📁 Project Structure

```
Resume_Builder/
├── app/
│   ├── (auth)/              # Login & Signup pages
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/         # Protected dashboard routes
│   │   ├── dashboard/       # Resume library
│   │   ├── editor/[id]/     # Resume editor workspace
│   │   └── templates/       # Template gallery
│   ├── api/
│   │   ├── ai/              # AI API routes
│   │   │   ├── summary/     # POST — Generate professional summary
│   │   │   ├── improve-experience/  # POST — Improve bullet points
│   │   │   └── suggest-skills/      # POST — Suggest skills by role
│   │   ├── pdf/             # POST — Generate & download PDF
│   │   ├── resume/          # CRUD API for resumes
│   │   └── templates/       # Template access & unlock API
│   ├── globals.css          # Global styles & animations
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Landing page
├── components/
│   ├── layout/              # Navbar
│   ├── resume-form/         # Form sections (Personal, Experience, Education, Skills, Projects)
│   ├── templates/           # Resume templates (Classic, Modern, Executive)
│   ├── ui/                  # Reusable UI primitives
│   ├── ResumeGrid.tsx       # Dashboard resume cards grid
│   ├── TemplatesClient.tsx  # Template gallery client component
│   ├── PreviewModal.tsx     # Full-screen preview dialog
│   ├── UpgradeModal.tsx     # Premium template unlock modal
│   └── ...
├── hooks/
│   ├── useAI.ts             # AI feature client hooks
│   └── useResume.ts         # Resume state & CRUD hooks
├── lib/
│   ├── ai/gemini.ts         # Gemini API client wrapper
│   ├── pdf/                 # PDF generation utilities
│   ├── supabase/            # Supabase client helpers (server, client, middleware)
│   └── utils.ts             # Shared utilities (cn, etc.)
├── store/                   # Zustand store
├── supabase/
│   └── schema.sql           # Database schema (resumes, user_template_access)
├── types/
│   └── resume.ts            # TypeScript type definitions
├── middleware.ts             # Auth guards & cache control
├── tailwind.config.ts        # Tailwind configuration with custom animations
└── package.json
```

---

## 📋 Prerequisites

- **Bun** v1.2.5+ ([install](https://bun.sh/))
- **Supabase** account ([sign up](https://supabase.com/))
- **Gemini API Key** ([get one](https://ai.google.dev/))

---

## ⚙️ Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <repo-url>
   cd Resume_Builder
   ```

2. **Install dependencies**

   ```bash
   bun install
   ```

3. **Configure environment variables**

   Copy the example environment file and fill in your credentials:

   ```bash
   cp .env.example .env.local
   ```

   Required variables:
   | Variable | Description |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public key |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |
   | `GEMINI_API_KEY` | Google Gemini API key |
   | `NEXT_PUBLIC_APP_URL` | App URL (e.g., `http://localhost:3000`) |

4. **Set up the database**

   Run the schema file in the [Supabase SQL Editor](https://supabase.com/dashboard):

   ```sql
   -- Copy and paste contents of supabase/schema.sql
   ```

5. **Start the development server**

   ```bash
   bun run dev
   ```

6. **Open the app**
   ```
   http://localhost:3000
   ```

---

## 🗄️ Database Schema

| Table                  | Purpose                                                                                                                |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `resumes`              | Stores resume data as JSONB with title, template, and timestamps. RLS ensures users can only access their own resumes. |
| `user_template_access` | Tracks which premium templates a user has unlocked.                                                                    |

Both tables have Row Level Security (RLS) policies enforcing `auth.uid() = user_id`.

---

## 📜 Available Scripts

| Script     | Command              | Description                          |
| ---------- | -------------------- | ------------------------------------ |
| Dev Server | `bun run dev`        | Start the Next.js development server |
| Build      | `bun run build`      | Create a production build            |
| Start      | `bun run start`      | Start the production server          |
| Lint       | `bun run lint`       | Run ESLint                           |
| Type Check | `bun run type-check` | Run TypeScript compiler checks       |

---

## 🎨 Design Philosophy

The application follows a **premium glassmorphic** design language:

- **Dark Mode First** — Deep space-black backgrounds with violet/indigo accent gradients.
- **Glass Cards** — Blurred, semi-transparent surfaces using `backdrop-blur` for depth.
- **Micro-Animations** — Fade-in-up entrance animations, staggered card reveals, hover elevations.
- **Responsive** — Fully mobile-responsive with adaptive layouts, floating preview toggle on small screens, and responsive scale transforms for all preview viewports.

---

## 📝 Assumptions

- Payment is **simulated** — no real payment processing. Clicking "Upgrade" unlocks the Executive template.
- PDF generation uses the **Node.js runtime** with Puppeteer and requires a headless Chromium instance.
- Each resume is mapped to **one template** at a time but can be switched freely.
- AI features depend on the **Gemini free tier** and may be rate-limited.

---

## 📄 License

MIT
