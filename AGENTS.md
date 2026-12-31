# Ghanghor Sweets
Use pnpm only, Node 22+, Next App Router static export, React 19, strict TS, Tailwind 4. Run pnpm install --frozen-lockfile, pnpm dev and pnpm check. Commit only pnpm-lock.yaml among lockfiles. Read RULES.md and CONTENT.md before changing claims. Keep shop.ts and media.ts central. Keep NEXT_PUBLIC_ENABLE_CART=false until checkout is ready. Set NEXT_PUBLIC_SITE_URL to the canonical origin before building. See STRUCTURE.md for release and ASSET_GUIDE.md for replacements. Preserve the sticky stage and both reduced-motion and non-JS experiences.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
