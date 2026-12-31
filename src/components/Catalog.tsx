"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Leaf, ArrowUpRight, MessageCircle } from "lucide-react";
import { sweets, tags, categories, type Sweet } from "@/data/catalog";
import { productPhoto } from "@/data/media";
import { whatsapp } from "@/data/shop";
import { Add, type WeightVariant } from "@/features/commerce";
import { External, Modal, Photo } from "./common";
export function Cards({
  list,
  select,
}: {
  list: Sweet[];
  select?: (s: Sweet) => void;
}) {
  return (
    <div className="catalog">
      {list.map((s) => (
        <article key={s.id} className="sweetCard">
          <button
            type="button"
            className="sweetCardBody"
            onClick={() => select?.(s)}
          >
            <Photo id={productPhoto(s.id)} />
            <div className="sweetCardMeta">
              <span className="productName">
                {s.name}
                <ArrowUpRight size={18} />
              </span>
              <span className="sweetTexture">{s.texture}</span>
            </div>
          </button>
          <div className="sweetCardActions">
            <span className="sweetCatPill">{s.category}</span>
            <Add
              name={s.name}
              weight={s.category === "Snacks & Savouries" ? "1 Plate" : "500g"}
              compact
            />
          </div>
        </article>
      ))}
    </div>
  );
}
function Quick({ s, close }: { s: Sweet; close: () => void }) {
  const [weight, set] = useState<WeightVariant>("500g");
  const sizes: WeightVariant[] = ["250g", "500g", "1kg"];
  return (
    <Modal title={s.name} close={close} kind="drawer">
      <Photo id={productPhoto(s.id)} />
      <p className="veg">
        <Leaf size={17} /> Vegetarian · {s.texture}
      </p>
      <p>{s.note}</p>
      <p>
        <strong>Typical ingredients</strong>
        <br />
        {s.ingredients}
      </p>
      <small>
        Please confirm allergens, recipe and current price with the counter.
      </small>
      <div className="choices">
        {sizes.map((w) => (
          <button aria-pressed={w === weight} key={w} onClick={() => set(w)}>
            {w}
          </button>
        ))}
      </div>
      <External
        className="btn"
        href={whatsapp(
          "Please confirm the price and availability of " +
            weight +
            " of " +
            s.name +
            " for pickup.",
        )}
      >
        <MessageCircle />
        Enquire on WhatsApp
      </External>
      <Add name={s.name} weight={weight} />
    </Modal>
  );
}
function Filter({ group, item }: { group: string; item: string }) {
  const [cat, choose] = useState(group),
    [tag, mark] = useState(""),
    [query, search] = useState(""),
    [active, set] = useState(sweets.find((s) => s.id === item));
  const list = sweets.filter(
    (s) =>
      (cat === "All" || s.category === cat) &&
      (!tag || s.tags.includes(tag)) &&
      [s.name, s.category, s.ingredients]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  function clear() {
    choose("All");
    mark("");
    search("");
  }
  useEffect(() => {
    if (item) window.scrollTo(0, 0);
  }, [item]);
  return (
    <>
      <div className="choices">
        {categories.map((c) => (
          <button key={c} aria-pressed={c === cat} onClick={() => choose(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="filterrow">
        <label>
          <Search size={20} />
          <input
            type="search"
            placeholder="Search mithai…"
            aria-label="Search mithai"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <div className="choices tags">
          {tags.map((t) => (
            <button
              key={t}
              aria-pressed={t === tag}
              onClick={() => mark(tag === t ? "" : t)}
            >
              {t}
            </button>
          ))}
        </div>
        <span aria-live="polite">{list.length} items</span>
      </div>
      {list.length ? (
        <Cards list={list} select={set} />
      ) : (
        <p>
          No sweets match —{" "}
          <button className="textlink" onClick={clear}>
            Clear filters
          </button>
        </p>
      )}
      {active && (
        <Quick
          s={active}
          close={() => {
            set(undefined);
            if (item) history.replaceState(null, "", "/mithai/");
          }}
        />
      )}
    </>
  );
}
export function Catalog() {
  const params = useSearchParams();
  const cat = params.get("category") || "All";
  return (
    <Filter
      key={params.toString()}
      group={categories.includes(cat) ? cat : "All"}
      item={params.get("item") || ""}
    />
  );
}
