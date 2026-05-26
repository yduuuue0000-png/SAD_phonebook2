-- contacts 테이블 생성
create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  created_at timestamptz default now()
);

-- RLS 활성화 (로그인 없이 전체 허용)
alter table contacts enable row level security;

create policy "allow all" on contacts
  for all
  using (true)
  with check (true);
