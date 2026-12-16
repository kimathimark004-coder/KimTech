# KimTech portfolio

KimTech is Kim’s professional portfolio and freelance-services website. It is
built with Next.js App Router, TypeScript, Tailwind CSS, and MDX-backed project
case studies. The site uses an emerald/cyan accent on a near-black visual
system and ships with no invented projects or testimonials.

## Run locally

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). On macOS/Linux, copy the
environment file with `cp .env.example .env.local`.

Before deploying, configure a verified Resend sender, a contact email, and
Upstash Redis for contact-form delivery and rate limiting. Without these
environment variables, the form responds with a clear setup message and the
WhatsApp option remains available.

## Add a project

1. Copy `content/projects/_example-project.mdx` to a filename matching the
   desired slug, such as `content/projects/storefront-refresh.mdx`.
2. Replace the example frontmatter with accurate project facts. The slug must
   match the filename. Use a valid category (`websites`, `bots`, `web3`, or
   `ecommerce`) and status (`live`, `in-progress`, or `concept`).
3. Add a real cover image and any screenshots under
   `public/projects/<slug>/`, then update `coverImage` and `gallery` with paths
   beginning `/projects/`.
4. Add verified metrics only; keep `metrics: []` if there are none. Set
   `featured: true` only for work you want highlighted on the home page.
5. Run `npm run build` to validate the content.

Files beginning with `_` are ignored, so the example remains unpublished.
Project pages, metadata, Open Graph images, the project index, and sitemap
entries are generated from the MDX content automatically.

## Edit content and pricing

- Services: `data/services.ts`
- Pricing, inclusions, and custom scope: `data/pricing.ts`
- FAQ: `data/faq.ts`
- Testimonials: `data/testimonials.ts` (empty until real feedback is
  supplied)
- Site identity, contact, and social links: `data/site.ts`
- Technology list: `data/stack.ts`
- Tailwind CSS v4 theme tokens: `src/app/globals.css` in the `@theme` block.
- Self-hosted font definitions and fallback stacks: `src/lib/fonts.ts`.

Set social URLs only when the profiles are ready to be public; empty values
stay hidden. The final domain, portrait, CV, projects, and testimonials still
need Kim’s confirmation.

## Environment variables

See `.env.example` for the complete list. Public values control site metadata,
WhatsApp, optional socials, and optional Plausible analytics. Server-only
secrets configure Resend and Upstash; never prefix secrets with
`NEXT_PUBLIC_` or commit them.

The contact API validates input with Zod, rejects honeypot submissions, limits
requests to five per IP per ten minutes with Upstash, and sends email through
Resend. Set `CONTACT_TO_EMAIL` to the inbox that receives inquiries and
`CONTACT_FROM_EMAIL` to a verified Resend sender. Both services must be
configured for production contact delivery.

## Switching to a domain email

1. Verify the sending domain with Resend and choose a sender address on that
   domain.
2. Update `NEXT_PUBLIC_CONTACT_EMAIL` (the public mail link),
   `CONTACT_TO_EMAIL` (the inquiry inbox), and `CONTACT_FROM_EMAIL` (the
   verified sender) in the deployment environment. Update `.env.local` the
   same way for local testing.
3. Redeploy so the public contact links, structured data, and form delivery
   all use the updated addresses. No component or page edits are needed.
4. Send a test inquiry and confirm it arrives at the configured inbox.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
```

## Deploy to Vercel

1. Import the Git repository into Vercel and use the default Next.js build
   settings.
2. Add all production environment variables from `.env.example`. Verify the
   Resend sender domain and provision Upstash Redis.
3. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain and configure the
   three contact email environment variables.
4. Add the custom domain in Vercel and update DNS records at the domain
   registrar.
5. Deploy, submit a test inquiry, and verify the WhatsApp link, metadata,
   sitemap, robots file, mobile layout, and project pages.
6. Replace the starter Privacy and Terms copy with reviewed, jurisdiction-
   appropriate text before collecting real leads.

## Notes

The former static site has been replaced. Its old team portraits, client-logo
placeholders, portfolio samples, and contact endpoint were not carried forward
because they were not confirmed as KimTech assets or evidence.
