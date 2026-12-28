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

`npm run typecheck` checks the React code with TypeScript and the scripts in `public/js` for syntax errors.

## Deploy on Vercel

Import this repository in Vercel and keep the detected Next.js settings. No environment variables are needed.
Page metadata, `robots.txt` and the sitemap use `https://arcfolios.ai`; change `app/layout.jsx`,
`app/robots.js` and `app/sitemap.js` if the site lives at another address.

## Where things live

| Path | What |
| --- | --- |
| `app/` | One folder per page; titles and descriptions from the blueprint |
| `app/site.css` | The approved stylesheet, unchanged |
| `app/pages.css` | Only what the extra pages add |
| `components/gen/` | Visuals carried over from the static page (SVGs, diagrams, cards). Plain JSX, edit by hand |
| `public/js/` | The static page's animations, run after the page loads |
| `lib/faq.js` | FAQ questions and answers |

Links between pages are plain `<a>` tags on purpose: each page loads fresh, so the animation scripts
never need to clean up. If you switch to `next/link`, they will.

The demo form has no backend. It opens the visitor's email app with the request filled in.

## Before publishing

- **Licenses:** `public/js/cubes.js` and `public/js/usecube.js` adapt Originkit components. Confirm the license.
- **Legal pages:** `/privacy` and `/terms` are placeholders. Soothsayer Analytics supplies the text.
- **Footer:** the Soothsayer Analytics logo and the LinkedIn URL are still needed.
- **Emails:** the blueprint asks for two emails per request (visitor confirmation and internal). That needs a server or a form service.
- **Analytics:** events collect in `window.dataLayer` (`public/js/track.js`); nothing reads them yet.
- **Screenshots and demo video:** product screenshots replace the mockups when available. "Watch the demo" stays off until the new video exists.
- `public/js/clay.js` loads PlayCanvas from jsDelivr, as the static page did.
