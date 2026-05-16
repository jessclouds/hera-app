# Hera Testing Checklist

## Local
```bash
cd mobile
npm install
npm run typecheck
npm run lint
npm run build
npm run start
```

## Core flows
- Welcome opens.
- Demo mode enters onboarding.
- Sign-in screen accepts email and enters OTP-ready/demo auth flow.
- Onboarding saves motherhood stage, baby age, support needs, role, privacy, and notifications.
- Tabs navigate: Care, Circle, Nearby.
- Mood slider changes mood and save persists in demo mode.
- Mood tags toggle.
- EPDS-style screening advances and result is non-diagnostic.
- Safety answer opens immediate support pathway.
- Journal text saves locally.
- Voice journaling asks for microphone permission and saves a voice-style entry where supported.
- Community search/category filters work.
- Anonymous post creation works.
- Sensitive post language routes to immediate support.
- Reactions, save, comment, report, and block controls work.
- RSVP/waitlist persists.
- Mentor request persists.
- Mentee survey refreshes mentor tab.
- Mentor application requires safety-training production review.
- Privacy reset clears demo data and signs out.

## Production checks
- Supabase RLS verified with separate users.
- No public journal access.
- No exact location exposure.
- Push token saved only after permission.
- App Review demo account works.
