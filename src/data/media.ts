import manifest from "../../public/images/manifest.json";
import { z } from "zod";
const schema = z.object({
  src: z.string(),
  alt: z.string(),
  width: z.number(),
  height: z.number(),
  aspect: z.string(),
  objectPosition: z.string(),
  source: z.enum(["studio", "owner", "maps_verify_rights"]),
  available: z.boolean(),
  caption: z.string().optional(),
  cropNote: z.string().optional(),
});
export type Media = z.infer<typeof schema>;
const labels: Record<string, string> = {
  "ghee-jar-story": "A stream of ghee from a clear jar into a small bowl",
  kadhai: "Warm ghee in an iron kadhai",
  "mango-malai-trio": "Mango sandesh alongside anar and pista malai cups",
  "gulab-jamun-imarti": "Gulab jamun and imarti in brass dishes",
  "hero-royal":
    "Laddus, kaju katli, malai cups and gulab jamun on brass platters",
  "ghee-jar-pour": "Tilted jar of golden desi ghee",
  "gift-box-4row": "Four rows of assorted festive mithai",
  "malai-cup-anar": "Anar malai cup with pomegranate and saffron cream",
  "malai-cup-pista": "Pista malai cup with saffron cream",
  "dhokla-laung-lata": "Dhokla with mustard seeds",
  "kadhai-ghewar-craft": "Ghewar frying in a cast-iron kadhai",
  "sig-syrupy-icons": "Warm gulab jamun, golden imarti and crisp jalebi on antique brass platters",
  "sig-seasonal-sandesh": "Jardalu-inspired mango sandesh and saffron anar malai cups on a brass platter",
};
export const media: Record<string, Media> = Object.fromEntries(
  Object.entries(manifest).map(([id, m]) => {
    const name = id.replace(/^shop-/, "");
    const alt =
      labels[name] ||
      name.replaceAll("-", " ").replace(/^./, (s) => s.toUpperCase());
    return [
      id,
      schema.parse({
        ...m,
        alt,
        caption: alt,
        aspect:
          m.source === "studio"
            ? m.width + " / " + m.height
            : m.height > m.width
              ? "4 / 5"
              : "4 / 3",
        objectPosition: id === "hero-royal" ? "center center" : "50% 50%",
      }),
    ];
  }),
);
export const counter = Object.keys(media).filter(
  (id) => media[id].source === "owner" && media[id].available,
);
export const productPhoto = (id: string) =>
  counter.includes("shop-" + id) ? "shop-" + id : id;
