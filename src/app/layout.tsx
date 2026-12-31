import "@fontsource-variable/fraunces/standard.css";
import "@fontsource-variable/fraunces/standard-italic.css";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/tiro-devanagari-hindi/devanagari.css";
import "@fontsource-variable/noto-sans-devanagari";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Brand, Shell } from "@/components/Navigation";
import { External } from "@/components/common";
import { shop, map, origin, feedback, pages } from "@/data/shop";
import { media } from "@/data/media";
import Link from "next/link";
export const metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Ghanghor Sweets · Bhagalpur",
    template: "%s | Ghanghor Sweets",
  },
  manifest: "/manifest.webmanifest",
};
const business = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: shop.name,
  alternateName: shop.hindi,
  telephone: "+" + shop.phone,
  address: shop.address,
  url: origin,
  image: origin + media.share.src,
  geo: { "@type": "GeoCoordinates", latitude: shop.lat, longitude: shop.lng },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: shop.rating,
    reviewCount: shop.reviews,
  },
  hasMap: map,
  openingHours:
    "Mo-Su " + String(shop.open).padStart(2, "0") + ":00-" + shop.close + ":00",
  servesCuisine: ["Indian sweets", "Chaat", "South Indian"],
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const season = shop.activeSeasonBanner;
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(business).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Shell>
          <main id="main">
            {children}
            {season && (
              <Link className="band" href={season.ctaHref}>
                {season.label} · {season.subtitle}
              </Link>
            )}
          </main>
          <footer className="dark band">
            <strong aria-hidden lang="hi">
              घनघोर
            </strong>
            <Brand />
            <p lang="hi">{shop.hindi}</p>
            <nav aria-label="Footer">
              {pages.map(([title, url]) => (
                <Link key={url} href={url}>
                  {title}
                </Link>
              ))}
            </nav>
            <External href={feedback}>Owner feedback</External>
            <small>© Ghanghor Sweets · Adampur, Bhagalpur</small>
          </footer>
        </Shell>
      </body>
    </html>
  );
}
