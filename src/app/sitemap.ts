import { origin, pages } from "@/data/shop";
export const dynamic = "force-static";
export default function sitemap() {
  return ["/", ...pages.map((p) => p[1]).filter((p) => !p.includes("#"))].map(
    (path) => ({ url: origin + path }),
  );
}
