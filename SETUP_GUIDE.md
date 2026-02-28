# Project Setup & Run Guide

Welcome to the Abhishek Portfolio application! Here is a step-by-step guide on how to configure, run, and modify this project locally.

## Prerequisite Checks
1. **Node.js**: Ensure you have Node.js 18+ installed. You can verify this by running `node -v` in your terminal.
2. **PostgreSQL**: You need a running PostgreSQL instance (either local like pgAdmin/Docker, or remote like Supabase/Neon).

---

## Step 1: Install Dependencies
Open up your terminal, navigate to the project directory (\`d:/portfolio/abhishek-portfolio\`), and run:
```bash
npm install
```

---

## Step 2: Environment Variables
Your `.env` file should look like this (Make sure to replace passwords and emails with your actual secure credentials before production):

```env
# Database connection string
DATABASE_URL="postgresql://YOUR_DB_USER:YOUR_DB_PASSWORD@localhost:5432/YOUR_DB_NAME?schema=public"

# Password required to log into the /admin portal
ADMIN_SECRET="your_secure_password_123"

# NodeMailer/Resend SMTP config for sending emails
SMTP_HOST="smtp.resend.com"
SMTP_PORT="465"
SMTP_USER="resend"
SMTP_PASS="re_your_api_key_here"
EMAIL_FROM="Abhishek Sharma <onboarding@resend.dev>"
ADMIN_EMAIL="your_real_email@example.com"
```

---

## Step 3: Database Initialization
This application uses **Prisma** to manage the PostgreSQL schema. We need to generate the Prisma Client and push the schema to your database.

Run the following commands in order:

```bash
# 1. Generate the Prisma Client
npx prisma generate

# 2. Push the schema to your PostgreSQL database (creates the ServiceRequest table)
npx prisma db push
```
*(Note: If you want to use migration history instead of a direct push, you can use `npx prisma migrate dev --name init` instead of `db push`)*

---

## Step 4: Run the Development Server
With everything set up, start your Next.js application:

```bash
npm run dev
```

The application will start on **[http://localhost:3000](http://localhost:3000)**. Open this URL in your web browser.

---

## Step 5: Adding Content / Next Steps
The application is pre-built with a beautiful structure. Here is how you can customize it further:

1. **Add Custom Projects**: Open `app/page.tsx` and navigate to the `Featured Work` section. You will see an empty `<div className="grid md:grid-cols-2 gap-8">` where you can insert your own Project `Card` components.
2. **Update Admin Route**: Navigating to `http://localhost:3000/admin` will prompt you for the `ADMIN_SECRET` you set in the `.env` file. Any contact forms submitted gracefully appear here.
3. **Change Journey Timeline**: Open `app/about/page.tsx` and modify the hardcoded timeline array map to represent your real-life experiences.
4. **Services Customization**: In `app/services/page.tsx`, the `services` array is completely customizable to match what you offer.

Happy coding! 🚀
