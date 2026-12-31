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
import { Photo } from "../common";
import { gheeConfig } from "./gheeConfig";
const Canvas = dynamic(() => import("./Canvas"), { ssr: false });
const chapters = [
  "Slow-clarified desi ghee",
  "The golden pour",
  "Fresh kadhai craft",
  "Shaped & garnished daily",
];
const descriptions = [
  "Milk fat slowly turns clear, taking on a warm, nutty aroma.",
  "A ribbon of golden ghee meets the heat of the iron kadhai.",
  "Batter bubbles into delicate rings. Warm syrup settles into each fold.",
  "Silver leaf, a sliver of pista, a swirl of cream. Each sweet has its own finishing touch.",
];
const finished = ["mango-sandesh", "kaju-katli", "malai-cup-anar"];
function Still() {
  return (
    <section className="band dark still" id="craft">
      <p className="kicker">Our ghee craft</p>
      <h2>The Living Golden Pour</h2>
      <div>
        {["ghee-jar-story", "kadhai-ghewar-craft", "mango-malai-trio"].map(
          (id, i) => (
            <article key={id}>
              <Photo id={id} />
              <h3>{chapters[[0, 2, 3][i]]}</h3>
              <p>{descriptions[[0, 2, 3][i]]}</p>
            </article>
          ),
        )}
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
  const y = useTransform(opacity, [0, 1], [56, 0]);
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
    stiffness: 120,
    damping: 24,
    mass: 0.4,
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
      { rootMargin: "400px" },
    );
    observer.observe(ref.current!);
    const off = p.on("change", (v) =>
      set(v < 0.12 ? 0 : v < 0.42 ? 1 : v < 0.68 ? 2 : 3),
    );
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
    const el = ref.current!;
    window.scrollTo({
      top:
        window.scrollY +
        el.getBoundingClientRect().top +
        (el.offsetHeight - innerHeight) * [0, 0.35, 0.63, 0.99][i],
      behavior: "smooth",
    });
  }
  return (
    <section className="pour dark" id="craft" ref={ref}>
      <div className="pin">
        <div className="narrative">
          <p className="kicker">The Living Golden Pour</p>
          <div key={at}>
            <h2>{chapters[at]}</h2>
            <p>{descriptions[at]}</p>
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
              key={c}
              aria-label={c}
              aria-current={at === i}
              onClick={() => jump(i)}
            >
              0{i + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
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
