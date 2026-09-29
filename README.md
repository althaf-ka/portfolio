This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Cloudflare Pages

This project uses Next.js static export. Run `pnpm build` to generate the site in `out/`.

Use these Cloudflare Pages build settings:

- Framework preset: Next.js (Static HTML Export)
- Build command: `pnpm build`
- Build output directory: `out`

Cloudflare Pages supplies `CF_PAGES_PROJECT_NAME` automatically, so canonical URLs, the
sitemap, and social metadata use the stable `*.pages.dev` project URL before a custom
domain is connected. When you add a custom domain, set the `SITE_URL` environment
variable to its full origin, for example `https://althaf.dev`.
`NEXT_PUBLIC_SITE_URL` is also supported as a fallback. Local development uses
`http://localhost:3000` when none of these values are available.

Pages serves and caches the exported files without a Next.js server. Cache Components and the `instant` route config are not used for this static export. Images are served directly because the Next.js image optimizer requires a server. GitHub activity loads in the browser.

Use `pnpm dev` for local development. `next start` does not serve static exports; preview production output with a static file server pointed at `out/`.

See the [Cloudflare Pages static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).
