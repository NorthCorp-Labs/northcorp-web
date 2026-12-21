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

## Job openings

The Careers page reads `public/jobs.json` at runtime. Edit it and push; no code changes needed.
An empty `openings` list shows "Sorry, there are no openings at the moment." under every category.

```json
{
  "defaultFields": [ ... ],
  "openings": [
    {
      "id": "ENG-01",
      "title": "Inference Engineer",
      "department": "Engineering",
      "area": "Inference Optimization",
      "location": "Islamabad · Remote",
      "type": "Full-time",
      "summary": "One or two lines about the role.",
      "requirements": ["CUDA or Triton kernels in production", "Profiling with Nsight"],
      "fields": [
        { "name": "name", "label": "Name", "type": "text", "required": true },
        { "name": "email", "label": "Email", "type": "email", "required": true },
        { "name": "gpu", "label": "GPUs you have optimised for", "type": "select", "options": ["NVIDIA", "AMD", "Apple"] }
      ]
    }
  ]
}
```

- `department` and `area` must match the names in `careersPage.departments` in `src/content/copy.ts`. Departments with no areas (Other) match on `department` alone.
- `fields` is optional; without it the opening uses `defaultFields`. Field types: `text`, `email`, `url`, `tel`, `textarea`, `select`.
