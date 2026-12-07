# Vybee

Vybee is an interactive event booking demo built with React, TypeScript, and Vite. Visitors can browse sample events, select seats, check out as a guest or member, and download tickets with a QR code for each seat.

The app runs entirely in the browser. Payments, authentication, verification, and member rewards are local simulations. No real payment is processed, no email or SMS is sent, and demo tickets do not grant venue admission.

## Features

- Event discovery with search, category filters, and individual event pages.
- Section and seat selection, ticket quantity controls, and automatic selection of adjacent seats.
- Guest checkout with buyer details separate from the signed-in account.
- Optional demo member benefits: a 10% ticket discount and one snack or merchandise reward per order.
- Card number and expiry formatting, input validation, and an order review before simulated payment.
- Downloadable HTML tickets with the Vybee logo and one QR code per seat. The logo and QR codes work offline, and tickets include print styles.
- Local account, profile, ticket, and notification flows.
- Responsive layouts, keyboard navigation, visible focus states, and reduced-motion support.

Event listings, sessions, prices, and rewards are sample content. Social sign-in opens the local login flow; OAuth is not connected. The contact form previews a message without sending it.

## Requirements

- Node.js 20.19+ within the 20.x release line, or Node.js 22.12+.
- pnpm 10.34.9 to install dependencies using the committed lockfile.
- Bun to run the development commands shown below.

## Local development

Install dependencies from the project root:

```sh
pnpm install --frozen-lockfile
```

Start the development server with Bun:

```sh
bun run dev
```

Open `http://localhost:4173`. The server uses a strict port, so port 4173 must be available. The current demo does not require environment variables or a backend service.

## Build and preview

Create a production build:

```sh
bun run build
```

This command checks TypeScript and writes the static site to `dist/`.

Preview the build locally:

```sh
bun run preview
```

The preview also uses port 4173. Stop the development server before starting it. Use preview to inspect a build locally; use a static web server or hosting service for deployment.

To check TypeScript separately:

```sh
bun run typecheck
```

## Deployment

Install dependencies, run `bun run build`, and publish the contents of `dist/`. The build needs the development dependencies, including Vite and TypeScript; install them before building.

Configure the host to serve existing files normally and fall back to `index.html` for client-side routes. Without this fallback, refreshing a URL such as `/events/nora-bayes` can return a server 404.

The current configuration assumes deployment at the domain root. Hosting under a subdirectory requires additional base-path and routing changes.

Keep `public/assets/`, `public/fonts/`, and `src/data/` in the repository. They contain the logos, images, venue artwork, fonts, and application data that the app needs. Pages are native React components; the app does not load page layouts or component states from Figma JSON. The build copies public assets to `dist/`; a deployed static site does not need the source files or `node_modules/`.

`public/design/` is excluded by `.gitignore` and is not required for development, builds, or deployment. The original page exports are kept only in a local archive outside `public/`.

## Demo usage

Start from the home page, choose an event, select a ticket quantity and seats, and continue to checkout. Guest checkout does not require an account. To try member benefits, use the local signup or login flow and enable the benefits at checkout.

Use `123456` when a demo verification code is requested. Use sample information when trying account or payment forms.

Account details, booking selections, and notification read status use browser `sessionStorage` to survive reloads within the current session. The app keeps passwords and entered full card numbers and CVV values in component memory rather than browser storage. This behavior demonstrates the interface; it does not provide production authentication or payment processing.

Member discounts and rewards are a proposed demo policy. A production service would need server-side eligibility checks, pricing, payment processing, ticket validation, and reward redemption.

## Main routes

| Area | Routes |
| --- | --- |
| Home and discovery | `/`, `/events` |
| Event details | `/events/<slug>` |
| Booking | `/booking/<slug>/sections`, `/booking/<slug>/seats` |
| Checkout | `/checkout/quantity`, `/checkout/select-card`, `/checkout/card`, `/checkout/review`, `/checkout/success` |
| Account access | `/login`, `/signup`, `/forgot-password/email` |
| Profile and tickets | `/account/personal-info`, `/account/tickets` |
| Account preferences | `/account/payment-methods`, `/account/notifications`, `/account/settings` |
| Information | `/about`, `/terms` |

Catalog events use their own slugs. For example, `/events/nora-bayes` opens a sample event page. Complete seat selection before proceeding through checkout.

## Repository layout

```text
public/             Logos, fonts, images, and venue artwork
src/
  components/       Interface components and checkout forms
  pages/            Native React pages for discovery, booking, checkout, and accounts
  data/             Page metadata and event data
  lib/              Booking, payment validation, ticket, and layout helpers
  state/            Local account and booking state
  App.tsx           Routing and page composition
  styles.css        Application styles
  native.css        Native page layouts and responsive rules
docs/               Brand guidelines and implementation notes
index.html          Application entry, page metadata, and favicon
package.json        Dependencies and package commands
pnpm-lock.yaml      Dependency lockfile
vite.config.ts      Development server and build configuration
```

`tests/`, `scripts/`, `DESIGN.md`, and `PROGRESS.md` are local development files excluded by `.gitignore`. A fresh clone does not include them. Test, audit, design-extraction, and report commands retained in `package.json` depend on those local files. The current formatting commands also reference `tests/`. These commands are not part of the setup or deployment steps above.

## Design and branding

Vybee uses the supplied SVG logo and favicon in `public/assets/logo/`. The interface originated from the Evenjo community Figma design and uses Tailwind CSS 4, React Router, and Framer Motion. The current implementation uses reusable React components and separate event and seat data. Sports events use the stadium section map; concerts use the stage section map. Stadium seat positions are illustrative. Some browser storage keys retain the original name for compatibility with existing demo sessions.

Original design archives, generated test reports, build output, environment files, and local agent tooling are excluded by `.gitignore`.
