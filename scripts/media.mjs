import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { imageSizeFromFile } from "image-size/fromFile";
const root = "public/images/";
const names = [
  "special-dosa",
  "paneer-dosa",
  "plain-dosa",
  "idli",
  "sambhar-vada",
  "cutlet-chaat",
  "samosa-chaat",
  "kachori-chaat",
  "cutlet",
  "namkeens",
  "rasmalai",
  "motichoor-laddu",
  "kadhai",
  "hero-royal",
  "ghee-jar-pour",
  "gift-box-4row",
  "gulab-jamun",
  "imarti-jalebi",
  "kaju-katli",
  "mango-sandesh",
  "malai-cup-pista",
  "malai-cup-anar",
  "shahi-toast",
  "chamcham-malai-chop",
  "gond-laddu",
  "kalakand-pista",
  "kulhad-dahi-rabri",
  "pure-desi-ghee",
  "masala-dosa",
  "rajkachori-chaat",
  "papdi-chaat",
  "idli-sambhar-vada",
  "kulhad-lassi",
  "dhokla-laung-lata",
  "samosa",
  "kachori",
  "dry-fruit-mawa",
  "almond-milk-cake",
  "kesar-barfi",
  "kadhai-ghewar-craft",
];
const entries = {};
async function record(id, path, source) {
  const available = existsSync(root + path);
  const { width, height } = available
    ? await imageSizeFromFile(root + path)
    : { width: 4, height: 5 };
  entries[id] = { src: "/images/" + path, width, height, source, available };
}
for (const name of names)
  await record(
    name,
    name + (name === "ghee-jar-pour" ? ".png" : ".webp"),
    "studio",
  );
for (const id of [
  "hero-royal",
  "kadhai-ghewar-craft",
  "gift-box-4row",
  "mango-malai-trio",
  "gulab-jamun-imarti",
  "sig-syrupy-icons",
  "sig-seasonal-sandesh",
]) {
  if (entries[id]) entries[id + "-webp"] = entries[id];
  if (existsSync(root + id + ".jpg") || !entries[id])
    await record(id, id + ".jpg", "studio");
}
await record("ghee-jar-story", "ghee-jar-pour.jpg", "studio");
await record("share", "hero-royal.jpg", "studio");
if (existsSync(root + "shop"))
  for (const file of readdirSync(root + "shop").sort()) {
    if (!/^[a-z0-9-]+\.(webp|jpe?g)$/i.test(file)) continue;
    const id = file.split(".")[0];
    await record(
      "shop-" + id,
      "shop/" + file,
      id.startsWith("maps-") ? "maps_verify_rights" : "owner",
    );
  }
writeFileSync(root + "manifest.json", JSON.stringify(entries, null, 2) + "\n");
