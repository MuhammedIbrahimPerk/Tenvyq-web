-- Supabase > SQL Editor'a yapıştırıp Run'a bas.
create table public.messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  payload text not null check (length(payload) < 20000)   -- zaten şifreli metin
);
alter table public.messages enable row level security;
create policy "herkes ekleyebilir" on public.messages for insert to anon with check (true);
create policy "sifreli veriyi okuyabilir" on public.messages for select to anon using (true);
-- silme/güncelleme izni YOK: eski mesajları Supabase panelinden (Table Editor) silersin.

-- ===== İstatistik (ziyaret / test / indirme sayaçları) — ikinci kez Run'la =====
create table public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null,              -- visit, lesson_open, lesson_done, download, install, feedback
  visitor text not null,           -- tarayıcıda üretilen rastgele kimlik (ad/e-posta YOK; IP özeti için supabase_ip_sayaci.sql)
  lang text,                       -- ders dili (python, html...) ya da site dili
  extra text                       -- indirme için platform (windows, android...)
);
alter table public.events enable row level security;
create policy "sayac ekleyebilir" on public.events for insert to anon
  with check (kind in ('visit','lesson_open','lesson_done','download','install','feedback')
              and length(visitor) <= 40 and length(coalesce(lang,'')) <= 20 and length(coalesce(extra,'')) <= 20);
-- tabloyu doğrudan okuma izni YOK; yalnızca özet fonksiyonu okunur:
create or replace function public.stats() returns json language sql security definer set search_path = public as $$
  select json_build_object(
    'totals',  (select coalesce(json_object_agg(kind, c), '{}'::json) from (select kind, count(*) c from events group by kind) a),
    'uniq',    (select coalesce(json_object_agg(kind, c), '{}'::json) from (select kind, count(distinct visitor) c from events group by kind) b),
    'days',    (select coalesce(json_agg(x order by d), '[]'::json) from (
                  select (created_at at time zone 'Europe/Istanbul')::date d, kind, count(*) c, count(distinct visitor) u
                  from events where created_at > now() - interval '30 days' group by 1, 2) x),
    'langs',   (select coalesce(json_object_agg(lang, c), '{}'::json) from (select lang, count(*) c from events where kind = 'lesson_done' and lang is not null group by lang) d),
    'dl',      (select coalesce(json_object_agg(extra, c), '{}'::json) from (select extra, count(*) c from events where kind = 'download' and extra is not null group by extra) e)
  );
$$;
revoke all on function public.stats() from public;
grant execute on function public.stats() to anon;
