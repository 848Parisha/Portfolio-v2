# Deployment Guide

This project supports static deployment to AWS S3 and optional CloudFront.

## Recommended Workflow

1. Build and export static site
2. Sync exported assets to S3 bucket
3. Apply cache-control headers
4. Optionally serve through CloudFront

## Commands

```bash
npm install
npm run export
```

Then deploy:

```bash
BUCKET_NAME=<your-unique-bucket> AWS_REGION=<your-region> ENABLE_CLOUDFRONT=false npm run deploy:aws
```

## Required Environment Variables

- `BUCKET_NAME` (required)
- `AWS_REGION` (required if not configured in AWS CLI)
- `ENABLE_CLOUDFRONT` (optional: true/false)
- `CF_PRICE_CLASS` (optional, default `PriceClass_100`)

## Validation

```bash
curl -I http://<bucket>.s3-website.<region>.amazonaws.com
```

If CloudFront is enabled:

```bash
aws cloudfront get-distribution --id <distribution-id>
```

## Notes

- Use immutable caching for hashed static assets
- Use no-cache on HTML files so content updates are visible quickly
- Keep bucket access and policy aligned with static website hosting requirements
