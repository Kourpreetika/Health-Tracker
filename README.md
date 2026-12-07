# Health Tracker

A modern web application to track your health reports and monitor your progress over time. Perfect for tracking vitamin deficiencies, blood tests, and other health metrics month by month.

## Features

- ✅ Add health reports with test type, date, value, unit, and notes
- ✅ View all reports organized by month
- ✅ Track progress with interactive charts
- ✅ Support for multiple test types (Vitamin D, Blood Sugar, Cholesterol, etc.)
- ✅ Beautiful, modern UI with responsive design
- ✅ Delete reports you no longer need

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
   - Create a `.env` file in the root directory
   - Add your database URL:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/healthtracker?schema=public"
   ```
   - For local development, you can use a local PostgreSQL or a free cloud database

3. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Add a Health Report:**
   - Select or enter a test type (e.g., "Vitamin D")
   - Choose the test date
   - Enter the test value and unit (optional)
   - Add any notes or observations
   - Click "Add Report"

2. **View Progress:**
   - Select a test type from the dropdown to see its progress chart
   - View your first recorded value, latest value, and overall change
   - The chart shows your progress over time

3. **View All Reports:**
   - Scroll down to see all your reports organized by month
   - Reports are sorted with the most recent first
   - Delete any report by clicking the trash icon

## Technology Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Prisma** - Database ORM
- **PostgreSQL** - Database (works with Vercel Postgres, Neon, Supabase, etc.)
- **Tailwind CSS** - Modern styling
- **Recharts** - Beautiful charts and visualizations
- **date-fns** - Date formatting utilities

## Deployment to Vercel (Free)

This application is ready to deploy on Vercel for free! Follow these steps:

### Option 1: Deploy with Vercel Postgres (Recommended)

1. **Push your code to GitHub** (already done!)

2. **Go to [Vercel](https://vercel.com)** and sign in with your GitHub account

3. **Import your repository:**
   - Click "Add New Project"
   - Select your `Health-Tracker` repository
   - Click "Import"

4. **Set up Vercel Postgres:**
   - In the project settings, go to "Storage"
   - Click "Create Database" → Select "Postgres"
   - This will automatically add the `DATABASE_URL` environment variable

5. **Configure Environment Variables:**
   - Vercel will automatically detect `DATABASE_URL` from the Postgres database
   - No additional configuration needed!

6. **Deploy:**
   - Click "Deploy"
   - Vercel will build and deploy your app automatically

7. **Run database migrations:**
   - After deployment, go to your project settings
   - Open the Vercel CLI or use the Vercel dashboard
   - Run: `npx prisma migrate deploy` (or use Vercel's database tab to run migrations)

### Option 2: Deploy with External PostgreSQL Database

If you prefer to use an external database (Neon, Supabase, etc.):

1. **Create a free PostgreSQL database:**
   - [Neon](https://neon.tech) - Free tier available
   - [Supabase](https://supabase.com) - Free tier available
   - [Railway](https://railway.app) - Free tier available

2. **Get your connection string** (format: `postgresql://user:password@host:port/database`)

3. **Deploy to Vercel:**
   - Import your GitHub repository
   - Add environment variable: `DATABASE_URL` = your PostgreSQL connection string
   - Deploy!

4. **Run migrations:**
   ```bash
   npx prisma migrate deploy
   ```

### After Deployment

Your app will be live at: `https://your-project-name.vercel.app`

**Note:** Make sure to run database migrations after the first deployment to create the tables.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── reports/        # API routes for health reports
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main dashboard page
├── components/
│   ├── AddReportForm.tsx   # Form to add new reports
│   ├── ReportsList.tsx     # List of all reports by month
│   └── ProgressChart.tsx   # Progress tracking chart
├── lib/
│   └── prisma.ts          # Prisma client setup
├── prisma/
│   └── schema.prisma      # Database schema
└── types/
    └── index.ts           # TypeScript type definitions
```

## Database Schema

The application uses a simple schema with one main table:

- **HealthReport**: Stores test type, date, value, unit, and notes

## Future Enhancements

- Export reports to PDF or CSV
- Set target ranges for different test types
- Email reminders for upcoming tests
- Multiple user support
- Mobile app version

## License

MIT

