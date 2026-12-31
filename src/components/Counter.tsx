"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Tabs from "@radix-ui/react-tabs";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { media, counter } from "@/data/media";
import { board, sweets, extras } from "@/data/catalog";
import { whatsapp } from "@/data/shop";
import { Add, type WeightVariant } from "@/features/commerce";
import { Photo, Modal, External } from "./common";

const galleryMeta: Record<string, { name: string; weight: WeightVariant }> = {
  "gift-box-4row": { name: "4-Row Royal Gift Box", weight: "1kg" },
  "gond-laddu": { name: "Gond Laddu", weight: "500g" },
  "malai-cup-pista": { name: "Pista Malai Cup", weight: "500g" },
  "malai-cup-anar": { name: "Anar Malai Cup", weight: "500g" },
};

export function Gallery() {
  const [zoom, set] = useState("");
  const ids = counter.length
    ? counter
    : ["gift-box-4row", "gond-laddu", "malai-cup-pista", "malai-cup-anar"];

  return (
    <section className="band gallery">
      <div className="sectionHead">
        <div>
          <p className="kicker">
            {counter.length
              ? "From the shop"
              : "Studio illustrations · serving suggestions"}
          </p>
          <h2>
            {counter.length
              ? "Inside Our Adampur Counter"
              : "At the Adampur counter"}
          </h2>
        </div>
        <Link href="/mithai/" className="textlink">
          Browse all mithai <ArrowRight size={18} />
        </Link>
      </div>
      <div className="tiles">
        {ids.map((id) => {
          const item = galleryMeta[id] || {
            name: media[id].caption || media[id].alt,
            weight: "500g" as WeightVariant,
          };
          return (
            <article key={id} className="tileCard">
              <button
                type="button"
                className="tileImageBtn"
                onClick={() => set(id)}
                aria-label={"View " + media[id].alt}
              >
                <Photo id={id} />
              </button>
              <div className="tileInfo">
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.weight}</span>
                </div>
                <Add
                  name={item.name}
                  weight={item.weight}
                  compact
                  label="Add"
                />
              </div>
            </article>
          );
        })}
      </div>
      {zoom && (
        <Modal
          kind="lightbox"
          title={media[zoom].caption || media[zoom].alt}
          close={() => set("")}
        >
          <Photo id={zoom} />
        </Modal>
      )}
    </section>
  );
}

type MenuItem = {
  num: string;
  name: string;
  id: string;
  tag: string;
  note: string;
  group: string;
  weight: WeightVariant;
};

export function Ledger({ sweet = false }: { sweet?: boolean }) {
  const allRows: MenuItem[] = sweet
    ? sweets.slice(0, 8).map((s, i) => ({
        num: String(i + 1).padStart(2, "0"),
        name: s.name,
        id: s.id,
        tag: s.category,
        note: s.note,
        group: s.category,
        weight: "500g",
      }))
    : board.map((b, i) => ({
        num: String(i + 1).padStart(2, "0"),
        name: b.name,
        id: b.id,
        tag: b.tag,
        note: b.note,
        group: b.group,
        weight: "1 Plate",
      }));

  const filters = sweet
    ? ["All"]
    : ["All", "South Indian", "Live Chaat"];

  const [filter, setFilter] = useState("All");
  const rows =
    filter === "All" ? allRows : allRows.filter((r) => r.group === filter);
  const [selectedId, setSelectedId] = useState(allRows[0].id);

  useEffect(() => {
    const sync = () => {
      const match = /^#dish-(\d+)$/.exec(location.hash);
      if (!sweet && match && board[Number(match[1])]) {
        setFilter("All");
        setSelectedId(board[Number(match[1])].id);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [sweet]);

  const selected = rows.find((r) => r.id === selectedId) || rows[0];

  return (
    <div className="digitalMenuWrap" id="menu">
      <div className="digitalMenuCard">
        <div className="digitalMenuHead">
          <div className="digitalMenuTitle">
            <span className="menuPill">
              <UtensilsCrossed size={14} /> Digital Menu Card
            </span>
            <h3>
              {sweet ? "Ghanghor Mithai Selection" : "Ghanghor Sweets · Live Menu"}
            </h3>
            <p>
              Tap or hover any dish below to preview its photo and add it to
              your order cart.
            </p>
          </div>
          {!sweet && (
            <div className="menuFilterPills" role="group" aria-label="Filter dishes">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => {
                    setFilter(f);
                    const nextRows =
                      f === "All"
                        ? allRows
                        : allRows.filter((r) => r.group === f);
                    if (nextRows.length) setSelectedId(nextRows[0].id);
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="ledger columns">
          <div className="menuList" role="listbox" aria-label="Menu dishes">
            {rows.map((row) => {
              const active = selected.id === row.id;
              return (
                <motion.div
                  layout="position"
                  key={row.id}
                  id={"dish-" + (Number(row.num) - 1)}
                  className={"menuRow" + (active ? " active" : "")}
                >
                  {active && (
                    <motion.span
                      layoutId={sweet ? "activeSweetRow" : "activeBoardRow"}
                      className="menuRowBg"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <button
                    type="button"
                    className="menuRowBtn"
                    aria-pressed={active}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setSelectedId(row.id);
                    }}
                    onClick={() => setSelectedId(row.id)}
                    onFocus={() => setSelectedId(row.id)}
                  >
                    <small className="menuNum">{row.num}</small>
                    <span className="menuDishCopy">
                      <strong className="menuDishName">{row.name}</strong>
                      <span className="menuDishTag">{row.tag}</span>
                    </span>
                    <ArrowUpRight size={17} className="menuArrow" />
                  </button>
                </motion.div>
              );
            })}
          </div>

          <div className="dishPreviewPanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                className="dishCard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="preview">
                  <Photo id={selected.id} />
                  <span className="dishBadge">
                    <Sparkles size={12} /> {selected.tag}
                  </span>
                </div>
                <div className="dishCardBody">
                  <div className="dishCardTop">
                    <small>Item #{selected.num}</small>
                    <span>{selected.group}</span>
                  </div>
                  <h3>{selected.name}</h3>
                  <p>{selected.note}</p>
                  <div className="dishActions">
                    <Add name={selected.name} weight={selected.weight} />
                    <External
                      className="outlineBtn"
                      href={whatsapp(
                        "Is " + selected.name + " available for takeaway today?",
                      )}
                    >
                      <MessageCircle size={16} />
                      Ask Today
                    </External>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Worlds() {
  const [tab, set] = useState("Live Chaat & Dosa");
  return (
    <section className="band silk">
      <div className="sectionHead">
        <div>
          <p className="kicker">The Adampur digital menu</p>
          <h2>Two sides of our counter</h2>
        </div>
        <Link
          className="textlink"
          href={tab.startsWith("Royal") ? "/mithai/" : "/chaat-dosa/"}
        >
          See the full menu <ArrowRight size={18} />
        </Link>
      </div>
      <Tabs.Root value={tab} onValueChange={set}>
        <Tabs.List className="tabs" aria-label="Menus">
          {["Live Chaat & Dosa", "Royal Mithai & Kulhad"].map((t) => (
            <Tabs.Trigger value={t} key={t}>
              {t}
              {tab === t && (
                <motion.span layoutId="counter" className="activeLine" />
              )}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs.Content value={tab}>
          <Ledger key={tab} sweet={tab.startsWith("Royal")} />
        </Tabs.Content>
      </Tabs.Root>
    </section>
  );
}

export function Extras() {
  return (
    <section className="band silk" id="snacks">
      <p className="kicker">Alongside the live counter</p>
      <h2>Snacks &amp; sips</h2>
      <div className="snacks">
        {extras.map((name, i) => (
          <article key={name} className="snackCard">
            <div className="snackLeft">
              <Photo
                id={
                  [
                    "kachori",
                    "samosa",
                    "dhokla-laung-lata",
                    "cutlet",
                    "kulhad-lassi",
                    "namkeens",
                  ][i]
                }
              />
              <div>
                <strong>{name}</strong>
                <span>Fresh counter snack</span>
              </div>
            </div>
            <Add name={name} weight="1 Plate" compact label="Add" />
          </article>
        ))}
      </div>
    </section>
  );
}
