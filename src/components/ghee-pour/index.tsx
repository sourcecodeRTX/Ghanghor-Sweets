"use client";
import dynamic from "next/dynamic";
import {
  Component,
  type ReactNode,
  useCallback,
  useState,
  useRef,
  useEffect,
} from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Flame, Droplets, Sparkles, Clock } from "lucide-react";
import { Photo } from "../common";
import { gheeConfig } from "./gheeConfig";

const Canvas = dynamic(() => import("./Canvas"), { ssr: false });

const chapters = [
  {
    step: "Step 01",
    title: "Slow-clarified desi ghee",
    summary:
      "We start with pure milk butter and warm it slowly. As the water cooks away, the butter turns clear, golden and deeply aromatic — the base behind our rich laddus and barfis.",
    highlight: "Pure milk fat · Nutty aroma · No rushed boiling",
  },
  {
    step: "Step 02",
    title: "The golden pour",
    summary:
      "Warm desi ghee is poured gently into a seasoned iron kadhai. Keeping the heat steady lets sweets cook evenly without burning, giving every bite a clean, warm flavour.",
    highlight: "Steady flame · Iron kadhai · Even heat",
  },
  {
    step: "Step 03",
    title: "Fresh kadhai craft",
    summary:
      "From crisp honeycomb ghewar to soft gulab jamun, sweets meet the warm kadhai in small daily batches and soak in light cardamom syrup while still fresh.",
    highlight: "Small batches · Light sugar syrup · Crisp outside",
  },
  {
    step: "Step 04",
    title: "Shaped & garnished daily",
    summary:
      "Every tray is finished by hand with care — roasted pistachio, saffron cream, juicy pomegranate pearls or thin silver leaf — ready to share with your family.",
    highlight: "Hand-finished · Fresh toppings · Ready daily",
  },
] as const;

const finished = ["mango-sandesh", "kaju-katli", "malai-cup-anar"];

const craftCards = [
  {
    num: "01",
    id: "ghee-jar-story",
    title: "Slow-Clarified Desi Ghee",
    desc: "Butter is heated slowly until the moisture fades and a clear, golden ghee with a warm nutty smell is left behind.",
    note: "Best felt in Gond Laddu & Motichoor Laddu",
    icon: Droplets,
  },
  {
    num: "02",
    id: "kadhai-ghewar-craft",
    title: "Cooked Fresh in Iron Kadhai",
    desc: "Small batches bubble steadily in warm ghee so textures stay crisp outside and tender inside, never heavy or greasy.",
    note: "Ask at the counter for warm evening batches",
    icon: Flame,
  },
  {
    num: "03",
    id: "mango-malai-trio",
    title: "Finished by Hand Everyday",
    desc: "Fresh chhena cups, kesar cream swirls, pistachio slivers and seasonal mango sandesh are garnished cleanly every morning.",
    note: "Call ahead to check chilled chhena trays",
    icon: Sparkles,
  },
];

function CraftCards() {
  return (
    <div className="craftBand dark">
      <div className="craftHeader">
        <div>
          <p className="kicker">Simple &amp; pure process</p>
          <h2>How our ghee mithai is made</h2>
        </div>
        <p className="craftIntro">
          Good sweets do not need complicated words. Here is how milk, time and
          careful heat turn into the trays you see at our Adampur counter.
        </p>
      </div>
      <div className="craftGrid">
        {craftCards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.num} className="craftCard">
              <div className="craftCardMedia">
                <Photo id={card.id} />
                <span className="craftStepTag">
                  <Icon size={14} /> Step {card.num}
                </span>
              </div>
              <div className="craftCardBody">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <div className="craftCardFoot">
                  <Clock size={14} />
                  <span>{card.note}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function Still() {
  return (
    <section className="band dark still" id="craft">
      <p className="kicker">Our ghee craft</p>
      <h2>The Living Golden Pour</h2>
      <p className="craftLead">
        From slow-simmered milk butter to warm iron kadhais and hand-garnished
        trays — every step is kept honest, clean and easy to taste.
      </p>
      <div className="craftGrid">
        {craftCards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.num} className="craftCard">
              <div className="craftCardMedia">
                <Photo id={card.id} />
                <span className="craftStepTag">
                  <Icon size={14} /> Step {card.num}
                </span>
              </div>
              <div className="craftCardBody">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <div className="craftCardFoot">
                  <Clock size={14} />
                  <span>{card.note}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Still /> : this.props.children;
  }
}

function Jewel({ index, p }: { index: number; p: MotionValue<number> }) {
  const start = 0.67 + index * 0.046;
  const opacity = useTransform(p, [start, start + 0.15], [0, 1]);
  const y = useTransform(opacity, [0, 1], [48, 0]);
  return (
    <motion.figure style={{ opacity, y }}>
      <Photo id={finished[index]} />
      <figcaption>
        {["Mango Sandesh", "Kaju Katli", "Anar Malai Cup"][index]}
      </figcaption>
    </motion.figure>
  );
}

function Stage({ fallback }: { fallback: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.3,
  });
  const [at, set] = useState(0);
  const [near, load] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          load(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" },
    );
    if (ref.current) observer.observe(ref.current);
    const off = p.on("change", (v) => {
      const next = v < 0.14 ? 0 : v < 0.42 ? 1 : v < 0.68 ? 2 : 3;
      set((prev) => (prev === next ? prev : next));
    });
    return () => {
      off();
      observer.disconnect();
    };
  }, [p]);

  const y = useTransform(p, [0, 0.12], ["-7%", "0%"]);
  const opacity = useTransform(p, [0.42, 0.55], [1, 0]);
  const reveal = useTransform(
    p,
    [0.425, 0.59],
    ["circle(0% at 50% 73%)", "circle(93% at 50% 73%)"],
  );
  const pan = useTransform(p, [0.535, 0.63], [1, 0]);
  const dissolve = useTransform(p, [0.66, 0.76], [1, 0]);

  function jump(i: number) {
    const el = ref.current;
    if (!el) return;
    window.scrollTo({
      top:
        window.scrollY +
        el.getBoundingClientRect().top +
        (el.offsetHeight - innerHeight) * [0, 0.34, 0.62, 0.99][i],
      behavior: "smooth",
    });
  }

  const current = chapters[at];

  return (
    <div id="craft">
      <section className="pour dark" ref={ref}>
        <div className="pin">
          <div className="narrative">
            <div className="narrativeBox">
              <div className="narrativeMeta">
                <span className="kicker">The Living Golden Pour</span>
                <span className="stepBadge">{current.step} / 04</span>
              </div>
              <div key={at} className="narrativeContent">
                <h2>{current.title}</h2>
                <p>{current.summary}</p>
                <div className="narrativeHighlight">{current.highlight}</div>
              </div>
              <div className="stepPills" aria-label="Craft stages">
                {chapters.map((c, i) => (
                  <button
                    key={c.title}
                    type="button"
                    aria-current={at === i}
                    onClick={() => jump(i)}
                  >
                    0{i + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="artwork">
            {!gheeConfig.USE_FRAME_SEQUENCE && (
              <>
                <motion.div className="bowl" style={{ opacity }}>
                  <Photo id="kadhai" />
                </motion.div>
                <motion.div
                  className="reveal"
                  style={{ clipPath: reveal, opacity: dissolve }}
                >
                  <Photo id="gulab-jamun-imarti" className="syrup" />
                  <motion.div className="pan" style={{ opacity: pan }}>
                    <Photo id="kadhai-ghewar-craft" />
                  </motion.div>
                </motion.div>
                <motion.div className="vessel" style={{ opacity, y }}>
                  <Photo id="ghee-jar-pour" />
                </motion.div>
                <div className="jewels">
                  {finished.map((id, i) => (
                    <Jewel key={id} index={i} p={p} />
                  ))}
                </div>
              </>
            )}
            {near && <Canvas progress={p} fallback={fallback} />}
          </div>

          <div className="rail">
            {chapters.map((c, i) => (
              <button
                key={c.title}
                type="button"
                aria-label={c.title}
                aria-current={at === i}
                onClick={() => jump(i)}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>
      </section>
      <CraftCards />
    </div>
  );
}

export default function Pour() {
  const [mode, set] = useState(false);
  const fallback = useCallback(() => set(false), []);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      set(
        !query.matches &&
          (gheeConfig.USE_FRAME_SEQUENCE || !!window.WebGL2RenderingContext),
      );
    }
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return (
    <Boundary>{mode ? <Stage fallback={fallback} /> : <Still />}</Boundary>
  );
}
