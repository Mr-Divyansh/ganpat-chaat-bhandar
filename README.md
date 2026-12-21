# Ganpat Chaat Bhandar — Website Demo

A responsive restaurant website concept created by **API Devs** to demonstrate a possible digital menu and customer-facing web experience for Ganpat Chaat Bhandar, Bannadevi, Aligarh.

> **Demo notice:** This is an independent, unofficial concept. It is not the restaurant's approved or official website. Restaurant ownership/management has not approved the content in this demo.

## Live preview

- Production: https://ganpat-chaat-bhandar.vercel.app
- Source: https://github.com/Mr-Divyansh/ganpat-chaat-bhandar

## Technology

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion
- Lenis smooth scrolling
- Lucide icons

## Local development

Requirements: Node.js compatible with the installed Vite version and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking with `tsc --noEmit` |

## Demo functionality

- Responsive navigation and section scrolling
- Menu search and category filters
- Dish detail modal
- Add/remove cart items and adjust quantities
- Cart subtotal and estimated demo total
- Demo checkout form validation and local preview receipt
- Gallery lightbox
- Google Maps directions link and embedded map
- Contact actions show setup guidance until verified contact details are configured

**No real orders are submitted and no payments are processed.** Cart contents are stored in the visitor's browser local storage.

## Content that must be verified before any official launch

The menu, descriptions, prices, location wording, opening hours, photographs, restaurant story, and all contact/social details must be reviewed and approved by the restaurant owner or an authorized manager.

- Prices are indicative demo values, not a confirmed current menu.
- Food photography is illustrative and must not be represented as actual restaurant photography unless verified.
- Phone, WhatsApp, Instagram, and Facebook actions are not connected to verified business accounts.
- Confirm the exact outlet address and map pin with the business.
- Replace or remove any descriptive claims that the restaurant has not approved.
- Obtain permission to use the restaurant's name, branding, photographs, and publish a customer-facing official site.

## Deployment

The Vercel project is connected to this GitHub repository and the `main` branch. A push to the connected branch should trigger a new deployment. Check the Vercel project dashboard for the latest build result and production alias.

## Manual QA checklist

Before presenting the demo, test on an actual phone and desktop browser:

1. Open the live URL and confirm the page loads.
2. Check the navigation links and mobile menu.
3. Scroll through every section and confirm images load.
4. Search the menu and test every category filter.
5. Open and close a dish detail modal.
6. Add several items to the cart; change quantities and remove items.
7. Confirm the displayed totals update correctly.
8. Complete the demo checkout preview and verify the demo-only notice is visible.
9. Open the gallery lightbox and navigate between images.
10. Test the Google Maps link, copy-address action, and contact placeholders.
11. Refresh the page and confirm there are no broken assets or unexpected errors.

A successful Vercel deployment confirms the deployment process completed; it does not replace this browser-based functional QA.
