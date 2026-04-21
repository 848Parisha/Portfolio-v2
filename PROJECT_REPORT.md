## Project Report: Portfolio v2

### Owner

- Name: Parisha
- Email: parisha8888@gmail.com
- LinkedIn: https://www.linkedin.com/in/parishasharma93/
- Repository: https://github.com/848Parisha/Portfolio-v2

### Objective

Build and deploy a fast, minimal, and professional portfolio website using a static-first architecture compatible with AWS free-tier services.

### Technical Implementation

- Framework: Next.js 16 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Content model: Markdown case studies with frontmatter
- Build mode: Static export

### Deployment Architecture

- Hosting: Amazon S3 static website hosting
- CDN: Amazon CloudFront
- Auth/Access: AWS CLI + IAM user permissions
- Cost strategy: Free-tier-aligned static hosting path

### Current Live Endpoints

- CloudFront: https://d24unfxp2xb0o.cloudfront.net
- S3 Website: http://parisha-portfolio-site-20260417-61282.s3-website.ap-south-1.amazonaws.com

### Verification Status

- Build status: Passing
- Deployment status: Live and reachable on both S3 and CloudFront
- Content status: Updated (HackWithIndia removed; remaining case studies visible)
- Metadata status: Name, email, and LinkedIn updated in site content

### Repository Quality Improvements

- Professional README with live links and project overview
- Structured docs for deployment, architecture, and content workflow
- Contribution guide added
- Clean repository hygiene with .gitignore

### Next Recommended Steps

1. Enable GitHub repository About fields (description + homepage URL) from the repo settings UI.
2. Add a custom domain via Route 53 + ACM and attach it to CloudFront.
3. Add CI/CD workflow for automatic deployment on merge to main.
  