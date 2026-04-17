# Architecture

## Application Model

The site uses Next.js App Router with static export enabled.

- Main page: landing layout with section-based navigation
- Case-study page: statically generated from markdown source files
- Shared metadata and config: centralized under `lib/site.ts`

## Data Flow

1. Markdown files are read from `content/case-studies/`
2. Frontmatter is parsed with `gray-matter`
3. Case study data is sorted by `order`
4. Static routes are generated using slugs
5. Content is rendered through React Markdown

## Key Modules

- `lib/case-studies.ts`: content loading and parsing
- `lib/site.ts`: global site metadata
- `components/*`: modular UI sections and shared widgets
- `app/work/[slug]/page.tsx`: case-study detail route

## Rendering Strategy

- Static prerender for all pages
- No server runtime required for deployment
- Optimized for S3 static hosting and CDN caching

## Deployment Topology

- Origin: Amazon S3 static website hosting
- Optional CDN: Amazon CloudFront
- Cache strategy:
  - HTML: short/no-cache revalidation
  - Hashed assets: long immutable caching
