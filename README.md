# Bridal Boutique Booking Website

A bridal boutique website set like a fashion magazine cover, with real online booking for private
appointments and a secure boutique dashboard. React + TypeScript + Vite, with Supabase for the
database and sign-in.

- **For clients:** the appointment menu (each appointment's length and fee, a price of 0 shows
  "No fee"), how to prepare, today's hours, and a three-step request form (appointment → date and
  time → details). Requests are saved as **pending** until the boutique confirms them.
- **For the boutique:** an overview, appointments (confirm, complete, cancel, reschedule), services
  (appointment types), business hours, blocked dates and boutique settings, including the time zone.

The step-by-step guide for this template is
[Build a Bridal Boutique Booking Website with Claude Code](https://profitstudio.app/video/bridal-boutique-booking-website-claude-code).

## Database names

This template uses the guide's Full Setup SQL for the Bridal Boutique exactly as written:

- Settings live in **`business_settings`**: `business_name`, `business_email`, `business_phone`,
  `business_address`, `slot_interval_minutes`, `booking_notice_hours`, `time_zone`.
- The other tables are `services`, `business_hours`, `blocked_dates`, `appointments` and `admin_users`.
- In the dashboard, the name field is labelled **Boutique name**.

## 1. Set up Supabase

1. Create a Supabase project.
2. Create your admin user in **Authentication → Users** (email and password), and copy its **User ID**.
3. Open the **SQL Editor** and run the guide's **Full Setup SQL** for the Bridal Boutique, with your
   User ID in place of `PASTE_YOUR_AUTH_USER_ID_HERE`. It creates the tables, the starter services
   and hours, the security rules and the booking rules.
4. In **Authentication → Sign In / Providers**, turn off **Allow new users to sign up**.

Run the Full Setup SQL on a **new, empty** project only.

## 2. Run it on your computer

```bash
cp .env.example .env.local   # then paste your two values
npm install
npm run dev
```

`.env.local` needs exactly two values from **Supabase → Connect**:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_publishable_key
```

Use the **publishable** (or legacy anon) key. Never put a secret or `service_role` key in this
project: everything in a Vite build is public.

The website is at `/`. The dashboard sign-in is at `/admin`.

## 3. Deploy on Hostinger

1. Push this project to a GitHub repository.
2. In hPanel: **Websites → Create site → Web App → Import Git repository**, and choose the repository.
3. Make sure the **Framework preset** is **Vite** (build `npm run build`, output `dist`).
4. Add the two environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) and deploy.
   If you change them later, redeploy: Vite reads them at build time.
5. Open your live site, send a test request, and check that it appears in `/admin`.

`public/.htaccess` is included, so `/admin` and other pages still load after a refresh on
Apache/LiteSpeed hosting.

## How booking works

The database is the source of truth; the website follows the same rules.

- Visitors can **send** a request but never **read** bookings. Busy times come from the
  `get_booked_slots` function, which returns dates and times only.
- The database checks every request: opening hours, blocked dates, the minimum notice (on the
  boutique's clock, `business_settings.time_zone`), simple abuse limits, and **no overlapping
  bookings**. A request is always stored as `pending`; only the boutique confirms it.
- If two people choose the same time at once, the second sees "That time was just booked" and
  picks another time, without losing what they typed.
- Dates and times are shown exactly as stored, in the boutique's time zone.

## Customize

| What | Where |
| --- | --- |
| Boutique name, phone, email, address, time zone, slot interval, notice | Dashboard → **Boutique settings** |
| Appointments (services), fees, lengths | Dashboard → **Services** |
| Opening hours and closed days | Dashboard → **Business hours** and **Blocked dates** |
| Photos | `public/images` and `src/data/images.ts` |
| Colors and fonts | `tailwind.config.js` and `index.html` |
| Currency, locale, how many days can be booked | `src/config.ts` |
| Cover headline, appointment-menu intro, "Prepare for your appointment" notes | `COPY` in `src/config.ts` |
| Page layout | `src/components/public/*` |

Keep the copy honest: don't add reviews, ratings, awards, press mentions or statistics you can't
back up. Name designers or labels only if you carry them and may use their names, and add sizes,
guest limits, sample sales, fees or policies only once you have written them.

## Privacy

The booking form collects a name, an email address, a phone number and an optional message. The
message hint invites the wedding date, the guests coming along and styles the client loves, and
asks clients not to include payment details. This website takes no payments; the fee shown next to
an appointment is information only.

## Troubleshooting

**"Online booking isn't set up yet."** The Full Setup SQL hasn't been run in this Supabase project
yet, the two environment variables point to another project, or the boutique time zone isn't valid.
Check the values first, then the SQL, then **Boutique settings → Time zone**.

**"Online booking needs a database update."** This project was created with an earlier version of
the setup SQL. The Full Setup SQL is for a new, empty project; on an existing project it stops at
the first table that already exists.
- A site that isn't live yet: create a new Supabase project, run the latest Full Setup SQL, and
  update the two environment variables.
- A live site with real bookings: don't delete anything; contact Profit Studio support at
  https://profitstudio.app/support for help updating the existing database.

**"You are signed in, but you are not authorized as an admin."** Your user's id isn't in the
`admin_users` table. Add it in the SQL Editor:
`insert into admin_users (user_id) values ('your-user-id');`

**"This website isn't connected to its database yet."** The production build has no Supabase
values. Add both environment variables in your hosting settings and redeploy.

## Photography

All photos are used under the [Unsplash License](https://unsplash.com/license) (free for commercial
use). Thank you to the photographers:

- Cover (beaded open-back gown at a window): [Konrad Bednarek](https://unsplash.com/photos/the-back-of-a-womans-dress-in-front-of-a-window-qkwBup5hfgY)
- Cover inset (lace detail): [Tom Pumford](https://unsplash.com/photos/white-floral-textile-K-zyVx3Jakw)
- Prepare for your appointment (gown in a bright room): [Karen Willis Holmes](https://unsplash.com/photos/woman-in-white-sleeveless-dress-standing-beside-window-YPVpSw1Hn5k)
- Hours and location (a row of gowns): [Dan LeFebvre](https://unsplash.com/photos/white-wedding-gowns-mPyqJAwMAs0)

The people in the photos are not staff or clients of any boutique using this template.
