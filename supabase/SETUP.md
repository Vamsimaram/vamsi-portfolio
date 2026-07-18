# Admin Dashboard Setup

## 1. Environment variables (`.env.local`)

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

ADMIN_EMAIL=kmaram7007@outlook.com
ADMIN_PASSWORD=your_chosen_password
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**No Supabase signup.** Admin login uses `ADMIN_EMAIL` + `ADMIN_PASSWORD` from this file only.

Add the same vars on **Vercel** when you deploy.

## 2. Run the database schema

1. **Supabase → SQL Editor**
2. Paste everything from `supabase/schema.sql`
3. Click **Run**

## 3. Start and log in

```bash
npm run dev
```

- Admin: `http://localhost:3000/admin/login`
- Email: same as `ADMIN_EMAIL`
- Password: same as `ADMIN_PASSWORD`

Change `ADMIN_PASSWORD` anytime in `.env.local` (restart dev server after).

## Features

- Simple env-based admin login (no magic link, no Supabase users)
- Visitor count + city/country
- Journey map, signal inbox, visitor context on messages
- Almost-contacted radar, return visitors, live presence
- Message CRM statuses
