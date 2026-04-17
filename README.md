# Portfolio v2

A modern, static-exported Next.js portfolio site for Parisha, focused on product thinking, case studies, and clean presentation.

## Overview

This project is built with Next.js App Router and is configured for static export so it can be hosted on low-cost/static infrastructure such as Amazon S3 + CloudFront.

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

## Security and Cost Notes

- Designed for static hosting to avoid server runtime costs
- No credentials are stored in this repository
- Intended to run under AWS free-tier-compatible services (S3 + optional CloudFront)

## Author

Parisha

- Email: parisha8888@gmail.com
- LinkedIn: https://www.linkedin.com/in/parishasharma93/
