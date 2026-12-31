# Build and delivery
src/app owns /, /mithai, /chaat-dosa, /story, /gifting and /visit, metadata and errors. src/components owns interactive islands. src/data contains Zod-checked shop and product data, reviews, and the typed media registry backed by public/images/manifest.json. src/components/ghee-pour contains the scroll stage, canvas and config. public/images/shop is reserved for rights-cleared counter files.

Use pnpm install --frozen-lockfile then pnpm check. Set NEXT_PUBLIC_SITE_URL to the production HTTPS origin in each build environment. Keep NEXT_PUBLIC_ENABLE_CART=false. The static export uses trailing slash directories, no server or image service. Sign in and link the intended provider project first.
- Vercel from project root with Next.js preset and build command pnpm build — `pnpm dlx vercel --prod`
- Cloudflare Pages with an existing project — `pnpm build && pnpm dlx wrangler pages deploy out --project-name ghanghor-sweets`
- Cloudflare Workers static assets — `pnpm build && pnpm dlx wrangler deploy --assets ./out --name ghanghor-sweets`

## Commerce in three steps
1. Confirm product IDs, weights, prices, stock and taxes with the owner.
2. Connect src/features/commerce to a persistent cart and secured external checkout with server-side totals, payment confirmation and order handling. Test all purchase flows in staging.
3. Set NEXT_PUBLIC_ENABLE_CART=true in the build environment, rebuild with pnpm check and redeploy. The flag alone only enables local basket controls.

## Environment
The sample canonical origin is https://ghanghor-sweets.vercel.app. It is an unverified build-time placeholder. Set NEXT_PUBLIC_SITE_URL to your actual HTTPS origin without a trailing slash, then rebuild before public release. The review score is a supplied snapshot. The phone and WhatsApp fields both currently use +91 94312 97107. Verify separately and retain the international digits without spaces in shop.ts. UI uses self-hosted Google font families through Fontsource to keep builds independent of Google's network.
