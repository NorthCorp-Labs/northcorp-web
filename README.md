# NorthCorp Labs website

Vue 3 + Vite + TypeScript site for ncorplabs.com.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/products` | All products, research and client work |
| `/products/:slug` | Case study (status, development, usage, results) |
| `/products/lexforge/workspace` | Live LexForge workspace (talks to `api.ncorplabs.com`, access-key gated) |
| `/achievements` | Results, milestones, credentials |
| `/company` | About, offshore delivery, leadership |
| `/contact` | Enquiry form (opens a pre-filled email) |

## Editing content

- `src/content/products.ts`: every product and case study. Set `status.customers` / `status.since` to show customer counts.
- `src/content/site.ts`: company facts, regions, achievements, milestones, capabilities. Set `company.realCustomers` to show a global customer count.
- `public/images/work/`: product images.
- `public/data.json`: static data for the LexForge workspace only.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy

Hosted on Cloudflare Pages (free). Every push to `main` builds and publishes automatically.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 20 (from `.nvmrc`) |

`public/_redirects` sends every path to `index.html` so client-side routes work.
