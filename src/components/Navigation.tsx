"use client";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import {
  Search,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Navigation,
  ArrowUpRight,
} from "lucide-react";
import {
  pages,
  shop,
  hours,
  directions,
  tel,
  whatsapp,
  number,
} from "@/data/shop";
import { board, categories, sweets, extras } from "@/data/catalog";
import { CartTrigger, CartDrawer } from "@/features/commerce";
import { Crest, External, Modal, Photo, Status } from "./common";
const groups = [
  categories
    .slice(1)
    .map((c) => ({
      name: c,
      id: sweets.find((s) => s.category === c)!.id,
      url: "/mithai/?category=" + encodeURIComponent(c),
    })),
  ["Dosa", "Idli", "Sambhar Vada", "Chaat", "Lassi", "Dhokla"].map(
    (name, i) => ({
      name,
      id: [
        "masala-dosa",
        "idli-sambhar-vada",
        "idli-sambhar-vada",
        "rajkachori-chaat",
        "kulhad-lassi",
        "dhokla-laung-lata",
      ][i],
      url: "/chaat-dosa/#" + (i > 3 ? "snacks" : "menu"),
    }),
  ),
];
const picks = [
  sweets.map((s) => ({ name: s.name, id: s.id, url: "/mithai/?item=" + s.id })),
  board.map((b, i) => ({ ...b, url: "/chaat-dosa/#dish-" + i })),
];
const searchItems = [
  ...pages,
  ...picks.flat().map((s) => [s.name, s.url]),
  ...extras.map((s) => [s, "/chaat-dosa/#snacks"]),
];
export function Brand() {
  return (
    <Link href="/" className="brand">
      <Crest />
      <span>
        GHANGHOR<small lang="hi">घनघोर स्वीट्स</small>
      </span>
    </Link>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (
      reduced ||
      matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches
    )
      return;
    let disposed = false;
    let clear: () => void;
    import("lenis").then(({ default: Lenis }) => {
      if (disposed) return;
      const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.16,
        wheelMultiplier: 0.95,
        anchors: true,
      });
      function check() {
        if (document.hidden || document.querySelector("[role=dialog]"))
          lenis.stop();
        else lenis.start();
      }
      const observer = new MutationObserver(check);
      observer.observe(document.body, { childList: true });
      document.addEventListener("visibilitychange", check);
      check();
      clear = () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", check);
        lenis.destroy();
      };
    });
    return () => {
      disposed = true;
      clear?.();
    };
  }, [reduced]);
  const path = usePathname();
  return (
    <MotionConfig reducedMotion="user">
      <Header home={path === "/"} />
      {children}
    </MotionConfig>
  );
}
function Header({ home }: { home: boolean }) {
  const path = usePathname();
  const [panel, setPanel] = useState(""),
    [menu, setMenu] = useState(-1),
    [photo, show] = useState("kaju-katli"),
    [scrolled, scroll] = useState(false),
    [query, search] = useState("");
  function open(p: string) {
    setMenu(-1);
    setPanel(p);
    search("");
  }
  function focusMenu(e: React.KeyboardEvent, i: number) {
    if (i < 2 && e.key === "ArrowDown") {
      e.preventDefault();
      expand(i);
      requestAnimationFrame(() =>
        document.querySelector<HTMLAnchorElement>(".mega a")?.focus(),
      );
    }
  }
  function expand(i: number) {
    setMenu(i);
    if (i >= 0) show(picks[i][0].id);
  }
  const [prevPath, setPrevPath] = useState(path);
  if (prevPath !== path) {
    setPrevPath(path);
    setMenu(-1);
    setPanel("");
  }
  useEffect(() => {
    let ticking = false;
    const sync = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const next = window.scrollY > 48;
        scroll((prev) => (prev === next ? prev : next));
        ticking = false;
      });
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (document.activeElement?.closest(".mega"))
          document
            .querySelector<HTMLAnchorElement>(".navbar a[aria-expanded=true]")
            ?.focus();
        setMenu(-1);
      }
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    document.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("scroll", sync);
      document.removeEventListener("keydown", key);
    };
  }, []);
  const results = searchItems.filter(([name]) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <header
        className={
          (home ? "over dark" : "paper") +
          (scrolled ? " compact" : "") +
          (menu >= 0 ? " expanded" : "")
        }
        onMouseLeave={() => setMenu(-1)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setMenu(-1);
        }}
      >
        <div className="trust">
          <span>Adampur, Bhagalpur</span>
          <i />
          <span className="wide">
            Pure Desi Ghee Mithai &amp; Live Chaat Counter
          </span>
          <i className="wide" />
          <span>
            <Star size={13} fill="currentColor" /> {shop.rating} ({shop.reviews}{" "}
            Reviews)
          </span>
          <i className="wide" />
          <span className="wide">Open {hours}</span>
        </div>
        <div className="navbar">
          <Brand />
          <nav aria-label="Main">
            {pages.map(([name, url], i) => (
              <Link
                key={name}
                href={url}
                onClick={() => setMenu(-1)}
                data-menu={i}
                onKeyDown={(e) => focusMenu(e, i)}
                onFocus={() => expand(i < 2 ? i : -1)}
                onMouseEnter={() => expand(i < 2 ? i : -1)}
                aria-expanded={i < 2 ? menu === i : undefined}
              >
                {name}
                {i < 2 && <ChevronDown size={14} />}{" "}
                {path === url && (
                  <motion.span className="activeLine" layoutId="page" />
                )}
              </Link>
            ))}
          </nav>
          <div
            className="utilities"
            onFocus={() => setMenu(-1)}
            onMouseEnter={() => setMenu(-1)}
          >
            <button
              className="icon"
              aria-label="Search"
              onClick={() => open("Search")}
            >
              <Search />
            </button>
            <CartTrigger onOpen={() => open("Cart")} />
            <button
              className="icon wide"
              aria-label="Store hours and directions"
              onClick={() => open("Visit Adampur")}
            >
              <MapPin />
            </button>
            <button className="outlineBtn wide" onClick={() => open("Enquire")}>
              <MessageCircle size={18} />
              Enquire
            </button>
            <button
              className="icon hamburger"
              aria-label="Open menu"
              onClick={() => open("Menu")}
            >
              <span />
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menu >= 0 && (
            <motion.div
              className="mega"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              {[
                groups[menu],
                picks[menu].filter((_, i) =>
                  menu === 0 ? i < 5 : [0, 2, 5, 6, 10].includes(i),
                ),
              ].map((items, i) => (
                <div key={i}>
                  <p className="kicker">
                    {i ? "Signature picks" : "Browse the counter"}
                  </p>
                  {items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.url}
                      onMouseEnter={() => show(item.id)}
                      onFocus={() => show(item.id)}
                      onClick={() => setMenu(-1)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              ))}
              <div className="preview">
                <AnimatePresence>
                  <motion.div
                    key={photo}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Photo id={photo} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {panel === "Cart" ? (
        <CartDrawer close={() => open("")} />
      ) : panel ? (
        <Modal
          title={panel}
          close={() => open("")}
          kind={
            panel === "Menu"
              ? "curtain dark"
              : panel === "Search"
                ? "command"
                : ""
          }
        >
          {panel === "Menu" ? (
            <nav className="mobileNav">
              {[["Home", "/"], ...pages].map(([name, url], i) => (
                <Link key={name} href={url} onClick={() => open("")}>
                  {i === 1 || i === 2 ? (
                    <Photo id={i === 1 ? "kaju-katli" : "masala-dosa"} />
                  ) : null}
                  {name}
                  <ArrowUpRight />
                </Link>
              ))}
              <External href={whatsapp()}>WhatsApp enquiry</External>
            </nav>
          ) : panel === "Search" ? (
            <>
              <input
                type="search"
                aria-label="Search the menu"
                placeholder="Search sweets, dosa, gifting…"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
              <p aria-live="polite">{results.length} results</p>
              {results.map(([name, url]) => (
                <Link
                  className="result"
                  key={name}
                  href={url}
                  onClick={() => open("")}
                >
                  {name}
                  <ArrowUpRight size={18} />
                </Link>
              ))}
            </>
          ) : (
            <>
              <Status />
              <p>{shop.address}</p>
              <p>Daily · {hours}</p>
              {panel === "Enquire" ? (
                <>
                  <External className="btn" href={whatsapp()}>
                    Enquire on WhatsApp
                  </External>
                  <Link
                    className="textlink"
                    href="/gifting/#bulk"
                    onClick={() => open("")}
                  >
                    Wedding &amp; bulk enquiries <ArrowUpRight />
                  </Link>
                </>
              ) : (
                <External href={directions} className="btn">
                  Get directions
                </External>
              )}
              <a className="textlink" href={tel}>
                Call {number}
              </a>
            </>
          )}
        </Modal>
      ) : null}
      <div className="quick">
        <a href={tel}>
          <Phone />
          Call
        </a>
        <External className="route" href={directions}>
          <Navigation />
          Directions
        </External>
        <External className="wa" href={whatsapp()}>
          <MessageCircle />
          WhatsApp
        </External>
      </div>
    </>
  );
}
