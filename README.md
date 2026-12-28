# Bench Matthew Culubong - Portfolio

A responsive personal portfolio built with React, Vite, Tailwind CSS, and custom CSS animations. It showcases profile information, skills, projects, awards, and contact details. Content is bundled from `src/data/portfolioContent.json` and can optionally be managed through a Supabase-backed `/admin` editor.

## Requirements

- Node.js and npm
- Optional: a Supabase project for the `/admin` content editor

## Getting started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`).

The public portfolio works without any environment variables. Without Supabase configured, the site uses the bundled content and `/admin` shows a configuration message instead of the editor.

### Supabase editor environment (optional)

Copy `.env.example` to `.env.local` and fill in your own project values:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Use the Project URL and anon/publishable key from Supabase **Project Settings**. Never use a service-role key in the frontend. Restart the dev server after changing env values.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check JavaScript and JSX with ESLint |
| `npm test` | Run lint checks and the production build |

## Updating portfolio content

### Option 1: Edit the bundled JSON

The default content lives in [`src/data/portfolioContent.json`](./src/data/portfolioContent.json) (exposed to the app by `src/data/portfolioContent.js`). Edit the JSON to change:

- Profile/brand details
- About text, skills, and projects
- Awards and contact details

This is the only way to update the site without Supabase. Rebuild or reload the dev server after editing.

### Option 2: Supabase-backed `/admin` editor

The `/admin` route opens `PortfolioEditor`, which is **Supabase-only**:

- Sign-in uses `supabase.auth.signInWithPassword` (email + password).
- Content is read from and saved to the `portfolio_content` table as a single row with `id = 1` and a `content` JSON column.
- Uploaded images go to the public `portfolio-images` Storage bucket via `supabase.storage` and their public URLs are saved into the content.
- The public site reads `portfolio_content` when Supabase is configured and falls back to the bundled JSON until saved content is available.

There is no fixed demo administrator account. Create your own Auth user in Supabase:

1. Create a Supabase project and run the following minimal schema in the SQL Editor (adjust policies to your needs):

   ```sql
   create table if not exists public.portfolio_content (
     id integer primary key,
     content jsonb not null
   );

   alter table public.portfolio_content enable row level security;

   create policy "Portfolio content is publicly readable"
     on public.portfolio_content for select
     using (true);

   create policy "Signed-in users can manage portfolio content"
     on public.portfolio_content for all
     to authenticated
     using (true) with check (true);
   ```

2. In **Storage**, create a bucket named `portfolio-images` and make it public (public read). Allow signed-in/authenticated uploads according to your policy; the app uploads JPG, PNG, WebP, or GIF files there.

3. In **Authentication -> Users -> Add user**, create your admin email and password. Disable public sign-ups if only you should have an account. The sign-in screen mentions adding the account to `admin_users`, but the frontend code does not query or enforce an `admin_users` table; if you keep that convention, enforce it with tighter Supabase RLS/storage policies instead of the open authenticated-write example above.

4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` and open `http://localhost:5173/admin`.

The editor lets you update profile/brand info, About text, skills, projects, awards, photos, and other portfolio content, then **Save changes** writes to Supabase and reloads the site. The current `/admin` page does not write to files on disk. Some legacy dev-only file endpoints (`/__portfolio-content`, `/__portfolio-image`) remain in `vite.config.js`, but the React app does not call them; edit `src/data/portfolioContent.json` manually for local-only changes.

## Deployment

Build the static site with `npm run build` (output in `dist`). The included `vercel.json` rewrites `/admin` and `/admin/` to the SPA entry so the editor route can be opened directly on Vercel. When deploying with the Supabase editor, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to the host's build environment variables and redeploy; without them the deployed editor shows the configuration message and the public site uses bundled content.

Do not commit `.env.local`.
