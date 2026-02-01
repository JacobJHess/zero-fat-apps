# Copilot instructions for Zero Fat Apps

Purpose
- Provide concise, actionable guidance so an AI coding agent can be immediately productive in this repo.

Big picture
- Framework: Next.js (App Router) + TypeScript + TailwindCSS. Top-level app uses the `app/` router with `layout.tsx` and `page.tsx` server components. See [app/layout.tsx](app/layout.tsx#L1).
- Content: Blog posts are stored as MDX under [content/blog](content/blog). The repo uses a small MDX loader in [lib/mdx.ts](lib/mdx.ts#L1) which reads frontmatter with `gray-matter` and returns `PostMetadata`.
- UI: Lightweight, shared components live in `components/` and `app/components/`. Global shell is in `components/global` (e.g., [components/global/Nav.tsx](components/global/Nav.tsx#L1)).

Developer workflows
- Install & run: `npm install` then `npm run dev` (scripts are in [package.json](package.json#L1)).
- Build/start: `npm run build` then `npm start` for production.
- No test runner configured; add tests explicitly if needed.

Project-specific conventions & patterns
- Routing / rendering: Use the App Router (`app/`) pattern and export `metadata` from pages. Prefer server components for data-heavy pages.
- Data fetching: Content is read from disk via `lib/mdx.ts`. The file uses `unstable_noStore` from `next/cache` to avoid implicit caching — follow this pattern when adding server-side file reads.
- MDX frontmatter: Expected keys mirror `PostMetadata` in [lib/mdx.ts](lib/mdx.ts#L1): `title`, `description`, `date`, `author`, `tags`, `keywords`, `summary`, `slug`, `cluster`.
- Path alias: `@/*` maps to the repo root (see [tsconfig.json](tsconfig.json#L1)). Use `@/` imports consistently.
- Static assets: Images and static files live in `public/images`. Use absolute paths like `/images/...` in components.

Integration points & notable deps
- `@vercel/speed-insights` is imported in the root layout ([app/layout.tsx](app/layout.tsx#L1)).
- MDX: `gray-matter` for frontmatter parsing and `next-mdx-remote` present as a dependency; follow existing usage in `lib/mdx.ts`.
- Tailwind/PostCSS: Configuration present in `tailwind.config.js` and `postcss.config.js`—use utility classes across components.

When editing code
- Preserve the `app/` router conventions and metadata exports. Update `lib/mdx.ts` when changing frontmatter shape.
- Keep UI changes isolated to shared components in `components/`. Reuse `components/global/Nav.tsx` and `Footer.tsx` for layout-level changes.

Examples
- Add a new blog post: create `content/blog/my-post.mdx` with frontmatter matching `PostMetadata` and a slug. `lib/getAllPosts.ts` and `lib/mdx.ts` will pick it up.
- Add a new top-level route: place `page.tsx` under `app/my-route/page.tsx` and export `metadata` alongside the component.

If you need more
- Ask for missing runtime details (Node version, environment variables, or CI). If adding tests or a build pipeline, state preferred test runner and CI provider.

— End of file
