create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  anonymous_name text not null,
  role text not null default 'member' check (role in ('member', 'moderator', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.motherhood_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  motherhood_stage text not null,
  baby_age text,
  support_needs text[] not null default '{}',
  mentor_role text not null default 'mentee',
  approximate_region text,
  location_geohash text,
  hide_exact_location boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.mood_checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  mood_value int not null check (mood_value between 0 and 8),
  mood_label text not null,
  emoji text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  entry_type text not null default 'text',
  content text not null,
  audio_path text,
  locked boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.epds_assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  score int,
  band text,
  self_harm_flag boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.communities (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  is_soft_room boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  community_id uuid references public.communities(id) on delete set null,
  title text not null,
  body text not null,
  need text,
  is_anonymous boolean not null default true,
  trigger_warning boolean not null default false,
  status text not null default 'published' check (status in ('published', 'hidden', 'removed', 'review')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  is_anonymous boolean not null default true,
  status text not null default 'published',
  created_at timestamptz not null default now()
);

create table public.reactions (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  reaction_type text not null check (reaction_type in ('feel', 'love', 'helpful', 'alone')),
  created_at timestamptz not null default now(),
  primary key (post_id, user_id, reaction_type)
);

create table public.saved_posts (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table public.topic_suggestions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  name text not null,
  why_it_matters text,
  status text not null default 'voting',
  created_at timestamptz not null default now()
);

create table public.topic_votes (
  topic_id uuid not null references public.topic_suggestions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (topic_id, user_id)
);

create table public.mentor_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  badge text,
  bio text,
  focus text[] not null default '{}',
  languages text[] not null default '{}',
  professionally_verified boolean not null default false,
  safety_training_completed boolean not null default false,
  application_status text not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.mentee_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  support_need text,
  struggle text,
  preferred_personality text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.mentorship_matches (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid not null references public.profiles(id) on delete cascade,
  mentee_id uuid not null references public.profiles(id) on delete cascade,
  compatibility_score int not null default 0,
  status text not null default 'requested' check (status in ('requested', 'accepted', 'declined', 'ended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  host_id uuid references public.profiles(id) on delete set null,
  title text not null,
  event_type text,
  starts_at timestamptz,
  place_label text,
  approximate_region text,
  capacity int not null default 8,
  description text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.rsvps (
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'going' check (status in ('going', 'waitlisted', 'cancelled')),
  created_at timestamptz not null default now(),
  primary key (event_id, user_id)
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles(id) on delete set null,
  target_id uuid not null,
  target_type text not null default 'post',
  reason text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create table public.blocks (
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id)
);

create table public.notification_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  mood boolean not null default true,
  journal boolean not null default true,
  mentor boolean not null default true,
  events boolean not null default true,
  community boolean not null default true,
  updated_at timestamptz not null default now()
);

create table public.devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  push_token text not null,
  platform text,
  created_at timestamptz not null default now(),
  unique (user_id, push_token)
);

create table public.moderation_queue (
  id uuid primary key default gen_random_uuid(),
  target_id uuid not null,
  target_type text not null,
  reason text not null,
  severity text not null default 'medium',
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create table public.safety_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  event_type text not null,
  source text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.helplines (
  id uuid primary key default gen_random_uuid(),
  country_code text not null,
  title text not null,
  description text,
  phone text,
  url text,
  is_emergency boolean not null default false,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_mood_checkins_user_created on public.mood_checkins(user_id, created_at desc);
create index idx_journal_entries_user_created on public.journal_entries(user_id, created_at desc);
create index idx_posts_community_created on public.posts(community_id, created_at desc);
create index idx_comments_post_created on public.comments(post_id, created_at);
create index idx_events_starts_at on public.events(starts_at);
create index idx_reports_status on public.reports(status);
create index idx_moderation_queue_status on public.moderation_queue(status);
