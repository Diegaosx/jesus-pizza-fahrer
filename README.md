# Jesus Pizzafahrer - WhatsApp Sales App

*Automatically synced with your [v0.dev](https://v0.dev) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/carlos-s-projects-d78d1674/v0-whats-app-sales-app)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.dev-black?style=for-the-badge)](https://v0.dev/chat/projects/hF4bRXc9qc5)

## Overview

A complete pizza ordering and party service website with multilingual support (German, English, Portuguese) and full admin dashboard for content management. Built with Next.js 14, PostgreSQL, and integrated with WhatsApp for order processing.

## Features

- **Multilingual Support**: Full content in German, English, and Portuguese
- **Product Management**: Dynamic pizza menu loaded from database
- **WhatsApp Integration**: Direct order placement via WhatsApp (mobile & desktop)
- **Admin Dashboard**: Complete CMS for managing pages, products, and translations
- **Secure Authentication**: JWT-based auth with bcrypt password hashing
- **Database-Driven**: PostgreSQL with Railway for content management

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL (Railway)
- **Authentication**: JWT + bcrypt
- **Styling**: Tailwind CSS + shadcn/ui
- **Deployment**: Railway (recommended) or Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database (Railway recommended)
- Railway account (for database hosting)

### Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# Database Configuration
DATABASE_URL=postgresql://user:password@host:port/database

# JWT Secret for Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Node Environment
NODE_ENV=development
\`\`\`

### Database Setup

1. **Create PostgreSQL Database on Railway**:
   - Go to [Railway](https://railway.app)
   - Create a new project
   - Add PostgreSQL service
   - Copy the `DATABASE_URL` from Railway dashboard

2. **Run Database Migrations**:
   \`\`\`bash
   # Connect to your Railway PostgreSQL database
   # Run the SQL scripts in order:
   # 1. scripts/001_create_database_schema.sql
   # 2. scripts/002_seed_initial_data.sql
   \`\`\`

3. **Default Admin Credentials**:
   - Email: `admin@jesuspizzafahrer.ch`
   - Password: `admin123` (CHANGE THIS IN PRODUCTION!)

### Installation

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Admin Dashboard

Access the admin dashboard at `/admin` after logging in at `/login`.

### Features:
- **Dashboard**: Overview of pages, products, and translations
- **Pages Management**: Create and edit website pages with multilingual content
- **Products Management**: Add, edit, and remove pizzas from the menu
- **Translations**: Manage site-wide translations

## Deployment on Railway

The project includes a `nixpacks.toml` configuration file that handles the build process automatically.

1. **Connect GitHub Repository**:
   - Go to [Railway](https://railway.app)
   - Create new project from GitHub repo
   - Select this repository

2. **Add PostgreSQL Service**:
   - Add PostgreSQL to your Railway project
   - Railway will automatically set `DATABASE_URL`

3. **Set Environment Variables**:
   - Add `JWT_SECRET` in Railway dashboard (use a strong random string)
   - Set `NODE_ENV=production`

4. **Deploy**:
   - Railway will automatically deploy on push to main branch
   - The `nixpacks.toml` file configures the build to regenerate lockfiles automatically
   - Run database migrations after first deploy using Railway's PostgreSQL console

5. **Run Database Migrations**:
   - Access Railway PostgreSQL console
   - Execute `scripts/001_create_database_schema.sql`
   - Execute `scripts/002_seed_initial_data.sql`

**Note**: The `nixpacks.toml` configuration ensures the build process works correctly by using `--no-frozen-lockfile` to avoid lockfile conflicts.

## Project Structure

\`\`\`
├── app/
│   ├── admin/              # Admin dashboard pages
│   ├── api/                # API routes (auth, products, pages, etc.)
│   ├── login/              # Login page
│   ├── order/              # Order page with cart
│   └── page.tsx            # Homepage
├── components/
│   ├── admin-layout.tsx    # Admin dashboard layout
│   ├── header.tsx          # Site header
│   └── footer.tsx          # Site footer
├── lib/
│   ├── auth.ts             # Authentication utilities
│   ├── db.ts               # Database connection
│   └── i18n.ts             # Internationalization
└── scripts/
    ├── 001_create_database_schema.sql
    └── 002_seed_initial_data.sql
\`\`\`

## API Routes

- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `GET /api/pages` - Get all pages
- `GET /api/products` - Get all products
- `GET /api/translations` - Get all translations
- `GET /api/content-sections` - Get content sections

## Security Notes

- Change default admin password immediately after first login
- Use strong JWT_SECRET in production
- Enable SSL for database connections in production
- Keep dependencies updated regularly

## Build your app

Continue building your app on:

**[https://v0.dev/chat/projects/hF4bRXc9qc5](https://v0.dev/chat/projects/hF4bRXc9qc5)**

## Support

For issues or questions, please open an issue on GitHub or contact the development team.

## License

Copyright © 2025 Jesus Pizzafahrer. All rights reserved.
