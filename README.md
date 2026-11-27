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

## File organization

- `app/_components/` contains homepage-specific components.
- `app/_hooks/` contains homepage-specific hooks.
- Other routes can have their own `_components/` and `_hooks/` folders when needed.
- `components/ui/` contains UI primitives, and `components/common/` contains general site components.
- `components/projects/` contains project components shared by the homepage and `/projects`.
- Root `hooks/` contains shared hooks such as `use-feedback.ts`.
- `lib/` contains supporting functions, and `config/` contains site data and configuration.

Keep Next.js special files such as `opengraph-image.tsx`, `twitter-image.tsx`,
`robots.ts`, and `sitemap.ts` in their framework-defined locations under `app/`.
Create route-specific folders when there are files to put in them.

## Interaction feedback

`InteractionFeedback` in the root layout chooses Foley sounds and
`web-haptics` pulses by control type. Links get a quiet tick and selection pulse,
buttons get a soft tap and light pulse, toggles get a switch sound and selection
pulse, and radio buttons and tabs get a quiet selection tick. Native
keyboard activation works through the same click listener. Disabled controls
and programmatic clicks are ignored. Physical feedback depends on the device.

The sound toggle persists its preference and mutes Foley globally, including
the stack tones. Sound stays on by default. Stack clicks keep their custom sound
and get a selection pulse. Stack hover tones are quieter than click tones.

- Use `data-feedback="off"` to opt a control or subtree out of automatic feedback.
- Use `data-feedback-sound="off"` to keep only the automatic haptic.
- Use `data-feedback="press"`, `"navigation"`, `"toggle"`, or `"selection"`
  to override the control's automatic preset.
- Use `data-feedback="on"` for a custom clickable element. Prefer native buttons
  and links for keyboard accessibility.
- For custom controls that directly activate on Enter/Space keydown, use
  `data-feedback-keyboard="true"`. Do not add it to native controls or handlers
  that also dispatch a click, which already receive click feedback.

Automatic feedback runs in capture phase, including when a handler stops
propagation. Controls that need feedback after a state change should opt out
and call the hook in their handler, as the sound toggle does. This lets muting
take effect before playback. Custom keyboard handlers should ignore key repeats.

For custom outcomes, call `useFeedback` from a client component:

```tsx
const feedback = useFeedback(); // import from "@/hooks/use-feedback"

// Mark the control data-feedback="off" to avoid the automatic click feedback.
feedback({ preset: "success" }); // Only after the action succeeds.
// Use preset: "error" when the action fails.
```

The `sound` and `haptic` options override the preset and accept `false` to disable
that channel. Presets and their volumes live in `lib/feedback/presets.ts`.
Success and error feedback are explicit outcomes, never inferred from clicks.
Haptics use the
[web-haptics React hook](https://github.com/lochie/web-haptics) with debug audio
disabled. Sounds use the installed `@foleyjs/core` engine.

## Open source contributions

The homepage automatically discovers public merged pull requests authored by the
username in `config/github.ts`, excluding repositories owned by that account.
New merged contributions appear on the next successful build and deployment;
there is no PR selection list to maintain.

`config/open-source.ts` also has `excludedRepositories` for contributions you do
not want to feature, such as casual fixes in a friend's project. The exclusions
apply to both discovery and fallback data. Other repositories remain automatic.

`lib/github/pull-requests.ts` searches GitHub during `pnpm build`, validates the
response, and displays the latest three contributions by merge date through a
Server Component. `config/open-source.ts` controls the display limit and holds
an emergency fallback snapshot. That snapshot is used only when GitHub fails,
times out, returns invalid data, or reports incomplete search results. A successful
empty result renders no section. Builds do not rewrite the snapshot, so fallback
data can be older than the last successful deployment.

Discovery has a fifteen-second deadline. It paginates results in batches of 100
before sorting by merge date, since GitHub's search ordering is based on updates.
GitHub search caps results at 1,000; exceeding that cap uses the fallback and logs
a warning rather than claiming an incomplete result is the latest contribution.

Public PRs work without authentication. Optionally set `GITHUB_TOKEN` as a build
secret in Cloudflare Pages or in your ignored `.env.local` file to increase the
API allowance. Use a token with only the access needed to search public PRs.
Never prefix it with `NEXT_PUBLIC_`. The fetching module is server-only.

The section is included in the exported HTML; visitors do not call GitHub's API
for these PRs. Metadata refreshes on the next build and deployment. No Pages
Functions, Next.js server, or changes to the `out/` deployment settings are needed.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Cloudflare Pages

The production URL is `https://althafka.pages.dev`, owned by the Cloudflare Pages
project `althafka`.

To deploy from this checkout:

```bash
pnpm exec wrangler login
pnpm deploy:pages
```

`deploy:pages` builds with `SITE_URL=https://althafka.pages.dev` and uploads `out/`
to the `althafka` Pages project. Run it from the project's production branch to
update the live site. Other branches produce preview deployments.
Use `pnpm preview:pages` to build and preview locally before uploading.

This project uses Next.js static export. Run `pnpm build` to generate the site in `out/`.

Use these Cloudflare Pages build settings:

- Framework preset: Next.js (Static HTML Export)
- Build command: `pnpm build`
- Build output directory: `out`
- Build environment variable: `SITE_URL=https://althafka.pages.dev`

Cloudflare Pages supplies `CF_PAGES_PROJECT_NAME` automatically, so canonical URLs, the
sitemap, and social metadata use the stable `*.pages.dev` project URL before a custom
domain is connected. When you add a custom domain, set the `SITE_URL` environment
variable to its full origin, for example `https://althaf.dev`.
`NEXT_PUBLIC_SITE_URL` is also supported as a fallback. Local development uses
`http://localhost:3000` when none of these values are available.

Pages serves and caches the exported files without a Next.js server. Cache Components and the `instant` route config are not used for this static export. Images are served directly because the Next.js image optimizer requires a server. GitHub activity loads in the browser.

Use `pnpm dev` for local development. `next start` does not serve static exports; preview production output with a static file server pointed at `out/`.

See the [Cloudflare Pages static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).
