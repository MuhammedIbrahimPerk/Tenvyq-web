-- TenvyQ: tekil ziyaretçiyi IP'ye göre say (ham IP SAKLANMAZ; yalnızca tuzlanmış SHA-256 özeti tutulur).
-- Supabase > SQL Editor'a yapıştırıp bir kez Run'la. Eski kayıtlar tarayıcı kimliğine göre sayılmaya devam eder.
alter table public.events add column if not exists ip_hash text;

create or replace function public.events_set_ip() returns trigger language plpgsql security definer set search_path = public as $$
declare h json; ip text;
begin
  begin h := current_setting('request.headers', true)::json; exception when others then h := null; end;
  ip := trim(split_part(coalesce(h->>'cf-connecting-ip', h->>'x-forwarded-for', h->>'x-real-ip', ''), ',', 1));
  if ip <> '' then
    new.ip_hash := encode(sha256(convert_to(ip || '931261d60ff50b072b01e12099128f6f', 'utf8')), 'hex');   -- tuz: bu dosyayı paylaşma
  end if;
  return new;
end $$;

drop trigger if exists events_ip on public.events;
create trigger events_ip before insert on public.events for each row execute function public.events_set_ip();

create or replace function public.stats() returns json language sql security definer set search_path = public as $$
  select json_build_object(
    'totals',  (select coalesce(json_object_agg(kind, c), '{}'::json) from (select kind, count(*) c from events group by kind) a),
    'uniq',    (select coalesce(json_object_agg(kind, c), '{}'::json) from (select kind, count(distinct coalesce(ip_hash, visitor)) c from events group by kind) b),
    'days',    (select coalesce(json_agg(x order by d), '[]'::json) from (
                  select (created_at at time zone 'Europe/Istanbul')::date d, kind, count(*) c, count(distinct coalesce(ip_hash, visitor)) u
                  from events where created_at > now() - interval '30 days' group by 1, 2) x),
    'langs',   (select coalesce(json_object_agg(lang, c), '{}'::json) from (select lang, count(*) c from events where kind = 'lesson_done' and lang is not null group by lang) d),
    'dl',      (select coalesce(json_object_agg(extra, c), '{}'::json) from (select extra, count(*) c from events where kind = 'download' and extra is not null group by extra) e)
  );
$$;
revoke all on function public.stats() from public;
grant execute on function public.stats() to anon;
-- Deneme: siteyi aç, sonra: select kind, visitor, ip_hash from events order by id desc limit 5;  (ip_hash dolu olmalı)
