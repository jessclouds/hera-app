alter table public.profiles enable row level security;
alter table public.motherhood_profiles enable row level security;
alter table public.mood_checkins enable row level security;
alter table public.journal_entries enable row level security;
alter table public.epds_assessments enable row level security;
alter table public.communities enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.reactions enable row level security;
alter table public.saved_posts enable row level security;
alter table public.topic_suggestions enable row level security;
alter table public.topic_votes enable row level security;
alter table public.mentor_profiles enable row level security;
alter table public.mentee_profiles enable row level security;
alter table public.mentorship_matches enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.events enable row level security;
alter table public.rsvps enable row level security;
alter table public.reports enable row level security;
alter table public.blocks enable row level security;
alter table public.notification_preferences enable row level security;
alter table public.devices enable row level security;
alter table public.moderation_queue enable row level security;
alter table public.safety_events enable row level security;
alter table public.helplines enable row level security;

create or replace function public.is_moderator()
returns boolean language sql stable as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
    and role in ('moderator', 'admin')
  );
$$;

create policy "profiles read self" on public.profiles for select using (id = auth.uid());
create policy "profiles insert self" on public.profiles for insert with check (id = auth.uid());
create policy "profiles update self" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

create policy "motherhood self all" on public.motherhood_profiles for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "mood self all" on public.mood_checkins for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "journal self only" on public.journal_entries for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "epds self only" on public.epds_assessments for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "communities public read" on public.communities for select using (true);
create policy "posts public published read" on public.posts for select using (status = 'published');
create policy "posts author insert" on public.posts for insert with check (user_id = auth.uid());
create policy "posts author update own" on public.posts for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "moderators manage posts" on public.posts for all using (public.is_moderator()) with check (public.is_moderator());

create policy "comments public published read" on public.comments for select using (status = 'published');
create policy "comments author insert" on public.comments for insert with check (user_id = auth.uid());
create policy "comments author update own" on public.comments for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "reactions public read" on public.reactions for select using (true);
create policy "reactions self all" on public.reactions for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "saved posts self all" on public.saved_posts for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "topic suggestions public read" on public.topic_suggestions for select using (true);
create policy "topic suggestions insert auth" on public.topic_suggestions for insert with check (user_id = auth.uid());
create policy "topic votes public read" on public.topic_votes for select using (true);
create policy "topic votes self all" on public.topic_votes for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "mentor profiles public safe read" on public.mentor_profiles for select using (application_status = 'approved' or user_id = auth.uid() or public.is_moderator());
create policy "mentor profiles self all" on public.mentor_profiles for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "mentee profiles self only" on public.mentee_profiles for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "matches participant read" on public.mentorship_matches for select using (mentor_id = auth.uid() or mentee_id = auth.uid());
create policy "matches mentee request" on public.mentorship_matches for insert with check (mentee_id = auth.uid());
create policy "matches participant update" on public.mentorship_matches for update using (mentor_id = auth.uid() or mentee_id = auth.uid());

create policy "messages participant read" on public.messages for select using (
  sender_id = auth.uid()
  or exists (
    select 1 from public.messages mine
    where mine.conversation_id = messages.conversation_id
    and mine.sender_id = auth.uid()
  )
);
create policy "messages sender insert" on public.messages for insert with check (sender_id = auth.uid());

create policy "events public read" on public.events for select using (true);
create policy "events host insert" on public.events for insert with check (host_id = auth.uid());
create policy "events host update" on public.events for update using (host_id = auth.uid()) with check (host_id = auth.uid());
create policy "rsvps self all" on public.rsvps for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "reports reporter insert" on public.reports for insert with check (reporter_id = auth.uid());
create policy "reports reporter read own" on public.reports for select using (reporter_id = auth.uid() or public.is_moderator());
create policy "reports moderators update" on public.reports for update using (public.is_moderator()) with check (public.is_moderator());
create policy "blocks self all" on public.blocks for all using (blocker_id = auth.uid()) with check (blocker_id = auth.uid());

create policy "notification prefs self all" on public.notification_preferences for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "devices self all" on public.devices for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "moderation queue moderators only" on public.moderation_queue for all using (public.is_moderator()) with check (public.is_moderator());
create policy "safety events self insert" on public.safety_events for insert with check (user_id = auth.uid());
create policy "safety events self or mod read" on public.safety_events for select using (user_id = auth.uid() or public.is_moderator());
create policy "helplines public read" on public.helplines for select using (true);
