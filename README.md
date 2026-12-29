# Kriyatrix Services website

Marketing website for Kriyatrix Services (electrical, electronics and automation services), with a water level monitoring demo and a contact form that sends email.

Stack: Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, shadcn/ui-style components, Recharts, Zod, Resend. Hosted on Vercel.

## Pages

| Route                    | Rendering                                                                                             | Content                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `/`                      | Prerendered                                                                                           | Hero, about, service cards, demo teaser, why choose us, process, projects notice, CTA |
| `/services`              | Prerendered                                                                                           | All 7 service cards                                                                   |
| `/services/[slug]`       | Prerendered for each service (`generateStaticParams`), unknown slugs return 404                       | Service detail                                                                        |
| `/water-level-indicator` | Prerendered                                                                                           | Water level indicator / controller page                                               |
| `/home-automation`       | Prerendered                                                                                           | Home automation page                                                                  |
| `/water-level`           | Static shell plus request-time SSR (`connection()` inside `<Suspense>`), then polls the API every 5 s | Live dashboard with **simulated** data                                                |
| `/api/water-level`       | Request time, `no-store`                                                                              | JSON snapshot from the simulator                                                      |
| `/about`, `/contact`     | Prerendered (contact preselects `?service=` at request time)                                          |                                                                                       |

## Where to edit content

- `lib/site-config.ts`: business name, navigation, **phone, email, address, hours** (empty values are hidden), time zone for the dashboard.
- `lib/services.ts`: service categories, bullet points, and images.
- `lib/content.ts`: hero, about, why choose us, process steps, projects notice, CTA.
- `app/water-level-indicator/page.tsx` and `app/home-automation/page.tsx`: feature lists. These are **placeholder copy**. Review them against what you actually supply and install.

### Images

The photos are illustrative Unsplash images loaded through `next/image`. They are not completed Kriyatrix projects, and the footer says so. To use your own photos:

1. Put them in `public/images/`, for example `public/images/water-level.jpg`.
2. In `lib/services.ts`, set `image.src` to `"/images/water-level.jpg"` and update `alt`.
3. When you have verified project photos, replace the "Project Images Coming Soon" section in `components/sections.tsx`.

Allowed remote image hosts are set in `next.config.ts` (`images.remotePatterns`).

## Environment variables

Create `.env.local` for local development and set the same values in Vercel under **Project → Settings → Environment Variables**.

| Name                   | Required          | Purpose                                                                                                                                                                                      |
| ---------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | Yes in production | API key from [resend.com](https://resend.com)                                                                                                                                                |
| `CONTACT_TO_EMAIL`     | Yes in production | Inbox that receives enquiries (comma-separated for several)                                                                                                                                  |
| `CONTACT_FROM_EMAIL`   | Recommended       | Sender on a domain verified in Resend, e.g. `Kriyatrix Services <noreply@your-domain.com>`. If empty, `onboarding@resend.dev` is used, which only delivers to your own Resend account email. |
| `NEXT_PUBLIC_SITE_URL` | Recommended       | Public URL, used for metadata, sitemap and robots.txt                                                                                                                                        |

In development, if `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, enquiries are printed to the server console instead of being emailed. In production the form shows an error instead.

The form validates input with Zod, has a hidden honeypot field, and rate limits to 5 submissions per IP per 10 minutes. The rate limit is in memory, so each serverless instance counts separately.

## Development

PowerShell may block `npm.ps1`. If it does, use `npm.cmd` / `npx.cmd`, or run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test           # Vitest, single run
npm run build
```

## Deploying to Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository. The framework preset is detected as Next.js, so no build settings need changing.
3. Add the environment variables above.
4. Deploy. Then set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.

You can also deploy with the CLI: `npx vercel` for a preview, then `npx vercel --prod`.

## Connecting real water level devices (later)

`lib/simulator.ts` produces the demo readings. To use real sensors, for example an ESP32 with an ultrasonic sensor:

1. Add an authenticated `POST` route that stores readings in a database (Vercel Postgres/Neon, Supabase, etc.).
2. Change `getCurrentSnapshot()` to read the latest reading and history from that database.
3. Remove the "Demo data" badge.
