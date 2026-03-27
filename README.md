# Rezeption24 – Next.js Website

## Setup

### 1. Dependencies installieren
```bash
npm install
```

### 2. Supabase einrichten
1. Geh auf [supabase.com](https://supabase.com) und erstelle ein kostenloses Projekt
2. Kopiere `.env.local.example` zu `.env.local`
3. Füge deine Supabase URL und Anon Key ein

```bash
cp .env.local.example .env.local
```

### 3. Supabase Datenbank einrichten
Führe folgendes SQL in deinem Supabase SQL Editor aus:

```sql
-- Kunden-Profil Tabelle
create table profiles (
  id uuid references auth.users primary key,
  company_name text,
  plan text default 'starter',
  created_at timestamp default now()
);

-- Anrufe Tabelle  
create table calls (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users,
  phone_number text,
  duration_seconds integer,
  status text, -- 'answered' | 'missed'
  topic text,
  summary text,
  created_at timestamp default now()
);

-- Row Level Security aktivieren
alter table profiles enable row level security;
alter table calls enable row level security;

create policy "Users see own profile" on profiles for all using (auth.uid() = id);
create policy "Users see own calls" on calls for all using (auth.uid() = user_id);
```

### 4. Entwicklung starten
```bash
npm run dev
```

### 5. Deployment auf Vercel
1. Repo auf GitHub pushen
2. Vercel mit GitHub verbinden
3. Environment Variables in Vercel eintragen:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Seiten
- `/` – Startseite
- `/preise` – Preise
- `/setup` – Einrichtung
- `/branchen` – Branchen
- `/ueber-uns` – Über uns
- `/kontakt` – Kontaktformular
- `/login` – Kunden-Login
- `/dashboard` – Kunden-Dashboard (geschützt)
