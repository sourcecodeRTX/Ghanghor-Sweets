import Link from "next/link";
import {
  MapPin,
  ArrowUpRight,
  Phone,
  MessageCircle,
  Navigation,
  Star,
  Clock,
  ShoppingBag,
  Quote as QuoteIcon,
  Utensils,
  Truck,
} from "lucide-react";
import { media } from "@/data/media";
import {
  hours,
  number,
  shop,
  tel,
  directions,
  whatsapp,
  feedback,
  map,
  origin,
} from "@/data/shop";
import { tip, rating, reviews } from "@/data/reviews";
import { Status, Photo, External } from "./common";

export function seo(title: string, description: string, path: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: [origin + media.share.src],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [origin + media.share.src],
    },
  };
}

export function Signatures() {
  return (
    <section className="band signature">
      <div className="sectionHead">
        <div>
          <p className="kicker" lang="hi">
            हमारी खास मिठाइयाँ
          </p>
          <h2>House signatures</h2>
        </div>
        <Link href="/mithai/" className="textlink">
          Explore all sweets <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="features">
        {[
          "Syrupy Icons",
          "Chhena, Cream & Kulhad",
          "Jardalu-inspired Sandesh",
        ].map((title, i) => (
          <Link
            key={title}
            className="sigCard"
            href={
              "/mithai/?category=" +
              encodeURIComponent(
                ["Syrupy Icons", "Chhena & Cream", "Seasonal"][i],
              )
            }
          >
            <Photo
              id={
                ["sig-syrupy-icons", "rasmalai", "sig-seasonal-sandesh"][i]
              }
            />
            <div className="sigCardMeta">
              <em>{["I", "II", "III"][i]}</em>
              <h3>{title}</h3>
              <ArrowUpRight size={20} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Visit({ page = false }: { page?: boolean }) {
  return (
    <section className="band visit" id="visit">
      <div className="serviceStrip">
        <article className="serviceCard">
          <span className="serviceIcon">
            <Utensils size={20} />
          </span>
          <div>
            <h3>Spacious Dine-In Seating</h3>
            <p>
              Plenty of comfortable indoor tables so you and your family can sit
              back and enjoy hot dosa, chaat and fresh mithai calmly.
            </p>
          </div>
        </article>
        <article className="serviceCard">
          <span className="serviceIcon">
            <Truck size={20} />
          </span>
          <div>
            <h3>Online &amp; Home Delivery</h3>
            <p>
              Order sweets, snacks and festive gift boxes on WhatsApp for fast
              doorstep delivery across Bhagalpur.
            </p>
          </div>
        </article>
        <article className="serviceCard">
          <span className="serviceIcon">
            <ShoppingBag size={20} />
          </span>
          <div>
            <h3>Fresh Counter Takeaway</h3>
            <p>
              Drop in for quick packing of warm batches, samosa, kachori and
              chilled kulhad rabri to take home.
            </p>
          </div>
        </article>
      </div>
      <div className="columns">
        <div>
          <p className="kicker" lang="hi">
            आदमपुर, भागलपुर
          </p>
          {page ? <h1>Visit Adampur</h1> : <h2>Visit Adampur</h2>}
          <Status />
          <p>
            {shop.address}
            <br />
            {hours} daily
          </p>
          <a className="textlink" href={tel}>
            <Phone size={18} />
            {number}
          </a>
          <p>{tip}</p>
          <External className="btn" href={whatsapp()}>
            <MessageCircle />
            Order on WhatsApp
          </External>
        </div>
        <External href={directions} className="mapCard">
          <MapPin size={56} />
          <h3>Ghanghor Sweets</h3>
          <span>
            {shop.lat}° N · {shop.lng}° E
          </span>
          <span className="btn">
            <Navigation size={18} />
            Get directions
          </span>
        </External>
      </div>
    </section>
  );
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || parts[0]?.[1] || "")).toUpperCase();
}

function Quote({ index }: { index: number }) {
  const [name, quote] = reviews[index];
  return (
    <figure className="quoteCard">
      <div className="quoteCardTop">
        <QuoteIcon size={22} className="quoteGlyph" aria-hidden="true" />
        <span className="quoteSource">Google Review</span>
      </div>
      <blockquote>“{quote}”</blockquote>
      <figcaption>
        <span className="quoteAvatar" aria-hidden="true">
          {getInitials(name)}
        </span>
        <span className="quoteAuthor">
          <strong>{name}</strong>
          <small>Bhagalpur visitor</small>
        </span>
      </figcaption>
    </figure>
  );
}

export function Voices() {
  return (
    <section className="band voices">
      <div className="voiceBanner">
        <div>
          <p className="kicker">Local voices</p>
          <h2>From Bhagalpur</h2>
          <p className="voiceSub">
            Real words shared by visitors on Google Maps about our sweets,
            snacks and Adampur counter.
          </p>
        </div>
        <External href={map} className="ratingCard">
          <div className="ratingScore">
            <strong>{shop.rating}</strong>
            <span>/ 5</span>
          </div>
          <div className="ratingMeta">
            <div className="ratingStars" aria-label={rating}>
              {[1, 2, 3, 4].map((n) => (
                <Star key={n} size={15} fill="currentColor" />
              ))}
              <Star size={15} />
            </div>
            <span>{shop.reviews} Google Reviews</span>
          </div>
          <ArrowUpRight size={18} className="ratingArrow" />
        </External>
      </div>

      <div className="quotes">
        <Quote index={6} />
        <Quote index={2} />
        <Quote index={7} />
      </div>

      <details className="moreReviews">
        <summary>
          <span>Read 5 more Google reviews</span>
          <ArrowUpRight size={17} />
        </summary>
        <div className="quotes">
          {[0, 1, 3, 4, 5].map((i) => (
            <Quote index={i} key={i} />
          ))}
        </div>
      </details>

      <div className="pledge">
        <article className="pledgeCard">
          <div className="pledgeIcon">
            <Clock size={22} />
          </div>
          <div>
            <h3>Fresh batches, every day</h3>
            <p>
              Ask which sweets have just come off the kadhai. For chilled chhena
              and rasmalai, call ahead to check the day’s batch.
            </p>
          </div>
        </article>
        <article className="pledgeCard">
          <div className="pledgeIcon">
            <ShoppingBag size={22} />
          </div>
          <div>
            <h3>Taking something home?</h3>
            <p>{tip}</p>
          </div>
        </article>
      </div>

      <div className="voiceFoot">
        <External href={feedback}>Send feedback to the owner</External>
      </div>
    </section>
  );
}
