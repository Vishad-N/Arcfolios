# ArcFolios website (Next.js)

Built from two sources: the approved static ArcFolios page (design and behavior) and
`ArcFolios-Website-Blueprint-12-21-2026.docx` (copy, pages and rules).

## Run it

Needs Node 22.

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:3000. For the production build: `npm run build`, then `npm start`.

`npm run typecheck` checks the React code with TypeScript, the scripts in `public/js` for syntax errors and
the demo email route against a stand-in for Brevo.

## Deploy on Vercel

Import this repository in Vercel and keep the detected Next.js settings. The site runs without environment
variables; the demo emails need the ones below.
Page metadata, `robots.txt` and the sitemap use `https://arcfolios.ai`; change `app/layout.jsx`,
`app/robots.js` and `app/sitemap.js` if the site lives at another address.

## Where things live

| Path | What |
| --- | --- |
| `app/` | One folder per page; titles and descriptions from the blueprint |
| `app/site.css` | The approved stylesheet |
| `app/pages.css` | Only what the extra pages add |
| `components/gen/` | Visuals carried over from the static page (SVGs, diagrams, cards). Plain JSX, edit by hand |
| `public/js/` | The static page's animations, run after the page loads |
| `lib/faq.js` | FAQ questions and answers |

Links between pages are plain `<a>` tags on purpose: each page loads fresh, so the animation scripts
never need to clean up. If you switch to `next/link`, they will.

## Demo request emails

The form posts to `app/api/demo/route.js`, which sends the two emails through [Brevo](https://www.brevo.com).

| Variable | Value |
| --- | --- |
| `BREVO_API_KEY` | API key from Brevo (not the SMTP key). Keep it in Vercel's settings, never in the repository |
| `DEMO_FROM` | Sender verified in Brevo, such as `ArcFolios <demo@your-domain>` |
| `DEMO_TO` | Optional, for testing: replaces info@ and eric@ (comma separated) |

Redeploy after adding them. Without the first two, the form opens the visitor's email app instead.
In Brevo, under Settings > Security > Authorized IPs, turn off blocking of unknown IP addresses:
Vercel's addresses change, so sending would otherwise stop after a while.
Add a rate limit for `/api/demo` in the Vercel firewall before launch.

## Before publishing

- **Licenses:** `public/js/cubes.js` and `public/js/usecube.js` adapt Originkit components. Confirm the license.
- **Legal pages:** `/privacy` and `/terms` are placeholders. Soothsayer Analytics supplies the text.
- **Emails:** set up Brevo (above) and test one real request end to end.
- **Analytics:** events collect in `window.dataLayer` (`public/js/track.js`); nothing reads them yet.
- **Screenshots and demo video:** product screenshots replace the mockups when available. "Watch the demo" stays off until the new video exists.
- `public/js/clay.js` loads PlayCanvas from jsDelivr, as the static page did.
