# Image replacement guide
Replace like-named files in public/images and rebuild. Generated studio illustrations are food styling references. Only use photos of actual counter stock in public/images/shop. Never overwrite legacy hero-royal.jpg, ghee-jar-pour.jpg, kadhai-ghewar-craft.jpg, gift-box-4row.jpg, mango-malai-trio.jpg or gulab-jamun-imarti.jpg. The hero JPG also serves as social preview. Prefer WebP ≤350 KB for hero and ≤180 KB per card. Preserve skin, food and metal texture. Strip GPS and remove Maps buttons, status bars, timestamps, shoes and floor edges before use. Obtain written permission from customer photographers. Do not publish screenshots.
## Studio prompts
Prefix each subject below with this direction. Shoot a photorealistic 50mm DSLR food still, 85mm macro for close details, warm tungsten window side light, deep espresso shadows, glossy natural ingredients, slight handmade imperfections, walnut table, deep wine silk and antique hammered brass. Keep center 75% clear of cropping. No text, sparkles, neon, synthetic surfaces or watermarks. Use 1200×1500 (4:5) unless otherwise specified.
  1. `hero-royal.webp` (`16:9`, `2400×1350`, **subject on RIGHT 58%, dark crimson-mahogany shadow LEFT 42%**)
  2. `ghee-jar-pour.png` (`3:4`, transparent PNG, tilted antique brass/glass jar of golden desi ghee for the scroll pour head)
  3. `kadhai-ghewar-craft.webp` (`4:3`, cast-iron kadhai with golden ghewar frying in bubbling pure ghee, deep moody espresso lighting)
  4. `gulab-jamun.webp` (`4:5`, warm mahogany gulab jamun glistening in cardamom syrup in hammered brass katori)
  5. `imarti-jalebi.webp` (`4:5`, glossy golden-amber concentric imarti/jalebi spirals piled fresh)
  6. `kaju-katli.webp` (`4:5`, silver-varq diamond kaju katli stacked on dark walnut/stone)
  7. `mango-sandesh.webp` (`4:5`, sculpted Bhagalpur Jardalu mango-shaped mawa sandesh with blush cheek, tiny green leaf & clove stem)
  8. `malai-cup-pista.webp` & `malai-cup-anar.webp` (`4:5`, white chenna cups with kesar cream rosette ringed by crushed green pista / fresh ruby pomegranate arils)
  9. `shahi-toast.webp` (`4:5`, golden toast topped with snowy grated khoya/coconut & pistachio dust)
  10. `chamcham-malai-chop.webp` (`4:5`, oval cream chamcham studded with half almonds, pista & saffron slash)
  11. `gond-laddu.webp` (`4:5`, earthy toasted round gond/besan/atta laddus on matte brass tray)
  12. `kalakand-pista.webp` (`4:5`, granular white milk barfi/kalakand garnished with slivered pistachio)
  13. `kulhad-dahi-rabri.webp` (`4:5`, hand-thrown terracotta kulhads filled with creamy dahi & saffron-pista rabri)
  14. `gift-box-4row.webp` (`16:10`, gold-partitioned 4-row box: dry-fruit mawa cups · almond milk cake · silver kaju katli · kesar barfi)
  15. `pure-desi-ghee.webp` (`4:5`, molten golden desi ghee pouring from small brass spoon into glass jar on dark wood)
  16. `masala-dosa.webp`, `rajkachori-chaat.webp`, `papdi-chaat.webp`, `idli-sambhar-vada.webp`, `kulhad-lassi.webp`, `dhokla-laung-lata.webp` (`4:3` / `4:5`, warm restaurant-editorial lighting on dark slate/brass)

For the food board use 1200×900 (4:3). Center each dish against dark slate. Show a crisp dosa roll with chutneys, puffed rajkachori, papdi with sev and yoghurt, idli with sambhar vada, frothy clay-cup lassi, mustard seed dhokla, samosa.webp (golden triangle pastry) and kachori.webp (round khasta pastry). Also shoot dry-fruit-mawa.webp (almond cashew cups), almond-milk-cake.webp (caramel milk squares) and kesar-barfi.webp (saffron slabs) in portrait. Gift box target 1600×1000, pan target 1600×1200. Keep jar lip aligned with the stream when replacing.
## Google Flow frames
Use a fixed camera and dark background with a central stream. Export 120 frames from five seconds with `mkdir -p public/frames/ghee-pour && ffmpeg -i ghee-pour.mp4 -vf fps=24,scale=1280:-2 -frames:v 120 -start_number 1 -quality 80 public/frames/ghee-pour/%04d.webp`. Set USE_FRAME_SEQUENCE to true in src/components/ghee-pour/gheeConfig.ts and rebuild. Adjust count to match for a 90-frame source.

## Counter workflow
Place owner-cleared images such as shop/gond-laddu.webp, shop/malai-cup-pista.webp, shop/malai-cup-anar.webp and shop/gift-box-4row.webp in public/images. Use 960×1200 portraits or 1200×900 landscape, centered, under 180 KB each. Hyphenated descriptive filenames also work. Prefix any pending third-party file with maps- to flag maps_verify_rights and exclude it from the gallery. Keep unlicensed originals outside public and out of deployments. After rights clearance remove the prefix and rebuild. pnpm dev and pnpm build refresh the checked-in manifest. The first approved upload replaces the illustrative gallery, and product IDs matching a filename automatically update the catalog. Adjust focal points and labels in src/data/media.ts. No authentic counter originals shipped in this revision.

The included pour uses a horizontal transparent 3:2 jar cutout with its lip at 75% across and 90% down. For a 3:4 shoot, prepare a transparent 3:2 canvas around it to maintain those coordinates. Pair it with kadhai.webp (16:9, 1080×608), a shallow black iron kadhai of still ghee on pitch black, level surface centered at 58% of frame height, same backlight. The included illustrated JPG and WebP hero measure 1672×941. The square menu thumbnails are 356×356. Replace with full-resolution originals at the target ratios above for launch.

## Current JPG master files
All six files below are generated studio stand-ins because the original repository was empty. Replace with matching owner originals and rebuild. JPG takes priority over WebP for these slots.
- hero-royal.jpg — 16:9 full-bleed hero and social image. Leave the left 42% dark, keep brass platters in the right 58%.
- ghee-jar-pour.jpg — square still for the story and non-WebGL chapter. Tilt a glass jar into a dark bowl, thin gold pour in center. The moving overlay uses the separate PNG.
- kadhai-ghewar-craft.jpg — square crop of the frying chapter. Keep the ring central.
- gift-box-4row.jpg — 16:10 four horizontal rows, overhead on crimson fabric, leave 10% margins.
- mango-malai-trio.jpg — square platter of a mango sandesh and two malai cups.
- gulab-jamun-imarti.jpg — square syrup chapter, jamun in brass beside imarti.
- Additional WebP filenames for the counter and catalog are special-dosa, paneer-dosa, plain-dosa, idli, sambhar-vada, cutlet-chaat, samosa-chaat, kachori-chaat, cutlet, namkeens, rasmalai and motichoor-laddu. Use the same macro direction, 1200×1200, centered on one serving.
