-- A função de servidor verifica identidade e assinatura antes de cada operação.
create table public.nc_accounts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  customer_id text unique check (customer_id ~ '^cus_[A-Za-z0-9]+$'),
  checkout_until timestamptz,
  checkout_plan text check (checkout_plan in ('month','year')),
  created_at timestamptz not null default now()
);
create table public.nc_scores (
  user_id uuid not null references public.nc_accounts(user_id) on delete cascade,
  lesson text not null check (lesson ~ '^[a-z0-9-]{1,40}$'),
  stars smallint not null check (stars between 1 and 3),
  improved_at timestamptz not null default now(),
  primary key (user_id,lesson)
);
alter table public.nc_accounts enable row level security;
alter table public.nc_scores enable row level security;
revoke all on public.nc_accounts,public.nc_scores from public, anon, authenticated;
grant select,insert,update on public.nc_accounts,public.nc_scores to service_role;
create policy nc_server_accounts on public.nc_accounts for all to service_role using (true) with check (true);
create policy nc_server_scores on public.nc_scores for all to service_role using (true) with check (true);

-- Nunca deixe uma cópia antiga de outro aparelho diminuir a pontuação.
create function public.nc_sync(p_uid uuid, p_scores jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
begin
  insert into public.nc_scores as s (user_id,lesson,stars)
    select p_uid, key, value::smallint from jsonb_each_text(p_scores) order by key
    on conflict (user_id,lesson) do update set stars=excluded.stars, improved_at=now()
    where s.stars < excluded.stars;
  return (select coalesce(jsonb_object_agg(lesson,stars),'{}'::jsonb)
    from public.nc_scores where user_id=p_uid);
end;
$$;
revoke execute on function public.nc_sync(uuid,jsonb) from public,anon,authenticated;
grant execute on function public.nc_sync(uuid,jsonb) to service_role;
