import "@fontsource-variable/fraunces/standard.css";
import "@fontsource-variable/fraunces/standard-italic.css";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/tiro-devanagari-hindi/devanagari.css";
import "@fontsource-variable/noto-sans-devanagari";
import "./globals.css";
import { Brand, Shell } from "@/components/Navigation";
import { External } from "@/components/common";
import {
  shop,
  map,
  origin,
  feedback,
  pages,
  hours,
  number,
  tel,
  directions,
  whatsapp,
} from "@/data/shop";
import { media } from "@/data/media";
import Link from "next/link";
import { MapPin, Phone, Clock, MessageCircle, Navigation } from "lucide-react";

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
          <footer className="dark siteFooter">
            <strong className="footerWatermark" aria-hidden="true" lang="hi">
              घनघोर
            </strong>
            <div className="footerGrid">
              <div className="footerCol footerBrandCol">
                <Brand />
                <p className="footerHindi" lang="hi">
                  {shop.hindi}
                </p>
                <p className="footerAbout">
                  Fresh chhena sweets, slow-clarified desi ghee mithai, hot
                  samosa &amp; kachori, and live chaat &amp; dosa in Adampur,
                  Bhagalpur — with comfortable dine-in seating and home delivery.
                </p>
              </div>

              <div className="footerCol">
                <h3 className="footerHeading">Explore</h3>
                <nav className="footerLinks" aria-label="Footer">
                  {pages.map(([title, url]) => (
                    <Link key={url} href={url}>
                      {title}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="footerCol">
                <h3 className="footerHeading">Visit &amp; Hours</h3>
                <ul className="footerInfoList">
                  <li>
                    <MapPin size={16} />
                    <span>{shop.address}</span>
                  </li>
                  <li>
                    <Clock size={16} />
                    <span>Open daily · {hours}</span>
                  </li>
                  <li>
                    <Phone size={16} />
                    <a href={tel}>{number}</a>
                  </li>
                </ul>
              </div>

              <div className="footerCol">
                <h3 className="footerHeading">Orders &amp; Support</h3>
                <div className="footerCtas">
                  <External className="btn gold footerWaBtn" href={whatsapp()}>
                    <MessageCircle size={17} />
                    WhatsApp Order
                  </External>
                  <External className="footerActionLink" href={directions}>
                    <Navigation size={15} />
                    Google Directions
                  </External>
                  <External className="footerActionLink" href={feedback}>
                    Owner Feedback
                  </External>
                </div>
              </div>
            </div>

            <div className="footerBottom">
              <small>© Ghanghor Sweets · Adampur, Bhagalpur</small>
              <small>100% Pure Vegetarian · Rated {shop.rating} ({shop.reviews} Google Reviews)</small>
            </div>
          </footer>
        </Shell>
      </body>
    </html>
  );
}
