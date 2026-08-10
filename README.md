# Ātman Yoga — Gatsby + AWS Amplify monorepo

Migration of [atmanyoga.yoga](https://www.atmanyoga.yoga/) from Wix to a Gatsby 5
static site, deployed via AWS Amplify Hosting. The design is the *Atman Yoga Site*
Claude Design project, imported into a local component library.

## Quick start

```bash
npm install          # installs all workspaces from the root lockfile
npm run dev:web      # gatsby develop on http://localhost:8000
npm run build:web    # production build into packages/web/public
npm run start:web    # serve the built site
```

Node 20 or newer is required.

## Layout

```
packages/web/                 Gatsby frontend (the only workspace today)
  gatsby-config.js            plugins, siteMetadata, sitemap/robots/manifest
  gatsby-node.js              generates /blog/<slug>/ pages from MDX
  gatsby-ssr.js               injects the Google Fonts <link> tags
  src/
    components/               Header, Footer, Layout, Seo
    components/ui/            the design-system library (Button, Card, …)
    content/blog/             blog posts as MDX + frontmatter
    data/site.js              all other editable content (schedule, prices, bio)
    images/                   photography and the logo
    pages/                    one file per route
    styles/                   design tokens, global styles, component styles
    templates/blog-post.jsx   blog post layout
amplify/                      placeholder for the Amplify backend
amplify.yml                   Amplify Hosting build spec
```

## Routes

| Route | Source |
|---|---|
| `/` | `src/pages/index.jsx` |
| `/cours/` | `src/pages/cours.jsx` |
| `/massage/` | `src/pages/massage.jsx` |
| `/stages/` | `src/pages/stages.jsx` |
| `/reservation/` | `src/pages/reservation.jsx` |
| `/blog/` | `src/pages/blog.jsx` |
| `/blog/<slug>/` | `src/templates/blog-post.jsx` (one per MDX file) |
| `/qui-suis-je/` | `src/pages/qui-suis-je.jsx` |
| `/espace-membre/` | `src/pages/espace-membre.jsx` |

The design prototype was a single page that swapped sections with a `page` state
variable. Here each of those sections is a real route, so every page is
server-rendered, crawlable and individually linkable — the main reason to leave
Wix in the first place.

## Editing content

- **Schedules, prices, services, bio, member area** — `src/data/site.js`.
- **Blog posts** — add an `.mdx` file to `src/content/blog/` with this frontmatter:

  ```yaml
  ---
  title: Le souffle avant la posture
  slug: le-souffle-avant-la-posture
  date: 2026-03-01          # sorts the index, newest first
  dateLabel: Mars 2026      # what the reader sees
  readTime: 4 min
  excerpt: One or two sentences for the index page.
  ---
  ```

  The `slug` becomes the URL. A post without one is skipped with a build warning.

## Design system

`src/components/ui/` is a hand-port of the Claude Design project's
`_ds_bundle.js`. Two deliberate changes:

1. **Hover and press states are CSS, not React state.** The bundle tracked them
   with `useState`; as plain CSS the components render identically without
   JavaScript and never re-render on pointer movement.
2. **Icons are inlined SVG.** The bundle CSS-masked SVGs fetched from
   `unpkg.com/lucide-static` at runtime, which added a third-party request to
   every page view. The five icons in use are now local components
   (`src/components/ui/Icon.jsx`), geometry unchanged from Lucide 0.454.

Design tokens in `src/styles/tokens/` are copied verbatim from the design system,
so re-importing an updated palette or type scale is a file swap.

Responsive behaviour is CSS media queries. The prototype branched on
`window.innerWidth`, which cannot run during SSR; the breakpoints (760px and
1060px for layout, 1024px for the header) match the values it used.

## Deployment (Amplify Hosting)

Connect the Amplify app to the **repository root**, not `packages/web` — the
build spec drives the workspace itself:

- `amplify.yml` installs once at the root (npm workspaces hoists the web
  package's dependencies) and publishes `packages/web/public`.
- Set **`GATSBY_SITE_URL`** per branch environment (e.g.
  `https://stage.atmanyoga.yoga` for `stage`). It feeds the canonical URLs,
  sitemap and robots.txt; it defaults to `https://atmanyoga.yoga`.

### Backend

`amplify/` is still a placeholder. The member area (`/espace-membre/`) is a
front-end mock with local state — no authentication, and the booking form does
not send anything yet. Wiring those up means adding Amplify Auth (Cognito) plus
a form target, at which point `LoginForm` and the booking `onSubmit` in
`src/pages/reservation.jsx` are the two integration points.

## Known gaps

- Booking and newsletter forms are UI only; they need a backend or a form
  service before launch.
- Wix URL → new URL redirects are not configured yet; add them in the Amplify
  console rewrites/redirects once the old URL list is exported.
- Content is the design prototype's copy. Prices, dates and availability should
  be confirmed against the live site before go-live.
