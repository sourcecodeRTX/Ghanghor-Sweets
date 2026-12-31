"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { boxed } from "@/data/catalog";
import { whatsapp } from "@/data/shop";
import { Crest, Photo, External } from "./common";
import { Add, type WeightVariant } from "@/features/commerce";
export function GiftFeature() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const angle = useTransform(scrollYProgress, [0.1, 0.86], [0, 105]);
  return (
    <section className="band dark columns gift" ref={ref}>
      <div className="hinge">
        <Photo id="gift-box-4row" />
        <motion.div className="lid" style={{ rotateX: angle }}>
          <Crest />
          GHANGHOR
        </motion.div>
      </div>
      <div>
        <p className="kicker">The Royal Gift Box</p>
        <h2>
          Four rows, <em>your way.</em>
        </h2>
        <p>
          Pick a favourite for everyone, from silver-leaf kaju katli to saffron
          barfi. We’ll help you plan for Chhath, weddings and family visits.
        </p>
        <Link className="btn gold" href="/gifting/">
          Build a 4-Row Box <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
const sizes: WeightVariant[] = ["500g", "1kg", "Wedding / Corporate Bulk"];
export function Composer() {
  const [ids, set] = useState([
    "dry-fruit-mawa",
    "almond-milk-cake",
    "kaju-katli",
    "kesar-barfi",
  ]);
  const [weight, size] = useState<WeightVariant>("1kg");
  const rows = ids.map((id) => boxed.find((s) => s.id === id)!);
  const message =
    "I’d like a 4-Row Royal Box (" +
    weight +
    ").\n" +
    rows.map((s, i) => "Row " + (i + 1) + " — " + s.name).join("\n") +
    "\nPlease confirm the price and pickup time.";
  return (
    <section className="columns compose">
      <div className="hinge box">
        {rows.map((s, i) => (
          <div className="slot" key={i}>
            {Array.from({ length: 5 }, (_, j) => (
              <Photo key={j} id={s.id} />
            ))}
          </div>
        ))}
        <div className="lid">
          <Crest />
          GHANGHOR
        </div>
      </div>
      <div>
        {rows.map((s, i) => (
          <label className="rowselect" key={i}>
            Row {i + 1}
            <select
              value={s.id}
              onChange={(e) =>
                set(ids.map((id, j) => (j === i ? e.target.value : id)))
              }
            >
              {boxed.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>
        ))}
        <div className="choices">
          {sizes.map((w) => (
            <button key={w} onClick={() => size(w)} aria-pressed={weight === w}>
              {w}
            </button>
          ))}
        </div>
        <p className="kicker">WhatsApp preview</p>
        <p className="message" aria-live="polite">
          Namaste Ghanghor Sweets! {message}
        </p>
        <External className="btn" href={whatsapp(message)}>
          <MessageCircle />
          Enquire on WhatsApp
        </External>
        <Add name={rows.map((s) => s.name).join(", ")} weight={weight} />
      </div>
    </section>
  );
}
export function Bulk() {
  const [name, setName] = useState(""),
    [qty, setQty] = useState(""),
    [occasion, setOccasion] = useState(""),
    [tried, trySend] = useState(false);
  const errors = [
    name.trim().length < 2 ? "Please enter your name." : "",
    !Number.isSafeInteger(+qty) || +qty < 1
      ? "Enter a whole number of boxes."
      : "",
    occasion.trim().length < 3 ? "Add an occasion and preferred date." : "",
  ];
  const text =
    "My name is " +
    name.trim() +
    ". I would like " +
    qty +
    " gift boxes for " +
    occasion.trim() +
    ". Please share options and pricing.";
  return (
    <section className="band silk columns" id="bulk">
      <div>
        <p className="kicker">Weddings · Tilak · Corporate</p>
        <h2>Gifting in quantity</h2>
        <p>
          Share your plans with the shop. You’ll review and send your enquiry in
          WhatsApp.
        </p>
      </div>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          trySend(true);
          if (!errors.some(Boolean))
            window.open(whatsapp(text), "_blank", "noopener,noreferrer");
        }}
      >
        {["Your name", "Number of boxes", "Occasion and date"].map(
          (label, i) => (
            <label key={i}>
              {label}
              <input
                required
                maxLength={i === 2 ? 180 : 60}
                inputMode={i === 1 ? "numeric" : "text"}
                value={[name, qty, occasion][i]}
                onChange={(e) =>
                  [setName, setQty, setOccasion][i](e.target.value)
                }
              />
              {tried && errors[i] && <small role="alert">{errors[i]}</small>}
            </label>
          ),
        )}
        <button className="btn">
          Continue to WhatsApp <ArrowRight />
        </button>
      </form>
    </section>
  );
}
