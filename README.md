# BoardUnder (testsite0af-20)

Curated **family board game** affiliate site (Toys Under topology), built from [full-your-niche.md](https://github.com/mattmerrick/Toysunder-source/blob/main/full-your-niche.md).

## Env vars

| Variable | Purpose |
|----------|---------|
| `AMAZON_ASSOCIATES_TAG` | Amazon tag (default `testsite0af-20`) |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for sitemap/RSS |
| `ADMIN_PASSWORD` | Admin login (plain or bcrypt hash) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Optional analytics |

## Develop

```bash
cp .env.example .env.local
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Curation

- Catalog: `data/products.json`
- Reseed sample data: `node scripts/seed-catalog.mjs`
- Admin: `http://localhost:3000/admin` (persists locally; on Vercel commit JSON changes)

## Playbook docs

See `docs/` for niche research, distribution, Pinterest RSS, and launch checklist.