import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  Star,
  MapPin,
  Truck,
  Utensils,
} from "lucide-react";
import { shop, map } from "@/data/shop";
import { rating } from "@/data/reviews";
import { Photo, External } from "./common";

const plateGems = [
  { id: "sig-seasonal-sandesh", label: "Mango Sandesh & Malai", cls: "gemA" },
  { id: "sig-syrupy-icons", label: "Gulab Jamun & Imarti", cls: "gemB" },
];

export default function Hero() {
  return (
    <section className="hero heroLight">
      <div className="heroBackdrop" aria-hidden="true">
        <div className="heroHalo" />
        <div className="heroArchLine" />
      </div>

      <div className="heroInner">
        <div className="heroCopy">
          <div className="hindi" lang="hi">
            <span />
            {shop.hindi}
            <span />
          </div>
          <h1>
            Pure Ghee.
            <br />
            Pure <em>Bhagalpur.</em>
          </h1>
          <p>
            Slow-clarified desi ghee mithai, fresh chhena &amp; live chaat —
            enjoy warm at Adampur or order home delivery.
          </p>
          <div className="actions">
            <Link href="/mithai/" className="btn heroPrimaryBtn">
              Explore Mithai <ArrowRight size={18} />
            </Link>
            <Link className="heroGhostBtn" href="/gifting/">
              Build a 4-Row Box <ArrowRight size={17} />
            </Link>
          </div>
          <div className="heroPills">
            <span>
              <Utensils size={14} /> Dine-In Seating
            </span>
            <span>
              <Truck size={14} /> Home Delivery
            </span>
          </div>
          <div className="heroTrust">
            <External className="review" href={map}>
              <Star size={15} fill="currentColor" />
              {rating}
            </External>
            <i />
            <Link href="/visit/">
              <MapPin size={15} />
              Adampur, Bhagalpur
            </Link>
          </div>
        </div>

        <div className="heroVisual">
          <div className="heroPlatterStage">
            <div className="platterAura" aria-hidden="true" />

            <Link
              href="/mithai/"
              className="heroThaliMain"
              aria-label="Explore royal pure desi ghee mithai platter"
            >
              <span className="thaliRim" aria-hidden="true" />
              <Photo id="hero-royal" priority />
              <span className="thaliCaption">
                <span>Handcrafted Daily</span>
                <strong>Royal Ghee Mithai</strong>
              </span>
            </Link>

            {plateGems.map((gem) => (
              <Link
                key={gem.id}
                href="/mithai/"
                className={"heroGem " + gem.cls}
                aria-label={gem.label}
                title={gem.label}
              >
                <Photo id={gem.id} />
              </Link>
            ))}

            <a href="#craft" className="heroScrollInvite">
              <span className="invitePulse" aria-hidden="true">
                <ArrowDown size={15} />
              </span>
              <span className="inviteText">
                <strong>Scroll to discover</strong>
                <small>Watch the golden ghee pour</small>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
