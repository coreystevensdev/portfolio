# Corey Stevens — Portfolio

Next.js, TypeScript and Tailwind CSS portfolio.

## Development

Use Node.js 22. Run `npm install`, `npm run dev`, `npm run build` and `npm run typecheck`. Generate and commit a lockfile before switching CI to npm ci.

## Deployment

Create a Cloudflare Pages project connected to GitHub. Production branch: main. Preview branch: feat/portfolio-site. Build command: npm run build. Output directory: out. Set NODE_VERSION=22. Preview before merging. Verify existing root DNS before configuring coreystevens.dev; preserve project subdomains. No environment variables required.

## Launch checklist

Add approved public resume PDF, real project screenshots, verify keyboard and mobile navigation, accessibility, performance and production links.
