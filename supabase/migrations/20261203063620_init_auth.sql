-- One profile row per auth user. `role` decides fellow vs. staff access.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  role text not null default 'fellow' check (role in ('fellow', 'staff')),
  created_at timestamptz default now()
);

-- Create the profile when a user signs up. Role is always 'fellow'; it is never read
-- from user metadata, because users can set their own metadata at sign-up.
-- Promote someone to staff from the Supabase dashboard (SQL editor or table editor).
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'fellow');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Users can read only their own profile. There are no insert/update/delete policies,
-- so nobody can create a profile or change their own role through the API.
alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);
