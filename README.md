# terramove
terramove website

## Trips admin (Supabase)

Upcoming trips are stored in Supabase and managed at **/admin** on the live site.

### One-time setup

1. **Create the project.** Sign up at supabase.com (free plan) and create a project.
2. **Create the tables.** In the Supabase dashboard open *SQL Editor -> New query*, paste all of
   [`supabase/schema.sql`](supabase/schema.sql) and click *Run*.
3. **Turn off public sign-ups.** *Authentication -> Sign In / Providers*: disable "Allow new users to sign up".
   Only people you add can log in.
4. **Set the site address.** *Authentication -> URL Configuration*: set *Site URL* to the live site
   (e.g. `https://terramovetours.netlify.app`) and add `https://<your-site>/admin` to *Redirect URLs*
   (needed for password-reset emails).
5. **Add the admin.** *Authentication -> Users -> Add user -> Create new user*: their email and a temporary
   password, with "Auto confirm user" ticked. Then in the SQL Editor run:
   ```sql
   insert into public.admins (user_id, email)
   select id, email from auth.users where email = 'admin@example.com';
   ```
6. **Connect the site.** Copy *Project URL* and the *publishable (anon) key* from *Project Settings -> API*.
   In Netlify: *Site configuration -> Environment variables*, add `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` (all scopes), then redeploy. For local development put the same two lines
   in `app/.env` (see `app/.env.example`; `.env` is git-ignored).

Never put the `service_role` / secret key in the site or in Netlify env vars that start with `VITE_`.

### Day to day

- The admin signs in at `/admin`, adds trips with **Add a trip**, and uses **+ / -** to update how many
  spots are booked. Changes show on the site straight away.
- Untick "Show on the website" to keep a trip as a draft.
- Trips disappear from the public pages after their last day; they stay listed in the admin as "Past".
- `app/netlify/functions/supabase-keepalive.mjs` pings Supabase daily so the free project is never paused.

Without the env vars the site falls back to the sample trips in `app/src/lib/trips.ts` (handy for local dev).

## Forms (Google Sheets)

Feedback, trip bookings and trip requests are saved into one Google Sheet,
each in its own tab (Feedback, Bookings, Requests). Tabs and columns are
created automatically.

Setup, once:

1. Create a Google Sheet (e.g. "TerraMove website forms") in the team's Google account.
2. In the sheet: Extensions → Apps Script. Delete what's there, paste
   `google-sheets/forms.gs`, and save. Optionally put an email in `NOTIFY_EMAIL`.
3. Deploy → New deployment → type **Web app**. Execute as: **Me**.
   Who has access: **Anyone**. Deploy, allow the permissions, copy the Web app URL
   (ends in `/exec`).
4. Paste that URL into `formsEndpoint` in `app/src/lib/site.ts`, commit and deploy.

If you change the script later: Deploy → Manage deployments → edit (pencil) →
Version: **New version** → Deploy. This keeps the same URL.
