# Ganpat Chaat Bhandar — Website Demo

A responsive restaurant website concept by **API Devs**, created to demonstrate a possible digital menu and customer-facing web experience for Ganpat Chaat Bhandar.

> **Demo notice:** This is an independent, unofficial concept. It is not the restaurant's approved or official website. Menu details, prices, business information and imagery require review and approval from the restaurant owner or an authorized manager before any official launch.

## Live preview

- **Website:** https://ganpat-chaat-bhandar.vercel.app
- **Repository:** https://github.com/Mr-Divyansh/ganpat-chaat-bhandar
- **Social preview image:** https://ganpat-chaat-bhandar.vercel.app/og-image.png

## Link sharing preview

The site includes Open Graph and Twitter Card metadata so supported messaging and social platforms can display a preview image, title and description when the URL is shared.

- Preview image: `public/og-image.png` (1200 × 630)
- Metadata: `index.html`
- Full setup and cache-refresh notes: [docs/SOCIAL-PREVIEW.md](docs/SOCIAL-PREVIEW.md)

Social platforms cache link previews. After deployment, use their sharing/debugging tools or share the URL in a fresh conversation to request a new preview. Some apps may take time to refresh cached data.

## Features in this concept

- Responsive navigation and section scrolling
- Searchable menu with category filters
- Dish detail modal
- Cart with add/remove and quantity controls
- Demo subtotal and estimated total
- Demo checkout validation and local preview receipt
- Gallery lightbox
- Map and directions section
- Contact action placeholders pending verified business details

**Demo limitation:** The cart is a front-end demonstration. It does not submit real orders, connect to a restaurant order-management system, or process payments. Cart contents are stored in the visitor's browser.

## Technology

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion
- Lenis smooth scrolling
- Lucide icons

## Run locally

Requirements: Node.js compatible with the installed Vite version and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking with `tsc --noEmit` |

## Before an official launch

The restaurant owner or authorized manager must verify and approve:

- Exact outlet address, map pin, opening hours and contact details
- Current menu names, descriptions and prices
- Restaurant story and any promotional or historical claims
- Ownership/permission for logos, brand assets and photographs
- WhatsApp, phone and social account destinations
- Privacy, ordering, payment and fulfilment requirements

Do not treat the demo menu or illustrative food photography as verified business information.

## Deployment

The Vercel project is connected to this GitHub repository and the `main` branch. A push to `main` should trigger a deployment. Confirm the latest deployment is **Ready** in the Vercel dashboard before presenting the updated version.

## Quick demo check

1. Open the production URL on a phone.
2. Confirm the main page and food imagery load.
3. Try menu search and category filters.
4. Add an item to the cart and adjust its quantity.
5. Open the gallery and map/directions section.
6. Share the production URL in a messaging app and confirm the preview appears.

See [docs/DEMO-CHECKLIST.md](docs/DEMO-CHECKLIST.md) for the short presentation checklist.
