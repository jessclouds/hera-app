# Supabase Setup

## Environment
Create `/mobile/.env`:

```bash
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
EXPO_PUBLIC_APP_ENV=development
```

Never ship the service-role key in the mobile app.

## Database
Apply migrations in order:

```bash
supabase db push
```

Files:
- `supabase/migrations/001_initial_schema.sql`
- `supabase/migrations/002_rls_policies.sql`
- `supabase/migrations/003_seed_demo_data.sql`

## Auth
- Enable email magic link or OTP in Supabase Auth.
- Configure redirect/deep links for `hera://`.
- Create profile rows after auth callback.

## Storage
Create private buckets when production audio journaling is enabled:
- `journal-audio`

Private journal storage must not be publicly readable.
