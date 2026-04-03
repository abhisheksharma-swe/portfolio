# Professional Portfolio with Admin Dashboard

A modern, professional portfolio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Prisma**. Features a complete admin dashboard for managing your portfolio content with GitHub OAuth authentication.

## 🎯 Features

### Public Portfolio
- ✨ Modern, minimalist design
- 🌙 Dark mode support
- 📱 Fully responsive
- ⚡ Fast performance (Optimized)
- 🔍 SEO friendly
- 🎨 Professional styling

### Admin Dashboard
- 🔐 GitHub OAuth authentication
- 📝 Manage About/Bio
- 💼 Manage Work Experience
- 🛠️ Manage Skills & Proficiency
- 🎯 Manage Projects
- 📚 Write & Publish Blog
- 💬 View Contact Messages
- 📊 Real-time statistics

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier)
- GitHub OAuth App

### 1. Setup Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# MongoDB Connection
DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/portfolio

# NextAuth Configuration
AUTH_SECRET=your-random-secret-key-here (generate with `openssl rand -base64 32`)
GITHUB_ID=your-github-oauth-app-id
GITHUB_SECRET=your-github-oauth-app-secret

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 2. Create GitHub OAuth App

1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Click "New OAuth App"
3. Fill in:
   - **Application name**: Portfolio Admin
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Copy the Client ID and Client Secret to `.env.local`

### 3. Setup MongoDB

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database user
3. Get your connection string
4. Add your IP to the IP Whitelist
5. Update `DATABASE_URL` in `.env.local`

### 4. Install Dependencies

```bash
npm install
```

### 5. Setup Prisma Database

```bash
# Generate Prisma Client
npm run prisma:generate

# Create/update database schema
npm run prisma:push

# Optional: Seed with sample data
npm run prisma:seed
```

### 6. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your portfolio and `http://localhost:3000/admin` for the admin dashboard.

## 📖 Usage

### Setting Up Your Admin Account

1. Go to `http://localhost:3000/admin`
2. Click "Sign in with GitHub"
3. Authorize the application
4. You're now authenticated!

### Managing Content

#### About Section
- Edit your professional title, bio, and profile image
- Add a link to your resume

#### Experience
- Add your work history
- Include job title, company, dates, and description
- Mark if you're currently working there

#### Skills
- Add technical skills
- Set proficiency levels (0-100%)
- Organize by category (Frontend, Backend, DevOps, etc.)

#### Projects
- Showcase your best work
- Add project description, technologies used
- Include live demo and GitHub links
- Mark projects as featured

#### Blog
- Write articles in Markdown
- Publish or save as draft
- Add featured images
- Automatic slug generation

#### Messages
- View all contact form submissions
- Mark messages as read/replied
- Delete old messages
- Reply directly via email

## 🎨 Customization

### Color Scheme
Edit `tailwind.config.ts` to change the primary colors:

```ts
colors: {
  slate: { /* slate colors */ },
  // Change to your preferred color scheme
}
```

### Fonts
Fonts are configured in `src/app/layout.tsx`:
- **Poppins**: Headings
- **Inter**: Body text

### Content Sections
Public portfolio sections are in `src/components/sections/`:
- `hero.tsx` - Hero section
- `about.tsx` - About section
- `experience.tsx` - Work history
- `services.tsx` - Skills showcase
- `projects.tsx` - Portfolio projects
- `contact.tsx` - Contact form

## 🔐 Security

- ✅ GitHub OAuth authentication
- ✅ Protected API routes
- ✅ Session-based authorization
- ✅ Environment variables for secrets
- ✅ MongoDB best practices

## 📦 Project Structure

```
src/
├── app/
│   ├── admin/                 # Admin dashboard
│   ├── api/                   # API routes
│   ├── auth/                  # Authentication pages
│   └── layout.tsx             # Root layout
├── components/
│   ├── sections/              # Portfolio sections
│   ├── layouts/               # Layout components
│   ├── ui/                    # UI components
│   └── session-provider.tsx   # NextAuth provider
├── lib/
│   ├── auth.ts                # NextAuth configuration
│   ├── prisma.ts              # Prisma client
│   └── auth.types.ts          # TypeScript types
└── styles/
    └── globals.css            # Global styles
```

## 🛠️ API Endpoints

All admin endpoints require authentication.

- `POST/GET/PUT/DELETE /api/about` - About section
- `POST/GET/PUT/DELETE /api/skills` - Skills management
- `POST/GET/PUT/DELETE /api/experience` - Experience management
- `POST/GET/PUT/DELETE /api/projects` - Projects management
- `POST/GET/PUT/DELETE /api/blog` - Blog posts
- `POST/GET/PUT/DELETE /api/contact-messages` - Contact messages

## 📊 Database Models

### User (Admin)
- GitHub OAuth integration
- Session management

### About
- Professional title and bio
- Profile image and resume links

### Skills
- Skill name and category
- Proficiency level (0-100)

### Experience
- Job title, company, duration
- Current employment status

### Project
- Title, description, technologies
- Live and GitHub URLs
- Featured flag

### BlogPost
- Title, slug, content (Markdown)
- Published status and date

### ContactMessage
- Name, email, subject
- Message content
- Status tracking

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel settings
4. Deploy!

### Other Platforms

Ensure you have:
- Node.js 18+ runtime
- Environment variables configured
- MongoDB connection available

## 📝 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | MongoDB connection string | `mongodb+srv://...` |
| `AUTH_SECRET` | NextAuth secret key | Generated with `openssl` |
| `GITHUB_ID` | GitHub OAuth App ID | From GitHub settings |
| `GITHUB_SECRET` | GitHub OAuth App Secret | From GitHub settings |
| `NEXT_PUBLIC_APP_URL` | Your website URL | `https://yourdomain.com` |

## 🤝 Contributing

Feel free to customize and improve this portfolio template!

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Troubleshooting

### Admin dashboard shows 401 error
- Ensure you're signed in with GitHub
- Check that `AUTH_SECRET` is set in `.env.local`
- Verify GitHub OAuth credentials

### Database connection fails
- Check MongoDB connection string
- Verify IP is whitelisted in MongoDB Atlas
- Ensure database user has correct permissions

### Prisma schema errors
```bash
# Regenerate Prisma Client
npm run prisma:generate

# Validate schema
npm run prisma:validate
```

## 💡 Tips

- Update your About section first to personalize the portfolio
- Add your projects to showcase your best work
- Write blog posts to improve SEO and demonstrate expertise
- Monitor contact messages regularly for opportunities

---

Made with ❤️ for professionals. Happy coding! 🚀
