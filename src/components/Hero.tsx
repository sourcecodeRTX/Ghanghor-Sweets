"use client";
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  Star,
  MapPin,
  Leaf,
  Droplet,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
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
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const x = useMotionValue(0),
    y = useMotionValue(0);
  return (
    <section
      ref={ref}
      className="hero dark"
      onPointerMove={(e) => {
        if (!reduce && e.pointerType === "mouse") {
          x.set((e.clientX / window.innerWidth - 0.5) * 18);
          y.set((e.clientY / window.innerHeight - 0.5) * 14);
        }
      }}
    >
      <motion.div className="heroPhoto" style={{ x, y, scale }}>
        <Photo id="hero-royal" priority />
      </motion.div>
      <div className="shade" />
      <div className="seals">
        <Seal veg />
        <Seal />
      </div>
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
          Fresh chhena, slow-clarified desi ghee mithai, and an evening of live
          chaat &amp; dosa in Adampur.
        </p>
        <div className="actions">
          <Link
            href="/mithai/"
            className="btn gold"
            onPointerMove={(event) => {
              if (reduce || event.pointerType !== "mouse") return;
              const target = event.currentTarget,
                box = target.getBoundingClientRect();
              target.style.translate =
                (event.clientX - box.x - box.width / 2) * 0.055 +
                "px " +
                (event.clientY - box.y - box.height / 2) * 0.09 +
                "px";
            }}
            onPointerLeave={(event) => {
              event.currentTarget.style.translate = "";
            }}
          >
            Explore Mithai <ArrowRight size={19} />
          </Link>
          <Link className="ghost" href="/gifting/">
            Build a 4-Row Box <ArrowRight size={18} />
          </Link>
        </div>
      </div>
      <div className="heroBase">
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
      <a href="#craft" className="scrollCue">
        <span />
        Scroll to discover <ArrowDown size={15} />
      </a>
    </section>
  );
}
