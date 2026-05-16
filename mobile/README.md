# Hera Mobile

Expo React Native TypeScript app for Hera, a warm postpartum support app for mood check-ins, private journaling, community support, nearby mother matching, events, mentorship, privacy, and safety flows.

Hera Mobile uses an Expo development build, not Expo Go.

## Local Development

```bash
cd mobile
npm install
npm run ios
npm run start
```

For Android:

```bash
cd mobile
npm run android
npm run start
```

`npm run start` runs `expo start --dev-client`.

## Environment

Create `/mobile/.env` from `.env.example`:

```bash
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
EXPO_PUBLIC_APP_ENV=development
```

Never put Supabase service-role keys, Apple API keys, EAS credentials, or private certificates in the mobile app.

## Supabase

The app works in local demo mode when Supabase keys are missing. To connect Supabase:

1. Create a Supabase project.
2. Copy the project URL and anon key into `/mobile/.env`.
3. Enable email magic link or OTP auth.
4. Configure the `hera://` deep link.
5. Apply migrations from `/mobile/supabase/migrations`.

Run migrations from the `mobile` folder after installing the Supabase CLI:

```bash
supabase db push
```

See `docs/SUPABASE_SETUP.md` for table, RLS, and storage notes.

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## TestFlight Build

Install and authenticate EAS CLI, then run:

```bash
cd mobile
npx eas build --platform ios --profile production
```

Use the `preview` profile for internal QA builds:

```bash
npx eas build --platform ios --profile preview
```

## App Store Submit

After the production iOS build completes:

```bash
cd mobile
npx eas submit --platform ios --profile production
```

Before submitting, confirm:

- The backend is live and reachable.
- Demo account instructions are provided in App Store Connect.
- Report, block, moderation, and support flows work.
- Verified localized helplines replace demo placeholders.
- EPDS-style copy has been reviewed and replaced with approved/licensed wording.
- Privacy labels match `docs/PRIVACY_DATA_MAP.md`.

## Release Docs

- `docs/DEVELOPMENT_BUILD.md`
- `docs/SUPABASE_SETUP.md`
- `docs/APP_STORE_READINESS.md`
- `docs/SAFETY_AND_MODERATION.md`
- `docs/PRIVACY_DATA_MAP.md`
- `docs/TESTING_CHECKLIST.md`
