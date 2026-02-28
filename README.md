# Abhishek Sharma | Full-Stack Portfolio 🚀

A high-performance, single-unit portfolio application built with Next.js App Router, Tailwind CSS, Prisma, and PostgreSQL. It features a premium "glassmorphism" design, Framer Motion animations, and a secure contact/admin workflow.

## 🏗 Stack Architecture

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + custom Global UI CSS variables
- **Components:** Shadcn-inspired custom reusable components (Glassmorphism theme)
- **Animations:** Framer Motion
- **Database:** PostgreSQL via Prisma ORM
- **API & Forms:** Next.js Route Handlers (`/api`), Zod, and native `fetch`
- **Email Delivery:** Resend / Nodemailer

---

## 🚀 Getting Started

### 1. Requirements
- Node.js (v18+)
- PostgreSQL installed locally or via Supabase (preferred for production)

### 2. Installation
Clone or navigate to the repository directory, then install the unified dependencies:

\`\`\`bash
npm install
\`\`\`

### 3. Environment Variables
Create a \`.env\` file in the root of the project:

\`\`\`env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/portfolio_db"

# Admin Dashboard
ADMIN_SECRET="your_secure_password_123"

# Email Configuration (Nodemailer / Resend)
SMTP_HOST="smtp.resend.com"
SMTP_PORT="465"
SMTP_USER="resend"
SMTP_PASS="re_your_api_key_here"
EMAIL_FROM="Abhishek Sharma <onboarding@resend.dev>"
ADMIN_EMAIL="your_real_email@example.com"
\`\`\`

### 4. Database Initialization
Run the Prisma migrations to generate the `ServiceRequest` table:

\`\`\`bash
npx prisma generate
npx prisma db push
# or npx prisma migrate dev --name init
\`\`\`

### 5. Running Locally
Start the Next.js development server:

\`\`\`bash
npm run dev
\`\`\`

> Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🗺 Application Routes

### Frontend 
- \`/\` - Home Page (Hero, Tech Stack, Featured Projects, Philosophy)
- \`/about\` - Journey Timeline, Detailed Skills breakdown, Resume CTA
- \`/services\` - Detailed service descriptions with conditional contact linking
- \`/contact\` - Dynamic contact form utilizing complete Server API validations
- \`/admin\` - Secure Portal viewing all historical Service Requests 

### Backend (Next.js API Handler)
- \`POST /api/contact\` - Stores request safely in DB and fires off NodeMailer Emails.
- \`GET /api/admin\` - Protected endpoints pulling historical requests (Requires \`ADMIN_SECRET\`).

---

## 🛡 Production Deployment

1. Push your code to GitHub.
2. Link the repository to **Vercel**.
3. In your Vercel project settings, set the **Environment Variables** exactly as they appear in your `.env`.
4. Ensure `npx prisma generate` runs during the build step.
5. Deploy!
