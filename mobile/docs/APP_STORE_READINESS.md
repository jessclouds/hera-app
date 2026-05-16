# Hera App Store Readiness

## Accounts And Identifiers

- Apple Developer account is required.
- Bundle identifier placeholder: `com.hera.app`.
- App name: `Hera`.
- Configure EAS credentials before production builds.
- Keep Supabase service-role keys, App Store Connect API keys, certificates, provisioning profiles, and `.env` files out of git.

## Build And Submit Commands

```bash
cd mobile
npx eas build --platform ios --profile production
npx eas submit --platform ios --profile production
```

For internal QA before TestFlight:

```bash
cd mobile
npx eas build --platform ios --profile preview
```

## App Review Demo Account

- Provide a demo reviewer account in App Store Connect Review Notes.
- Include email/OTP or magic-link instructions that work without staff intervention.
- If demo mode remains enabled for review, explain exactly how to enter it and what data is local-only.
- Seed enough realistic demo content for Care, Circle, Nearby, Events, and Mentorship.
- Confirm the backend is live during the full review window.

## Backend Live Checklist

- Supabase project is deployed and reachable.
- Database migrations are applied in order.
- Row Level Security is enabled and tested.
- Auth callback/deep links for `hera://` are configured.
- Storage buckets for future audio/journal media are private.
- Push token storage uses only the anon key from the mobile app.
- No service-role key is bundled into the app.

## UGC Moderation Checklist

- Reports work for posts, comments, messages, mentors, events, and profiles.
- Blocks hide blocked users and prevent unwanted contact.
- Moderation queue is protected from public access.
- Staff or operational tooling exists to review reports.
- Community guidelines are visible before posting.
- Anonymous posting still keeps abuse reports traceable to protected backend records.
- Self-harm or concerning language routes to immediate support options without posting unsafe content first.

## Privacy Labels And Data Collection

- Account info: email, display name, anonymous name.
- Health-adjacent wellness data: mood check-ins, EPDS-style assessment answers, journal entries.
- User-generated content: posts, comments, reactions, saved posts, reports, and blocks.
- Location: approximate region only by default; exact location must not be collected unless a future feature clearly requires it and asks permission.
- Device data: Expo push token only after notification permission.
- Sensitive private content: journals and voice notes must be private by default.
- Data export and delete-account flows need production backend implementation before launch.

## Crisis Support Limitations

- Hera does not provide diagnosis, treatment, therapy, medical advice, or emergency response.
- Crisis resources must be clear, localized, and verified before launch.
- Domestic violence resources must be confidential, region-specific, and reviewed for safety.
- Immediate support copy should stay calm, direct, and non-alarming.

## Mental Health Review

- Keep all wellbeing language non-diagnostic and supportive.
- Avoid claims that Hera treats, prevents, cures, or manages a medical condition.
- Mentors must disclose that they are lived-experience supporters, not therapists unless professionally verified.
- Escalation flows should encourage real-time local help when someone may be unsafe.

## EPDS Licensing And Wording

- Current app uses placeholder EPDS-style wording.
- Production must use approved/licensed official EPDS wording if EPDS is named or scored as EPDS.
- Screening results must stay non-diagnostic and should be reviewed by qualified clinical/legal advisors.

## Helpline Localization

- Current helplines are demo placeholders.
- Replace every placeholder with verified country-specific crisis, maternal mental health, and domestic violence resources.
- Keep helpline data maintainable by region and review it regularly.
