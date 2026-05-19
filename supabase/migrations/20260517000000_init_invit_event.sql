-- =============================================================================
-- Migration : 20260517000000_init_invit_event.sql
-- Description : Schéma complet — tables, enums, RLS, fonctions, storage
-- =============================================================================

-- Nettoyage si tu veux repartir proprement sur une base dev
drop table if exists public.participant_scans cascade;
drop table if exists public.event_photos cascade;
drop table if exists public.participant_messages cascade;
drop table if exists public.participants cascade;
drop table if exists public.events cascade;
drop table if exists public.user_roles cascade;

drop function if exists public.has_role(public.app_role, uuid);

drop type if exists public.participant_status;
drop type if exists public.app_role;

-- =============================================================================
-- Enums
-- =============================================================================

create type public.app_role as enum ('admin');

create type public.participant_status as enum (
  'PENDING',
  'CONFIRMED',
  'CANCELLED',
  'CHECKED_IN'
);

-- =============================================================================
-- Table : events
-- =============================================================================

create table public.events (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),

  slug              text not null unique,
  title             text not null,
  organizer_name    text not null,

  description       text,
  category          text,

  location_name     text not null,
  address           text not null,
  map_url           text,

  start_date        timestamptz not null,
  end_date          timestamptz,

  cover_image       text,

  whatsapp_template  text,
  sms_template       text,
  email_template     text
);

comment on table public.events is 'Événements gérés par l''application';
comment on column public.events.slug is 'Identifiant lisible unique (URL-safe)';
comment on column public.events.cover_image is 'URL publique de l''image de couverture';

create index idx_events_slug on public.events (slug);

-- =============================================================================
-- Table : participants
-- =============================================================================

create table public.participants (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),

  event_id        uuid not null references public.events(id) on delete cascade,

  slug            text not null unique,
  full_name       text not null,

  email           text,
  phone           text,

  ticket_code     text not null unique,
  ticket_type     text,

  qr_code         text,
  seat_label      text,

  checked_in_at   timestamptz,
  confirmed_at    timestamptz,

  status          public.participant_status not null default 'PENDING'
);

comment on table public.participants is 'Participants / billets de l''événement';
comment on column public.participants.slug is 'Identifiant unique du billet (URL-safe)';
comment on column public.participants.ticket_code is 'Numéro unique du ticket';
comment on column public.participants.qr_code is 'URL publique du QR code PNG stocké dans le bucket';

create index idx_participants_event_id on public.participants (event_id);
create index idx_participants_slug on public.participants (slug);
create index idx_participants_status on public.participants (status);
create index idx_participants_ticket_code on public.participants (ticket_code);

-- =============================================================================
-- Table : participant_messages
-- =============================================================================

create table public.participant_messages (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),

  event_id          uuid not null references public.events(id) on delete cascade,

  participant_name  text not null,
  content           text not null
);

comment on table public.participant_messages is 'Messages liés à l''événement';

create index idx_participant_messages_event_id on public.participant_messages (event_id);

-- =============================================================================
-- Table : event_photos
-- =============================================================================

create table public.event_photos (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),

  event_id     uuid not null references public.events(id) on delete cascade,

  image_url    text not null,
  caption      text,

  uploaded_by  text,
  is_visible   boolean not null default true
);

comment on table public.event_photos is 'Photos visibles sur la page participant';

create index idx_event_photos_event_id on public.event_photos (event_id);
create index idx_event_photos_visible on public.event_photos (is_visible);

-- =============================================================================
-- Table : participant_scans
-- =============================================================================

create table public.participant_scans (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),

  participant_id  uuid not null references public.participants(id) on delete cascade,

  scanned_at      timestamptz not null default now(),
  scanned_by      text
);

comment on table public.participant_scans is 'Historique des scans QR';

create index idx_participant_scans_participant_id on public.participant_scans (participant_id);

-- =============================================================================
-- Table : user_roles
-- =============================================================================

create table public.user_roles (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),

  user_id     uuid not null references auth.users(id) on delete cascade,
  role        public.app_role not null,

  unique (user_id, role)
);

comment on table public.user_roles is 'Rôles applicatifs des utilisateurs Supabase Auth';

create index idx_user_roles_user_id on public.user_roles (user_id);

-- =============================================================================
-- Fonction : has_role
-- =============================================================================

create or replace function public.has_role(
  _role    public.app_role,
  _user_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id
      and role = _role
  );
$$;

comment on function public.has_role is
  'Vérifie si un utilisateur possède un rôle donné';

-- =============================================================================
-- Row Level Security
-- =============================================================================

alter table public.events enable row level security;
alter table public.participants enable row level security;
alter table public.participant_messages enable row level security;
alter table public.event_photos enable row level security;
alter table public.participant_scans enable row level security;
alter table public.user_roles enable row level security;

-- events
drop policy if exists "public_read_events" on public.events;
drop policy if exists "admin_all_events" on public.events;

create policy "public_read_events"
  on public.events
  for select
  using (true);

create policy "admin_all_events"
  on public.events
  for all
  using (public.has_role('admin', auth.uid()))
  with check (public.has_role('admin', auth.uid()));

-- participants
drop policy if exists "public_read_own_ticket" on public.participants;
drop policy if exists "admin_all_participants" on public.participants;

create policy "public_read_own_ticket"
  on public.participants
  for select
  using (true);

create policy "admin_all_participants"
  on public.participants
  for all
  using (public.has_role('admin', auth.uid()))
  with check (public.has_role('admin', auth.uid()));

-- participant_messages
drop policy if exists "public_read_messages" on public.participant_messages;
drop policy if exists "admin_all_messages" on public.participant_messages;

create policy "public_read_messages"
  on public.participant_messages
  for select
  using (true);

create policy "admin_all_messages"
  on public.participant_messages
  for all
  using (public.has_role('admin', auth.uid()))
  with check (public.has_role('admin', auth.uid()));

-- event_photos
drop policy if exists "public_read_visible_photos" on public.event_photos;
drop policy if exists "admin_all_photos" on public.event_photos;

create policy "public_read_visible_photos"
  on public.event_photos
  for select
  using (is_visible = true);

create policy "admin_all_photos"
  on public.event_photos
  for all
  using (public.has_role('admin', auth.uid()))
  with check (public.has_role('admin', auth.uid()));

-- participant_scans
drop policy if exists "admin_all_scans" on public.participant_scans;

create policy "admin_all_scans"
  on public.participant_scans
  for all
  using (public.has_role('admin', auth.uid()))
  with check (public.has_role('admin', auth.uid()));

-- user_roles
drop policy if exists "admin_read_roles" on public.user_roles;
drop policy if exists "admin_all_roles" on public.user_roles;

create policy "admin_read_roles"
  on public.user_roles
  for select
  using (public.has_role('admin', auth.uid()));

create policy "admin_all_roles"
  on public.user_roles
  for all
  using (public.has_role('admin', auth.uid()))
  with check (public.has_role('admin', auth.uid()));

-- =============================================================================
-- Storage : bucket "events"
-- =============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'events',
  'events',
  true,
  2097152,
  array['image/png', 'image/jpeg', 'image/webp']
)
on conflict (id) do nothing;

drop policy if exists "storage_events_public_read" on storage.objects;
drop policy if exists "storage_events_admin_insert" on storage.objects;
drop policy if exists "storage_events_admin_update" on storage.objects;
drop policy if exists "storage_events_admin_delete" on storage.objects;

create policy "storage_events_public_read"
  on storage.objects
  for select
  using (bucket_id = 'events');

create policy "storage_events_admin_insert"
  on storage.objects
  for insert
  with check (
    bucket_id = 'events'
    and public.has_role('admin', auth.uid())
  );

create policy "storage_events_admin_update"
  on storage.objects
  for update
  using (
    bucket_id = 'events'
    and public.has_role('admin', auth.uid())
  )
  with check (
    bucket_id = 'events'
    and public.has_role('admin', auth.uid())
  );

create policy "storage_events_admin_delete"
  on storage.objects
  for delete
  using (
    bucket_id = 'events'
    and public.has_role('admin', auth.uid())
  );