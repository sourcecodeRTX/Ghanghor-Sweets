"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Tabs from "@radix-ui/react-tabs";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ZoomIn } from "lucide-react";
import { media, counter } from "@/data/media";
import { board, sweets, extras } from "@/data/catalog";
import { whatsapp } from "@/data/shop";
import { Photo, Modal, External } from "./common";
export function Gallery() {
  const [zoom, set] = useState("");
  const ids = counter.length
    ? counter
    : ["gift-box-4row", "gond-laddu", "malai-cup-pista", "malai-cup-anar"];
  return (
    <section className="band gallery">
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
      <div className="tiles">
        {ids.map((id) => (
          <button
            key={id}
            onClick={() => set(id)}
            aria-label={"Zoom " + media[id].alt}
          >
            <Photo id={id} />
            <ZoomIn />
          </button>
        ))}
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
export function Ledger({ sweet = false }: { sweet?: boolean }) {
  const rows = sweet
    ? sweets
        .slice(0, 6)
        .map((s) => ({ name: s.name, id: s.id, tag: s.category }))
    : board;
  const [index, set] = useState(0);
  useEffect(() => {
    const sync = () => {
      const match = /^#dish-(\d+)$/.exec(location.hash);
      if (!sweet && match && board[Number(match[1])]) set(Number(match[1]));
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [sweet]);
  const selected = rows[index];
  return (
    <div className="columns ledger" id="menu">
      <div>
        {rows.map((row, i) => (
          <button
            id={"dish-" + i}
            key={row.name}
            aria-pressed={index === i}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") set(i);
            }}
            onClick={() => set(i)}
            onFocus={() => set(i)}
          >
            <small>{String(i + 1).padStart(2, "0")}</small>
            {row.name}
            <span>{row.tag}</span>
            <ArrowUpRight size={18} />
          </button>
        ))}
      </div>
      <div className="dish">
        <div className="preview">
          <AnimatePresence>
            <motion.div
              key={selected.id}
              initial={{ opacity: 0.15 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
            >
              <Photo id={selected.id} />
            </motion.div>
          </AnimatePresence>
        </div>
        <h3>{selected.name}</h3>
        <External
          href={whatsapp(
            "Is " + selected.name + " available for takeaway today?",
          )}
        >
          Ask about takeaway
        </External>
      </div>
    </div>
  );
}
export function Worlds() {
  const [tab, set] = useState("Royal Mithai & Kulhad");
  return (
    <section className="band silk">
      <p className="kicker">The Adampur menu</p>
      <h2>Two sides of our counter</h2>
      <Tabs.Root value={tab} onValueChange={set}>
        <Tabs.List className="tabs" aria-label="Menus">
          {["Royal Mithai & Kulhad", "Live Chaat & Dosa"].map((t) => (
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
      <Link
        className="textlink"
        href={tab.startsWith("Royal") ? "/mithai/" : "/chaat-dosa/"}
      >
        See the full menu <ArrowRight />
      </Link>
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
          <External
            key={name}
            href={whatsapp("Is " + name + " available today?")}
            className="snack"
          >
            {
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
            }
            {name}
            <ArrowUpRight />
          </External>
        ))}
      </div>
    </section>
  );
}
