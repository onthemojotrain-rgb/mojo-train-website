# Mojo Train — website

Bilingual (EN/ES) site for Mojo Train, blues band from Málaga.
Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · fully static, deploys to Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks and lints)
```

## Updating content (no coding needed)

| What | File |
|---|---|
| **Concert dates** | `content/concerts.json` |
| WhatsApp number, email, social links | `src/config/site.ts` |
| Band members, roles, bios | `src/data/members.ts` |
| Repertoire / setlist | `src/data/repertoire.ts` |
| Photos in the gallery | `src/data/gallery.ts` + images in `public/images/photos/` |
| YouTube videos | `src/data/videos.ts` |
| All page text (EN / ES) | `src/i18n/en.ts`, `src/i18n/es.ts` |

### Adding a concert

Add an entry to `content/concerts.json` (you can edit it directly on GitHub in the browser):

```json
{
  "id": "2027-04-10-malaga",
  "date": "2027-04-10",
  "time": "21:30",
  "venue": "Venue name",
  "city": "Málaga",
  "address": "Street, number, postcode",
  "ticketUrl": "https://… (or leave empty)",
  "price": { "en": "Free entry", "es": "Entrada libre" },
  "notes": { "en": "", "es": "" },
  "status": "confirmed"
}
```

- `status`: `confirmed`, `soldout` or `cancelled`.
- Past dates move to "Recent shows" automatically (pages refresh hourly).
- Remove `"sample": true` from real listings — sample listings show a badge and are hidden from Google's event data.

Commit → Vercel redeploys in about a minute.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project**, import the repo. If the repo root is the parent folder, set **Root Directory** to `site`.
3. (Optional) The site already uses `https://www.onthemojotrain.com` for canonical URLs and the sitemap. Set `NEXT_PUBLIC_SITE_URL` only to override it.
4. Deploy, then add `www.onthemojotrain.com` (and `onthemojotrain.com`, redirecting to www) under **Settings → Domains**.
5. Submit `https://www.onthemojotrain.com/sitemap.xml` in Google Search Console.

## How it's built

- `src/middleware.ts` sends `/` to `/en` or `/es` based on the browser language (and remembers the choice).
- Every page has localized title/description, canonical URL, `hreflang` alternates and Open Graph tags (`src/lib/seo.ts`).
- JSON-LD: `MusicGroup` on every page, `MusicEvent` for each real upcoming concert.
- The booking form has no backend: it builds the message and opens WhatsApp or the visitor's email app.
- Photography: Steve Hills Photography.
