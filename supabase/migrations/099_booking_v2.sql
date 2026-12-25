-- Agenda de réservation v2 — Google Calendar + Meet
-- Idempotent. Ne supprime pas les rendez-vous existants.

create extension if not exists btree_gist;

-- ---------------------------------------------------------------------------
-- Paramètres (crée la table si 018 n'a jamais été appliquée)
-- ---------------------------------------------------------------------------
create table if not exists public.booking_settings (
  id text primary key default 'default',
  booking_window_days integer not null default 45 check (booking_window_days between 7 and 90),
  updated_at timestamptz default now()
);

insert into public.booking_settings (id, booking_window_days)
values ('default', 45)
on conflict (id) do nothing;

alter table public.booking_settings add column if not exists booking_enabled boolean not null default true;
alter table public.booking_settings add column if not exists duration_minutes integer not null default 30;
alter table public.booking_settings add column if not exists slot_interval_minutes integer not null default 30;
alter table public.booking_settings add column if not exists buffer_before_minutes integer not null default 0;
alter table public.booking_settings add column if not exists buffer_after_minutes integer not null default 0;
alter table public.booking_settings add column if not exists min_notice_minutes integer not null default 120;
alter table public.booking_settings add column if not exists max_bookings_per_day integer not null default 0;
alter table public.booking_settings add column if not exists reminder_j1_enabled boolean not null default true;
alter table public.booking_settings add column if not exists reminder_h1_enabled boolean not null default false;
alter table public.booking_settings add column if not exists lunch_start time;
alter table public.booking_settings add column if not exists lunch_end time;
alter table public.booking_settings add column if not exists hold_minutes integer not null default 8;
alter table public.booking_settings add column if not exists timezone text not null default 'Europe/Paris';

create table if not exists public.blocked_dates (
  id uuid primary key default gen_random_uuid(),
  date_blocked date not null unique,
  created_at timestamptz default now()
);

create index if not exists idx_blocked_dates_date on public.blocked_dates(date_blocked);

-- Exceptions : ouverture ou fermeture ponctuelle
create table if not exists public.booking_exceptions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('block', 'open')),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  note text,
  created_at timestamptz default now(),
  check (ends_at > starts_at)
);

create index if not exists idx_booking_exceptions_range on public.booking_exceptions (starts_at, ends_at);

-- Connexion Google OAuth (jetons chiffrés côté application)
create table if not exists public.booking_google_connection (
  id text primary key default 'default',
  google_account_email text,
  refresh_token_encrypted text,
  access_token_encrypted text,
  access_token_expires_at timestamptz,
  scopes text,
  write_calendar_id text,
  busy_calendar_ids text[] not null default '{}',
  status text not null default 'disconnected'
    check (status in ('disconnected', 'connected', 'revoked', 'error')),
  last_sync_at timestamptz,
  last_error text,
  connected_at timestamptz,
  updated_at timestamptz default now()
);

insert into public.booking_google_connection (id, status)
values ('default', 'disconnected')
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Colonnes appointments
-- ---------------------------------------------------------------------------
alter table public.appointments add column if not exists manage_token text;
alter table public.appointments add column if not exists manage_token_hash text;
alter table public.appointments add column if not exists manage_token_encrypted text;
alter table public.appointments add column if not exists manage_token_expires_at timestamptz;
alter table public.appointments add column if not exists reminder_sent_at timestamptz;
alter table public.appointments add column if not exists reminder_h1_sent_at timestamptz;
alter table public.appointments add column if not exists hold_expires_at timestamptz;
alter table public.appointments add column if not exists idempotency_key text;
alter table public.appointments add column if not exists meet_request_id text;
alter table public.appointments add column if not exists meet_status text;
alter table public.appointments add column if not exists source_page text;
alter table public.appointments add column if not exists topic text;
alter table public.appointments add column if not exists ville text;
alter table public.appointments add column if not exists confirmation_email_sent_at timestamptz;
alter table public.appointments add column if not exists admin_email_sent_at timestamptz;
alter table public.appointments add column if not exists google_sync_error text;
alter table public.appointments add column if not exists buffer_before_minutes integer not null default 0;
alter table public.appointments add column if not exists buffer_after_minutes integer not null default 0;
alter table public.appointments add column if not exists busy_range tstzrange;

-- Élargir le check de statut (anciens + nouveaux)
alter table public.appointments drop constraint if exists appointments_status_check;
alter table public.appointments
  add constraint appointments_status_check
  check (status in (
    'demande', 'confirme', 'annule',
    'temporaire', 'creation', 'attente_meet',
    'modification', 'annulation', 'echec', 'sync_a_verifier'
  ));

alter table public.appointments drop constraint if exists appointments_meet_status_check;
alter table public.appointments
  add constraint appointments_meet_status_check
  check (meet_status is null or meet_status in ('pending', 'success', 'failure'));

create unique index if not exists idx_appointments_manage_token
  on public.appointments (manage_token)
  where manage_token is not null;

create unique index if not exists idx_appointments_manage_token_hash
  on public.appointments (manage_token_hash)
  where manage_token_hash is not null;

create unique index if not exists idx_appointments_idempotency
  on public.appointments (idempotency_key)
  where idempotency_key is not null;

create index if not exists idx_appointments_hold_expires
  on public.appointments (hold_expires_at)
  where hold_expires_at is not null;

create index if not exists idx_appointments_reminder
  on public.appointments (start_at)
  where reminder_sent_at is null;

-- Plage occupée (créneau + tampons), début inclus / fin exclue
create or replace function public.appointments_set_busy_range()
returns trigger
language plpgsql
as $$
begin
  new.busy_range := tstzrange(
    new.start_at - make_interval(mins => coalesce(new.buffer_before_minutes, 0)),
    new.end_at + make_interval(mins => coalesce(new.buffer_after_minutes, 0)),
    '[)'
  );
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_appointments_busy_range on public.appointments;
create trigger trg_appointments_busy_range
before insert or update of start_at, end_at, buffer_before_minutes, buffer_after_minutes
on public.appointments
for each row
execute procedure public.appointments_set_busy_range();

update public.appointments
set busy_range = tstzrange(
  start_at - make_interval(mins => coalesce(buffer_before_minutes, 0)),
  end_at + make_interval(mins => coalesce(buffer_after_minutes, 0)),
  '[)'
)
where busy_range is null;

-- ---------------------------------------------------------------------------
-- RLS : plus de lecture publique des rendez-vous (PII)
-- ---------------------------------------------------------------------------
alter table public.appointments enable row level security;
alter table public.booking_settings enable row level security;
alter table public.blocked_dates enable row level security;
alter table public.booking_exceptions enable row level security;
alter table public.booking_google_connection enable row level security;

drop policy if exists "Lecture des rendez-vous" on public.appointments;
drop policy if exists "Insertion rendez-vous (anonyme)" on public.appointments;

drop policy if exists "Appointments: select admin" on public.appointments;
create policy "Appointments: select admin" on public.appointments
  for select using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'formateur'))
  );

drop policy if exists "Appointments: write admin" on public.appointments;
create policy "Appointments: write admin" on public.appointments
  for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'formateur'))
  )
  with check (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'formateur'))
  );

drop policy if exists "BookingSettings: lecture publique" on public.booking_settings;
create policy "BookingSettings: lecture publique" on public.booking_settings for select using (true);

drop policy if exists "BookingSettings: update admin" on public.booking_settings;
create policy "BookingSettings: update admin" on public.booking_settings for update using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'formateur'))
);

drop policy if exists "BlockedDates: lecture publique" on public.blocked_dates;
create policy "BlockedDates: lecture publique" on public.blocked_dates for select using (true);

drop policy if exists "BlockedDates: insert admin" on public.blocked_dates;
create policy "BlockedDates: insert admin" on public.blocked_dates for insert with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'formateur'))
);

drop policy if exists "BlockedDates: delete admin" on public.blocked_dates;
create policy "BlockedDates: delete admin" on public.blocked_dates for delete using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'formateur'))
);

drop policy if exists "BookingExceptions: lecture publique" on public.booking_exceptions;
create policy "BookingExceptions: lecture publique" on public.booking_exceptions
  for select using (true);

drop policy if exists "BookingExceptions: write admin" on public.booking_exceptions;
create policy "BookingExceptions: write admin" on public.booking_exceptions
  for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'formateur'))
  )
  with check (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'formateur'))
  );

-- Jetons Google : aucune lecture anon / authenticated. Service role uniquement.
drop policy if exists "GoogleConnection: deny all" on public.booking_google_connection;
create policy "GoogleConnection: deny all" on public.booking_google_connection
  for all using (false) with check (false);

-- ---------------------------------------------------------------------------
-- Libération des holds expirés (ne touche pas aux créations Google incertaines)
-- ---------------------------------------------------------------------------
create or replace function public.booking_release_expired_holds()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  n integer;
begin
  update public.appointments
  set status = 'echec',
      hold_expires_at = null
  where status = 'temporaire'
    and hold_expires_at is not null
    and hold_expires_at < now()
    and google_event_id is null;
  get diagnostics n = row_count;
  return n;
end;
$$;

-- ---------------------------------------------------------------------------
-- Hold transactionnel (verrou organisateur + contrôle de chevauchement)
-- ---------------------------------------------------------------------------
drop function if exists public.booking_hold_slot(
  timestamptz, timestamptz, integer, integer, integer, text, text, text, text, text, text, text, text, text, uuid
);
drop function if exists public.booking_hold_slot(
  timestamptz, timestamptz, integer, integer, integer, text, text, text, text, text, text, text, text, text, uuid, uuid
);

create or replace function public.booking_hold_slot(
  p_start timestamptz,
  p_end timestamptz,
  p_buffer_before integer,
  p_buffer_after integer,
  p_hold_minutes integer,
  p_client_name text,
  p_client_email text,
  p_client_phone text,
  p_client_message text,
  p_idempotency_key text,
  p_meet_request_id text,
  p_source_page text,
  p_topic text,
  p_ville text,
  p_prospect_id uuid,
  p_exclude_id uuid default null
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
  v_range tstzrange;
  v_existing uuid;
begin
  perform public.booking_release_expired_holds();
  perform pg_advisory_xact_lock(hashtext('ofc-booking-organizer'));

  if p_idempotency_key is not null then
    select id into v_existing
    from public.appointments
    where idempotency_key = p_idempotency_key
    limit 1;
    if v_existing is not null then
      return v_existing;
    end if;
  end if;

  v_range := tstzrange(
    p_start - make_interval(mins => coalesce(p_buffer_before, 0)),
    p_end + make_interval(mins => coalesce(p_buffer_after, 0)),
    '[)'
  );

  if exists (
    select 1
    from public.appointments a
    where a.status in (
      'demande', 'confirme', 'temporaire', 'creation', 'attente_meet',
      'modification', 'annulation', 'sync_a_verifier'
    )
      and (p_exclude_id is null or a.id <> p_exclude_id)
      and a.busy_range && v_range
  ) then
    raise exception 'SLOT_TAKEN' using errcode = 'exclusion_violation';
  end if;

  insert into public.appointments (
    start_at, end_at, client_name, client_email, client_phone, client_message,
    status, type_rdv, prospect_id, hold_expires_at, idempotency_key, meet_request_id,
    meet_status, source_page, topic, ville, buffer_before_minutes, buffer_after_minutes
  ) values (
    p_start, p_end, p_client_name, p_client_email, p_client_phone, p_client_message,
    'temporaire', 'visio', p_prospect_id,
    now() + make_interval(mins => greatest(coalesce(p_hold_minutes, 8), 2)),
    p_idempotency_key, p_meet_request_id, 'pending', p_source_page, p_topic, p_ville,
    coalesce(p_buffer_before, 0), coalesce(p_buffer_after, 0)
  )
  returning id into v_id;

  return v_id;
end;
$$;

revoke all on function public.booking_hold_slot(
  timestamptz, timestamptz, integer, integer, integer, text, text, text, text, text, text, text, text, text, uuid, uuid
) from public, anon, authenticated;
revoke all on function public.booking_release_expired_holds from public, anon, authenticated;
grant execute on function public.booking_hold_slot(
  timestamptz, timestamptz, integer, integer, integer, text, text, text, text, text, text, text, text, text, uuid, uuid
) to service_role;
grant execute on function public.booking_release_expired_holds to service_role;

comment on table public.booking_google_connection is
  'Connexion OAuth Google Agenda — jetons uniquement via service role.';
comment on function public.booking_hold_slot is
  'Bloque un créneau de façon atomique avant création Google Calendar.';

-- Data API : grants explicites (tables non exposées automatiquement)
grant select, insert, update, delete on public.booking_settings to service_role;
grant select, update on public.booking_settings to authenticated;
grant select on public.booking_settings to anon;

grant select, insert, update, delete on public.blocked_dates to service_role;
grant select, insert, delete on public.blocked_dates to authenticated;
grant select on public.blocked_dates to anon;

grant select, insert, update, delete on public.booking_exceptions to service_role;
grant select, insert, update, delete on public.booking_exceptions to authenticated;
grant select on public.booking_exceptions to anon;

grant select, insert, update, delete on public.booking_google_connection to service_role;
revoke all on public.booking_google_connection from anon, authenticated;

grant select, insert, update, delete on public.appointments to service_role;
