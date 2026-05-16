# Hera Privacy Data Map

| Data | Location | Access | Notes |
| --- | --- | --- | --- |
| Auth email | Supabase Auth | User only | Magic link/OTP-ready. |
| Profile | `profiles` | User only by default | Public surfaces should use anonymous name when enabled. |
| Motherhood profile | `motherhood_profiles` | User only | Approximate region only. |
| Mood check-ins | `mood_checkins` | User only | Wellness data, not diagnosis. |
| Journal entries | `journal_entries` | User only | Private by default; no public access. |
| EPDS-style assessments | `epds_assessments` | User only | Placeholder wording until licensed. |
| Posts/comments | `posts`, `comments` | Public read when published | Anonymous display supported. |
| Reactions/saves | `reactions`, `saved_posts` | Reaction counts public, saves private | User-level saves private. |
| Reports/blocks | `reports`, `blocks` | Reporter/moderators | Reports protected from public access. |
| Devices | `devices` | User only | Push token storage. |
| Safety events | `safety_events` | User/moderators | Used for support routing and moderation review. |

## Defaults
- Anonymous mode on.
- Exact location hidden.
- Journal lock on.
- AI personalization on but editable.
- Safety monitoring off unless explicitly enabled.

## Deletion/export
Production must implement:
- Export user data archive.
- Delete account flow with identity confirmation.
- Clear local demo data immediately on request.
- Retain moderation records only when legally/safety required.
