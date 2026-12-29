# Eden Global Travels

A bilingual Next.js website and Supabase-backed staff dashboard for departures, reservations, and private trips in Burundi.

## Local setup

1. Install Node.js 22 or 24 and run `npm ci`.
2. Install the Supabase CLI and start Docker. Run `supabase start`, then `supabase db reset` to apply the migration and load local fixtures. Reset only a disposable local database.
3. Copy `.env.example` to `.env.local`. Use the local API URL, public key, and service-role key reported by `supabase status`. The service-role key belongs on the server.
4. Set `EDEN_DEMO=true` to expose the labeled local bookings. Run `npm run dev` and open `http://localhost:3000`. The default French homepage is `/fr`.
5. Create a user in Supabase Auth. In the SQL editor, grant that account staff access using its Auth UUID:

   ```sql
   insert into staff(user_id) values ('replace-with-the-auth-user-uuid');
   ```

   Sign in at `/admin`. Remove that user's row from `staff` to revoke access. Keep public Auth signup disabled on the production project if it serves only this website.

The public site also renders without Supabase using its starter catalog. Submissions and staff sign-in require a configured database and Auth project. A reservation starts as requested. Staff can confirm, decline, or cancel it. A departure's row is locked while the database checks and consumes capacity. Configured payment instructions go into confirmation emails and appear in the dashboard so staff can relay them during manual coordination.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npm run test:db
npx playwright install chromium
npm run test:browser
```

The tests use disposable PostgreSQL via PGlite and labeled data. Browser tests run the real Next.js app against a local adapter for the Supabase HTTP interface. The adapter exercises the migrated SQL and app UI with fixture authentication. Run against your Supabase project before launch to validate actual Auth sessions, PostgREST configuration, and simultaneous confirmations across PostgreSQL connections. The browser suite uses loopback only and disables email. Set `EDEN_BROWSER_CHANNEL=chrome` to use installed Chrome instead of downloading Playwright Chromium.

## Deployment and content

- Apply `supabase/migrations` to the production Supabase project, for example with `supabase db push` after linking it. Apply migrations without seeding. Deploy to a Node-compatible Next.js host with the server variables in `.env.example` and set `SITE_URL` to the canonical HTTPS origin. Keep development fixtures off the production database. The production runtime excludes them even if present.
- Review and enter both language versions of the booking terms and privacy policy, the agency contact details, payment instructions, and brand copy. Add approved upcoming departures with dates, prices, capacity, itinerary, and transport details. The July 11, 2026 Karera outing is provided as an editable historical entry without a bookable departure.
- Add client photography and localized alt text in the dashboard. Use compressed, appropriately sized WebP or JPEG files on a public HTTPS image host. The bundled [landscape](https://images.unsplash.com/photo-1470770841072-f978cf4d019e) is marked as illustrative and comes from Unsplash. The default hero and Karera destination photo is [La chute de Karera](https://commons.wikimedia.org/wiki/File:La_chute_de_Karera.jpg) by Danlie, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), resized and converted to WebP. The other default destination photos also depict Burundi and are sourced from Wikimedia Commons; their authors, sources, and licenses are listed in `lib/destination-photos.ts` and in the website footer. Replace it with an approved hero image by putting the lead client photo first in the gallery. The header and footer display the supplied logo from `public/eden-logo.png`. The agency name remains editable in site settings.
- Edit search titles, descriptions, and social sharing images in French and English under **SEO and social sharing** in the staff dashboard. These optional overrides are stored in the existing localized content fields and require no database migration. Empty fields use generated metadata. Booking terms and privacy pages are indexed and included in the sitemap once their content is published.
- For email, set `RESEND_API_KEY` and `RESERVATION_FROM_EMAIL` with a verified sender. Emails go only to guests who provide an email address. Phone bookings can be handled manually in the dashboard. A failed email is logged and the reservation remains in the dashboard.

## Launch checks

- Apply the booking migration before enabling database-backed forms. It changes the reservation RPC signature. Existing requests without a recorded quote need a new request before confirmation. A closed, unpublished, expired or changed offer cannot be confirmed.
- Without database credentials the inquiry forms open an email draft. The visitor must send it. No dashboard record is created in this mode.
- Set EDEN_ALERT_EMAIL for new inquiry and reservation alerts. The default is the public Eden inbox. Configure RESEND_API_KEY and RESERVATION_FROM_EMAIL with a verified sender. Staff alerts link to the dashboard. Guest emails cover requests, confirmations, cancellations and declines. Failed deliveries are logged without automated retry.
- Contact and network limits are six and thirty valid submissions per ten minutes respectively. The network check uses the Vercel forwarded address when present. Expired counters are removed on subsequent submissions.
- Review docs/eden-policies.md with Eden before adding approved text to the dashboard.
- In production, use a designated test contact and a staff-approved departure. Check both inquiry types in the dashboard, confirm a test request, verify the original quote and mail delivery, then cancel it and verify seat restoration. Never load the demo seed into production.
