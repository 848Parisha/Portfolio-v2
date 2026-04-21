# Portfolio v2

Professional personal portfolio for Parisha, built with Next.js App Router and deployed as a static site on AWS.

## Live Website

- Production (CloudFront): https://d24unfxp2xb0o.cloudfront.net
- Static origin (S3 website): http://parisha-portfolio-site-20260417-61282.s3-website.ap-south-1.amazonaws.com

## Repository Summary

This project presents a modern portfolio experience with a strong focus on product thinking, case studies, performance, and clean visual structure. The architecture is static-first for reliability and low hosting cost.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Markdown content with gray-matter + react-markdown

## Features

- Responsive single-page portfolio with sections for hero, work, about, and contact
- Dynamic case-study routes generated statically
- Markdown-based case studies for easy content updates
- Theme toggle support
- Static deployment workflow for AWS free-tier hosting
- CDN-ready hosting with S3 + CloudFront

## Project Structure

```text
app/                Next.js routes and layout
components/         Reusable UI components
content/case-studies/ Markdown case-study content
lib/                Site metadata and data loaders
scripts/            Deployment automation scripts
docs/               Project and deployment documentation
```

## Local Development

### Prerequisites

- Node.js 22+
- npm 10+

### Install and Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production-Ready Standards

- Static export enabled for deterministic builds
- Cache-control strategy for fast repeat visits and safe content refresh
- No runtime server dependency for production delivery
- Clean content pipeline for case-study publishing

## Production Build

```bash
npm run build
```

For static export output:

```bash
npm run export
```

## Content Management

Case studies are sourced from markdown files in `content/case-studies/`.

Each file includes frontmatter metadata such as:

- `slug`
- `title`
- `headline`
- `summary`
- `order`

See the content guide: [docs/CONTENT_MANAGEMENT.md](docs/CONTENT_MANAGEMENT.md)

## Deployment

This repository includes an AWS free-tier deployment script.

Quick start:

```bash
chmod +x scripts/deploy-aws-free-tier.sh
BUCKET_NAME=<your-unique-bucket> AWS_REGION=<your-region> ENABLE_CLOUDFRONT=false npm run deploy:aws
```

Detailed deployment docs:

- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- [DEPLOY_AWS_FREE_TIER.md](DEPLOY_AWS_FREE_TIER.md)
- [PROJECT_REPORT.md](PROJECT_REPORT.md)

## Security and Cost Notes

- Designed for static hosting to avoid server runtime costs
- No credentials are stored in this repository
- Intended to run under AWS free-tier-compatible services (S3 + optional CloudFront)

## Author

Parisha

- Email: parisha8888@gmail.com
- LinkedIn: https://www.linkedin.com/in/parishasharma93/

## Documentation Index

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/CONTENT_MANAGEMENT.md](docs/CONTENT_MANAGEMENT.md)
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- [CONTRIBUTING.md](CONTRIBUTING.md)
