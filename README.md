# Corey Stevens — Portfolio

Next.js, TypeScript and Tailwind CSS portfolio.

## Development

Use Node.js 22. Run `npm install`, `npm run dev`, `npm run build` and `npm run typecheck`. Generate and commit a lockfile before switching CI to npm ci.

## Deployment

Create a Cloudflare Worker with Static Assets connected to GitHub. Production branch: main. Build command: npm run build. Deploy command: npx wrangler deploy. Preview command: npx wrangler versions upload. Set NODE_VERSION=22. Preview before attaching the custom domain. Verify existing root DNS before configuring coreystevens.dev; preserve project subdomains. No environment variables required.

## Launch checklist

Add approved public resume PDF, real project screenshots, verify keyboard and mobile navigation, accessibility, performance and production links.
