# AWS Free-Tier Deployment (Next.js Static)

This project is configured for static export and deploys to S3 static website hosting, with optional CloudFront.

## 1) Build and export

```bash
PATH=/opt/homebrew/opt/node@22/bin:$PATH npm install
PATH=/opt/homebrew/opt/node@22/bin:$PATH npm run export
```

## 2) One-command deployment script

```bash
chmod +x scripts/deploy-aws-free-tier.sh
BUCKET_NAME=<your-unique-bucket> AWS_REGION=<your-region> ENABLE_CLOUDFRONT=true PATH=/opt/homebrew/opt/node@22/bin:$PATH npm run deploy:aws
```

Example used:

```bash
BUCKET_NAME=parisha-portfolio-site-20260417-61282 AWS_REGION=ap-south-1 ENABLE_CLOUDFRONT=true PATH=/opt/homebrew/opt/node@22/bin:$PATH npm run deploy:aws
```

## 3) What the script configures

- Creates the S3 bucket if missing
- Enables S3 static website hosting (`index.html`, `404.html`)
- Applies public-read bucket policy for website assets
- Uploads `out/` using `aws s3 sync --delete`
- Applies cache-control:
  - HTML: `public,max-age=0,s-maxage=0,must-revalidate`
  - `/_next/*`: `public,max-age=31536000,immutable`
- Optionally creates CloudFront (HTTPS + compression + redirect-to-https)

## 4) Live URLs from deployment

- S3 website URL:
  - http://parisha-portfolio-site-20260417-61282.s3-website.ap-south-1.amazonaws.com
- CloudFront URL (will work once distribution status is `Deployed`):
  - https://d24unfxp2xb0o.cloudfront.net

## 5) Verify

```bash
curl -I http://parisha-portfolio-site-20260417-61282.s3-website.ap-south-1.amazonaws.com
aws cloudfront get-distribution --id E2MZO9UVSDE5J6 --query "Distribution.{DomainName:DomainName,Status:Status,Enabled:DistributionConfig.Enabled}" --output json

# Current active distribution from latest run:
aws cloudfront get-distribution --id ET0R9W84K9JIB --query "Distribution.{DomainName:DomainName,Status:Status,Enabled:DistributionConfig.Enabled}" --output json
```
