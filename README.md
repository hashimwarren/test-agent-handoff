# Employee Directory

A modern, beautifully designed employee directory application with full CRUD capabilities built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## ✨ Features

- 🎨 Beautiful, emotionally resonant UI with Tailwind CSS and shadcn/ui
- 📱 Fully responsive design
- 🔍 Real-time search across employees
- ✏️ Complete CRUD operations (Create, Read, Update, Delete)
- 🗄️ PostgreSQL database with Drizzle ORM
- 🎭 Avatar support with fallback initials
- 🔔 Toast notifications for user feedback
- ⚡ Fast page loads with Next.js App Router
- 🎯 Type-safe with TypeScript and Zod validation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A [Neon](https://neon.tech) PostgreSQL database (free tier available)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up your database:**
   
   Create a free PostgreSQL database at [Neon](https://neon.tech), then copy your connection string.

3. **Configure environment variables:**
   
   Update `.env.local` with your Neon connection string:
   ```env
   DATABASE_URL="postgres://USER:PASSWORD@HOST/DBNAME?sslmode=require"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Push database schema:**
   ```bash
   npm run db:push
   ```

5. **Seed the database with 20 employees:**
   ```bash
   npm run seed
   ```

6. **Start the development server:**
   ```bash
   npm run dev
   ```

7. **Open your browser:**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Drizzle Studio
- `npm run seed` - Seed database with sample employees
- `npm run typecheck` - Run TypeScript type checking

## 🎨 Design Philosophy

This application follows the **Spark Design Philosophy**:

- **Simplicity Through Reduction** - Clean, focused interfaces
- **Material Honesty** - Buttons feel pressable, cards feel substantial
- **Obsessive Detail** - Every pixel matters
- **Coherent Design Language** - Consistent visual patterns
- **Typographic Excellence** - Clear hierarchy and readability
- **Subtle Motion** - Purposeful animations that enhance UX

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Database:** PostgreSQL (Neon)
- **ORM:** Drizzle ORM
- **Validation:** Zod
- **Forms:** React Hook Form
- **Notifications:** Sonner

## 📁 Project Structure

```
employee-directory/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── employees/       # API routes
│   │   ├── employees/           # Employee pages
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Home page
│   ├── components/
│   │   ├── ui/                  # shadcn components
│   │   ├── employee-card.tsx    # Employee card component
│   │   ├── employee-form.tsx    # Employee form
│   │   └── search-bar.tsx       # Search component
│   ├── lib/
│   │   ├── db.ts                # Database client
│   │   ├── schema.ts            # Drizzle schema
│   │   ├── validators.ts        # Zod schemas
│   │   └── utils.ts             # Utility functions
│   └── scripts/
│       └── seed.ts              # Database seeding script
├── drizzle.config.ts            # Drizzle configuration
├── .env.local                   # Environment variables
└── package.json
```

## 🎯 Key Features

### Employee Cards
- Hover effects with smooth transitions
- Quick actions (edit, delete) on hover
- Avatar with fallback to initials
- Department badges
- Contact information icons

### Search Functionality
- Real-time search across multiple fields
- Search by name, email, title, or department
- Clear button for easy reset
- Loading indicator during search

### Forms
- Client-side validation with Zod
- Error messages with animations
- Required field indicators
- Date picker for start dates
- URL validation for photos

### Employee Details
- Comprehensive profile view
- Contact information with clickable links
- Beautiful gradient header
- Edit button for quick updates
- Formatted dates

## 🔒 Database Schema

The `employees` table includes:
- Personal info (first name, last name, email)
- Job details (title, department, start date)
- Contact info (phone, location)
- Bio and photo URL
- Automatic timestamps (created/updated)
- Indexed fields for performance

---

Built with ❤️ using Next.js and shadcn/ui
