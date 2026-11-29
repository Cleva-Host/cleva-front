# cleva-front

The public marketing site for Cleva (clevahost.com), built with Next.js 16 (App Router) and TypeScript. It started as PHP templates on Apache/XAMPP and was ported page-for-page, so the markup, CSS and theme behaviour are the same.

## Getting started

```bash
npm install
cp .env.example .env.local   # then edit if the backend isn't on localhost:4000
npm run dev                  # http://localhost:3002
```

The site runs on port **3002** because `cleva-user` uses 3000 and `cleva-backoffice` uses 3001.

The contact form and domain checker call **cleva-backend**. For them to work locally, the backend must be running and its `FRONTEND_ORIGIN` must include `http://localhost:3002`. WHOIS lookups and domain availability use the public who-dat API and need no backend.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint (`eslint-config-next`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` / `npm run test:coverage` | Vitest unit tests for `src/lib` |

### Environment

| Variable | Default | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:4000` | cleva-backend origin (`/api/contact`, `/api/domain-checker`). It is inlined into the browser bundle at build time, so set it before `npm run build`. |
| `NEXT_PUBLIC_CUSTOMER_APP_URL` | `https://app.clevahost.com` | Customer web app (cleva-user). The navbar's "Client Area" button goes to its `/login` page, and the availability card's "Register Now" button goes to its `/register` page. Use `http://localhost:3000` to test against a local cleva-user. |

Both variables are inlined at build time, so set them before running `npm run build`.

## Project layout

```
src/
  app/                    one folder per page (about/, pricing/, …); page.tsx is the home page
    layout.tsx            <html>/<head>: fonts, theme CSS, default metadata, theme script loader
    not-found.tsx         404 page
    whois-result/         dynamic: reads ?domain=
    domain-availability/  dynamic: reads ?domain=&tld=
  components/
    layout/               Navbar, Footer (shared chrome), BodyClass, LegacyScripts
    forms/                client components: ContactForm, WhoisLookup, DomainAvailability, DomainChecker
  lib/
    domain.ts             domain-name normalisation and validation (unit tested)
    api.ts                who-dat and cleva-backend calls (unit tested)
    metadata.ts           pageMetadata(): title, description, canonical, Open Graph, Twitter tags
    config.ts             site URL, API URLs
public/assets/            theme CSS, fonts, images and jQuery scripts, unchanged from the PHP site
```

## How the port works

- **Pages are static server components.** Every page except the two dynamic ones is prerendered at build time. Each page exports `metadata` built with `pageMetadata()`. These replace the old `$pageTitle`/`$metaDescription` PHP variables.
- **Theme JavaScript is unchanged.** `plugins.min.js` (jQuery, Swiper, Bootstrap, …), `main.js` and `currency/app.js` are loaded by `<LegacyScripts>` *after* React hydrates, so they never mutate DOM that React is still reconciling. `main.js` was patched so its `DOMContentLoaded` and `load` handlers still run when it loads late.
- **Navigation uses plain `<a>` tags, not `next/link`.** Each page is a full page load, so the jQuery theme initialises once per page exactly as before. Switching to client-side navigation would mean making the theme scripts re-initialise on every route change.
- **Per-page `<body>` classes.** The theme CSS keys off body classes such as `template-resell`. `<BodyClass>` sets them with a tiny inline script during parsing, so there's no flash of unstyled content.
- **Old URLs redirect.** `/about.php` → `/about` and `/index.php` → `/` with permanent redirects (`next.config.ts`).
- **Accounts live in the customer app.** The site has no login of its own: `/sign-in` and `/sign-up` redirect (307) to the customer app's `/login` and `/register` pages.

## Adding a page

1. Create `src/app/<slug>/page.tsx`.
2. Export `metadata = pageMetadata({ title, description, path: "/<slug>" })`.
3. Render `<BodyClass className="page-template …" />`, `<Navbar />`, the content, then `<Footer />`.
4. Link to it with `<a href="/<slug>">`.

## Known pre-existing issues (carried over from the PHP site)

- `/cookies`, `/privacy` and `/tos` reference `/assets/images/{cookies,privacy,terms}.jpg.php`, which don't exist. The repo only has `.jpg.html` placeholder files, so those images are broken on the live site too.
- Several FAQ accordions put `aria-expanded` on `<h4>` elements (90 `jsx-a11y` lint warnings).
- The FAQ and support forms (`action="#"`) aren't connected to anything.

`DOCUMENTATION.md`, `PROJECT_STATUS.md`, `QUICKSTART.md` and `SETUP.md` describe the original static-HTML version and are out of date.
