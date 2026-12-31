import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  Star,
  MapPin,
  Leaf,
  Droplet,
  Truck,
  Utensils,
} from "lucide-react";
import { shop, map } from "@/data/shop";
import { rating } from "@/data/reviews";
import { Photo, External } from "./common";

function Seal({ veg = false }: { veg?: boolean }) {
  const id = veg ? "veg" : "ghee";
  return (
    <svg
      viewBox="0 0 86 86"
      role="img"
      aria-label={veg ? "100% Pure Veg" : "Pure Desi Ghee"}
    >
      <g stroke="currentColor" fill="none">
        <circle cx="43" cy="43" r="41" />
        <circle cx="43" cy="43" r="26" strokeWidth=".6" />
      </g>
      <defs>
        <path id={id + "top"} d="M10 44a33 33 0 1 1 66 0" />
        <path id={id + "bot"} d="M6 42a37 37 0 0 0 74 0" />
      </defs>
      <g
        fill="currentColor"
        textAnchor="middle"
        fontSize="9"
        letterSpacing="1.8"
        fontWeight="600"
      >
        <text>
          <textPath href={"#" + id + "top"} startOffset="50%">
            {veg ? "100%" : "PURE DESI"}
          </textPath>
        </text>
        <text>
          <textPath href={"#" + id + "bot"} startOffset="50%">
            {veg ? "PURE VEG" : "GHEE"}
          </textPath>
        </text>
        <path d="m10 40 3 3-3 3-3-3zm66 0 3 3-3 3-3-3z" />
      </g>
      {veg ? (
        <Leaf x="29" y="29" size="28" />
      ) : (
        <Droplet x="29" y="29" size="28" />
      )}
    </svg>
  );
}

const orbitMithai = [
  { id: "kaju-katli", label: "Kaju Katli", cls: "orb1" },
  { id: "gulab-jamun", label: "Gulab Jamun", cls: "orb2" },
  { id: "malai-cup-pista", label: "Pista Malai", cls: "orb3" },
  { id: "mango-sandesh", label: "Mango Sandesh", cls: "orb4" },
  { id: "rasmalai", label: "Rasmalai", cls: "orb5" },
  { id: "malai-cup-anar", label: "Anar Malai", cls: "orb6" },
];

export default function Hero() {
  return (
    <section className="hero dark">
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
            Fresh chhena, slow-clarified desi ghee mithai, crispy samosa &amp;
            kachori, and live chaat &amp; dosa — enjoy at our spacious Adampur
            tables or order online for home delivery.
          </p>
          <div className="actions">
            <Link href="/mithai/" className="btn gold">
              Explore Mithai <ArrowRight size={19} />
            </Link>
            <Link className="ghost" href="/gifting/">
              Build a 4-Row Box <ArrowRight size={18} />
            </Link>
          </div>
          <div className="heroPills">
            <span>
              <Utensils size={14} /> Comfortable Dine-In Seating
            </span>
            <span>
              <Truck size={14} /> Home Delivery Available
            </span>
          </div>
          <div className="heroTrust">
            <External className="review" href={map}>
              <Star size={16} fill="currentColor" />
              {rating}
            </External>
            <i />
            <Link href="/visit/">
              <MapPin size={17} />
              Adampur, Bhagalpur
            </Link>
          </div>
        </div>

        <div className="heroVisual">
          <div className="mithaiOrbit">
            <div className="orbitGlow" aria-hidden="true" />
            <Link
              href="/mithai/"
              className="orbitCenter"
              aria-label="Explore signature motichoor laddu and royal mithai"
            >
              <Photo id="motichoor-laddu" priority />
            </Link>
            {orbitMithai.map((item) => (
              <Link
                key={item.id}
                href={"/mithai/?item=" + item.id}
                className={"orbitNode " + item.cls}
                title={item.label}
                aria-label={"View " + item.label}
              >
                <Photo id={item.id} priority />
              </Link>
            ))}
            <div className="orbitSeals">
              <Seal veg />
              <Seal />
            </div>
          </div>
        </div>
      </div>

      <a href="#craft" className="scrollCue">
        <span />
        Scroll to discover <ArrowDown size={15} />
      </a>
    </section>
  );
}
