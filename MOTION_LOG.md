# Studio MCP research
Connected to MotionSites. find_designs parts 1 and 2 returned 863 designs. show_designs shortlist in order — paris-bakery, pastry-layers, honey-pour, cherry-chocolate, cinematic-landing-page, bakery-tour, kitchen-menu, tea-house, cookie-tin. my_account returned no active Studio plan. No paid project or generation used. search_prompts results follow, with the first get_prompt read in each case.
- “full-bleed luxury hero choreography” — rare-gallery, obsidian, unwind-hero. Adapted Aurevon's transparent header threshold to 48px, small depth moves and a two-line menu morph.
- “mega-dropdown navigation transitions” — atlas-nav, peakline-redshift, axle-journey. Shortened Halden's half-second morph for food preview swaps. Keep the panel stable as photos change.
- “scroll-scrubbed pinned storytelling liquid reveal shaders” — abyssal-ink-reveal, particle-self, knitwear. Replaced the cursor ink mask with a reversible scroll-driven circular reveal. Custom GLSL, no borrowed shader.
- “editorial product cards with silk-like motion” — bag-slots, peakline-redshift, streetwear-drop-landing. Reinterpreted Slotbag's 600ms product movement as a restrained lens push without overshoot.
- Additional get_prompt requests honey-pour and paris-bakery returned “This account has opened 4 free designs today. More open tomorrow, and the ones opened today still open.”

Use spring 120/24/0.4 (stiffness/damping/mass), silky ease cubic-bezier(.22,1,.36,1), 230svh mobile and 350svh desktop. Stage progress drives the length of a tapered amber stream with Fresnel edges, highlights, droplets and impact rings. Reduced motion or unavailable GPU selects three photographic chapters. Frame mode is opt-in.

## Verification notes
Test the motion rail at 0%, 35%, 48%, 65% and 100%, then return to 35%. The ghee surface is 73% down the stage. Mobile and desktop use the same normalized shader coordinates with capped pixel ratios of 1.5 and 2. Reduced-motion styling hides the gift lid via CSS to keep the same DOM on the client and server. The desktop hover lift is restricted to mouse pointers. The fallback is a three-photo spread.
