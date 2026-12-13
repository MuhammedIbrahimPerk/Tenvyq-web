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
