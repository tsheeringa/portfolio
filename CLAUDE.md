@AGENTS.md

# Portfolio: tobiasheeringa.com

Toby's personal Product Designer portfolio. Live site: https://tobiasheeringa.com. Repo: tsheeringa/portfolio.

## Stack
- Next.js (App Router, `app/`), React 19, TypeScript, Tailwind CSS v4, framer-motion.
- Fonts: Nyght Serif (headings) and Overused Grotesk (labels/UI) are local files in `fonts/`; Raleway is the body font via next/font/google. Configured in `app/layout.tsx`.
- Colours (`app/globals.css`): background `#00030c`, text `#fff5ed`, gold accent `#fccf9a`, surface `#3e3e3e`.
- Deployed to Cloudflare via `@opennextjs/cloudflare` (config in `wrangler.jsonc`, `open-next.config.ts`).

## Structure
- Pages: `app/page.tsx` (home), `app/about`, `app/contact`, `app/how-i-built-this`.
- Case studies: `app/case-study/<slug>/page.tsx`, built on `CaseStudyLayoutV1.tsx` / `CaseStudyLayoutV2.tsx` in `app/case-study/components/`. Slugs: homemade, mable, circuiti, thrive-by-five, translucia, ecosystem.
- Shared components in `app/components/` (Nav, Footer, ProjectCard, Lightbox, AnnouncementBar, etc.).
- Images live in `public/images/<project>/` (use webp). Resume PDF is `public/Tobias-Heeringa-Senior-Product-Designer-Resume.pdf` (old URL redirects in `next.config.ts`).
- Site-wide metadata is in `app/layout.tsx`; the share image is a static `app/opengraph-image.png` made by `npm run og-image` (re-run it when the name or title changes).

## Commands
- `npm run dev`: local dev server (http://localhost:3000)
- `npm run build` and `npm run lint`: check before pushing
- `npm run preview`: build and preview in the Cloudflare runtime
- `npm run deploy`: manual deploy via OpenNext (normal deploys happen when GitHub is pushed)

## Working rules
- Work on a feature branch and open a PR; don't push straight to `main` unless asked. Pushing to GitHub triggers the Cloudflare build.
- Run `npm run build` and `npm run lint` before committing.
- Design source of truth is Figma (use the Figma MCP for design context). Match the designs; don't invent new styles.
- Write copy in Toby's voice: plain, direct, Australian English spelling (e.g. "organisation", "human-centred").
- Toby is based in **Melbourne** (moved from Sydney). Don't reintroduce "Sydney" in copy or metadata.
- Don't commit `.next/`, `.open-next/`, `.wrangler/` or `.DS_Store` (git-ignored).
