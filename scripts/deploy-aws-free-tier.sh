#!/usr/bin/env bash
set -euo pipefail

# Free-tier-friendly static deploy for Next.js output on S3 + optional CloudFront.
# Required env vars:
#   BUCKET_NAME="your-unique-bucket"
# Optional env vars:
#   AWS_REGION="ap-south-1" (falls back to configured default region)
#   ENABLE_CLOUDFRONT="true" to create/update a CloudFront distribution
#   CF_PRICE_CLASS="PriceClass_100" (default)

if [[ -z "${BUCKET_NAME:-}" ]]; then
  echo "ERROR: BUCKET_NAME is required."
  echo "Example: BUCKET_NAME=parisha-portfolio-site npm run deploy:aws"
  exit 1
fi

AWS_REGION="${AWS_REGION:-$(aws configure get region || true)}"
if [[ -z "${AWS_REGION}" ]]; then
  echo "ERROR: AWS_REGION is not set and no default region is configured in AWS CLI."
  exit 1
fi

ENABLE_CLOUDFRONT="${ENABLE_CLOUDFRONT:-false}"
CF_PRICE_CLASS="${CF_PRICE_CLASS:-PriceClass_100}"

echo "Using bucket: ${BUCKET_NAME}"
echo "Using region: ${AWS_REGION}"

# Build static output in ./out (configured by Next.js output='export').
npm install
npm run export

# Create bucket if it does not exist.
if ! aws s3api head-bucket --bucket "${BUCKET_NAME}" 2>/dev/null; then
  if [[ "${AWS_REGION}" == "us-east-1" ]]; then
    aws s3api create-bucket --bucket "${BUCKET_NAME}"
  else
    aws s3api create-bucket \
      --bucket "${BUCKET_NAME}" \
      --create-bucket-configuration LocationConstraint="${AWS_REGION}" \
      --region "${AWS_REGION}"
  fi
fi

# Turn off block public access at bucket level for static website hosting.
aws s3api put-public-access-block \
  --bucket "${BUCKET_NAME}" \
  --public-access-block-configuration BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false

# Enable static website hosting.
aws s3 website "s3://${BUCKET_NAME}" --index-document index.html --error-document 404.html

# Bucket policy for public read access.
cat > /tmp/s3-public-read-policy.json <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::${BUCKET_NAME}/*"
    }
  ]
}
EOF

aws s3api put-bucket-policy \
  --bucket "${BUCKET_NAME}" \
  --policy file:///tmp/s3-public-read-policy.json

# Upload with proper cache rules while preserving MIME types.
# 1) Base sync keeps S3 in sync and auto-detects content types from local files.
aws s3 sync ./out "s3://${BUCKET_NAME}" --delete

# 2) HTML: low cache so updates show up quickly.
aws s3 cp ./out "s3://${BUCKET_NAME}" \
  --recursive \
  --exclude "*" \
  --include "*.html" \
  --cache-control "public,max-age=0,s-maxage=0,must-revalidate"

# 3) Next static assets: long immutable cache for hashed files.
aws s3 cp ./out/_next "s3://${BUCKET_NAME}/_next" \
  --recursive \
  --cache-control "public,max-age=31536000,immutable"

S3_WEBSITE_URL="http://${BUCKET_NAME}.s3-website.${AWS_REGION}.amazonaws.com"
echo "S3 Website URL: ${S3_WEBSITE_URL}"

if [[ "${ENABLE_CLOUDFRONT}" == "true" ]]; then
  # Use website endpoint as custom origin for static website behavior.
  ORIGIN_DOMAIN="${BUCKET_NAME}.s3-website.${AWS_REGION}.amazonaws.com"

  cat > /tmp/cloudfront-config.json <<EOF
{
  "CallerReference": "${BUCKET_NAME}-$(date +%s)",
  "Comment": "Portfolio static distribution",
  "Enabled": true,
  "PriceClass": "${CF_PRICE_CLASS}",
  "Origins": {
    "Quantity": 1,
    "Items": [
      {
        "Id": "s3-website-origin",
        "DomainName": "${ORIGIN_DOMAIN}",
        "CustomOriginConfig": {
          "HTTPPort": 80,
          "HTTPSPort": 443,
          "OriginProtocolPolicy": "http-only",
          "OriginSslProtocols": {
            "Quantity": 3,
            "Items": ["TLSv1", "TLSv1.1", "TLSv1.2"]
          }
        }
      }
    ]
  },
  "DefaultCacheBehavior": {
    "TargetOriginId": "s3-website-origin",
    "ViewerProtocolPolicy": "redirect-to-https",
    "AllowedMethods": {
      "Quantity": 2,
      "Items": ["HEAD", "GET"],
      "CachedMethods": {
        "Quantity": 2,
        "Items": ["HEAD", "GET"]
      }
    },
    "Compress": true,
    "ForwardedValues": {
      "QueryString": false,
      "Cookies": {
        "Forward": "none"
      }
    },
    "MinTTL": 0,
    "DefaultTTL": 3600,
    "MaxTTL": 86400
  },
  "DefaultRootObject": "index.html",
  "CustomErrorResponses": {
    "Quantity": 2,
    "Items": [
      {
        "ErrorCode": 403,
        "ResponsePagePath": "/404.html",
        "ResponseCode": "404",
        "ErrorCachingMinTTL": 60
      },
      {
        "ErrorCode": 404,
        "ResponsePagePath": "/404.html",
        "ResponseCode": "404",
        "ErrorCachingMinTTL": 60
      }
    ]
  }
}
EOF

  CF_ID=$(aws cloudfront create-distribution \
    --distribution-config file:///tmp/cloudfront-config.json \
    --query 'Distribution.Id' \
    --output text)
  CF_DOMAIN=$(aws cloudfront get-distribution \
    --id "${CF_ID}" \
    --query 'Distribution.DomainName' \
    --output text)

  echo "CloudFront Distribution ID: ${CF_ID}"
  echo "CloudFront URL: https://${CF_DOMAIN}"
fi

echo "Deployment complete."
